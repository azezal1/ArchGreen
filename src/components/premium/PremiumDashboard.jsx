import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { projectApi } from '../../utils/api';
import {
  TrendingUp, Leaf, Zap, Droplets, Wind, Award,
  ArrowRight, Plus, Sparkles, Target, BarChart3
} from 'lucide-react';

const PremiumDashboard = () => {
  const navigate = useNavigate();
  const [carbonSaved, setCarbonSaved] = useState(0);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch real projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await projectApi.getAll();
        setProjects(response.data || []);
      } catch (error) {
        console.error('Error fetching projects:', error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Animated counter effect
  useEffect(() => {
    const target = 2847;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCarbonSaved(target);
        clearInterval(timer);
      } else {
        setCarbonSaved(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  // Calculate real stats from projects
  const activeProjectsCount = projects.filter(p => 
    p.status === 'In Progress' || p.status === 'Planning'
  ).length;

  const stats = [
    {
      label: 'Active Projects',
      value: activeProjectsCount.toString(),
      change: projects.length > 0 ? `${projects.length} total` : '0',
      trend: 'up',
      icon: Target,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'from-emerald-500/10 to-emerald-600/10',
    },
    {
      label: 'Carbon Saved',
      value: `${carbonSaved.toLocaleString()} kg`,
      change: '+12%',
      trend: 'up',
      icon: Leaf,
      color: 'from-forest-500 to-forest-600',
      bgColor: 'from-forest-500/10 to-forest-600/10',
    },
    {
      label: 'Energy Efficiency',
      value: '87%',
      change: '+5%',
      trend: 'up',
      icon: Zap,
      color: 'from-solar-500 to-solar-600',
      bgColor: 'from-solar-500/10 to-solar-600/10',
    },
    {
      label: 'Water Conservation',
      value: '2.4M L',
      change: '+8%',
      trend: 'up',
      icon: Droplets,
      color: 'from-ocean-500/10 to-ocean-600/10',
    },
  ];

  // Use real projects (take first 3)
  const recentProjects = projects.slice(0, 3).map(project => ({
    id: project._id,
    name: project.name,
    location: project.location,
    status: project.status,
    progress: project.progress || 0,
    certification: `${project.certType} ${project.targetRating}`,
    impact: project.targetRating?.includes('Platinum') ? 'Very High' : 'High',
  }));

  const quickActions = [
    { label: 'New Project', icon: Plus, action: () => navigate('/projects/new'), color: 'emerald' },
    { label: 'AI Insights', icon: Sparkles, action: () => navigate('/ai-insights'), color: 'ocean' },
    { label: 'Analytics', icon: BarChart3, action: () => navigate('/analytics'), color: 'solar' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress': return 'bg-ocean-100 dark:bg-ocean-900/30 text-ocean-700 dark:text-ocean-300 border-ocean-200 dark:border-ocean-800';
      case 'Planning': return 'bg-solar-100 dark:bg-solar-900/30 text-solar-700 dark:text-solar-300 border-solar-200 dark:border-solar-800';
      case 'Completed': return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      default: return 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300';
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 gradient-mesh-dark opacity-50" />
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(16, 185, 129, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(14, 165, 233, 0.1) 0%, transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Wind className="w-8 h-8 text-emerald-500" />
            </motion.div>
            <div>
              <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-50">
                Mission Control
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400 mt-1">
                Sustainable Architecture Intelligence Platform
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card-premium p-6 hover:shadow-elevation-4 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.bgColor} group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-6 h-6 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent' }} />
                </div>
                <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-sm font-semibold">
                  <TrendingUp className="w-4 h-4" />
                  {stat.change}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-neutral-900 dark:text-neutral-50">
                  {stat.value}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4"
        >
          {quickActions.map((action, index) => (
            <motion.button
              key={action.label}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={action.action}
              className={`flex-1 glass-card p-6 hover:shadow-elevation-3 transition-all group`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-${action.color}-100 dark:bg-${action.color}-900/30 group-hover:scale-110 transition-transform`}>
                  <action.icon className={`w-6 h-6 text-${action.color}-600 dark:text-${action.color}-400`} />
                </div>
                <span className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                  {action.label}
                </span>
                <ArrowRight className="w-5 h-5 text-neutral-400 ml-auto group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Recent Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
              Active Projects
            </h2>
            <button
              onClick={() => navigate('/projects')}
              className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium flex items-center gap-2 group"
            >
              View all
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid gap-4">
            {loading ? (
              // Loading skeleton
              [1, 2, 3].map((i) => (
                <div key={i} className="card-premium p-6 animate-pulse">
                  <div className="h-6 bg-neutral-200 dark:bg-neutral-700 rounded w-1/3 mb-4"></div>
                  <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-1/2 mb-4"></div>
                  <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded w-full"></div>
                </div>
              ))
            ) : recentProjects.length === 0 ? (
              // Empty state
              <div className="card-premium p-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/30 dark:to-emerald-800/30 rounded-2xl mb-4">
                  <Target className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
                  No Active Projects
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                  Start your sustainability journey by creating your first project
                </p>
                <button
                  onClick={() => navigate('/projects/new')}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Create Project
                </button>
              </div>
            ) : (
              // Projects list
              recentProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  onClick={() => navigate(`/projects/${project.id}`)}
                  className="card-premium p-6 hover:shadow-elevation-4 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {project.name}
                        </h3>
                        <span className={`badge ${getStatusColor(project.status)}`}>
                          {project.status}
                        </span>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                        {project.location}
                      </p>
                      
                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-neutral-600 dark:text-neutral-400">Progress</span>
                          <span className="font-semibold text-neutral-900 dark:text-neutral-50">{project.progress}%</span>
                        </div>
                        <div className="progress-bar">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${project.progress}%` }}
                            transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                            className="progress-fill"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 ml-8">
                      <div className="text-right">
                        <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                          <Award className="w-4 h-4" />
                          Certification
                        </div>
                        <div className="font-semibold text-neutral-900 dark:text-neutral-50">
                          {project.certification}
                        </div>
                      </div>
                      <ArrowRight className="w-6 h-6 text-neutral-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PremiumDashboard;
