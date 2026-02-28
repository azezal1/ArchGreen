import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home, FolderKanban, Plus, BarChart3, Settings,
  Lightbulb, ChevronLeft, Leaf, Sparkles
} from 'lucide-react';

const PremiumSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard', badge: null },
    { path: '/projects', icon: FolderKanban, label: 'Projects', badge: null },
    { path: '/projects/new', icon: Plus, label: 'New Project', badge: 'New' },
    { path: '/ai-insights', icon: Lightbulb, label: 'AI Insights', badge: 'AI' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics', badge: null },
  ];

  const bottomNavItems = [
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? '80px' : '280px' }}
      className="relative h-screen glass-strong border-r border-neutral-200 dark:border-neutral-800 flex flex-col"
    >
      {/* Logo Section */}
      <div className="p-6 flex items-center justify-between">
        <motion.div
          initial={false}
          animate={{ opacity: isCollapsed ? 0 : 1 }}
          className="flex items-center gap-3"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-ocean-500 flex items-center justify-center shadow-glow-emerald">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-solar-400 rounded-full border-2 border-white dark:border-neutral-900 animate-pulse-glow" />
          </div>
          {!isCollapsed && (
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-ocean-600 bg-clip-text text-transparent">
                ArchGreen
              </h1>
              <p className="text-xs text-neutral-500">Climate Intelligence</p>
            </div>
          )}
        </motion.div>
        
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
        >
          <motion.div
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronLeft className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
          </motion.div>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-elevation-2'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'group-hover:scale-110 transition-transform'}`} />
                {!isCollapsed && (
                  <span className="flex-1 font-medium">{item.label}</span>
                )}
                {!isCollapsed && item.badge && (
                  <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Carbon Impact Widget */}
      {!isCollapsed && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-3 mb-4 p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-ocean-500/10 border border-emerald-200 dark:border-emerald-800/50"
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
              Carbon Saved
            </span>
          </div>
          <div className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-ocean-600 bg-clip-text text-transparent">
            2,847 kg
          </div>
          <div className="text-xs text-neutral-500 mt-1">
            +12% from last month
          </div>
        </motion.div>
      )}

      {/* Bottom Navigation */}
      <div className="p-3 border-t border-neutral-200 dark:border-neutral-800">
        {bottomNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {!isCollapsed && <span className="font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </div>
    </motion.aside>
  );
};

export default PremiumSidebar;
