
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Bot, X } from 'lucide-react';

interface NavLinkItem {
  to: string;
  text: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  links: NavLinkItem[];
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ links, isOpen, onClose }) => {
  const linkClasses = "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200";
  const inactiveClasses = "text-slate-400 hover:bg-slate-700 hover:text-cyan-400";
  const activeClasses = "bg-cyan-500/10 text-cyan-400 font-semibold shadow-inner-cyan";

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        <div className="flex items-center space-x-2">
          <Bot size={28} className="text-cyan-400" />
          <h1 className="text-2xl font-bold text-white tracking-wider">EduTrack</h1>
        </div>
        <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white">
          <X size={24} />
        </button>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onClose}
            className={({ isActive }) => `${linkClasses} ${isActive ? activeClasses : inactiveClasses}`}
            end={link.to === '/'}
          >
            {link.icon}
            <span>{link.text}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-40 md:hidden transition-transform transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} bg-slate-800 border-r border-slate-700`}>
        {sidebarContent}
      </div>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={onClose}></div>}

      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 bg-slate-800 border-r border-slate-700 flex-shrink-0">
        {sidebarContent}
      </div>
    </>
  );
};

export default Sidebar;
