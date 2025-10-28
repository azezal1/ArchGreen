/**
 * AI-Powered Credit Recommendation Engine
 * Uses intelligent rule-based scoring to recommend optimal green building credits
 */

// Credit database with comprehensive metadata
const creditDatabase = {
  IGBC: [
    {
      id: 'SS-1',
      category: 'Sustainable Sites',
      name: 'Site Selection',
      description: 'Select appropriate site avoiding sensitive areas',
      points: 1,
      baseComplexity: 2,
      baseCost: 5000,
      baseTime: 15,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['Site assessment report', 'Location maps'],
      roi: 8.5,
      quickWin: false
    },
    {
      id: 'SS-2',
      category: 'Sustainable Sites',
      name: 'Construction Activity Pollution Prevention',
      description: 'Reduce pollution from construction activities',
      points: 1,
      baseComplexity: 3,
      baseCost: 15000,
      baseTime: 30,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['Erosion control plan', 'Site photos'],
      roi: 7.0,
      quickWin: false
    },
    {
      id: 'WE-1',
      category: 'Water Efficiency',
      name: 'Water Efficient Landscaping',
      description: 'Reduce outdoor water use by 50%',
      points: 2,
      baseComplexity: 4,
      baseCost: 50000,
      baseTime: 45,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality'],
      documentation: ['Landscape plan', 'Irrigation design', 'Water calculations'],
      roi: 9.2,
      quickWin: false
    },
    {
      id: 'WE-2',
      category: 'Water Efficiency',
      name: 'Innovative Wastewater Technologies',
      description: 'Reduce wastewater generation by 50%',
      points: 2,
      baseComplexity: 6,
      baseCost: 150000,
      baseTime: 60,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['STP design', 'Water balance calculations', 'Treatment system specs'],
      roi: 8.8,
      quickWin: false
    },
    {
      id: 'EA-1',
      category: 'Energy & Atmosphere',
      name: 'Optimize Energy Performance',
      description: 'Achieve 20% energy savings over baseline',
      points: 10,
      baseComplexity: 8,
      baseCost: 300000,
      baseTime: 90,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['Energy model', 'HVAC design', 'Lighting design', 'Performance data'],
      roi: 9.5,
      quickWin: false
    },
    {
      id: 'EA-2',
      category: 'Energy & Atmosphere',
      name: 'On-site Renewable Energy',
      description: 'Generate renewable energy on-site',
      points: 7,
      baseComplexity: 7,
      baseCost: 500000,
      baseTime: 75,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['Solar panel design', 'Energy generation calculations', 'Installation photos'],
      roi: 8.0,
      quickWin: false
    },
    {
      id: 'MR-1',
      category: 'Materials & Resources',
      name: 'Storage & Collection of Recyclables',
      description: 'Provide dedicated recycling area',
      points: 1,
      baseComplexity: 2,
      baseCost: 20000,
      baseTime: 20,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['Recycling area plan', 'Signage design'],
      roi: 9.0,
      quickWin: true
    },
    {
      id: 'MR-2',
      category: 'Materials & Resources',
      name: 'Construction Waste Management',
      description: 'Divert 50% of construction waste from landfill',
      points: 2,
      baseComplexity: 4,
      baseCost: 30000,
      baseTime: 60,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['Waste management plan', 'Waste tracking reports', 'Recycling receipts'],
      roi: 8.5,
      quickWin: false
    },
    {
      id: 'MR-3',
      category: 'Materials & Resources',
      name: 'Recycled Content Materials',
      description: 'Use materials with 20% recycled content',
      points: 2,
      baseComplexity: 5,
      baseCost: 80000,
      baseTime: 45,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['Material specifications', 'Manufacturer declarations', 'Cost calculations'],
      roi: 7.5,
      quickWin: false
    },
    {
      id: 'IEQ-1',
      category: 'Indoor Environmental Quality',
      name: 'Minimum IAQ Performance',
      description: 'Meet minimum indoor air quality standards',
      points: 1,
      baseComplexity: 3,
      baseCost: 40000,
      baseTime: 30,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['HVAC design', 'Ventilation calculations', 'IAQ testing'],
      roi: 8.8,
      quickWin: false
    },
    {
      id: 'IEQ-2',
      category: 'Indoor Environmental Quality',
      name: 'Low-Emitting Materials',
      description: 'Use low-VOC paints, adhesives, and sealants',
      points: 4,
      baseComplexity: 3,
      baseCost: 50000,
      baseTime: 25,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['Product specifications', 'VOC test reports', 'Material lists'],
      roi: 9.3,
      quickWin: true
    },
    {
      id: 'IEQ-3',
      category: 'Indoor Environmental Quality',
      name: 'Daylight and Views',
      description: 'Provide daylight and views for 75% of spaces',
      points: 2,
      baseComplexity: 6,
      baseCost: 100000,
      baseTime: 60,
      buildingTypes: ['Office', 'Institutional', 'Hospitality'],
      documentation: ['Daylight analysis', 'Window design', 'Space calculations'],
      roi: 8.2,
      quickWin: false
    },
    {
      id: 'IN-1',
      category: 'Innovation',
      name: 'Innovation in Design',
      description: 'Demonstrate innovative green building strategies',
      points: 5,
      baseComplexity: 7,
      baseCost: 100000,
      baseTime: 90,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['Innovation proposal', 'Performance data', 'Case study'],
      roi: 7.8,
      quickWin: false
    },
    {
      id: 'IN-2',
      category: 'Innovation',
      name: 'LEED Accredited Professional',
      description: 'Have LEED AP on project team',
      points: 1,
      baseComplexity: 1,
      baseCost: 5000,
      baseTime: 1,
      buildingTypes: ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'],
      documentation: ['LEED AP certificate', 'Team roster'],
      roi: 10.0,
      quickWin: true
    }
  ]
};

