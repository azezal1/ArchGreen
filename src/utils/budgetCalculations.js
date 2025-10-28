/**
 * Budget Calculation Utilities
 * Cost estimation and budget planning logic
 */

// Cost estimates for different credit types (in INR)
export const CREDIT_COST_ESTIMATES = {
  // Sustainable Site Planning
  'ss-1': { material: 50000, labor: 30000, equipment: 20000, consultation: 15000 },
  'ss-2': { material: 100000, labor: 50000, equipment: 30000, consultation: 25000 },
  'ss-3': { material: 75000, labor: 40000, equipment: 25000, consultation: 20000 },
  'ss-4': { material: 150000, labor: 80000, equipment: 50000, consultation: 40000 },
  'ss-5': { material: 200000, labor: 100000, equipment: 60000, consultation: 50000 },
  
  // Water Efficiency
  'we-1': { material: 120000, labor: 60000, equipment: 40000, consultation: 30000 },
  'we-2': { material: 180000, labor: 90000, equipment: 60000, consultation: 45000 },
  'we-3': { material: 150000, labor: 75000, equipment: 50000, consultation: 35000 },
  'we-4': { material: 100000, labor: 50000, equipment: 30000, consultation: 25000 },
  
  // Energy Efficiency
  'ee-1': { material: 300000, labor: 150000, equipment: 100000, consultation: 75000 },
  'ee-2': { material: 500000, labor: 250000, equipment: 150000, consultation: 100000 },
  'ee-3': { material: 400000, labor: 200000, equipment: 120000, consultation: 80000 },
  'ee-4': { material: 250000, labor: 125000, equipment: 75000, consultation: 50000 },
  
  // Materials & Resources
  'mr-1': { material: 200000, labor: 100000, equipment: 50000, consultation: 40000 },
  'mr-2': { material: 150000, labor: 75000, equipment: 40000, consultation: 30000 },
  'mr-3': { material: 100000, labor: 50000, equipment: 30000, consultation: 25000 },
  
  // Indoor Environmental Quality
  'ieq-1': { material: 180000, labor: 90000, equipment: 60000, consultation: 45000 },
  'ieq-2': { material: 150000, labor: 75000, equipment: 50000, consultation: 35000 },
  'ieq-3': { material: 120000, labor: 60000, equipment: 40000, consultation: 30000 },
  
  // Innovation
  'in-1': { material: 100000, labor: 50000, equipment: 30000, consultation: 50000 },
  'in-2': { material: 150000, labor: 75000, equipment: 50000, consultation: 75000 },
  
  // Default for unknown credits
  default: { material: 100000, labor: 50000, equipment: 30000, consultation: 25000 }
};

/**
 * Get cost estimate for a credit
 */
export const getCreditCost = (creditId) => {
  return CREDIT_COST_ESTIMATES[creditId] || CREDIT_COST_ESTIMATES.default;
};

/**
 * Calculate total cost for a credit
 */
export const calculateCreditTotal = (creditId) => {
  const costs = getCreditCost(creditId);
  return costs.material + costs.labor + costs.equipment + costs.consultation;
};

/**
 * Calculate total project budget based on selected credits
 */
export const calculateProjectBudget = (credits) => {
  let total = 0;
  Object.entries(credits).forEach(([categoryId, categoryCredits]) => {
    Object.entries(categoryCredits).forEach(([creditId, credit]) => {
      if (credit.status === 'Completed' || credit.status === 'In Progress') {
        total += calculateCreditTotal(creditId);
      }
    });
  });
  return total;
};

/**
 * Filter credits that fit within budget
 */
export const filterCreditsByBudget = (allCredits, maxBudget, currentSpent = 0) => {
  const availableBudget = maxBudget - currentSpent;
  const affordableCredits = [];
  
  Object.entries(allCredits).forEach(([categoryId, category]) => {
    category.credits.forEach(credit => {
      const cost = calculateCreditTotal(credit.id);
      if (cost <= availableBudget) {
        affordableCredits.push({
          ...credit,
          categoryId,
          cost
        });
      }
    });
  });
  
  return affordableCredits.sort((a, b) => a.cost - b.cost);
};

/**
 * Calculate monthly cash flow projection
 */
export const calculateMonthlyCashFlow = (credits, projectDuration = 12) => {
  const monthlyData = Array(projectDuration).fill(0);
  
  Object.entries(credits).forEach(([categoryId, categoryCredits]) => {
    Object.entries(categoryCredits).forEach(([creditId, credit]) => {
      if (credit.status === 'Completed' || credit.status === 'In Progress') {
        const totalCost = calculateCreditTotal(creditId);
        // Distribute cost over 3 months (typical credit implementation time)
        const monthlyAmount = totalCost / 3;
        const startMonth = Math.floor(Math.random() * (projectDuration - 3));
        
        for (let i = 0; i < 3 && startMonth + i < projectDuration; i++) {
          monthlyData[startMonth + i] += monthlyAmount;
        }
      }
    });
  });
  
  return monthlyData.map((amount, index) => ({
    month: `Month ${index + 1}`,
    amount: Math.round(amount)
  }));
};

