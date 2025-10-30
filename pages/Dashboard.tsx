import React from 'react';
import { DUMMY_STUDENT, DUMMY_ASSIGNMENTS, DUMMY_ATTENDANCE, DUMMY_NOTIFICATIONS, DUMMY_SEMESTER_GRADES } from '../data/studentData';
import DashboardCard from '../components/DashboardCard';
import ChartCard from '../components/ChartCard';
import DataTable from '../components/DataTable';
import type { Assignment } from '../types';
import { Link } from 'react-router-dom';
import { GraduationCap, CheckCircle, BookOpen, Bell } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const Dashboard: React.FC = () => {
  // Calculations for dashboard cards
  const pendingAssignments = DUMMY_ASSIGNMENTS.filter(a => a.status === 'Pending').length;
  const unreadNotifications = DUMMY_NOTIFICATIONS.filter(n => !n.read).length;

  const overallAttendance = DUMMY_ATTENDANCE.find(s => s.subject === 'Overall');
  const totalAttended = overallAttendance?.records.reduce((sum, r) => sum + r.attended, 0) || 0;
  const totalClasses = overallAttendance?.records.reduce((sum, r) => sum + r.total, 0) || 0;
  const attendancePercentage = totalClasses > 0 ? ((totalAttended / totalClasses) * 100).toFixed(1) : 'N/A';
  
  const upcomingAssignments = DUMMY_ASSIGNMENTS
    .filter(a => a.status === 'Pending')
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 3);

  const latestGpa = DUMMY_SEMESTER_GRADES[DUMMY_SEMESTER_GRADES.length - 1]?.gpa || DUMMY_STUDENT.gpa;
  const secondLatestGpa = DUMMY_SEMESTER_GRADES[DUMMY_SEMESTER_GRADES.length - 2]?.gpa || latestGpa;
  const gpaChange = (latestGpa - secondLatestGpa).toFixed(1);

  // Chart data for GPA trend - copied from Grades.tsx for consistency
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

  const renderAssignmentRow = (assignment: Assignment) => (
    <tr key={assignment.id} className="bg-slate-800 border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50">
      <td className="px-6 py-4 font-medium text-white whitespace-nowrap">{assignment.subject}</td>
      <td className="px-6 py-4">{assignment.title}</td>
      <td className="px-6 py-4">{assignment.deadline}</td>
      <td className="px-6 py-4 text-right">
        <Link to="/assignments" className="font-medium text-cyan-400 hover:underline">View</Link>
      </td>
    </tr>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Welcome back, {DUMMY_STUDENT.name}!</h1>
        <p className="text-slate-400">Here's a summary of your academic progress.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          title="Current GPA"
          value={latestGpa.toString()}
          icon={<GraduationCap size={22} className="text-cyan-400" />}
          change={gpaChange}
          changeType={parseFloat(gpaChange) >= 0 ? "positive" : "negative"}
        />
        <DashboardCard 
          title="Attendance"
          value={`${attendancePercentage}%`}
          icon={<CheckCircle size={22} className="text-cyan-400" />}
        />
        <DashboardCard 
          title="Pending Assignments"
          value={pendingAssignments.toString()}
          icon={<BookOpen size={22} className="text-cyan-400" />}
        />
        <DashboardCard 
          title="Unread Alerts"
          value={unreadNotifications.toString()}
          icon={<Bell size={22} className="text-cyan-400" />}
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
           <ChartCard title="GPA Trend">
             <Line options={chartOptions as any} data={chartData} />
           </ChartCard>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
           <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
           <div className="space-y-3">
             <Link to="/assignments" className="block p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors text-slate-300 hover:text-cyan-400">View All Assignments</Link>
             <Link to="/grades" className="block p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors text-slate-300 hover:text-cyan-400">Check Detailed Grades</Link>
             <Link to="/attendance" className="block p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors text-slate-300 hover:text-cyan-400">Review Attendance</Link>
             <Link to="/profile" className="block p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors text-slate-300 hover:text-cyan-400">Update Your Profile</Link>
           </div>
        </div>
      </div>
      
      <div>
        <h3 className="text-xl font-semibold text-white mb-4">Upcoming Deadlines</h3>
        <DataTable 
          headers={['Subject', 'Title', 'Deadline', '']}
          data={upcomingAssignments}
          renderRow={renderAssignmentRow}
        />
      </div>
    </div>
  );
};

export default Dashboard;