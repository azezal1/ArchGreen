const igbcCredits = {
  "sustainable-site": {
    name: "Sustainable Site Planning",
    maxPoints: 10,
    credits: [
      {
        id: "ss1",
        name: "Site Selection",
        points: 1,
        description: "Select appropriate site to minimize environmental impact",
        requirements: [
          "Avoid prime agricultural land",
          "Avoid floodplains",
          "Avoid habitat of endangered species",
          "Maintain natural topography"
        ],
        documentation: [
          "Site survey report",
          "Environmental impact assessment",
          "Land use classification certificate"
        ]
      },
      {
        id: "ss2",
        name: "Natural Topography",
        points: 2,
        description: "Preserve natural topography and reduce earthwork",
        requirements: [
          "Minimize cut and fill",
          "Preserve existing slope features",
          "Maintain natural drainage patterns"
        ],
        documentation: [
          "Site contour plans",
          "Cut and fill calculations",
          "Earthwork minimization strategy"
        ]
      },
      {
        id: "ss3",
        name: "Heat Island Effect",
        points: 2,
        description: "Reduce heat island effect through design measures",
        requirements: [
          "Use high SRI materials for roof",
          "Provide shade for hardscape",
          "Use open grid pavers for non-roof areas"
        ],
        documentation: [
          "Material specifications",
          "Roof and hardscape plans",
          "SRI value calculations"
        ]
      }
    ]
  },
  "water-conservation": {
    name: "Water Conservation",
    maxPoints: 12,
    credits: [
      {
        id: "wc1",
        name: "Water Efficient Landscaping",
        points: 2,
        description: "Reduce potable water consumption for irrigation",
        requirements: [
          "Use native/adaptive plants",
          "Install efficient irrigation systems",
          "Use captured rainwater for irrigation",
          "Implement drip irrigation"
        ],
        documentation: [
          "Landscape plan",
          "Plant species list",
          "Irrigation system specifications",
          "Water consumption calculations"
        ]
      },
      {
        id: "wc2",
        name: "Rainwater Harvesting",
        points: 3,
        description: "Implement rainwater harvesting systems",
        requirements: [
          "Design collection systems",
          "Provide storage tanks",
          "Install filtration systems",
          "Plan for reuse"
        ],
        documentation: [
          "Rainwater harvesting system design",
          "Storage calculations",
          "Water quality test reports"
        ]
      },
      {
        id: "wc3",
        name: "Water Efficient Fixtures",
        points: 2,
        description: "Install water efficient plumbing fixtures",
        requirements: [
          "Use low-flow fixtures",
          "Install dual-flush toilets",
          "Use sensor-based faucets"
        ],
        documentation: [
          "Fixture specifications",
          "Water consumption calculations",
          "Fixture schedule"
        ]
      }
    ]
  },
  "energy-efficiency": {
    name: "Energy Efficiency",
    maxPoints: 34,
    credits: [
      {
        id: "ee1",
        name: "Enhanced Energy Performance",
        points: 5,
        description: "Optimize energy performance beyond baseline",
        requirements: [
          "Conduct energy simulation",
          "Implement energy efficient systems",
          "Monitor energy consumption"
        ],
        documentation: [
          "Energy simulation report",
          "System specifications",
          "Energy monitoring plan"
        ]
      },
      {
        id: "ee2",
        name: "Renewable Energy",
        points: 4,
        description: "Generate renewable energy on-site",
        requirements: [
          "Install solar PV systems",
          "Calculate energy generation potential",
          "Plan for maintenance"
        ],
        documentation: [
          "Renewable energy system design",
          "Generation calculations",
          "Maintenance schedule"
        ]
      },
      {
        id: "ee3",
        name: "Building Envelope",
        points: 3,
        description: "Optimize building envelope performance",
        requirements: [
          "Use high-performance glazing",
          "Implement proper insulation",
          "Control air leakage"
        ],
        documentation: [
          "Envelope details",
          "Material specifications",
          "U-value calculations"
        ]
      }
    ]
  },
  "materials-resources": {
    name: "Building Materials & Resources",
    maxPoints: 10,
    credits: [
      {
        id: "mr1",
        name: "Local Materials",
        points: 2,
        description: "Use locally sourced materials",
        requirements: [
          "Source materials within 400km",
          "Document material origins",
          "Calculate percentage of local materials"
        ],
        documentation: [
          "Material source locations",
          "Transportation distances",
          "Cost calculations"
        ]
      },
      {
        id: "mr2",
        name: "Recycled Materials",
        points: 2,
        description: "Use materials with recycled content",
        requirements: [
          "Identify recycled materials",
          "Calculate recycled content percentage",
          "Maintain material quality"
        ],
        documentation: [
          "Material specifications",
          "Recycled content certificates",
          "Cost analysis"
        ]
      }
    ]
  },
  "indoor-quality": {
    name: "Indoor Environmental Quality",
    maxPoints: 10,
    credits: [
      {
        id: "ieq1",
        name: "Outdoor Air Delivery",
        points: 2,
        description: "Enhance indoor air quality through ventilation",
        requirements: [
          "Increase ventilation rates",
          "Monitor CO2 levels",
          "Install air quality sensors"
        ],
        documentation: [
          "Ventilation calculations",
          "Sensor specifications",
          "Monitoring plan"
        ]
      },
      {
        id: "ieq2",
        name: "Low-Emitting Materials",
        points: 2,
        description: "Use materials with low VOC content",
        requirements: [
          "Specify low-VOC paints",
          "Use low-emission adhesives",
          "Select proper sealants"
        ],
        documentation: [
          "Material data sheets",
          "VOC content certificates",
          "Product specifications"
        ]
      }
    ]
  },
  "innovation": {
    name: "Innovation",
    maxPoints: 4,
    credits: [
      {
        id: "in1",
        name: "Innovation in Design",
        points: 1,
        description: "Implement innovative sustainable strategies",
        requirements: [
          "Document innovation approach",
          "Quantify benefits",
          "Demonstrate replicability"
        ],
        documentation: [
          "Innovation description",
          "Performance metrics",
          "Case study"
        ]
      },
      {
        id: "in2",
        name: "IGBC Accredited Professional",
        points: 1,
        description: "Involve IGBC Accredited Professional",
        requirements: [
          "Engage AP from project start",
          "Regular consultation",
          "Documentation review"
        ],
        documentation: [
          "AP credentials",
          "Consultation records",
          "Project role description"
        ]
      }
    ]
  }
};

export default igbcCredits;