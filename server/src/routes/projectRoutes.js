const express = require('express');
const asyncHandler = require('express-async-handler');
const { authMiddleware, projectAccessMiddleware } = require('../middleware/authMiddleware');
const Project = require('../models/projectModel');
const User = require('../models/userModel');
const xlsx = require('xlsx');

const router = express.Router();

// @desc    Get all projects for the logged-in user
// @route   GET /api/projects
// @access  Private
router.get('/', authMiddleware, asyncHandler(async (req, res) => {
  const projects = await Project.find({
    $or: [
      { owner: req.user._id },
      { 'team.user': req.user._id }
    ]
  }).populate('owner', 'name email');
  res.json(projects);
}));

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private
router.post('/', authMiddleware, asyncHandler(async (req, res) => {
  const project = new Project({
    ...req.body,
    owner: req.user._id,
    team: [{
      user: req.user._id,
      role: 'owner'
    }]
  });

  const createdProject = await project.save();
  res.status(201).json(createdProject);
}));

// @desc    Get project by ID
// @route   GET /api/projects/:id
// @access  Private
router.get('/:id', authMiddleware, projectAccessMiddleware, asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('owner', 'name email')
    .populate('team.user', 'name email');
  res.json(project);
}));

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private
router.put('/:id', authMiddleware, projectAccessMiddleware, asyncHandler(async (req, res) => {
  const { name, location, type, area, certType, targetRating, status } = req.body;

  const project = req.project;

  project.name = name || project.name;
  project.location = location || project.location;
  project.type = type || project.type;
  project.area = area || project.area;
  project.certType = certType || project.certType;
  project.targetRating = targetRating || project.targetRating;
  project.status = status || project.status;

  const updatedProject = await project.save();
  res.json(updatedProject);
}));

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private
router.delete('/:id', authMiddleware, projectAccessMiddleware, asyncHandler(async (req, res) => {
  await req.project.deleteOne();
  res.json({ message: 'Project removed' });
}));

// @desc    Export project to Excel
// @route   GET /api/projects/:id/export
// @access  Private
router.get('/:id/export', authMiddleware, projectAccessMiddleware, asyncHandler(async (req, res) => {
  const project = req.project;
  
  // Create workbook
  const wb = xlsx.utils.book_new();
  
  // Project Overview Sheet
  const overviewData = [
    ['Project Name', project.name],
    ['Location', project.location],
    ['Type', project.type],
    ['Area', project.area],
    ['Certification Type', project.certType],
    ['Target Rating', project.targetRating],
    ['Status', project.status],
    ['Progress', project.progress + '%']
  ];
  
  const overviewSheet = xlsx.utils.aoa_to_sheet(overviewData);
  xlsx.utils.book_append_sheet(wb, overviewSheet, 'Overview');

  // Credits Sheet
  const creditsData = [['Category', 'Credit', 'Status', 'Notes']];
  project.credits.forEach((categoryCredits, category) => {
    categoryCredits.forEach(credit => {
      creditsData.push([
        category,
        credit.creditId,
        credit.status,
        credit.notes || ''
      ]);
    });
  });

  const creditsSheet = xlsx.utils.aoa_to_sheet(creditsData);
  xlsx.utils.book_append_sheet(wb, creditsSheet, 'Credits');

  // Write to buffer
  const buffer = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });

  res.setHeader('Content-Disposition', `attachment; filename=${project.name.replace(/\s+/g, '_')}_report.xlsx`);
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.send(buffer);
}));

// @desc    Update project timeline
// @route   PUT /api/projects/:id/timeline
// @access  Private
router.put('/:id/timeline', authMiddleware, projectAccessMiddleware, asyncHandler(async (req, res) => {
  const project = req.project;
  project.timeline = req.body;
  const updatedProject = await project.save();
  res.json(updatedProject);
}));

// @desc    Update project costs
// @route   PUT /api/projects/:id/costs
// @access  Private
router.put('/:id/costs', authMiddleware, projectAccessMiddleware, asyncHandler(async (req, res) => {
  const project = req.project;
  project.totalCost = req.body;
  const updatedProject = await project.save();
  res.json(updatedProject);
}));

// @desc    Add team member
// @route   POST /api/projects/:id/team
// @access  Private
router.post('/:id/team', authMiddleware, projectAccessMiddleware, asyncHandler(async (req, res) => {
  const { email, role } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const project = req.project;
  
  if (project.team.some(member => member.user.toString() === user._id.toString())) {
    res.status(400);
    throw new Error('User already in team');
  }

  project.team.push({
    user: user._id,
    role
  });

  const updatedProject = await project.save();
  res.json(updatedProject);
}));

// @desc    Update team member role
// @route   PUT /api/projects/:id/team/:userId
// @access  Private
router.put('/:id/team/:userId', authMiddleware, projectAccessMiddleware, asyncHandler(async (req, res) => {
  const { role } = req.body;
  const project = req.project;

  const memberIndex = project.team.findIndex(
    member => member.user.toString() === req.params.userId
  );

  if (memberIndex === -1) {
    res.status(404);
    throw new Error('Team member not found');
  }

  project.team[memberIndex].role = role;
  const updatedProject = await project.save();
  res.json(updatedProject);
}));

// @desc    Remove team member
// @route   DELETE /api/projects/:id/team/:userId
// @access  Private
router.delete('/:id/team/:userId', authMiddleware, projectAccessMiddleware, asyncHandler(async (req, res) => {
  const project = req.project;
  project.team = project.team.filter(
    member => member.user.toString() !== req.params.userId
  );
  const updatedProject = await project.save();
  res.json(updatedProject);
}));

module.exports = router;