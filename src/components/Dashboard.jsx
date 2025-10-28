import { useState, useEffect } from 'react';
import { Building2, Clock, CheckCircle2, Activity, TrendingUp, Leaf, Award } from 'lucide-react';
import { projectApi } from '../utils/api';
import { Link } from 'react-router-dom';

function AnimatedStatCard({ icon: Icon, title, value, bgGradient, delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`glass-strong rounded-2xl p-6 hover-lift group cursor-pointer overflow-hidden relative
        ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`absolute inset-0 ${bgGradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
      <div className="relative z-10 flex items-center gap-4">
        <div className={`p-4 ${bgGradient} rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={28} className="text-white" />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</h3>
          <p className="text-3xl font-bold text-gray-800 dark:text-white mt-1">{value}</p>
        </div>
      </div>
    </div>
  );
}

function SkeletonLoader() {
  return (
    <div className="space-y-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex items-center gap-4 p-4 rounded-xl shimmer-bg h-20"></div>
      ))}
    </div>
  );
}

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    inProgress: 0,
    completed: 0,
    avgProgress: 0
  });

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await projectApi.getAll();
        const loadedProjects = response.data;
        setProjects(loadedProjects);

        const avgProgress = loadedProjects.length > 0
          ? Math.round(loadedProjects.reduce((acc, p) => acc + p.progress, 0) / loadedProjects.length)
          : 0;

        setStats({
          total: loadedProjects.length,
          inProgress: loadedProjects.filter(p => p.status === 'In Progress').length,
          completed: loadedProjects.filter(p => p.status === 'Certified').length,
          avgProgress
        });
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/30 to-blue-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Hero Section with Animated Gradient */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-green-blue-animated opacity-90"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="relative z-10 px-6 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4 mb-6 animate-fade-in">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
                <Leaf size={40} className="text-white" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                  Welcome to ArchGreen
                </h1>
                <p className="text-white/90 text-lg">
                  Building a sustainable future, one project at a time
                </p>
              </div>
            </div>

            {/* Glassmorphism Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              <div className="glass rounded-2xl p-6 hover-lift group animate-fade-in-up">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                    <Building2 size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white/80">Buildings Tracked</h3>
                    <p className="text-4xl font-bold text-white mt-1">10,000+</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 hover-lift group animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                    <TrendingUp size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white/80">CO₂ Saved</h3>
                    <p className="text-4xl font-bold text-white mt-1">3.75M</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 hover-lift group animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                    <Award size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white/80">Certifications</h3>
                    <p className="text-4xl font-bold text-white mt-1">2,500+</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 hover-lift group animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                    <Activity size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white/80">Energy Saved</h3>
                    <p className="text-4xl font-bold text-white mt-1">45 GWh</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Your Projects Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatedStatCard
            icon={Building2}
            title="Your Projects"
            value={stats.total}
            bgGradient="bg-gradient-to-br from-primary-500 to-primary-600"
            delay={0}
          />
          <AnimatedStatCard
            icon={Clock}
            title="In Progress"
            value={stats.inProgress}
            bgGradient="bg-gradient-to-br from-blue-500 to-blue-600"
            delay={100}
          />
          <AnimatedStatCard
            icon={CheckCircle2}
            title="Completed"
            value={stats.completed}
            bgGradient="bg-gradient-to-br from-green-500 to-green-600"
            delay={200}
          />
          <AnimatedStatCard
            icon={Activity}
            title="Avg. Progress"
            value={`${stats.avgProgress}%`}
            bgGradient="bg-gradient-to-br from-purple-500 to-purple-600"
            delay={300}
          />
        </div>

        {/* Recent Projects */}
        <div className="glass-strong rounded-3xl p-8 shadow-lift animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Recent Projects</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Track your green building certifications</p>
            </div>
            <Link
              to="/projects/new"
              className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <span>Create New Project</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          {loading ? (
            <SkeletonLoader />
          ) : error ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full mb-4">
                <Activity size={32} className="text-red-600 dark:text-red-400" />
              </div>
              <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-full mb-6 animate-float">
                <Building2 size={40} className="text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No projects yet</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Start your green building journey today</p>
              <Link
                to="/projects/new"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
              >
                Create Your First Project
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {projects.slice(0, 5).map((project, index) => (
                <Link
                  key={project._id}
                  to={`/projects/${project._id}`}
                  className="block group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center gap-6 p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors truncate">
                        {project.name}
                      </h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                        <span>📍 {project.location}</span>
                        <span>•</span>
                        <span>🏢 {project.type}</span>
                        <span>•</span>
                        <span>📜 {project.certType} • {project.targetRating}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="w-32">
                        <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-2">
                          <span>Progress</span>
                          <span className="font-semibold">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-blue-500 transition-all duration-500"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <span className={`px-4 py-2 text-sm font-semibold rounded-xl whitespace-nowrap ${
                        project.status === 'Certified'
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                          : project.status === 'In Progress'
                          ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
                          : project.status === 'Review'
                          ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
