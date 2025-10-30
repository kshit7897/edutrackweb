
import React, { useState } from 'react';
import NotificationItem from '../components/NotificationItem';
import { DUMMY_NOTIFICATIONS } from '../data/studentData';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Notification } from '../types';

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useLocalStorage<Notification[]>('notifications', DUMMY_NOTIFICATIONS);
  const [openId, setOpenId] = useState<number | null>(null);

  const handleToggle = (id: number) => {
    const newOpenId = openId === id ? null : id;
    setOpenId(newOpenId);
    
    if (newOpenId !== null) {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    }
  };
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Notifications</h1>
        <p className="text-slate-400">Latest updates and announcements.</p>
      </div>
      
      <div className="bg-slate-800 rounded-xl border border-slate-700">
        {notifications.map(notification => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            isOpen={openId === notification.id}
            onClick={() => handleToggle(notification.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Notifications;
