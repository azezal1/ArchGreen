import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectApi } from '../utils/api';
import { toast } from 'react-toastify';
import igbcCredits from '../data/igbcCredits';
import {
  Download, FileText, Trash2, Sparkles, ChevronDown, ChevronUp,
  CheckCircle2, Clock, XCircle, AlertCircle, Award, TrendingUp, Save
} from 'lucide-react';

function CircularProgress({ percentage, size = 120 }) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-gray-200 dark:text-gray-700"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#progressGradient)"
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-800 dark:text-white">{percentage}%</span>
        <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">Complete</span>
      </div>
    </div>
  );
}

function CreditCard({ credit, creditData, categoryId, onUpdate }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white';
      case 'In Progress':
        return 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white';
      case 'Not Started':
        return 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
      case 'N/A':
        return 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-400';
      default:
        return 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle2 size={18} />;
      case 'In Progress':
        return <Clock size={18} />;
      case 'Not Started':
        return <AlertCircle size={18} />;
      case 'N/A':
        return <XCircle size={18} />;
      default:
        return null;
    }
  };

  return (
    <div className="glass-strong rounded-2xl overflow-hidden hover-lift animate-fade-in-up">
      {/* Card Header */}
      <div
        className="p-5 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-bold rounded-lg">
                {credit.id.toUpperCase()}
              </span>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-lg flex items-center gap-1">
                <Award size={14} />
                {credit.points} {credit.points === 1 ? 'point' : 'points'}
              </span>
            </div>
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
              {credit.name}
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {credit.description}
            </p>
          </div>

          <div className="flex flex-col items-end gap-3">
            <select
              value={creditData.status}
              onChange={(e) => {
                e.stopPropagation();
                onUpdate(categoryId, credit.id, { status: e.target.value });
              }}
              onClick={(e) => e.stopPropagation()}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${getStatusColor(creditData.status)} border-0 cursor-pointer`}
            >
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="N/A">N/A</option>
            </select>

            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
              {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-5 pb-5 space-y-4 animate-slide-up">
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>

          {/* Requirements */}
          <div>
            <h5 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-primary-500" />
              Requirements
            </h5>
            <ul className="space-y-2">
              {credit.requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Documentation */}
          <div>
            <h5 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
              <FileText size={16} className="text-blue-500" />
              Required Documentation
            </h5>
            <ul className="space-y-2">
              {credit.documentation.map((doc, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <FileText size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Notes */}
          <div>
            <h5 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Notes</h5>
            <textarea
              value={creditData.notes || ''}
              onChange={(e) => onUpdate(categoryId, credit.id, { notes: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              placeholder="Add your notes here..."
              className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
              rows="3"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [activeCreditCategory, setActiveCreditCategory] = useState('sustainable-site');
  const [loading, setLoading] = useState(true);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const response = await projectApi.getById(id);
        const loadedProject = response.data;
        
        // Initialize credits if they don't exist
        if (!loadedProject.credits) {
          loadedProject.credits = {};
        }
        
        // Ensure all categories and credits exist
        Object.keys(igbcCredits).forEach(categoryId => {
          if (!loadedProject.credits[categoryId]) {
            loadedProject.credits[categoryId] = {};
          }
          
          // Ensure all credits in this category exist
          igbcCredits[categoryId].credits.forEach(credit => {
            if (!loadedProject.credits[categoryId][credit.id]) {
              loadedProject.credits[categoryId][credit.id] = {
                status: 'Not Started',
                notes: '',
                updatedAt: new Date().toISOString()
              };
            }
          });
        });

        setProject(loadedProject);
      } catch (err) {
        console.error('Error fetching project:', err);
        toast.error('Failed to load project');
        navigate('/projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id, navigate]);

  const updateCredit = async (categoryId, creditId, update) => {
    try {
      // Ensure the category exists
      if (!project.credits[categoryId]) {
        project.credits[categoryId] = {};
      }
      
      // Ensure the credit exists with default values
      const existingCredit = project.credits[categoryId][creditId] || {
        status: 'Not Started',
        notes: '',
        updatedAt: new Date().toISOString()
      };

      const updatedProject = {
        ...project,
        credits: {
          ...project.credits,
          [categoryId]: {
            ...project.credits[categoryId],
            [creditId]: {
              ...existingCredit,
              ...update,
              updatedAt: new Date().toISOString()
            }
          }
        }
      };

      const allCredits = Object.values(updatedProject.credits)
        .flatMap(category => Object.values(category));
      const completedCredits = allCredits
        .filter(credit => credit.status === 'Completed').length;
      updatedProject.progress = Math.round((completedCredits / allCredits.length) * 100);

      setProject(updatedProject);
      setHasUnsavedChanges(true);
      
      if (update.status === 'Completed') {
        toast.success('🎉 Credit completed!');
      }
    } catch (err) {
      console.error('Error updating credit:', err);
      toast.error('Failed to update credit');
    }
  };

  const saveProject = async () => {
    if (!hasUnsavedChanges) return;
    
    try {
      setIsSaving(true);
      await projectApi.update(project._id, project);
      setHasUnsavedChanges(false);
      setLastSaved(new Date());
      toast.success('✅ Project saved successfully!');
    } catch (err) {
      console.error('Error saving project:', err);
      toast.error('Failed to save project');
    } finally {
      setIsSaving(false);
    }
  };

  // Auto-save every 30 seconds if there are unsaved changes
  useEffect(() => {
    if (!hasUnsavedChanges) return;

    const autoSaveTimer = setTimeout(() => {
      saveProject();
    }, 30000); // 30 seconds

    return () => clearTimeout(autoSaveTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasUnsavedChanges, project]);

  // Warn before leaving with unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const deleteProject = async () => {
    if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      try {
        await projectApi.delete(project._id);
        toast.success('Project deleted successfully');
        navigate('/projects');
      } catch (err) {
        console.error('Error deleting project:', err);
        toast.error('Failed to delete project');
      }
    }
  };

  const generateReport = () => {
    const reportContent = `
# ${project.name} - Green Building Certification Report

## Project Overview
- Location: ${project.location}
- Building Type: ${project.type}
- Certification: ${project.certType} ${project.targetRating}
- Area: ${project.area} sq.ft
- Progress: ${project.progress}%

## Credit Summary
${Object.entries(project.credits).map(([categoryId, credits]) => {
  const category = igbcCredits[categoryId];
  if (!category) return '';
  return `
### ${category.name}
${Object.entries(credits).map(([creditId, credit]) => {
  const creditDetails = category.credits.find(c => c.id === creditId);
  if (!creditDetails) return '';
  return `- ${creditDetails.name} (${creditDetails.points} points): ${credit.status}
  ${credit.notes ? `  Notes: ${credit.notes}` : ''}`;
}).join('\n')}
`;
}).join('\n')}
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.toLowerCase().replace(/\s+/g, '-')}-report.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Report downloaded!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/20 to-blue-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="h-64 shimmer-bg rounded-3xl"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 shimmer-bg rounded-2xl"></div>
            ))}
          </div>
          <div className="h-96 shimmer-bg rounded-3xl"></div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/20 to-blue-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="glass-strong rounded-3xl p-12 text-center">
            <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Project Not Found</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">The project you're looking for doesn't exist or has been deleted.</p>
            <button
              onClick={() => navigate('/projects')}
              className="btn-primary"
            >
              Back to Projects
            </button>
          </div>
        </div>
      </div>
    );
  }

  const categoryStats = Object.entries(project.credits || {}).reduce((acc, [categoryId, credits]) => {
    if (!igbcCredits[categoryId]) return acc;
    const creditsArray = Object.values(credits);
    const completed = creditsArray.filter(c => c.status === 'Completed').length;
    const inProgress = creditsArray.filter(c => c.status === 'In Progress').length;
    const total = creditsArray.length;
    acc[categoryId] = { completed, inProgress, total, percentage: Math.round((completed / total) * 100) };
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/20 to-blue-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl animate-fade-in">
          <div className="absolute inset-0 gradient-green-blue-animated opacity-90"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
          
          <div className="relative z-10 p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="flex-1">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{project.name}</h1>
                <div className="flex flex-wrap items-center gap-4 text-white/90">
                  <span className="flex items-center gap-2">
                    📍 {project.location}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-2">
                    🏢 {project.type}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-2">
                    📐 {project.area} sq.ft
                  </span>
                </div>
                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl">
                  <Award className="text-white" size={20} />
                  <span className="text-white font-semibold">{project.certType} {project.targetRating}</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4">
                <CircularProgress percentage={project.progress} size={140} />
                <button
                  onClick={() => navigate(`/projects/${id}/recommendations`)}
                  className="group flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all animate-pulse-slow"
                >
                  <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
                  AI Recommendations
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <button
            onClick={saveProject}
            disabled={!hasUnsavedChanges || isSaving}
            className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-xl border-2 transition-all ${
              hasUnsavedChanges
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-green-500 hover:scale-105 active:scale-95 shadow-lg shadow-green-500/30'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 border-gray-300 dark:border-gray-700 cursor-not-allowed'
            }`}
          >
            {isSaving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Saving...
              </>
            ) : (
              <>
                <CheckCircle2 size={18} />
                {hasUnsavedChanges ? 'Save Changes' : 'All Saved'}
              </>
            )}
          </button>
          
          {lastSaved && (
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Last saved: {new Date(lastSaved).toLocaleTimeString()}
            </span>
          )}
          
          {hasUnsavedChanges && (
            <span className="text-sm text-orange-600 dark:text-orange-400 font-medium">
              • Unsaved changes (auto-save in 30s)
            </span>
          )}
          
          <button
            onClick={generateReport}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold rounded-xl border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 hover:scale-105 active:scale-95 transition-all"
          >
            <Download size={18} />
            Generate Report
          </button>
          <button
            onClick={deleteProject}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-red-600 dark:text-red-400 font-semibold rounded-xl border-2 border-red-300 dark:border-red-600 hover:border-red-500 hover:scale-105 active:scale-95 transition-all"
          >
            <Trash2 size={18} />
            Delete Project
          </button>
        </div>

        {/* Tabbed Navigation */}
        <div className="glass-strong rounded-3xl overflow-hidden animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <div className="flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'credits', label: 'Credits', icon: Award },
              { id: 'timeline', label: 'Timeline', icon: Clock }
            ].map(tab => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-semibold whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'text-primary-600 dark:text-primary-400 border-b-4 border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                  }`}
                >
                  <TabIcon size={20} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-8">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {Object.entries(categoryStats).slice(0, 3).map(([categoryId, stats]) => {
                    const category = igbcCredits[categoryId];
                    if (!category) return null;
                    return (
                      <div key={categoryId} className="p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 rounded-2xl border-2 border-gray-200 dark:border-gray-600">
                        <h4 className="font-bold text-gray-800 dark:text-white mb-4">{category.name}</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Completed</span>
                            <span className="font-bold text-green-600">{stats.completed}/{stats.total}</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                            <div
                              className="h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500"
                              style={{ width: `${stats.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Credits Tab */}
            {activeTab === 'credits' && (
              <div className="space-y-6">
                {/* Category Selector */}
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {Object.entries(igbcCredits).map(([categoryId, category]) => {
                    if (!category) return null;
                    return (
                      <button
                        key={categoryId}
                        onClick={() => setActiveCreditCategory(categoryId)}
                        className={`px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                          activeCreditCategory === categoryId
                            ? 'bg-gradient-to-r from-primary-600 to-blue-600 text-white shadow-lg scale-105'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:scale-105'
                        }`}
                      >
                        {category.name}
                        <span className="ml-2 text-xs opacity-75">
                          ({categoryStats[categoryId]?.completed || 0}/{categoryStats[categoryId]?.total || 0})
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Credits List */}
                <div className="space-y-4">
                  {igbcCredits[activeCreditCategory]?.credits?.map((credit) => {
                    const creditData = project.credits?.[activeCreditCategory]?.[credit.id] || {
                      status: 'Not Started',
                      notes: ''
                    };
                    
                    return (
                      <CreditCard
                        key={credit.id}
                        credit={credit}
                        creditData={creditData}
                        categoryId={activeCreditCategory}
                        onUpdate={updateCredit}
                      />
                    );
                  }) || (
                    <div className="text-center py-12">
                      <p className="text-gray-600 dark:text-gray-400">No credits available for this category</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Timeline Tab */}
            {activeTab === 'timeline' && (
              <div className="text-center py-16 animate-fade-in">
                <Clock size={64} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Timeline Coming Soon</h3>
                <p className="text-gray-600 dark:text-gray-400">Track your project milestones and progress over time</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