// Location-based modifiers (climate zones in India)
const locationModifiers = {
  'Mumbai': { energySavings: 1.1, waterSavings: 1.3, solarPotential: 1.2 },
  'Delhi': { energySavings: 1.2, waterSavings: 1.1, solarPotential: 1.3 },
  'Bangalore': { energySavings: 1.0, waterSavings: 1.2, solarPotential: 1.4 },
  'Hyderabad': { energySavings: 1.1, waterSavings: 1.2, solarPotential: 1.4 },
  'Chennai': { energySavings: 1.2, waterSavings: 1.3, solarPotential: 1.3 },
  'Kolkata': { energySavings: 1.1, waterSavings: 1.2, solarPotential: 1.1 },
  'Pune': { energySavings: 1.0, waterSavings: 1.2, solarPotential: 1.3 },
  'Ahmedabad': { energySavings: 1.2, waterSavings: 1.4, solarPotential: 1.4 },
  'default': { energySavings: 1.0, waterSavings: 1.0, solarPotential: 1.0 }
};

// Building type complexity modifiers
const buildingTypeModifiers = {
  'Office': { complexity: 1.0, cost: 1.0 },
  'Residential': { complexity: 0.9, cost: 0.9 },
  'Mixed-Use': { complexity: 1.2, cost: 1.1 },
  'Institutional': { complexity: 1.1, cost: 1.0 },
  'Hospitality': { complexity: 1.3, cost: 1.2 },
  'Retail': { complexity: 1.1, cost: 1.0 }
};

/**
 * Calculate intelligent credit score based on multiple factors
 */
function calculateCreditScore(credit, projectData) {
  const { type, area, location, targetRating, certType } = projectData;
  
  // Get modifiers
  const locMod = locationModifiers[location] || locationModifiers.default;
  const typeMod = buildingTypeModifiers[type] || { complexity: 1.0, cost: 1.0 };
  
  // 1. Building Type Match Score (0-10)
  const typeMatchScore = credit.buildingTypes.includes(type) ? 10 : 3;
  
  // 2. Complexity Score (inverse - lower is better) (0-10)
  const adjustedComplexity = credit.baseComplexity * typeMod.complexity;
  const complexityScore = Math.max(0, 10 - adjustedComplexity);
  
  // 3. Cost Efficiency Score (0-10)
  const adjustedCost = credit.baseCost * typeMod.cost;
  const costPerPoint = adjustedCost / credit.points;
  const costScore = Math.max(0, 10 - (costPerPoint / 50000)); // Normalize
  
  // 4. Time Efficiency Score (0-10)
  const timeScore = Math.max(0, 10 - (credit.baseTime / 10));
  
  // 5. ROI Score (0-10)
  const roiScore = credit.roi;
  
  // 6. Location Advantage Score (0-10)
  let locationScore = 5; // Base score
  if (credit.category === 'Energy & Atmosphere') {
    locationScore = locMod.energySavings * 5;
  } else if (credit.category === 'Water Efficiency') {
    locationScore = locMod.waterSavings * 5;
  } else if (credit.id.includes('EA-2')) { // Solar
    locationScore = locMod.solarPotential * 5;
  }
  
  // 7. Quick Win Bonus
  const quickWinBonus = credit.quickWin ? 15 : 0;
  
  // 8. Points Value Score
  const pointsScore = Math.min(10, credit.points * 1.5);
  
  // Weighted total score
  const totalScore = (
    typeMatchScore * 0.20 +
    complexityScore * 0.15 +
    costScore * 0.15 +
    timeScore * 0.10 +
    roiScore * 0.20 +
    locationScore * 0.10 +
    pointsScore * 0.10 +
    quickWinBonus
  );
  
  return {
    totalScore: Math.round(totalScore * 10) / 10,
    breakdown: {
      typeMatch: Math.round(typeMatchScore * 10) / 10,
      complexity: Math.round(complexityScore * 10) / 10,
      cost: Math.round(costScore * 10) / 10,
      time: Math.round(timeScore * 10) / 10,
      roi: Math.round(roiScore * 10) / 10,
      location: Math.round(locationScore * 10) / 10,
      points: Math.round(pointsScore * 10) / 10
    }
  };
}

