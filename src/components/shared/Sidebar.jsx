import { Link, useLocation } from 'react-router-dom';
import { Brain, Home, Upload, Activity, BarChart3, FileText, Settings, User } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/upload', label: 'Upload MRI', icon: Upload },
    { path: '/analysis', label: 'Analysis', icon: Activity },
    { path: '/results', label: 'Results', icon: BarChart3 },
    { path: '/reports', label: 'Reports', icon: FileText },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-dark-300 flex flex-col z-50">
      {/* Logo */}
      <div className="flex items-center space-x-3 px-6 py-6 border-b border-gray-800">
        <Brain className="h-6 w-6 text-white" />
        <span className="text-xl font-bold text-white">Brain AI</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 py-3 px-4 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                  : 'text-gray-400 hover:bg-dark-100 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="px-4 py-4 border-t border-gray-800 space-y-2">
        <Link
          to="/settings"
          className={`flex items-center space-x-3 py-3 px-4 rounded-lg transition-all duration-200 ${
            location.pathname === '/settings'
              ? 'bg-gradient-to-r from-primary to-secondary text-white'
              : 'text-gray-400 hover:bg-dark-100 hover:text-white'
          }`}
        >
          <Settings className="h-5 w-5" />
          <span className="text-sm font-medium">Settings</span>
        </Link>
        
        <div className="flex items-center space-x-3 py-3 px-4 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="h-4 w-4 text-primary" />
          </div>
          <span className="text-sm text-gray-400">User</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
