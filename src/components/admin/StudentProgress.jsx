import React, { useMemo } from 'react';
import { CheckCircle, XCircle, User } from 'lucide-react';
import { useAssignments } from '../../hooks/useAssignments';
import ProgressBar from '../common/ProgressBar';
import { formatDate } from '../../utils/helpers';

const StudentProgress = ({ assignmentId, compact = false }) => {
  const { students, submissions } = useAssignments();

  const assignmentSubmissions = useMemo(() => {
    return submissions.filter((sub) => sub.assignmentId === assignmentId);
  }, [submissions, assignmentId]);

  const studentProgress = useMemo(() => {
    return students.map((student) => {
      const submission = assignmentSubmissions.find(
        (sub) => sub.studentId === student.id
      );
      return {
        ...student,
        submission,
        hasSubmitted: submission?.status === 'submitted',
        submittedAt: submission?.submittedAt || null,
      };
    });
  }, [students, assignmentSubmissions]);

  const stats = useMemo(() => {
    const submitted = studentProgress.filter((s) => s.hasSubmitted).length;
    const total = studentProgress.length;
    const percentage = total > 0 ? (submitted / total) * 100 : 0;
    return { submitted, total, percentage };
  }, [studentProgress]);

  return (
    <div
      className={`rounded-2xl border border-white/20 p-4 sm:p-6 transition-all duration-300 ${
        compact
          ? 'bg-white/5 shadow-inner'
          : 'backdrop-blur-xl bg-white/10 shadow-lg'
      }`}
    >
      {/* Overall Progress */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <h4 className="text-base sm:text-lg font-semibold text-white">
            Student Submission Progress
          </h4>
          <span className="text-sm text-purple-200 text-center sm:text-right">
            {stats.submitted} / {stats.total} students
          </span>
        </div>
        <ProgressBar
          percentage={stats.percentage}
          size="lg"
          color="auto"
          showLabel={false}
        />
      </div>

      {/* Student List */}
      <div className="space-y-3 sm:space-y-4">
        {studentProgress.length === 0 ? (
          <div className="text-center py-8 sm:py-10 text-purple-200 border border-white/20 rounded-xl bg-white/5 text-sm sm:text-base">
            No students enrolled
          </div>
        ) : (
          studentProgress.map((student) => (
            <div
              key={student.id}
              className={`flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 rounded-xl border transition-all duration-300 ${
                student.hasSubmitted
                  ? 'bg-green-500/10 border-green-400/30 hover:bg-green-500/20'
                  : 'bg-white/5 border-white/20 hover:bg-white/15'
              }`}
            >
              {/* Left Section */}
              <div className="flex items-center space-x-3 flex-1 min-w-0 mb-3 sm:mb-0">
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    student.hasSubmitted
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-white/10 text-purple-300'
                  }`}
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm sm:text-base truncate">
                    {student.name}
                  </p>
                  <p className="text-xs sm:text-sm text-purple-200 truncate">
                    {student.email}
                  </p>
                </div>
              </div>

              {/* Right Section */}
              <div className="flex items-center justify-between sm:justify-end flex-wrap gap-2 sm:gap-3 text-sm">
                {student.hasSubmitted ? (
                  <>
                    <div className="text-left sm:text-right">
                      <p className="font-semibold text-green-400 text-xs sm:text-sm">
                        Submitted
                      </p>
                      {student.submittedAt && (
                        <p className="text-[11px] sm:text-xs text-purple-300">
                          {formatDate(student.submittedAt)}
                        </p>
                      )}
                    </div>
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 flex-shrink-0" />
                  </>
                ) : (
                  <>
                    <p className="text-xs sm:text-sm font-semibold text-purple-300">
                      Not Submitted
                    </p>
                    <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400 flex-shrink-0" />
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary Section */}
      {!compact && (
        <div className="mt-6 sm:mt-8 pt-6 border-t border-white/20 grid grid-cols-2 gap-3 sm:gap-4">
          <div className="text-center p-3 sm:p-4 rounded-xl bg-green-500/10 border border-green-400/30">
            <p className="text-xl sm:text-2xl font-bold text-green-400">
              {stats.submitted}
            </p>
            <p className="text-xs sm:text-sm text-purple-200">Submitted</p>
          </div>
          <div className="text-center p-3 sm:p-4 rounded-xl bg-white/10 border border-white/20">
            <p className="text-xl sm:text-2xl font-bold text-purple-200">
              {stats.total - stats.submitted}
            </p>
            <p className="text-xs sm:text-sm text-purple-200">Pending</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentProgress;
