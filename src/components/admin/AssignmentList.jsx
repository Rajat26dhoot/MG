import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Calendar, ExternalLink, Users } from 'lucide-react';
import StudentProgress from './StudentProgress';
import { formatDate } from '../../utils/helpers';

const AssignmentList = ({ assignments, showAll = false }) => {
  const [expandedId, setExpandedId] = useState(null);
  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);
  const displayAssignments = showAll ? assignments : assignments.slice(0, 5);

  return (
    <div className="space-y-6">
      {displayAssignments.map((assignment) => {
        const isExpanded = expandedId === assignment.id;

        return (
          <div
            key={assignment.id}
            className={`rounded-2xl border border-white/20 backdrop-blur-xl shadow-lg transition-all duration-300 overflow-hidden ${
              isExpanded ? 'bg-white/15' : 'bg-white/10 hover:bg-white/15'
            }`}
          >
            {/* Header */}
            <div
              className="p-4 sm:p-6 cursor-pointer transition-colors"
              onClick={() => toggleExpand(assignment.id)}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6">
                
                {/* Left section */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between sm:justify-start sm:items-center sm:space-x-3 mb-2">
                    <h3 className="text-lg sm:text-xl font-semibold text-white font-poppins break-words">
                      {assignment.title}
                    </h3>
                    <button
                      className="p-1 rounded hover:bg-white/10 transition flex-shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(assignment.id);
                      }}
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-purple-300" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-purple-300" />
                      )}
                    </button>
                  </div>

                  <p className="text-purple-200 mb-3 line-clamp-2 text-sm sm:text-base">
                    {assignment.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-purple-300">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 flex-shrink-0" />
                      <span>Due: {formatDate(assignment.deadline)}</span>
                    </div>

                    {assignment.driveLink && (
                      <a
                        href={assignment.driveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-4 h-4 flex-shrink-0" />
                        <span>Submission Link</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right section */}
                <div className="sm:self-center">
                  <div className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 shadow-md w-full sm:w-auto">
                    <Users className="w-4 h-4 text-white" />
                    <span className="text-xs sm:text-sm font-semibold text-white whitespace-nowrap">
                      View Progress
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expanded Section */}
            {/* Expanded Section */}
<div
  className={`transition-[max-height,opacity] duration-500 ease-in-out overflow-hidden ${
    isExpanded ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
  }`}
>
  <div
    className="border-t border-white/20 bg-slate-900/60 p-4 sm:p-6
    max-h-[60vh] overflow-y-auto rounded-b-2xl scrollbar-thin scrollbar-thumb-purple-500/40 scrollbar-track-transparent"
  >
    <StudentProgress assignmentId={assignment.id} compact />
  </div>
</div>

          </div>
        );
      })}
    </div>
  );
};

export default AssignmentList;
