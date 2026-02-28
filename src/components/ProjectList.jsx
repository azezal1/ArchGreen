import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search, MapPin, Building, FileText, Eye, Edit, Trash2 } from 'lucide-react';
import { projectApi } from '../utils/api';
import { ProjectThumbnail } from './OptimizedImage';
import { getProjectThumbnail } from '../utils/imageUtils';

function CircularProgress({ percentage, size = 80 }) {
  const radius = (size - 8) / 2;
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
          strokeWidth="4"
          fill="none"
          className="text-gray-200 dark:text-gray-700"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#gradient)"
          strokeWidth="4"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-gray-800 dark:text-white">{percentage}%</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, onDelete }) {
  const [showActions, setShowActions] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Planning':
        return 'bg-gradient-to-r from-blue-500 to-indigo-500';
      case 'In Progress':
        return 'bg-gradient-to-r from-yellow-500 to-orange-500';
      case 'Certified':
        return 'bg-gradient-to-r from-green-500 to-emerald-500';
      case 'Review':
        return 'bg-gradient-to-r from-purple-500 to-pink-500';
      default:
        return 'bg-gray-500';
    }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (window.confirm(`Are you sure you want to delete "${project.name}"? This action cannot be undone.`)) {
      try {
        await projectApi.delete(project._id);
        onDelete(project._id);
      } catch (error) {
        console.error('Error deleting project:', error);
        alert('Failed to delete project. Please try again.');
      }
    }
  };

  return (
    <div
      className="group relative glass-strong rounded-3xl overflow-hidden hover-lift animate-fade-in-up"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Project Thumbnail */}
      {/* Project Thumbnail with Status Badge */}
      <div className="relative">
        <ProjectThumbnail
          src={project.thumbnail || getProjectThumbnail(project._id)}
          alt={`${project.name} thumbnail`}
          className="h-48"
          aspectRatio="16/9"
        />
        
        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <span className={`px-4 py-2 ${getStatusColor(project.status)} text-white text-sm font-bold rounded-xl shadow-lg`}>
            {project.status}
          </span>
        </div>

        {/* Quick Actions - Appear on Hover */}
        <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center gap-3 transition-all duration-300 ${
          showActions ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}>
          <Link
            to={`/projects/${project._id}`}
            className="p-3 bg-white/20 hover:bg-white/30 rounded-xl backdrop-blur-sm transition-all hover:scale-110"
            title="View Details"
          >
            <Eye size={20} className="text-white" />
          </Link>
          <button
            className="p-3 bg-white/20 hover:bg-white/30 rounded-xl backdrop-blur-sm transition-all hover:scale-110"
            title="Edit Project"
          >
            <Edit size={20} className="text-white" />
          </button>
          <button
            onClick={handleDelete}
            className="p-3 bg-red-500/80 hover:bg-red-500 rounded-xl backdrop-blur-sm transition-all hover:scale-110"
            title="Delete Project"
          >
            <Trash2 size={20} className="text-white" />
          </button>
        </div>
      </div>

      {/* Project Info */}
      <div className="p-6">
        <Link to={`/projects/${project._id}`}>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-1">
            {project.name}
          </h3>
        </Link>

        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <MapPin size={16} className="text-primary-500" />
            <span>{project.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Building size={16} className="text-blue-500" />
            <span>{project.type}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <FileText size={16} className="text-purple-500" />
            <span>{project.certType} • {project.targetRating}</span>
          </div>
        </div>

        {/* Progress Circle */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Completion</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">{project.progress}%</p>
          </div>
          <CircularProgress percentage={project.progress} size={80} />
        </div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="glass-strong rounded-3xl overflow-hidden animate-pulse">
      <div className="h-48 shimmer-bg"></div>
      <div className="p-6 space-y-4">
        <div className="h-6 shimmer-bg rounded w-3/4"></div>
        <div className="space-y-2">
          <div className="h-4 shimmer-bg rounded w-full"></div>
          <div className="h-4 shimmer-bg rounded w-5/6"></div>
          <div className="h-4 shimmer-bg rounded w-4/6"></div>
        </div>
        <div className="flex justify-between items-center">
          <div className="h-12 shimmer-bg rounded w-20"></div>
          <div className="h-20 w-20 shimmer-bg rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await projectApi.getAll();
        setProjects(response.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching projects:', err);
        setError('Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !filterType || project.certType === filterType;
    const matchesStatus = !filterStatus || project.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleProjectDelete = (projectId) => {
    setProjects(projects.filter(p => p._id !== projectId));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/20 to-blue-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-fade-in">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Your Projects</h2>
            <p className="text-gray-600 dark:text-gray-400">Manage and track your green building certifications</p>
          </div>
          <Link
            to="/projects/new"
            className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <PlusCircle size={20} />
            <span>New Project</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {/* Filters */}
        <div className="glass-strong rounded-2xl p-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="col-span-2 relative">
              <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            >
              <option value="">All Types</option>
              <option value="IGBC">IGBC</option>
              <option value="LEED">LEED India</option>
              <option value="GRIHA">GRIHA</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            >
              <option value="">All Status</option>
              <option value="Planning">Planning</option>
              <option value="In Progress">In Progress</option>
              <option value="Review">Review</option>
              <option value="Certified">Certified</option>
            </select>
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="glass-strong rounded-3xl p-12 text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full mb-6">
              <Building size={40} className="text-red-600 dark:text-red-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Failed to Load Projects</h3>
            <p className="text-gray-600 dark:text-gray-400">{error}</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="glass-strong rounded-3xl p-16 text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-full mb-6 animate-float">
              <Building size={48} className="text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">No Projects Found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
              {searchTerm || filterType || filterStatus
                ? 'Try adjusting your filters to find what you\'re looking for'
                : 'Start your green building journey by creating your first project'}
            </p>
            <Link
              to="/projects/new"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
            >
              <PlusCircle size={20} />
              Create Your First Project
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <div key={project._id} style={{ animationDelay: `${index * 50}ms` }}>
                <ProjectCard project={project} onDelete={handleProjectDelete} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectList;
