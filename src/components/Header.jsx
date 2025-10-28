import { useState } from 'react';
import { Bell, Search, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Avatar } from './OptimizedImage';

function Header() {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const notifications = [
    { id: 1, text: 'Project "Green Tower" reached 75% completion', time: '5m ago', unread: true },
    { id: 2, text: 'New AI recommendations available', time: '1h ago', unread: true },
    { id: 3, text: 'Credit "Water Efficiency" approved', time: '3h ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="glass-strong border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Welcome Message */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Welcome back, Architect
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-4">
          <div className={`relative transition-all duration-300 ${searchExpanded ? 'w-80' : 'w-12'}`}>
            <button
              onClick={() => setSearchExpanded(!searchExpanded)}
              className="absolute left-0 top-0 h-12 w-12 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors z-10"
              aria-label="Search projects"
              aria-expanded={searchExpanded}
            >
              <Search size={20} />
            </button>
            <label htmlFor="search-input" className="sr-only">
              Search projects
            </label>
            <input
              id="search-input"
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setSearchExpanded(true)}
              onBlur={() => {
                if (!searchValue) setSearchExpanded(false);
              }}
              placeholder="Search projects..."
              aria-label="Search projects"
              className={`w-full h-12 pl-12 pr-4 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 ${
                searchExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              aria-label="View notifications"
              aria-expanded={showNotifications}
              aria-controls="notifications-dropdown"
            >
              <Bell size={20} className="text-gray-600 dark:text-gray-300" />
              {unreadCount > 0 && (
                <>
                  <span className="absolute top-1 right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                  <span className="sr-only">{unreadCount} unread notifications</span>
                </>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowNotifications(false)}
                ></div>
                <div 
                  id="notifications-dropdown"
                  role="menu"
                  aria-label="Notifications"
                  className="absolute right-0 mt-2 w-80 glass-strong rounded-2xl shadow-lift-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50 animate-scale-in"
                >
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="font-semibold text-gray-800 dark:text-white">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer ${
                          notification.unread ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {notification.unread && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          )}
                          <div className="flex-1">
                            <p className="text-sm text-gray-800 dark:text-white">{notification.text}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center border-t border-gray-200 dark:border-gray-700">
                    <button className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium">
                      View all notifications
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 p-2 pr-4 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              aria-label="User menu"
              aria-expanded={showUserMenu}
              aria-controls="user-menu"
            >
              <Avatar
                src={user?.avatar}
                alt={user?.name || 'User'}
                size="md"
                fallbackText={user?.name || 'ArchGreen Studio'}
                className="shadow-lg"
              />
              <div className="text-left hidden md:block">
                <p className="text-sm font-semibold text-gray-800 dark:text-white">ArchGreen Studio</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Premium</p>
              </div>
            </button>

            {/* User Dropdown */}
            {showUserMenu && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowUserMenu(false)}
                ></div>
                <div 
                  id="user-menu"
                  role="menu"
                  aria-label="User menu"
                  className="absolute right-0 mt-2 w-56 glass-strong rounded-2xl shadow-lift-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50 animate-scale-in"
                >
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <p className="font-semibold text-gray-800 dark:text-white">ArchGreen Studio</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">architect@archgreen.com</p>
                  </div>
                  <div className="py-2">
                    <button
                      onClick={() => {
                        navigate('/settings');
                        setShowUserMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <SettingsIcon size={18} />
                      <span>Settings</span>
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
