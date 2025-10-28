/**
 * Analytics Controller
 * Handles all analytics data aggregation and calculations
 */

const Project = require('../models/projectModel');

/**
 * Get project success rate metrics with trends
 * Calculates completion rates, average time, and trends over time
 */
exports.getSuccessRateMetrics = async (req, res) => {
  try {
    const { timeRange = '6months' } = req.query;
    
    // Calculate date range
    const now = new Date();
    const startDate = new Date();
    
    switch (timeRange) {
      case '1month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case '3months':
        startDate.setMonth(now.getMonth() - 3);
        break;
      case '6months':
        startDate.setMonth(now.getMonth() - 6);
        break;
      case '1year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        startDate.setMonth(now.getMonth() - 6);
    }

    // Aggregation pipeline for success metrics
    const successMetrics = await Project.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            month: { $month: '$createdAt' },
            year: { $year: '$createdAt' },
            status: '$status'
          },
          count: { $sum: 1 },
          avgProgress: { $avg: '$progress' }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    // Calculate overall success rate
    const totalProjects = await Project.countDocuments({
      createdAt: { $gte: startDate }
    });

    const completedProjects = await Project.countDocuments({
      status: 'Certified',
      createdAt: { $gte: startDate }
    });

    const successRate = totalProjects > 0 
      ? ((completedProjects / totalProjects) * 100).toFixed(2)
      : 0;

    // Calculate average completion time
    const completedWithTime = await Project.aggregate([
      {
        $match: {
          status: 'Certified',
          createdAt: { $gte: startDate }
        }
      },
      {
        $project: {
          completionTime: {
            $divide: [
              { $subtract: ['$updatedAt', '$createdAt'] },
              1000 * 60 * 60 * 24 // Convert to days
            ]
          }
        }
      },
      {
        $group: {
          _id: null,
          avgCompletionTime: { $avg: '$completionTime' }
        }
      }
    ]);

    const avgCompletionTime = completedWithTime.length > 0
      ? Math.round(completedWithTime[0].avgCompletionTime)
      : 0;

    res.json({
      success: true,
      data: {
        successRate: parseFloat(successRate),
        totalProjects,
        completedProjects,
        inProgressProjects: totalProjects - completedProjects,
        avgCompletionTime,
        monthlyData: successMetrics,
        timeRange
      }
    });
  } catch (error) {
    console.error('Error fetching success rate metrics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch success rate metrics',
      error: error.message
    });
  }
};

/**
 * Get credit adoption analysis by certification type
 * Analyzes which credits are most adopted across different cert types
 */
