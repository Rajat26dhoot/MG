import React, { useState, useMemo } from 'react';
import { Calendar, CheckCircle, Clock, Filter } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAssignments } from '../../hooks/useAssignments';
import ProgressBar from '../common/ProgressBar';
import AssignmentCard from './AssignmentCard';

const StudentDashboard = () => {
  const { currentUser } = useAuth();
  const { assignments, submissions, submitAssignment } = useAssignments();
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('deadline');

  const mySubmissions = useMemo(
    () => submissions.filter(sub => sub.studentId === currentUser.id),
    [submissions, currentUser.id]
  );

  const assignmentsWithStatus = useMemo(() => {
    return assignments.map(assignment => {
      const submission = mySubmissions.find(sub => sub.assignmentId === assignment.id);
      return {
        ...assignment,
        submission: submission || null,
        status: submission?.status || 'not_started',
      };
    });
  }, [assignments, mySubmissions]);

  const filteredAssignments = useMemo(() => {
    let filtered = assignmentsWithStatus;

    if (filter === 'pending') filtered = filtered.filter(a => a.status !== 'submitted');
    else if (filter === 'submitted') filtered = filtered.filter(a => a.status === 'submitted');

    if (sortBy === 'deadline') filtered.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    else if (sortBy === 'title') filtered.sort((a, b) => a.title.localeCompare(b.title));

    return filtered;
  }, [assignmentsWithStatus, filter, sortBy]);

  const stats = useMemo(() => {
    const total = assignments.length;
    const submitted = mySubmissions.filter(s => s.status === 'submitted').length;
    const pending = total - submitted;
    const percentage = total > 0 ? (submitted / total) * 100 : 0;
    return { total, submitted, pending, percentage };
  }, [assignments, mySubmissions]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold mb-2 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Welcome back, {currentUser.name}!
          </h1>
          <p className="text-gray-300">Track your assignments and manage submissions</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            {
              icon: <Calendar className="w-6 h-6 text-blue-300" />,
              label: 'Total Assignments',
              value: stats.total,
              color: 'from-blue-600 to-indigo-600',
            },
            {
              icon: <CheckCircle className="w-6 h-6 text-green-300" />,
              label: 'Submitted',
              value: stats.submitted,
              color: 'from-green-500 to-emerald-400',
            },
            {
              icon: <Clock className="w-6 h-6 text-yellow-300" />,
              label: 'Pending',
              value: stats.pending,
              color: 'from-amber-400 to-yellow-300',
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/10 shadow-md hover:shadow-xl transition-all hover:scale-[1.02]`}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`p-3 rounded-xl bg-gradient-to-r ${item.color} shadow-lg shadow-${item.color.split(' ')[0]}/40`}
                >
                  {item.icon}
                </div>
                <span className="text-3xl font-bold">{item.value}</span>
              </div>
              <p className="text-sm text-gray-300">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Overall Progress */}
        <div className="p-6 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/10 shadow-md mb-10">
          <h2 className="text-lg font-semibold mb-4">Overall Progress</h2>
          <ProgressBar
            percentage={stats.percentage}
            label="Completion Rate"
            size="lg"
            color="auto"
          />
        </div>

        {/* Filters & Sort */}
        <div className="p-4 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/10 shadow-md mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Filter className="w-5 h-5 text-blue-300" />
            <div className="flex space-x-2">
              {['all', 'pending', 'submitted'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    filter === f
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                      : 'bg-white/10 text-gray-200 hover:bg-white/20'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <label className="text-sm font-medium text-purple-300">Sort by:</label>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-xl
                        bg-gradient-to-r from-purple-950 via-purple-950/90 to-purple-900
                        border border-purple-800 text-purple-200
                        focus:ring-0 focus:border-purple-700
                        hover:from-purple-900 hover:to-purple-800
                        transition-all duration-300 outline-none shadow-inner shadow-purple-950/40"
            >
              <option value="deadline" className="bg-purple-950 text-purple-100">Deadline</option>
              <option value="title" className="bg-purple-950 text-purple-100">Title</option>
            </select>
          </div>





        </div>

        {/* Assignments */}
        {filteredAssignments.length === 0 ? (
          <div className="p-12 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/10 shadow-md text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No assignments found</h3>
            <p className="text-gray-400">
              {filter === 'all'
                ? 'No assignments available yet'
                : `No ${filter} assignments`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredAssignments.map(assignment => (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                onSubmit={submitAssignment}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
