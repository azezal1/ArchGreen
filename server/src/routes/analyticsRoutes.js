/**
 * Analytics Routes
 * API endpoints for analytics data
 */

const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const {
  getSuccessRateMetrics,
  getCreditAdoptionAnalysis,
  getEngagementFunnel,
  getGeographicData,
  getROIAnalysis,
  getPredictiveAnalytics,
  getDashboardAnalytics
} = require('../controllers/analyticsController');

// All routes require authentication
router.use(authMiddleware);

// @route   GET /api/analytics/dashboard
// @desc    Get comprehensive dashboard analytics
// @access  Private
router.get('/dashboard', getDashboardAnalytics);

// @route   GET /api/analytics/success-rate
// @desc    Get project success rate metrics with trends
// @access  Private
// @query   timeRange: 1month, 3months, 6months, 1year
router.get('/success-rate', getSuccessRateMetrics);

// @route   GET /api/analytics/credit-adoption
// @desc    Get credit adoption analysis by certification type
// @access  Private
// @query   certType: IGBC, LEED India, GRIHA (optional)
router.get('/credit-adoption', getCreditAdoptionAnalysis);

// @route   GET /api/analytics/engagement-funnel
// @desc    Get user engagement funnel data
// @access  Private
router.get('/engagement-funnel', getEngagementFunnel);

// @route   GET /api/analytics/geographic
// @desc    Get geographic distribution of projects
// @access  Private
router.get('/geographic', getGeographicData);

// @route   GET /api/analytics/roi
// @desc    Get ROI analysis of different credits
// @access  Private
router.get('/roi', getROIAnalysis);

// @route   GET /api/analytics/predictive
// @desc    Get predictive analytics for project completion
// @access  Private
router.get('/predictive', getPredictiveAnalytics);

module.exports = router;
