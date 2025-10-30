
import React, { useState, useMemo } from 'react';
import DataTable from '../components/DataTable';
import { DUMMY_ASSIGNMENTS } from '../data/studentData';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Assignment } from '../types';

const Assignments: React.FC = () => {
  const [assignments, setAssignments] = useLocalStorage<Assignment[]>('assignments', DUMMY_ASSIGNMENTS);
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const subjects = ['All', ...Array.from(new Set(DUMMY_ASSIGNMENTS.map(a => a.subject)))];
  const statuses = ['All', 'Pending', 'Submitted'];

  const filteredAssignments = useMemo(() => {
    return assignments.filter(assignment => {
      const subjectMatch = subjectFilter === 'All' || assignment.subject === subjectFilter;
      const statusMatch = statusFilter === 'All' || assignment.status === statusFilter;
      return subjectMatch && statusMatch;
    });
  }, [assignments, subjectFilter, statusFilter]);

  const toggleStatus = (id: number) => {
    setAssignments(prev =>
      prev.map(assignment =>
        assignment.id === id
          ? { ...assignment, status: assignment.status === 'Pending' ? 'Submitted' : 'Pending' }
          : assignment
      )
    );
  };

  const renderRow = (assignment: Assignment) => (
    <tr className="bg-slate-800 border-b border-slate-700 hover:bg-slate-700/50">
      <td className="px-6 py-4 font-medium text-white whitespace-nowrap">{assignment.subject}</td>
      <td className="px-6 py-4">{assignment.title}</td>
      <td className="px-6 py-4">{assignment.deadline}</td>
      <td className="px-6 py-4">
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
          assignment.status === 'Submitted' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
        }`}>
          {assignment.status}
        </span>
      </td>
      <td className="px-6 py-4">
        <button
          onClick={() => toggleStatus(assignment.id)}
          className="font-medium text-cyan-400 hover:underline"
        >
          {assignment.status === 'Pending' ? 'Mark as Done' : 'Mark as Pending'}
        </button>
      </td>
    </tr>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Assignments</h1>
        <p className="text-slate-400">View and manage your course assignments.</p>
      </div>
      
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          {subjects.map(subject => <option key={subject} value={subject}>{subject}</option>)}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          {statuses.map(status => <option key={status} value={status}>{status}</option>)}
        </select>
      </div>

      <DataTable
        headers={['Subject', 'Title', 'Deadline', 'Status', 'Action']}
        data={filteredAssignments}
        renderRow={renderRow}
      />
    </div>
  );
};

export default Assignments;
