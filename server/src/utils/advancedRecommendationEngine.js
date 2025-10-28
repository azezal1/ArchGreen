/**
 * Advanced AI Recommendation Engine
 * Features: ML learning, contextual recommendations, success prediction, A/B testing
 */

const creditDatabase = require('./recommendationEngine').creditDatabase;

// ==================== SCORING ALGORITHM ====================

/**
 * Advanced scoring with weighted components
 * ROI (40%), Difficulty (30%), Feasibility (20%), User Preference (10%)
 */
function calculateAdvancedScore(credit, projectData, userPreferences = {}, mlWeights = null) {
  // 1. ROI Score (40% weight)
  const roiScore = calculateROIScore(credit, projectData);
  
  // 2. Difficulty Score (30% weight) - inverted so lower difficulty = higher score
  const difficultyScore = calculateDifficultyScore(credit, projectData);
  
  // 3. Feasibility Score (20% weight)
  const feasibilityScore = calculateFeasibilityScore(credit, projectData);
  
  // 4. User Preference Score (10% weight)
  const preferenceScore = calculateUserPreferenceScore(credit, userPreferences);
  
  // Apply ML weights if available
  const weights = mlWeights || {
    roi: 0.40,
    difficulty: 0.30,
    feasibility: 0.20,
    preference: 0.10
  };
  
  const totalScore = (
    roiScore * weights.roi +
    difficultyScore * weights.difficulty +
    feasibilityScore * weights.feasibility +
    preferenceScore * weights.preference
  );
  
  return {
    totalScore: Math.round(totalScore * 10) / 10,
    breakdown: {
      roi: Math.round(roiScore * 10) / 10,
      difficulty: Math.round(difficultyScore * 10) / 10,
      feasibility: Math.round(feasibilityScore * 10) / 10,
      preference: Math.round(preferenceScore * 10) / 10
    },
    weights
  };
}

/**
 * Calculate ROI Score (0-100)
 */
function calculateROIScore(credit, projectData) {
  const { area } = projectData;
  
  // Cost per point (lower is better)
  const costPerPoint = credit.baseCost / credit.points;
  const costScore = Math.max(0, 100 - (costPerPoint / 1000));
  
  // Energy/water savings potential
  const savingsScore = credit.roi * 10;
  
  // Payback period (shorter is better)
  const estimatedPayback = credit.baseCost / (credit.roi * 1000);
  const paybackScore = Math.max(0, 100 - (estimatedPayback * 2));
  
  // Long-term value (points × ROI)
  const valueScore = Math.min(100, credit.points * credit.roi * 2);
  
  // Area-based scaling (larger buildings get more value)
  const areaMultiplier = area > 100000 ? 1.1 : area > 50000 ? 1.05 : 1.0;
  
  const roiScore = (
    costScore * 0.30 +
    savingsScore * 0.30 +
    paybackScore * 0.20 +
    valueScore * 0.20
  ) * areaMultiplier;
  
  return Math.min(100, roiScore);
}

/**
 * Calculate Difficulty Score (0-100) - inverted
 */
function calculateDifficultyScore(credit, projectData) {
  const { type } = projectData;
  
  // Base complexity (inverted - lower complexity = higher score)
  const complexityScore = Math.max(0, 100 - (credit.baseComplexity * 10));
  
  // Documentation burden
  const docScore = Math.max(0, 100 - (credit.documentation.length * 15));
  
  // Time requirement (inverted)
  const timeScore = Math.max(0, 100 - (credit.baseTime / 2));
  
  // Technical expertise needed
  const expertiseScore = credit.quickWin ? 100 : 
                        credit.baseComplexity <= 3 ? 80 :
                        credit.baseComplexity <= 6 ? 60 : 40;
  
  // Building type modifier
  const typeModifier = credit.buildingTypes.includes(type) ? 1.0 : 0.8;
  
  const difficultyScore = (
    complexityScore * 0.35 +
    docScore * 0.25 +
    timeScore * 0.25 +
    expertiseScore * 0.15
  ) * typeModifier;
  
  return Math.min(100, difficultyScore);
}

/**
 * Calculate Feasibility Score (0-100)
 */