exports.getCreditAdoptionAnalysis = async (req, res) => {
  try {
    const { certType } = req.query;

    const matchStage = certType ? { certType } : {};

    // Aggregate credit adoption data
    const creditAdoption = await Project.aggregate([
      { $match: matchStage },
      { $unwind: { path: '$credits', preserveNullAndEmptyArrays: true } },
      {
        $group: {
          _id: {
            certType: '$certType',
            category: '$credits.category'
          },
          totalCredits: { $sum: 1 },
          completedCredits: {
            $sum: {
              $cond: [{ $eq: ['$credits.status', 'Completed'] }, 1, 0]
            }
          },
          inProgressCredits: {
            $sum: {
              $cond: [{ $eq: ['$credits.status', 'In Progress'] }, 1, 0]
            }
          }
        }
      },
      {
        $project: {
          certType: '$_id.certType',
          category: '$_id.category',
          totalCredits: 1,
          completedCredits: 1,
          inProgressCredits: 1,
          adoptionRate: {
            $multiply: [
              { $divide: ['$completedCredits', '$totalCredits'] },
              100
            ]
          }
        }
      },
      { $sort: { adoptionRate: -1 } }
    ]);

    // Get top performing credits
    const topCredits = await Project.aggregate([
      { $match: matchStage },
      { $unwind: '$credits' },
      {
        $match: {
          'credits.status': 'Completed'
        }
      },
      {
        $group: {
          _id: '$credits.creditId',
          count: { $sum: 1 },
          avgPoints: { $avg: '$credits.points' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      data: {
        creditAdoption,
        topCredits,
        certType: certType || 'all'
      }
    });
  } catch (error) {
    console.error('Error fetching credit adoption:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch credit adoption analysis',
      error: error.message
    });
  }
};

/**
 * Get user engagement funnel
 * Tracks user journey from registration to project completion
 */
exports.getEngagementFunnel = async (req, res) => {
  try {
    const User = require('../models/userModel');

    // Get funnel metrics
    const totalUsers = await User.countDocuments();
    const usersWithProjects = await Project.distinct('userId').then(ids => ids.length);
    
    const projectsStarted = await Project.countDocuments();
    const projectsInProgress = await Project.countDocuments({
      status: { $in: ['In Progress', 'Review'] }
    });
    const projectsCompleted = await Project.countDocuments({
      status: 'Certified'
    });

    // Calculate conversion rates
    const funnelData = [
      {
        stage: 'Registered Users',
        count: totalUsers,
        percentage: 100,
        color: '#3B82F6'
      },
      {
        stage: 'Created Projects',
        count: usersWithProjects,
        percentage: totalUsers > 0 ? ((usersWithProjects / totalUsers) * 100).toFixed(2) : 0,
        color: '#8B5CF6'
      },
      {
        stage: 'Projects Started',
        count: projectsStarted,
        percentage: totalUsers > 0 ? ((projectsStarted / totalUsers) * 100).toFixed(2) : 0,
        color: '#EC4899'
      },
      {
        stage: 'In Progress',
        count: projectsInProgress,
        percentage: projectsStarted > 0 ? ((projectsInProgress / projectsStarted) * 100).toFixed(2) : 0,
        color: '#F59E0B'
      },
      {
        stage: 'Completed',
        count: projectsCompleted,
        percentage: projectsStarted > 0 ? ((projectsCompleted / projectsStarted) * 100).toFixed(2) : 0,
        color: '#10B981'
      }
    ];

    // Get engagement over time
    const engagementTrend = await Project.aggregate([
      {
        $group: {
          _id: {
            month: { $month: '$createdAt' },
            year: { $year: '$createdAt' }
          },
          newProjects: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 }
    ]);

    res.json({
      success: true,
      data: {
        funnelData,
        engagementTrend,
        summary: {
          totalUsers,
          usersWithProjects,
          conversionRate: totalUsers > 0 
            ? ((usersWithProjects / totalUsers) * 100).toFixed(2)
            : 0
        }
      }
    });
  } catch (error) {
    console.error('Error fetching engagement funnel:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch engagement funnel',
      error: error.message
    });
  }
};

/**
 * Get geographic heat map data
 * Shows project distribution across locations
 */
exports.getGeographicData = async (req, res) => {
  try {
    // Aggregate projects by location
    const geographicData = await Project.aggregate([
      {
        $group: {
          _id: '$location',
          projectCount: { $sum: 1 },
          completedCount: {
            $sum: {
              $cond: [{ $eq: ['$status', 'Certified'] }, 1, 0]
            }
          },
          avgProgress: { $avg: '$progress' },
          certTypes: { $addToSet: '$certType' }
        }
      },
      {
        $project: {
          location: '$_id',
          projectCount: 1,
          completedCount: 1,
          avgProgress: { $round: ['$avgProgress', 2] },
          certTypes: 1,
          successRate: {
            $multiply: [
              { $divide: ['$completedCount', '$projectCount'] },
              100
            ]
          }
        }
      },
      { $sort: { projectCount: -1 } }
    ]);

    // Get top performing locations
    const topLocations = geographicData.slice(0, 10);

    // Calculate total coverage
    const totalLocations = geographicData.length;
    const totalProjects = geographicData.reduce((sum, loc) => sum + loc.projectCount, 0);

    res.json({
      success: true,
      data: {
        geographicData,
        topLocations,
        summary: {
          totalLocations,
          totalProjects,
          avgProjectsPerLocation: totalLocations > 0 
            ? (totalProjects / totalLocations).toFixed(2)
            : 0
        }
      }
    });
  } catch (error) {
    console.error('Error fetching geographic data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch geographic data',
      error: error.message
    });
  }
};

/**
 * Get ROI analysis of different credits
 * Analyzes cost vs benefit of various credits
 */
exports.getROIAnalysis = async (req, res) => {
  try {
    // Aggregate credit ROI data
    const roiData = await Project.aggregate([
      { $unwind: '$credits' },
      {
        $match: {
          'credits.status': 'Completed'
        }
      },
      {
        $group: {
          _id: '$credits.creditId',
          totalImplementations: { $sum: 1 },
          avgPoints: { $avg: '$credits.points' },
          // Estimated costs and savings (would come from credit metadata)
          estimatedCost: { $avg: 50000 }, // Placeholder
          estimatedSavings: { $avg: 75000 } // Placeholder
        }
      },
      {
        $project: {
          creditId: '$_id',
          totalImplementations: 1,
          avgPoints: { $round: ['$avgPoints', 2] },
          estimatedCost: 1,
          estimatedSavings: 1,
          roi: {
            $multiply: [
              {
                $divide: [
                  { $subtract: ['$estimatedSavings', '$estimatedCost'] },
                  '$estimatedCost'
                ]
              },
              100
            ]
          },
          paybackPeriod: {
            $divide: ['$estimatedCost', { $divide: ['$estimatedSavings', 12] }]
          }
        }
      },
      { $sort: { roi: -1 } },
      { $limit: 20 }
    ]);

    // Calculate overall ROI metrics
    const overallMetrics = {
      totalInvestment: roiData.reduce((sum, item) => sum + item.estimatedCost, 0),
      totalSavings: roiData.reduce((sum, item) => sum + item.estimatedSavings, 0),
      avgROI: roiData.length > 0
        ? (roiData.reduce((sum, item) => sum + item.roi, 0) / roiData.length).toFixed(2)
        : 0,
      avgPaybackPeriod: roiData.length > 0
        ? (roiData.reduce((sum, item) => sum + item.paybackPeriod, 0) / roiData.length).toFixed(2)
        : 0
    };

    res.json({
      success: true,
      data: {
        roiData,
        overallMetrics
      }
    });
  } catch (error) {
    console.error('Error fetching ROI analysis:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch ROI analysis',
      error: error.message
    });
  }
};

