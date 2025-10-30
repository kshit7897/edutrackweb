
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface DashboardCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  change?: string;
  changeType?: 'positive' | 'negative';
  className?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon, change, changeType, className }) => {
  return (
    <div className={`bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col justify-between hover:border-cyan-500/50 hover:-translate-y-1 transition-all duration-300 ${className}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-slate-700 rounded-lg">
             {icon}
          </div>
          <span className="text-sm font-medium text-slate-400">{title}</span>
        </div>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
        {change && (
          <div className="flex items-center text-xs">
            <span className={`flex items-center font-semibold ${changeType === 'positive' ? 'text-green-400' : 'text-red-400'}`}>
              <ArrowUpRight size={14} className={`mr-1 ${changeType === 'negative' ? 'transform rotate-180' : ''}`} />
              {change}
            </span>
            <span className="text-slate-500 ml-1">vs last month</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardCard;
