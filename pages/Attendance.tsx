import React, { useState, useMemo } from 'react';
import ChartCard from '../components/ChartCard';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { DUMMY_ATTENDANCE } from '../data/studentData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const Attendance: React.FC = () => {
  const subjects = DUMMY_ATTENDANCE.map(s => s.subject);
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);

  const { chartData, totalAttended, totalClasses } = useMemo(() => {
    const subjectData = DUMMY_ATTENDANCE.find(s => s.subject === selectedSubject);
    if (!subjectData) {
      return { chartData: { labels: [], datasets: [] }, totalAttended: 0, totalClasses: 0 };
    }

    const labels = subjectData.records.map(r => r.month);
    const data = {
      labels,
      datasets: [
        {
          label: 'Attendance %',
          data: subjectData.records.map(r => (r.attended / r.total) * 100),
          fill: true,
          backgroundColor: (context: any) => {
            const ctx = context.chart.ctx;
            if (!ctx) return 'rgba(0, 181, 216, 0.2)';
            const gradient = ctx.createLinearGradient(0, 0, 0, context.chart.height);
            gradient.addColorStop(0, 'rgba(0, 181, 216, 0.5)');
            gradient.addColorStop(1, 'rgba(0, 181, 216, 0)');
            return gradient;
          },
          borderColor: 'rgba(0, 181, 216, 1)',
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointBackgroundColor: 'rgba(0, 181, 216, 1)',
          pointBorderColor: '#0F172A',
          pointHoverBorderWidth: 2,
        },
      ],
    };

    const tAttended = subjectData.records.reduce((sum, r) => sum + r.attended, 0);
    const tClasses = subjectData.records.reduce((sum, r) => sum + r.total, 0);
    
    return { chartData: data, totalAttended: tAttended, totalClasses: tClasses };
  }, [selectedSubject]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1E293B',
        titleColor: '#E2E8F0',
        bodyColor: '#94A3B8',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
        callbacks: {
          label: function(context: any) {
            return `Attendance: ${context.parsed.y.toFixed(1)}%`;
          }
        }
      },
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        grid: { color: 'rgba(71, 85, 105, 0.2)' },
        ticks: { 
          color: '#94A3B8',
          callback: function(value: any) {
            return value + '%';
          }
        },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#94A3B8' },
      },
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center">
        <div>
            <h1 className="text-3xl font-bold text-white">Attendance</h1>
            <p className="text-slate-400">Track your attendance records by subject.</p>
        </div>
        <div className="mt-4 md:mt-0">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center">
          <h4 className="text-slate-400 text-sm font-medium">Total Classes</h4>
          <p className="text-3xl font-bold text-white mt-1">{totalClasses}</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center">
          <h4 className="text-slate-400 text-sm font-medium">Classes Attended</h4>
          <p className="text-3xl font-bold text-green-400 mt-1">{totalAttended}</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center">
          <h4 className="text-slate-400 text-sm font-medium">Classes Missed</h4>
          <p className="text-3xl font-bold text-red-400 mt-1">{totalClasses - totalAttended}</p>
        </div>
      </div>
      
      <div className="h-[500px]">
        <ChartCard title={`Monthly Attendance Trend for ${selectedSubject}`}>
          <Line options={chartOptions as any} data={chartData} />
        </ChartCard>
      </div>
    </div>
  );
};

export default Attendance;