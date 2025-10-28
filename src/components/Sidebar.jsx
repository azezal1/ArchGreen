import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  PlusCircle, 
  BookOpen, 
  Settings,
  Leaf,
  ChevronLeft,
  ChevronRight,
  BarChart3
} from 'lucide-react';
import { Avatar } from './OptimizedImage';

function Sidebar() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const links = [
    { to: '/', icon: LayoutDashboard, text: 'Dashboard' },
    { to: '/projects', icon: FolderKanban, text: 'Projects' },
    { to: '/projects/new', icon: PlusCircle, text: 'New Project' },
    { to: '/analytics', icon: BarChart3, text: 'Analytics' },
    { to: '/resources', icon: BookOpen, text: 'Resources' },
    { to: '/settings', icon: Settings, text: 'Settings' }
  ];

  return (
    <div 
      className={`bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col relative transition-all duration-300 ease-in-out ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo Section */}
      <div className="p-6 flex items-center justify-between border-b border-gray-700/50">
        <div className={`flex items-center gap-3 transition-all duration-300 ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>
          <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg">
            <Leaf size={24} />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-blue-400 bg-clip-text text-transparent">
            ArchGreen
          </span>
        </div>
        {isCollapsed && (
          <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg mx-auto">
            <Leaf size={24} />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6">
        <ul className="space-y-2 px-3">
          {links.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative overflow-hidden ${
                    isActive
                      ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg'
                      : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                  }`}
                  title={isCollapsed ? link.text : ''}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full"></div>
                  )}
                  <link.icon 
                    size={22} 
                    className={`flex-shrink-0 transition-transform duration-200 ${
                      isActive ? 'scale-110' : 'group-hover:scale-110'
                    }`}
                  />
                  <span 
                    className={`font-medium transition-all duration-300 whitespace-nowrap ${
                      isCollapsed ? 'opacity-0 w-0' : 'opacity-100'
                    }`}
                  >
                    {link.text}
                  </span>
                  {!isCollapsed && isActive && (
                    <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-700/50">
        <div className={`flex items-center gap-3 p-3 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 transition-all cursor-pointer ${
          isCollapsed ? 'justify-center' : ''
        }`}>
          <Avatar
            src={null}
            alt="ArchGreen Studio"
            size="md"
            fallbackText="ArchGreen Studio"
            className="flex-shrink-0 shadow-lg"
          />
          <div className={`transition-all duration-300 ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>
            <p className="text-sm font-semibold text-white">ArchGreen Studio</p>
            <p className="text-xs text-gray-400">Premium Plan</p>
          </div>
        </div>
      </div>

      {/* Collapse Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 z-50"
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? (
          <ChevronRight size={14} className="text-white" />
        ) : (
          <ChevronLeft size={14} className="text-white" />
        )}
      </button>

      {/* Version Info */}
      <div className={`px-4 py-3 text-center border-t border-gray-700/50 transition-all duration-300 ${
        isCollapsed ? 'opacity-0' : 'opacity-100'
      }`}>
        <p className="text-xs text-gray-500">ArchGreen v1.0</p>
        <p className="text-xs text-gray-600">© 2025</p>
      </div>
    </div>
  );
}

export default Sidebar;
