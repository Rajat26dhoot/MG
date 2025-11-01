import React, { useState, useMemo } from 'react';
import { PlusCircle, BookOpen, Users, TrendingUp, FileText } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAssignments } from '../../hooks/useAssignments';
import CreateAssignment from './CreateAssignment';
import AssignmentList from './AssignmentList';

const AdminDashboard = ({ setHideNavbar }) => {
  const { currentUser } = useAuth();
  const { assignments, submissions, students } = useAssignments();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  React.useEffect(() => {
    if (showCreateModal) {
      setHideNavbar(true);
    } else {
      setHideNavbar(false);
    }
  }, [showCreateModal]);

  const myAssignments = useMemo(() => {
    if (!currentUser) return [];
    return assignments.filter(a => a.createdBy === currentUser.id);
  }, [assignments, currentUser]);

  const stats = useMemo(() => {
    const totalAssignments = myAssignments.length;
    const totalStudents = students.length;
    const totalPossibleSubmissions = totalAssignments * totalStudents;
    const submittedCount = submissions.filter(
      sub => sub.status === 'submitted' && myAssignments.some(a => a.id === sub.assignmentId)
    ).length;

    const avgCompletion = totalPossibleSubmissions > 0
      ? (submittedCount / totalPossibleSubmissions) * 100
      : 0;

    return { totalAssignments, totalStudents, submittedCount, totalPossibleSubmissions, avgCompletion };
  }, [myAssignments, students, submissions]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold font-poppins bg-gradient-to-r from-purple-300 to-blue-400 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-purple-200 mt-1">Manage assignments & monitor progress</p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white shadow-lg
            bg-gradient-to-r from-purple-600 to-blue-600 hover:scale-105 hover:shadow-purple-500/40 transition"
          >
            <PlusCircle className="w-5 h-5" />
            Create Assignment
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Total Assignments", value: stats.totalAssignments, icon: FileText, color: "from-purple-500 to-pink-500" },
            { label: "Total Students", value: stats.totalStudents, icon: Users, color: "from-blue-500 to-cyan-500" },
            { label: "Submissions", value: stats.submittedCount, icon: BookOpen, color: "from-green-500 to-lime-500" },
            { label: "Avg Completion", value: `${stats.avgCompletion.toFixed(0)}%`, icon: TrendingUp, color: "from-orange-500 to-yellow-500" },
          ].map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg hover:bg-white/20 transition">
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-md`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-3xl font-bold">{stat.value}</span>
              </div>
              <p className="mt-2 text-purple-200 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="rounded-xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-md mb-6">
          <div className="flex">
            {["overview", "assignments"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-6 py-4 font-semibold transition ${
                  activeTab === tab
                    ? "text-white bg-gradient-to-r from-purple-600 to-blue-600"
                    : "text-purple-200 hover:text-white"
                }`}
              >
                {tab === "overview" ? "Overview" : "All Assignments"}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {activeTab === "overview" ? (
          myAssignments.length === 0 ? (
            <div className="text-center p-12 rounded-xl bg-white/10 border border-white/20 backdrop-blur-xl">
              <FileText className="w-16 h-16 text-purple-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white">No assignments created yet</h3>
              <p className="text-purple-200 mt-2 mb-6">Create your first assignment</p>

              <button
                onClick={() => setShowCreateModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-semibold hover:scale-105 transition"
              >
                Create Assignment
              </button>
            </div>
          ) : (
            <AssignmentList assignments={myAssignments} />
          )
        ) : (
          myAssignments.length === 0 ? (
            <div className="text-center p-12 rounded-xl bg-white/10 border border-white/20 backdrop-blur-xl">
              <FileText className="w-16 h-16 text-purple-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold">No assignments found</h3>
            </div>
          ) : (
            <AssignmentList assignments={myAssignments} showAll />
          )
        )}
      </div>

      <CreateAssignment isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} />
    </div>
  );
};

export default AdminDashboard;