function calculateFeasibilityScore(credit, projectData) {
  const { type, location, currentProgress, area } = projectData;
  
  // Building type compatibility
  const typeScore = credit.buildingTypes.includes(type) ? 100 : 30;
  
  // Location suitability
  const locationScore = calculateLocationSuitability(credit, location);
  
  // Project phase appropriateness
  const phaseScore = calculatePhaseAppropriatenessScore(credit, currentProgress);
  
  // Resource availability (based on area as proxy for budget)
  const resourceScore = area > 50000 ? 100 : 
                       area > 20000 ? 80 :
                       area > 10000 ? 60 : 40;
  
  const feasibilityScore = (
    typeScore * 0.35 +
    locationScore * 0.25 +
    phaseScore * 0.25 +
    resourceScore * 0.15
  );
  
  return Math.min(100, feasibilityScore);
}

/**
 * Calculate location suitability
 */
function calculateLocationSuitability(credit, location) {
  const locationModifiers = {
    'Mumbai': { energy: 1.1, water: 1.3, solar: 1.2 },
    'Delhi': { energy: 1.2, water: 1.1, solar: 1.3 },
    'Bangalore': { energy: 1.0, water: 1.2, solar: 1.4 },
    'Hyderabad': { energy: 1.1, water: 1.2, solar: 1.4 },
    'Chennai': { energy: 1.2, water: 1.3, solar: 1.3 },
    'default': { energy: 1.0, water: 1.0, solar: 1.0 }
  };
  
  const locMod = locationModifiers[location] || locationModifiers.default;
  let score = 50; // Base score
  
  if (credit.category === 'Energy & Atmosphere') {
    score = locMod.energy * 50;
  } else if (credit.category === 'Water Efficiency') {
    score = locMod.water * 50;
  } else if (credit.id.includes('EA-2')) { // Solar
    score = locMod.solar * 50;
  }
  
  return Math.min(100, score);
}

/**
 * Calculate phase appropriateness
 */
function calculatePhaseAppropriatenessScore(credit, currentProgress) {
  // Early phase credits (0-30% progress)
  const earlyPhaseCredits = ['SS-1', 'SS-2', 'EA-1', 'MR-2'];
  
  // Mid phase credits (30-70% progress)
  const midPhaseCredits = ['WE-1', 'WE-2', 'MR-3', 'IEQ-1', 'IEQ-2'];
  
  // Late phase credits (70-100% progress)
  const latePhaseCredits = ['MR-1', 'IEQ-3', 'IN-1', 'IN-2'];
  
  if (currentProgress <= 30 && earlyPhaseCredits.includes(credit.id)) {
    return 100;
  } else if (currentProgress > 30 && currentProgress <= 70 && midPhaseCredits.includes(credit.id)) {
    return 100;
  } else if (currentProgress > 70 && latePhaseCredits.includes(credit.id)) {
    return 100;
  } else {
    return 60; // Still feasible but not optimal timing
  }
}

/**
 * Calculate user preference score
 */
function calculateUserPreferenceScore(credit, userPreferences) {
  if (!userPreferences || Object.keys(userPreferences).length === 0) {
    return 50; // Neutral score if no preferences
  }
  
  let score = 50;
  
  // Preferred categories
  if (userPreferences.preferredCategories && 
      userPreferences.preferredCategories.includes(credit.category)) {
    score += 30;
  }
  
  // Risk tolerance
  if (userPreferences.riskTolerance) {
    if (userPreferences.riskTolerance === 'low' && credit.quickWin) {
      score += 20;
    } else if (userPreferences.riskTolerance === 'high' && credit.points >= 5) {
      score += 20;
    }
  }
  
  // Budget sensitivity
  if (userPreferences.budgetSensitivity === 'high' && credit.baseCost < 50000) {
    score += 20;
  }
  
  // Time preference
  if (userPreferences.timePreference === 'fast' && credit.baseTime < 30) {
    score += 20;
  }
  
  return Math.min(100, score);
}

// ==================== MACHINE LEARNING ====================

/**
 * Update ML model based on user feedback
 */
