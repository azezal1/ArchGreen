const mongoose = require('mongoose');

const creditSchema = new mongoose.Schema({
  creditId: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Not Started', 'In Progress', 'Completed', 'N/A'],
    default: 'Not Started'
  },
  notes: String,
  attachments: [{
    fileName: String,
    fileUrl: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    uploadedAt: Date
  }],
  comments: [{
    text: String,
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  costEstimates: {
    materials: Number,
    labor: Number,
    equipment: Number,
    notes: String
  },
  timeline: {
    plannedStart: Date,
    plannedEnd: Date,
    actualStart: Date,
    actualEnd: Date,
    status: String
  }
});

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true
  },
  area: {
    type: Number,
    required: true
  },
  certType: {
    type: String,
    enum: ['IGBC', 'LEED', 'GRIHA'],
    required: true
  },
  targetRating: {
    type: String,
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  team: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: {
      type: String,
      enum: ['owner', 'admin', 'editor', 'viewer']
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  progress: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Planning', 'In Progress', 'Review', 'Certified'],
    default: 'Planning'
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  timeline: {
    phases: [{
      name: String,
      startDate: Date,
      endDate: Date,
      completion: Number,
      dependencies: [String]
    }]
  },
  credits: {
    type: Map,
    of: [creditSchema]
  },
  totalCost: {
    estimated: Number,
    actual: Number,
    breakdown: {
      certification: Number,
      construction: Number,
      materials: Number,
      labor: Number,
      other: Number
    }
  },
  documents: [{
    category: String,
    files: [{
      fileName: String,
      fileUrl: String,
      fileType: String,
      uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      uploadedAt: Date
    }]
  }],
  activityLog: [{
    action: String,
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    details: mongoose.Schema.Types.Mixed
  }]
}, {
  timestamps: true
});

// Middleware to update progress when credits change
projectSchema.pre('save', function(next) {
  if (this.isModified('credits')) {
    let completed = 0;
    let total = 0;
    
    if (this.credits && this.credits.size > 0) {
      this.credits.forEach((categoryCredits, category) => {
        if (Array.isArray(categoryCredits)) {
          categoryCredits.forEach(credit => {
            if (credit && credit.status === 'Completed') {
              completed++;
            }
            total++;
          });
        }
      });
    }

    this.progress = total > 0 ? Math.round((completed / total) * 100) : 0;
  }
  next();
});

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;