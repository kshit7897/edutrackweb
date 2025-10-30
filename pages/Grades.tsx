import React from 'react';
import DataTable from '../components/DataTable';
import ChartCard from '../components/ChartCard';
import { DUMMY_GRADES, DUMMY_SEMESTER_GRADES } from '../data/studentData';
import type { Grade } from '../types';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const Grades: React.FC = () => {
  const latestGpa = DUMMY_SEMESTER_GRADES[DUMMY_SEMESTER_GRADES.length - 1]?.gpa || 0;

  const renderRow = (grade: Grade) => (
    <tr className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700/50">
      <td className="px-6 py-4 font-medium text-white whitespace-nowrap">{grade.subject}</td>
      <td className="px-6 py-4">{grade.marks}</td>
      <td className="px-6 py-4">
        <span className="font-bold text-cyan-400">{grade.grade}</span>
      </td>
    </tr>
  );
  
  const chartData = {
    labels: DUMMY_SEMESTER_GRADES.map(s => s.semester),
    datasets: [{
      label: 'GPA',
      data: DUMMY_SEMESTER_GRADES.map(s => s.gpa),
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
    }]
  };
  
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
      },
    },
    scales: {
      y: { min: 3.0, max: 4.0, grid: { color: 'rgba(71, 85, 105, 0.2)' }, ticks: { color: '#94A3B8' } },
      x: { grid: { display: false }, ticks: { color: '#94A3B8' } }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Grades & Performance</h1>
        <p className="text-slate-400">Review your academic grades and GPA.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
           <DataTable
            headers={['Subject', 'Marks', 'Grade']}
            data={DUMMY_GRADES}
            renderRow={renderRow}
          />
        </div>
        <div className="space-y-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center">
                <h4 className="text-slate-400 text-sm font-medium">Current GPA</h4>
                <p className="text-5xl font-bold text-cyan-400 mt-2">{latestGpa.toFixed(2)}</p>
            </div>
            <div className="h-80">
              <ChartCard title="Semester GPA Trend">
                  <Line options={chartOptions as any} data={chartData} />
              </ChartCard>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Grades;