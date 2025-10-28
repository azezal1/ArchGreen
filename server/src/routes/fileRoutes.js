const express = require('express');
const asyncHandler = require('express-async-handler');
const { upload, uploadToS3, deleteFromS3 } = require('../utils/fileUpload');
const Project = require('../models/projectModel');

const router = express.Router();

// Upload file for a project
router.post(
  '/:projectId/upload',
  upload.single('file'),
  asyncHandler(async (req, res) => {
    const { projectId } = req.params;
    const { creditId, category } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    // Check if user has permission
    const userTeamMember = project.team.find(
      member => member.user.toString() === req.user._id.toString()
    );
    
    if (!userTeamMember || !['owner', 'admin', 'editor'].includes(userTeamMember.role)) {
      res.status(403);
      throw new Error('Not authorized to upload files');
    }

    const fileData = await uploadToS3(req.file, `projects/${projectId}`);

    if (creditId) {
      // Add file to specific credit
      const categoryCredits = project.credits.get(category);
      const credit = categoryCredits.find(c => c.creditId === creditId);
      
      credit.attachments.push({
        ...fileData,
        uploadedBy: req.user._id,
        uploadedAt: new Date()
      });
    } else {
      // Add to project documents
      project.documents.push({
        category: category || 'general',
        files: [{
          ...fileData,
          uploadedBy: req.user._id,
          uploadedAt: new Date()
        }]
      });
    }

    await project.save();

    res.status(201).json(fileData);
  })
);

// Delete file
router.delete(
  '/:projectId/files/:fileId',
  asyncHandler(async (req, res) => {
    const { projectId, fileId } = req.params;

    const project = await Project.findById(projectId);
    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    // Check if user has permission
    const userTeamMember = project.team.find(
      member => member.user.toString() === req.user._id.toString()
    );
    
    if (!userTeamMember || !['owner', 'admin'].includes(userTeamMember.role)) {
      res.status(403);
      throw new Error('Not authorized to delete files');
    }

    // Find and remove file
    let fileUrl;
    project.documents = project.documents.map(doc => {
      doc.files = doc.files.filter(file => {
        if (file._id.toString() === fileId) {
          fileUrl = file.fileUrl;
          return false;
        }
        return true;
      });
      return doc;
    });

    if (fileUrl) {
      await deleteFromS3(fileUrl);
      await project.save();
      res.json({ message: 'File deleted successfully' });
    } else {
      res.status(404);
      throw new Error('File not found');
    }
  })
);

module.exports = router;