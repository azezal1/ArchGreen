const express = require('express');
const asyncHandler = require('express-async-handler');
const { authMiddleware, projectAccessMiddleware } = require('../middleware/authMiddleware');
const { generateRecommendations } = require('../utils/recommendationEngine');
const Project = require('../models/projectModel');

const router = express.Router();

// @desc    Get AI-powered credit recommendations for a project
// @route   POST /api/recommendations/:projectId
// @access  Private
router.post('/:projectId', asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  
  // Fetch project
  const project = await Project.findById(projectId);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }
  
  // Check if user has access to this project
  const hasAccess = project.owner.toString() === req.user._id.toString() ||
    project.team.some(member => member.user.toString() === req.user._id.toString());
  
  if (!hasAccess) {
    res.status(403);
    throw new Error('Not authorized to access this project');
  }
  
  // Prepare project data for recommendation engine
  const projectData = {
    type: project.type,
    area: project.area,
    location: project.location,
    targetRating: project.targetRating,
    certType: project.certType,
    currentProgress: project.progress,
    existingCredits: project.credits || {}
  };
  
  // Generate recommendations using AI engine
  const recommendations = generateRecommendations(projectData);
  
  // Log activity
  project.activityLog.push({
    action: 'Generated AI Recommendations',
    performedBy: req.user._id,
    timestamp: new Date(),
    details: {
      creditsAnalyzed: recommendations.totalCreditsAnalyzed,
      topScore: recommendations.topRecommendations[0]?.score
    }
  });
  
  await project.save();
  
  res.json({
    success: true,
    projectId: project._id,
    projectName: project.name,
    recommendations,
    generatedAt: new Date()
  });
}));

// @desc    Accept a recommended credit and add to project
// @route   POST /api/recommendations/:projectId/accept
// @access  Private
router.post('/:projectId/accept', asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const { creditId, category } = req.body;
  
  // Fetch project
  const project = await Project.findById(projectId);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }
  
  // Check if user has access
  const hasAccess = project.owner.toString() === req.user._id.toString() ||
    project.team.some(member => member.user.toString() === req.user._id.toString());
  
  if (!hasAccess) {
    res.status(403);
    throw new Error('Not authorized to modify this project');
  }
  
  // Initialize credits map if it doesn't exist
  if (!project.credits) {
    project.credits = new Map();
  }
  
  // Get or create category array
  let categoryCredits = project.credits.get(category) || [];
  
  // Check if credit already exists
  const existingCredit = categoryCredits.find(c => c.creditId === creditId);
  if (existingCredit) {
    res.status(400);
    throw new Error('Credit already added to project');
  }
  
  // Add new credit
  categoryCredits.push({
    creditId,
    status: 'Not Started',
    notes: 'Added from AI recommendation',
    comments: [],
    attachments: []
  });
  
  project.credits.set(category, categoryCredits);
  
  // Log activity
  project.activityLog.push({
    action: 'Accepted AI Recommendation',
    performedBy: req.user._id,
    timestamp: new Date(),
    details: {
      creditId,
      category
    }
  });
  
  await project.save();
  
  res.json({
    success: true,
    message: 'Credit added to project successfully',
    project
  });
}));

// @desc    Get recommendation statistics
// @route   GET /api/recommendations/stats
// @access  Private
router.get('/stats', authMiddleware, asyncHandler(async (req, res) => {
  // Get user's projects
  const projects = await Project.find({
    $or: [
      { owner: req.user._id },
      { 'team.user': req.user._id }
    ]
  });
  
  // Calculate stats
  const stats = {
    totalProjects: projects.length,
    projectsWithRecommendations: projects.filter(p => 
      p.activityLog.some(log => log.action === 'Generated AI Recommendations')
    ).length,
    acceptedRecommendations: projects.reduce((sum, p) => 
      sum + p.activityLog.filter(log => log.action === 'Accepted AI Recommendation').length, 0
    ),
    averageProgress: Math.round(
      projects.reduce((sum, p) => sum + p.progress, 0) / Math.max(projects.length, 1)
    )
  };
  
  res.json(stats);
}));

module.exports = router;