/**
 * Calculate cost breakdown by category
 */
export const calculateCostBreakdown = (credits) => {
  const breakdown = {
    material: 0,
    labor: 0,
    equipment: 0,
    consultation: 0
  };
  
  Object.entries(credits).forEach(([categoryId, categoryCredits]) => {
    Object.entries(categoryCredits).forEach(([creditId, credit]) => {
      if (credit.status === 'Completed' || credit.status === 'In Progress') {
        const costs = getCreditCost(creditId);
        breakdown.material += costs.material;
        breakdown.labor += costs.labor;
        breakdown.equipment += costs.equipment;
        breakdown.consultation += costs.consultation;
      }
    });
  });
  
  return breakdown;
};

/**
 * Calculate ROI from green building savings
 */
export const calculateGreenROI = (totalInvestment, projectArea, certType) => {
  // Average savings per sq.ft per year (INR)
  const savingsPerSqFt = {
    'IGBC': 150,
    'LEED India': 180,
    'GRIHA': 140
  };
  
  const annualSavings = projectArea * (savingsPerSqFt[certType] || 150);
  const paybackPeriod = totalInvestment / annualSavings;
  const fiveYearSavings = annualSavings * 5;
  const roi = ((fiveYearSavings - totalInvestment) / totalInvestment) * 100;
  
  return {
    annualSavings: Math.round(annualSavings),
    paybackPeriod: Math.round(paybackPeriod * 10) / 10,
    fiveYearSavings: Math.round(fiveYearSavings),
    roi: Math.round(roi * 10) / 10,
    tenYearSavings: Math.round(annualSavings * 10)
  };
};

/**
 * Calculate resource utilization
 */
export const calculateResourceUtilization = (credits, projectDuration = 12) => {
  let totalCredits = 0;
  Object.values(credits).forEach(categoryCredits => {
    Object.values(categoryCredits).forEach(credit => {
      if (credit.status === 'Completed' || credit.status === 'In Progress') {
        totalCredits++;
      }
    });
  });
  
  // Estimate team size based on credits
  const teamSize = Math.ceil(totalCredits / 3); // 1 person per 3 credits
  const peakLoad = Math.ceil(teamSize * 1.5); // Peak is 50% more
  const averageLoad = teamSize;
  
  // Monthly team allocation
  const monthlyTeam = Array(projectDuration).fill(0).map((_, index) => {
    const progress = (index + 1) / projectDuration;
    if (progress < 0.3) return Math.ceil(teamSize * 0.5); // Ramp up
    if (progress > 0.8) return Math.ceil(teamSize * 0.6); // Wind down
    return teamSize; // Peak
  });
  
  return {
    teamSize,
    peakLoad,
    averageLoad,
    monthlyTeam,
    totalCredits
  };
};

/**
 * Get vendor/supplier cost estimates
 */
export const getVendorEstimates = (creditId) => {
  const baseCost = getCreditCost(creditId);
  
  return {
    vendors: [
      {
        name: 'Premium Supplier',
        cost: Math.round(calculateCreditTotal(creditId) * 1.2),
        rating: 4.8,
        deliveryTime: '2-3 weeks'
      },
      {
        name: 'Standard Supplier',
        cost: calculateCreditTotal(creditId),
        rating: 4.5,
        deliveryTime: '3-4 weeks'
      },
      {
        name: 'Budget Supplier',
        cost: Math.round(calculateCreditTotal(creditId) * 0.8),
        rating: 4.0,
        deliveryTime: '4-6 weeks'
      }
    ],
    breakdown: baseCost
  };
};

/**
 * Format currency (INR)
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

/**
 * Check if budget is exceeded
 */
export const isBudgetExceeded = (spent, budget) => {
  return spent > budget;
};

/**
 * Get budget status
 */
export const getBudgetStatus = (spent, budget) => {
  const percentage = (spent / budget) * 100;
  
  if (percentage >= 100) return { status: 'exceeded', color: 'red', message: 'Budget exceeded!' };
  if (percentage >= 90) return { status: 'warning', color: 'orange', message: 'Approaching budget limit' };
  if (percentage >= 75) return { status: 'caution', color: 'yellow', message: 'Monitor spending' };
  return { status: 'good', color: 'green', message: 'Within budget' };
};
