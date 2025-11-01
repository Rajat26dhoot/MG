import React, { useState } from 'react';
import { Calendar, ExternalLink, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import SubmissionModal from './SubmissionModal';
import { formatDate, isOverdue } from '../../utils/helpers';

const AssignmentCard = ({ assignment, onSubmit }) => {
  const [showModal, setShowModal] = useState(false);

  const isSubmitted = assignment.status === 'submitted';
  const overdue = isOverdue(assignment.deadline) && !isSubmitted;

  const getStatusConfig = () => {
    if (isSubmitted) {
      return {
        icon: CheckCircle,
        gradient: 'from-green-500 to-emerald-400',
        border: 'border-green-300/40',
        label: 'Submitted',
        glow: 'shadow-green-500/30',
      };
    }
    if (overdue) {
      return {
        icon: AlertCircle,
        gradient: 'from-red-500 to-pink-500',
        border: 'border-red-300/40',
        label: 'Overdue',
        glow: 'shadow-red-500/30',
      };
    }
    return {
      icon: Clock,
      gradient: 'from-amber-400 to-yellow-300',
      border: 'border-amber-300/40',
      label: 'Pending',
      glow: 'shadow-yellow-400/30',
    };
  };

  const statusConfig = getStatusConfig();
  const StatusIcon = statusConfig.icon;

  const handleSubmit = () => setShowModal(true);
  const confirmSubmit = () => {
    onSubmit(assignment.id);
    setShowModal(false);
  };

  return (
    <>
      <div
        className={`relative backdrop-blur-lg bg-white/10 border ${statusConfig.border} 
        rounded-2xl p-6 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 
        ${statusConfig.glow}`}
      >
        {/* Status header bar */}
        <div
          className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-semibold text-white 
          bg-gradient-to-r ${statusConfig.gradient} shadow-md`}
        >
          <div className="flex items-center gap-1">
            <StatusIcon className="w-3.5 h-3.5" />
            {statusConfig.label}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-white mt-4">{assignment.title}</h3>

        {/* Description */}
        <p className="text-gray-200 text-sm mt-2 line-clamp-2">{assignment.description}</p>

        {/* Deadline */}
        <div className="flex items-center space-x-2 mt-4 text-sm text-gray-300">
          <Calendar className="w-4 h-4 text-blue-300" />
          <span>
            Due:{" "}
            <span
              className={`font-semibold ${
                overdue ? "text-red-400" : "text-white"
              }`}
            >
              {formatDate(assignment.deadline)}
            </span>
          </span>
        </div>

        {/* Drive Link */}
        {assignment.driveLink && (
          <a
            href={assignment.driveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-blue-300 hover:text-blue-400 text-sm transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open Submission Link</span>
          </a>
        )}

        {/* Action Button */}
        <div className="mt-6">
          {isSubmitted ? (
            <div className="flex items-center justify-center space-x-2 py-3 bg-green-500/10 rounded-lg border border-green-400/40">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="font-medium text-green-300">
                Assignment Submitted
              </span>
            </div>
          ) : (
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 
              text-white font-semibold py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-600/40"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Mark as Submitted</span>
            </button>
          )}
        </div>
      </div>

      {/* Submission Modal */}
      <SubmissionModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        assignment={assignment}
        onConfirm={confirmSubmit}
      />
    </>
  );
};

export default AssignmentCard;
