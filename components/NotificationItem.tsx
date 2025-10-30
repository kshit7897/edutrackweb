
import React from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import type { Notification } from '../types';

interface NotificationItemProps {
  notification: Notification;
  isOpen: boolean;
  onClick: () => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-700 last:border-b-0">
      <div 
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-700/50 transition-colors"
        onClick={onClick}
      >
        <div className="flex items-center space-x-4">
          <div className={`p-2 rounded-full ${notification.read ? 'bg-slate-600' : 'bg-cyan-500/20'}`}>
            <Bell size={20} className={notification.read ? 'text-slate-400' : 'text-cyan-400'} />
          </div>
          <div>
            <p className={`font-medium ${notification.read ? 'text-slate-400' : 'text-white'}`}>{notification.message}</p>
            <p className="text-xs text-slate-500">{notification.timestamp}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
            {!notification.read && <div className="h-2 w-2 rounded-full bg-cyan-400"></div>}
            <ChevronDown size={20} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </div>
      {isOpen && (
        <div className="p-4 bg-slate-800 text-slate-300 text-sm">
          {notification.details}
        </div>
      )}
    </div>
  );
};

export default NotificationItem;
