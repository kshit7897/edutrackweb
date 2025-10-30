
import React from 'react';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, children }) => {
  return (
    <div className="bg-slate-800 p-4 md:p-6 rounded-xl border border-slate-700 h-full">
      <h3 className="text-lg font-semibold text-white mb-4 px-2">{title}</h3>
      <div className="h-64 md:h-80">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;
