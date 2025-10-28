const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const Project = require('../models/projectModel');
const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('Project Routes', () => {
  let token;
  let user;
  let project;

  beforeEach(async () => {
    await User.deleteMany({});
    await Project.deleteMany({});

    user = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      role: 'admin'
    });

    token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    project = await Project.create({
      name: 'Test Project',
      location: 'Test Location',
      type: 'Commercial',
      area: 1000,
      certType: 'LEED',
      targetRating: 'Gold',
      status: 'In Progress',
      owner: user._id,
      team: [{ user: user._id, role: 'owner' }]
    });
  });

  describe('GET /api/projects', () => {
    it('should get all projects for logged in user', async () => {
      const res = await request(app)
        .get('/api/projects')
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBeTruthy();
      expect(res.body.length).toBe(1);
      expect(res.body[0].name).toBe('Test Project');
    });

    it('should require authentication', async () => {
      const res = await request(app).get('/api/projects');
      expect(res.statusCode).toBe(401);
    });
  });

  describe('POST /api/projects', () => {
    it('should create a new project', async () => {
      const projectData = {
        name: 'New Project',
        location: 'New Location',
        type: 'Residential',
        area: 2000,
        certType: 'BREEAM',
        targetRating: 'Excellent',
        status: 'Planning'
      };

      const res = await request(app)
        .post('/api/projects')
        .set('Authorization', `Bearer ${token}`)
        .send(projectData);

      expect(res.statusCode).toBe(201);
      expect(res.body.name).toBe(projectData.name);
      expect(res.body.owner.toString()).toBe(user._id.toString());
    });
  });

  describe('GET /api/projects/:id', () => {
    it('should get project by id', async () => {
      const res = await request(app)
        .get(`/api/projects/${project._id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.name).toBe(project.name);
    });

    it('should return 404 for non-existent project', async () => {
      const fakeId = mongoose.Types.ObjectId();
      const res = await request(app)
        .get(`/api/projects/${fakeId}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(404);
    });
  });

  describe('PUT /api/projects/:id', () => {
    it('should update project', async () => {
      const updates = {
        name: 'Updated Project',
        status: 'Completed'
      };

      const res = await request(app)
        .put(`/api/projects/${project._id}`)
        .set('Authorization', `Bearer ${token}`)
        .send(updates);

      expect(res.statusCode).toBe(200);
      expect(res.body.name).toBe(updates.name);
      expect(res.body.status).toBe(updates.status);
    });
  });

  describe('DELETE /api/projects/:id', () => {
    it('should delete project', async () => {
      const res = await request(app)
        .delete(`/api/projects/${project._id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);

      const findProject = await Project.findById(project._id);
      expect(findProject).toBeNull();
    });
  });

  describe('Team Management', () => {
    let teamMember;

    beforeEach(async () => {
      teamMember = await User.create({
        name: 'Team Member',
        email: 'team@example.com',
        password: 'password123',
        role: 'user'
      });
    });

    it('should add team member', async () => {
      const res = await request(app)
        .post(`/api/projects/${project._id}/team`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          email: teamMember.email,
          role: 'member'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.team).toHaveLength(2);
      expect(res.body.team[1].user.toString()).toBe(teamMember._id.toString());
    });

    it('should update team member role', async () => {
      // First add the team member
      await request(app)
        .post(`/api/projects/${project._id}/team`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          email: teamMember.email,
          role: 'member'
        });

      // Then update their role
      const res = await request(app)
        .put(`/api/projects/${project._id}/team/${teamMember._id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          role: 'admin'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.team[1].role).toBe('admin');
    });

    it('should remove team member', async () => {
      // First add the team member
      await request(app)
        .post(`/api/projects/${project._id}/team`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          email: teamMember.email,
          role: 'member'
        });

      // Then remove them
      const res = await request(app)
        .delete(`/api/projects/${project._id}/team/${teamMember._id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.team).toHaveLength(1);
    });
  });

  describe('Excel Export', () => {
    it('should export project to Excel', async () => {
      const res = await request(app)
        .get(`/api/projects/${project._id}/export`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.headers['content-type']).toBe(
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      expect(res.headers['content-disposition']).toContain('.xlsx');
    });
  });
});