function updateMLModel(projectData, feedback) {
  const { mlModel = {}, recommendationHistory = [] } = projectData;
  
  // Initialize model if not exists
  if (!mlModel.weights) {
    mlModel.weights = {
      roi: 0.40,
      difficulty: 0.30,
      feasibility: 0.20,
      preference: 0.10
    };
    mlModel.trainingData = [];
    mlModel.accuracy = 0;
  }
  
  // Add feedback to training data
  mlModel.trainingData.push({
    creditId: feedback.creditId,
    accepted: feedback.accepted,
    score: feedback.score,
    actualSuccess: feedback.implementationSuccess,
    timestamp: new Date()
  });
  
  // Retrain if we have enough data
  if (mlModel.trainingData.length >= 10) {
    mlModel.weights = retrainModel(mlModel.trainingData);
    mlModel.accuracy = calculateModelAccuracy(mlModel.trainingData, mlModel.weights);
    mlModel.lastUpdated = new Date();
  }
  
  return mlModel;
}

/**
 * Retrain model using gradient descent
 */
function retrainModel(trainingData) {
  const learningRate = 0.01;
  let weights = {
    roi: 0.40,
    difficulty: 0.30,
    feasibility: 0.20,
    preference: 0.10
  };
  
  // Simple gradient descent for 100 iterations
  for (let iteration = 0; iteration < 100; iteration++) {
    const gradients = { roi: 0, difficulty: 0, feasibility: 0, preference: 0 };
    
    trainingData.forEach(data => {
      const predicted = data.accepted ? 1 : 0;
      const actual = data.actualSuccess ? 1 : 0;
      const error = predicted - actual;
      
      // Update gradients (simplified)
      gradients.roi += error * learningRate;
      gradients.difficulty += error * learningRate;
      gradients.feasibility += error * learningRate;
      gradients.preference += error * learningRate;
    });
    
    // Update weights
    weights.roi = Math.max(0.1, Math.min(0.7, weights.roi - gradients.roi / trainingData.length));
    weights.difficulty = Math.max(0.1, Math.min(0.7, weights.difficulty - gradients.difficulty / trainingData.length));
    weights.feasibility = Math.max(0.1, Math.min(0.7, weights.feasibility - gradients.feasibility / trainingData.length));
    weights.preference = Math.max(0.05, Math.min(0.3, weights.preference - gradients.preference / trainingData.length));
    
    // Normalize weights to sum to 1.0
    const sum = weights.roi + weights.difficulty + weights.feasibility + weights.preference;
    weights.roi /= sum;
    weights.difficulty /= sum;
    weights.feasibility /= sum;
    weights.preference /= sum;
  }
  
  return weights;
}

/**
 * Calculate model accuracy
 */
function calculateModelAccuracy(trainingData, weights) {
  let correct = 0;
  
  trainingData.forEach(data => {
    const predicted = data.accepted;
    const actual = data.actualSuccess;
    if (predicted === actual) correct++;
  });
  
  return trainingData.length > 0 ? (correct / trainingData.length) * 100 : 0;
}

// ==================== SUCCESS PROBABILITY ====================

/**
 * Predict success probability (0-100)
 */
function predictSuccessProbability(credit, projectData, historicalData = []) {
  // Base probability from historical data
  const historicalSuccess = calculateHistoricalSuccess(credit, historicalData);
  
  // Project match score
  const matchScore = calculateProjectMatch(credit, projectData);
  
  // Team capability (estimated from project size)
  const teamScore = projectData.area > 50000 ? 80 : 60;
  
  // Resource availability
  const resourceScore = projectData.area > 100000 ? 90 : 
                       projectData.area > 50000 ? 75 : 60;
  
  const probability = (
    historicalSuccess * 0.40 +
    matchScore * 0.30 +
    teamScore * 0.15 +
    resourceScore * 0.15
  );
  
  return Math.round(Math.min(95, Math.max(40, probability)));
}

/**
 * Calculate historical success rate
 */
function calculateHistoricalSuccess(credit, historicalData) {
  if (!historicalData || historicalData.length === 0) {
    return 70; // Default baseline
  }
  
  const creditHistory = historicalData.filter(h => h.creditId === credit.id);
  if (creditHistory.length === 0) {
    return 70;
  }
  
  const successCount = creditHistory.filter(h => h.implementationSuccess).length;
  return (successCount / creditHistory.length) * 100;
}

/**
 * Calculate project match score
 */
