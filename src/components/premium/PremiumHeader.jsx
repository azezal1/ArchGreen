import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Bell, Moon, Sun, Command,
  CheckCircle2, AlertCircle, Info, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const PremiumHeader = ({ onCommandPaletteOpen }) => {
  const { user, logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const notifications = [
    {
      id: 1,
      type: 'success',
      title: 'Project Approved',
      message: 'AMBIENCE Pune has been approved for IGBC certification',
      time: '5 min ago',
      unread: true,
    },
    {
      id: 2,
      type: 'info',
      title: 'New AI Recommendation',
      message: '3 new sustainability improvements suggested',
      time: '1 hour ago',
      unread: true,
    },
    {
      id: 3,
      type: 'warning',
      title: 'Document Required',
      message: 'Upload energy audit report for AMBIENCE Chennai',
      time: '2 hours ago',
      unread: false,
    },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return CheckCircle2;
      case 'warning': return AlertCircle;
      default: return Info;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30';
      case 'warning': return 'text-solar-600 dark:text-solar-400 bg-solar-100 dark:bg-solar-900/30';
      default: return 'text-ocean-600 dark:text-ocean-400 bg-ocean-100 dark:bg-ocean-900/30';
    }
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="sticky top-0 z-40 glass-strong border-b border-neutral-200 dark:border-neutral-800">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Search Bar */}
        <button
          onClick={onCommandPaletteOpen}
          className="flex items-center gap-3 px-4 py-2.5 w-96 glass rounded-xl hover:shadow-elevation-2 transition-all group"
        >
          <Search className="w-4 h-4 text-neutral-400 group-hover:text-emerald-500 transition-colors" />
          <span className="flex-1 text-left text-sm text-neutral-400">
            Search or type a command...
          </span>
          <div className="flex items-center gap-1 px-2 py-1 bg-neutral-100 dark:bg-neutral-800 rounded text-xs text-neutral-500">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </button>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 glass rounded-xl hover:shadow-elevation-2 transition-all group"
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              {isDark ? (
                <Moon className="w-5 h-5 text-neutral-600 dark:text-neutral-400 group-hover:text-emerald-500 transition-colors" />
              ) : (
                <Sun className="w-5 h-5 text-neutral-600 dark:text-neutral-400 group-hover:text-solar-500 transition-colors" />
              )}
            </motion.div>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2.5 glass rounded-xl hover:shadow-elevation-2 transition-all group"
            >
              <Bell className="w-5 h-5 text-neutral-600 dark:text-neutral-400 group-hover:text-emerald-500 transition-colors" />
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-glow-emerald"
                >
                  {unreadCount}
                </motion.span>
              )}
            </button>

            {/* Notifications Dropdown */}
            <AnimatePresence>
              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowNotifications(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-96 glass-strong rounded-2xl shadow-elevation-4 overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                      <h3 className="font-semibold text-neutral-900 dark:text-neutral-50">
                        Notifications
                      </h3>
                      <button
                        onClick={() => setShowNotifications(false)}
                        className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                      >
                        <X className="w-4 h-4 text-neutral-400" />
                      </button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification, index) => {
                        const Icon = getNotificationIcon(notification.type);
                        return (
                          <motion.div
                            key={notification.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className={`p-4 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900/50 transition-colors cursor-pointer ${
                              notification.unread ? 'bg-emerald-50/50 dark:bg-emerald-900/10' : ''
                            }`}
                          >
                            <div className="flex gap-3">
                              <div className={`p-2 rounded-lg ${getNotificationColor(notification.type)}`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <h4 className="font-semibold text-sm text-neutral-900 dark:text-neutral-50">
                                    {notification.title}
                                  </h4>
                                  {notification.unread && (
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0 mt-1" />
                                  )}
                                </div>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                                  {notification.message}
                                </p>
                                <span className="text-xs text-neutral-400 mt-2 block">
                                  {notification.time}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                    <div className="p-3 border-t border-neutral-200 dark:border-neutral-800">
                      <button className="w-full text-center text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">
                        View all notifications
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-3 border-l border-neutral-200 dark:border-neutral-800">
            <div className="text-right">
              <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                {user?.name || 'User'}
              </div>
              <div className="text-xs text-neutral-500">
                {user?.email || 'user@archgreen.com'}
              </div>
            </div>
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="relative group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-ocean-500 flex items-center justify-center text-white font-semibold shadow-elevation-2 group-hover:shadow-elevation-3 transition-all">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-neutral-900" />
              </button>

              {/* User Menu Dropdown */}
              <AnimatePresence>
                {showUserMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowUserMenu(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-64 glass-strong rounded-2xl shadow-elevation-4 overflow-hidden z-50"
                    >
                      <div className="p-4 border-b border-neutral-200 dark:border-neutral-800">
                        <div className="font-semibold text-neutral-900 dark:text-neutral-50">
                          {user?.name || 'User'}
                        </div>
                        <div className="text-sm text-neutral-500 mt-1">
                          {user?.email || 'user@archgreen.com'}
                        </div>
                      </div>
                      <div className="p-2">
                        <button
                          onClick={() => {
                            setShowUserMenu(false);
                            // Navigate to settings
                          }}
                          className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-sm text-neutral-700 dark:text-neutral-300"
                        >
                          Settings
                        </button>
                        <button
                          onClick={() => {
                            logout();
                            setShowUserMenu(false);
                          }}
                          className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm text-red-600 dark:text-red-400 font-medium"
                        >
                          Logout
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default PremiumHeader;