/**
 * Get predictive analytics for project completion
 * Uses historical data to predict completion likelihood
 */
exports.getPredictiveAnalytics = async (req, res) => {
  try {
    // Get projects with completion data
    const completedProjects = await Project.find({
      status: 'Certified'
    }).select('progress certType targetRating area createdAt updatedAt');

    const inProgressProjects = await Project.find({
      status: { $in: ['Planning', 'In Progress', 'Review'] }
    }).select('progress certType targetRating area createdAt');

    // Calculate average completion time by cert type
    const completionTimeByType = await Project.aggregate([
      {
        $match: {
          status: 'Certified'
        }
      },
      {
        $project: {
          certType: 1,
          completionTime: {
            $divide: [
              { $subtract: ['$updatedAt', '$createdAt'] },
              1000 * 60 * 60 * 24 // Days
            ]
          }
        }
      },
      {
        $group: {
          _id: '$certType',
          avgCompletionTime: { $avg: '$completionTime' },
          minTime: { $min: '$completionTime' },
          maxTime: { $max: '$completionTime' },
          count: { $sum: 1 }
        }
      }
    ]);

    // Predict completion for in-progress projects
    const predictions = inProgressProjects.map(project => {
      const typeData = completionTimeByType.find(t => t._id === project.certType);
      const avgTime = typeData ? typeData.avgCompletionTime : 180; // Default 180 days
      
      const daysElapsed = Math.floor(
        (new Date() - new Date(project.createdAt)) / (1000 * 60 * 60 * 24)
      );
      
      const progressRate = project.progress / daysElapsed;
      const estimatedDaysRemaining = progressRate > 0
        ? Math.ceil((100 - project.progress) / progressRate)
        : avgTime;

      const completionProbability = Math.min(
        100,
        (project.progress / 100) * 100 + (daysElapsed / avgTime) * 20
      );

      return {
        projectId: project._id,
        currentProgress: project.progress,
        daysElapsed,
        estimatedDaysRemaining,
        estimatedCompletionDate: new Date(
          Date.now() + estimatedDaysRemaining * 24 * 60 * 60 * 1000
        ),
        completionProbability: Math.round(completionProbability),
        riskLevel: completionProbability > 70 ? 'Low' : completionProbability > 40 ? 'Medium' : 'High'
      };
    });

    // Calculate success probability distribution
    const probabilityDistribution = {
      high: predictions.filter(p => p.completionProbability > 70).length,
      medium: predictions.filter(p => p.completionProbability >= 40 && p.completionProbability <= 70).length,
      low: predictions.filter(p => p.completionProbability < 40).length
    };

    res.json({
      success: true,
      data: {
        predictions,
        completionTimeByType,
        probabilityDistribution,
        summary: {
          totalInProgress: inProgressProjects.length,
          avgCompletionProbability: predictions.length > 0
            ? (predictions.reduce((sum, p) => sum + p.completionProbability, 0) / predictions.length).toFixed(2)
            : 0
        }
      }
    });
  } catch (error) {
    console.error('Error fetching predictive analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch predictive analytics',
      error: error.message
    });
  }
};

/**
 * Get comprehensive analytics dashboard data
 * Returns all analytics in one call for dashboard overview
 */
exports.getDashboardAnalytics = async (req, res) => {
  try {
    // Get key metrics
    const totalProjects = await Project.countDocuments();
    const completedProjects = await Project.countDocuments({ status: 'Certified' });
    const inProgressProjects = await Project.countDocuments({ 
      status: { $in: ['In Progress', 'Review'] }
    });

    const avgProgress = await Project.aggregate([
      {
        $group: {
          _id: null,
          avgProgress: { $avg: '$progress' }
        }
      }
    ]);

    // Get recent activity
    const recentProjects = await Project.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name status progress certType createdAt');

    res.json({
      success: true,
      data: {
        overview: {
          totalProjects,
          completedProjects,
          inProgressProjects,
          avgProgress: avgProgress.length > 0 ? Math.round(avgProgress[0].avgProgress) : 0,
          successRate: totalProjects > 0 
            ? ((completedProjects / totalProjects) * 100).toFixed(2)
            : 0
        },
        recentProjects
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard analytics',
      error: error.message
    });
  }
};