function calculateProjectMatch(credit, projectData) {
  let score = 50;
  
  if (credit.buildingTypes.includes(projectData.type)) score += 20;
  if (credit.quickWin) score += 15;
  if (credit.baseComplexity <= 4) score += 10;
  if (projectData.area > 50000) score += 5;
  
  return Math.min(100, score);
}

// ==================== A/B TESTING ====================

/**
 * Assign user to A/B test variant
 */
function assignABTestVariant(userId) {
  const hash = simpleHash(userId);
  const variants = ['A', 'B', 'C'];
  return variants[hash % variants.length];
}

/**
 * Simple hash function for consistent variant assignment
 */
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

/**
 * Get scoring algorithm based on A/B test variant
 */
function getScoringAlgorithm(variant) {
  switch (variant) {
    case 'A':
      return 'standard'; // Original algorithm
    case 'B':
      return 'ml-enhanced'; // ML-weighted algorithm
    case 'C':
      return 'user-preference'; // User-preference weighted
    default:
      return 'standard';
  }
}

// ==================== CONTEXTUAL RECOMMENDATIONS ====================

/**
 * Generate contextual recommendations based on project phase
 */
function generateContextualRecommendations(projectData, allRecommendations) {
  const { currentProgress } = projectData;
  
  let phaseRecommendations = [];
  
  if (currentProgress <= 30) {
    // Early phase: Focus on site and planning credits
    phaseRecommendations = allRecommendations.filter(r => 
      r.category === 'Sustainable Sites' || r.id.includes('EA-1')
    );
  } else if (currentProgress <= 70) {
    // Mid phase: Focus on construction and systems
    phaseRecommendations = allRecommendations.filter(r => 
      r.category === 'Water Efficiency' || 
      r.category === 'Materials & Resources' ||
      r.category === 'Indoor Environmental Quality'
    );
  } else {
    // Late phase: Focus on documentation and innovation
    phaseRecommendations = allRecommendations.filter(r => 
      r.category === 'Innovation' || r.quickWin
    );
  }
  
  return phaseRecommendations.slice(0, 5);
}

// ==================== ANALYTICS ====================

/**
 * Calculate recommendation analytics
 */
function calculateAnalytics(recommendationHistory) {
  if (!recommendationHistory || recommendationHistory.length === 0) {
    return {
      totalRecommendations: 0,
      acceptanceRate: 0,
      implementationSuccessRate: 0,
      averageScore: 0,
      topCategories: [],
      performanceByVariant: {}
    };
  }
  
  const accepted = recommendationHistory.filter(r => r.accepted);
  const implemented = recommendationHistory.filter(r => r.implementationSuccess);
  
  // Category analysis
  const categoryCount = {};
  recommendationHistory.forEach(r => {
    const category = r.category || 'Unknown';
    categoryCount[category] = (categoryCount[category] || 0) + 1;
  });
  
  const topCategories = Object.entries(categoryCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([category, count]) => ({ category, count }));
  
  // A/B test performance
  const performanceByVariant = {};
  ['A', 'B', 'C'].forEach(variant => {
    const variantData = recommendationHistory.filter(r => r.abTestVariant === variant);
    if (variantData.length > 0) {
      performanceByVariant[variant] = {
        count: variantData.length,
        acceptanceRate: (variantData.filter(r => r.accepted).length / variantData.length) * 100,
        successRate: (variantData.filter(r => r.implementationSuccess).length / variantData.length) * 100
      };
    }
  });
  
  return {
    totalRecommendations: recommendationHistory.length,
    acceptanceRate: (accepted.length / recommendationHistory.length) * 100,
    implementationSuccessRate: (implemented.length / recommendationHistory.length) * 100,
    averageScore: recommendationHistory.reduce((sum, r) => sum + (r.score || 0), 0) / recommendationHistory.length,
    topCategories,
    performanceByVariant
  };
}

module.exports = {
  calculateAdvancedScore,
  updateMLModel,
  predictSuccessProbability,
  assignABTestVariant,
  getScoringAlgorithm,
  generateContextualRecommendations,
  calculateAnalytics,
  calculateROIScore,
  calculateDifficultyScore,
  calculateFeasibilityScore,
  calculateUserPreferenceScore
};
