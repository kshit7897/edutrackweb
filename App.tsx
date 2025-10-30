
import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Assignments from './pages/Assignments';
import Grades from './pages/Grades';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import { BookCopy, CheckSquare, GraduationCap, Bell, User, LayoutDashboard, X } from 'lucide-react';

const App: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const navLinks = [
    { to: '/', text: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { to: '/attendance', text: 'Attendance', icon: <CheckSquare size={20} /> },
    { to: '/assignments', text: 'Assignments', icon: <BookCopy size={20} /> },
    { to: '/grades', text: 'Grades', icon: <GraduationCap size={20} /> },
    { to: '/notifications', text: 'Notifications', icon: <Bell size={20} /> },
    { to: '/profile', text: 'Profile', icon: <User size={20} /> },
  ];
  
  return (
    <HashRouter>
      <div className="flex h-screen bg-slate-900 text-slate-300">
        <Sidebar links={navLinks} isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-900 p-4 md:p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/assignments" element={<Assignments />} />
              <Route path="/grades" element={<Grades />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
           <footer className="text-center p-4 text-xs text-slate-500 border-t border-slate-800">
            © 2025 EduTrack – Built with ❤️ using React.js
          </footer>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;