/**
 * Calculate success probability based on historical data and project match
 */
function calculateSuccessProbability(credit, projectData) {
  const { type, area } = projectData;
  
  let baseProbability = 70; // Base 70%
  
  // Building type match increases probability
  if (credit.buildingTypes.includes(type)) {
    baseProbability += 15;
  }
  
  // Complexity affects probability
  baseProbability -= credit.baseComplexity * 2;
  
  // Quick wins have higher probability
  if (credit.quickWin) {
    baseProbability += 10;
  }
  
  // Area considerations (larger buildings have more resources)
  if (area > 100000) {
    baseProbability += 5;
  }
  
  return Math.min(95, Math.max(40, baseProbability));
}

/**
 * Generate explanation for why credit is recommended
 */
function generateExplanation(credit, projectData, score) {
  const reasons = [];
  
  if (credit.quickWin) {
    reasons.push('✨ Quick win - achievable in under 1 month');
  }
  
  if (score.breakdown.typeMatch >= 8) {
    reasons.push(`🏢 Perfect match for ${projectData.type} buildings`);
  }
  
  if (credit.roi >= 9.0) {
    reasons.push('💰 Excellent ROI - high points for low investment');
  }
  
  if (score.breakdown.complexity >= 7) {
    reasons.push('📋 Low documentation complexity');
  }
  
  if (credit.points >= 5) {
    reasons.push(`⭐ High value - ${credit.points} points available`);
  }
  
  if (score.breakdown.location >= 7) {
    reasons.push(`🌍 ${projectData.location} climate is ideal for this credit`);
  }
  
  if (reasons.length === 0) {
    reasons.push('✓ Solid choice for your certification goals');
  }
  
  return reasons;
}

/**
 * Categorize credit by difficulty
 */
function categorizeDifficulty(credit, projectData) {
  const typeMod = buildingTypeModifiers[projectData.type] || { complexity: 1.0 };
  const adjustedComplexity = credit.baseComplexity * typeMod.complexity;
  
  if (credit.quickWin || adjustedComplexity <= 3) {
    return 'Easy Win';
  } else if (adjustedComplexity <= 6) {
    return 'Medium Effort';
  } else {
    return 'High Impact';
  }
}

/**
 * Main recommendation engine
 */
function generateRecommendations(projectData) {
  const { certType } = projectData;
  const credits = creditDatabase[certType] || creditDatabase.IGBC;
  
  // Score all credits
  const scoredCredits = credits.map(credit => {
    const score = calculateCreditScore(credit, projectData);
    const successProbability = calculateSuccessProbability(credit, projectData);
    const difficulty = categorizeDifficulty(credit, projectData);
    const explanations = generateExplanation(credit, projectData, score);
    
    const typeMod = buildingTypeModifiers[projectData.type] || { complexity: 1.0, cost: 1.0 };
    
    return {
      ...credit,
      score: score.totalScore,
      scoreBreakdown: score.breakdown,
      successProbability,
      difficulty,
      explanations,
      estimatedCost: Math.round(credit.baseCost * typeMod.cost),
      estimatedTime: Math.round(credit.baseTime),
      implementationSteps: generateImplementationSteps(credit)
    };
  });
  
  // Sort by score (descending)
  scoredCredits.sort((a, b) => b.score - a.score);
  
  // Categorize recommendations
  const quickWins = scoredCredits.filter(c => c.quickWin).slice(0, 3);
  const topRecommendations = scoredCredits.slice(0, 5);
  const byCategory = groupByCategory(scoredCredits);
  const byDifficulty = groupByDifficulty(scoredCredits);
  
  return {
    topRecommendations,
    quickWins,
    byCategory,
    byDifficulty,
    totalCreditsAnalyzed: credits.length,
    averageScore: Math.round((scoredCredits.reduce((sum, c) => sum + c.score, 0) / scoredCredits.length) * 10) / 10
  };
}

/**
 * Generate implementation steps for a credit
 */
function generateImplementationSteps(credit) {
  const steps = [
    'Review credit requirements and documentation',
    'Assess current project status and gaps',
    'Develop implementation strategy',
    'Execute required changes or installations'
  ];
  
  if (credit.documentation.length > 0) {
    steps.push(`Prepare documentation: ${credit.documentation.join(', ')}`);
  }
  
  steps.push('Submit for review and verification');
  
  return steps;
}

/**
 * Group credits by category
 */
function groupByCategory(credits) {
  const grouped = {};
  credits.forEach(credit => {
    if (!grouped[credit.category]) {
      grouped[credit.category] = [];
    }
    grouped[credit.category].push(credit);
  });
  return grouped;
}

/**
 * Group credits by difficulty
 */
function groupByDifficulty(credits) {
  const grouped = {
    'Easy Win': [],
    'Medium Effort': [],
    'High Impact': []
  };
  
  credits.forEach(credit => {
    if (grouped[credit.difficulty]) {
      grouped[credit.difficulty].push(credit);
    }
  });
  
  return grouped;
}

module.exports = {
  generateRecommendations,
  creditDatabase
};
