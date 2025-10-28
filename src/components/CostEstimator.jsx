import React, { useState } from 'react';

const calculateCosts = (area, buildingType, certType, targetRating) => {
  // Base rates (INR per sq.ft)
  const baseRates = {
    Office: { construction: 3000, materials: 1200, labor: 800 },
    Residential: { construction: 2500, materials: 1000, labor: 700 },
    'Mixed-Use': { construction: 3200, materials: 1300, labor: 850 },
    Institutional: { construction: 2800, materials: 1100, labor: 750 },
    Hospitality: { construction: 3500, materials: 1400, labor: 900 },
    Retail: { construction: 3000, materials: 1200, labor: 800 }
  };

  // Certification cost multipliers
  const certMultipliers = {
    IGBC: {
      Certified: 1.05,
      Silver: 1.10,
      Gold: 1.15,
      Platinum: 1.20
    },
    LEED: {
      Certified: 1.08,
      Silver: 1.12,
      Gold: 1.18,
      Platinum: 1.25
    },
    GRIHA: {
      '1-Star': 1.03,
      '2-Star': 1.06,
      '3-Star': 1.12,
      '4-Star': 1.18,
      '5-Star': 1.22
    }
  };

  // Certification fees (base + per sq.ft)
  const certificationFees = {
    IGBC: 100000 + (area * 2),
    LEED: 150000 + (area * 3),
    GRIHA: 80000 + (area * 1.5)
  };

  const baseRate = baseRates[buildingType];
  const multiplier = certMultipliers[certType][targetRating];

  const costs = {
    construction: baseRate.construction * area * multiplier,
    materials: baseRate.materials * area * multiplier,
    labor: baseRate.labor * area * multiplier,
    certification: certificationFees[certType],
    other: (baseRate.construction + baseRate.materials + baseRate.labor) * area * 0.05 // 5% contingency
  };

  costs.total = Object.values(costs).reduce((sum, cost) => sum + cost, 0);

  return costs;
};

function CostEstimator({ project, onUpdateCosts }) {
  const [customRates, setCustomRates] = useState({
    constructionRate: '',
    materialsRate: '',
    laborRate: ''
  });

  const baseCosts = calculateCosts(
    project.area,
    project.type,
    project.certType,
    project.targetRating
  );

  const [costs, setCosts] = useState(baseCosts);

  const updateCustomRates = (e) => {
    const { name, value } = e.target;
    setCustomRates(prev => ({
      ...prev,
      [name]: value
    }));

    // Recalculate with custom rates if provided
    const newCosts = { ...baseCosts };
    if (customRates.constructionRate) {
      newCosts.construction = project.area * parseFloat(customRates.constructionRate);
    }
    if (customRates.materialsRate) {
      newCosts.materials = project.area * parseFloat(customRates.materialsRate);
    }
    if (customRates.laborRate) {
      newCosts.labor = project.area * parseFloat(customRates.laborRate);
    }

    newCosts.total = Object.values(newCosts).reduce((sum, cost) => sum + cost, 0);
    setCosts(newCosts);
    onUpdateCosts(newCosts);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
        Cost Estimation
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Custom Rates Input */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800 dark:text-white">
            Custom Rates (per sq.ft)
          </h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Construction Rate
            </label>
            <input
              type="number"
              name="constructionRate"
              value={customRates.constructionRate}
              onChange={updateCustomRates}
              className="w-full p-2 border dark:border-gray-600 rounded-lg dark:bg-gray-700"
              placeholder="Enter custom rate"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Materials Rate
            </label>
            <input
              type="number"
              name="materialsRate"
              value={customRates.materialsRate}
              onChange={updateCustomRates}
              className="w-full p-2 border dark:border-gray-600 rounded-lg dark:bg-gray-700"
              placeholder="Enter custom rate"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Labor Rate
            </label>
            <input
              type="number"
              name="laborRate"
              value={customRates.laborRate}
              onChange={updateCustomRates}
              className="w-full p-2 border dark:border-gray-600 rounded-lg dark:bg-gray-700"
              placeholder="Enter custom rate"
            />
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800 dark:text-white">
            Cost Breakdown
          </h3>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Construction:</span>
              <span className="font-medium">{formatCurrency(costs.construction)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Materials:</span>
              <span className="font-medium">{formatCurrency(costs.materials)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Labor:</span>
              <span className="font-medium">{formatCurrency(costs.labor)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Certification:</span>
              <span className="font-medium">{formatCurrency(costs.certification)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Other:</span>
              <span className="font-medium">{formatCurrency(costs.other)}</span>
            </div>
            <div className="border-t dark:border-gray-700 pt-2 mt-2">
              <div className="flex justify-between">
                <span className="text-gray-800 dark:text-white font-medium">Total:</span>
                <span className="font-bold text-primary">
                  {formatCurrency(costs.total)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              * Estimates are based on current market rates and may vary.
              Customize rates for more accurate calculations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CostEstimator;