
import React from 'react';
import { Menu, Search, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DUMMY_STUDENT, DUMMY_NOTIFICATIONS } from '../data/studentData';

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const unreadNotifications = DUMMY_NOTIFICATIONS.filter(n => !n.read).length;
  
  return (
    <header className="flex-shrink-0 bg-slate-800 border-b border-slate-700">
      <div className="flex items-center justify-between p-4 h-16">
        {/* Mobile menu button & search */}
        <div className="flex items-center">
          <button
            onClick={onMenuClick}
            className="md:hidden text-slate-400 hover:text-white mr-4"
            aria-label="Open sidebar"
          >
            <Menu size={24} />
          </button>

          <div className="hidden md:block relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={20} className="text-slate-500" />
            </div>
            <input
              type="text"
              placeholder="Search..."
              className="bg-slate-700 border border-slate-600 rounded-lg pl-10 pr-4 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        </div>

        {/* Right side items */}
        <div className="flex items-center space-x-4">
          <Link to="/notifications" className="relative text-slate-400 hover:text-white">
            <Bell size={20} />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
            )}
          </Link>
          <Link to="/profile" className="flex items-center space-x-2 group">
            <img 
              src={DUMMY_STUDENT.avatar}
              alt="User Avatar"
              className="h-8 w-8 rounded-full ring-2 ring-slate-700 group-hover:ring-cyan-500 transition-all"
            />
            <div className="hidden md:block">
              <p className="text-sm font-medium text-white">{DUMMY_STUDENT.name}</p>
              <p className="text-xs text-slate-400">Student</p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
