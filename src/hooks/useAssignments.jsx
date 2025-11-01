import { useAssignmentContext } from '../context/AssignmentContext';
import { useAuth } from '../context/AuthContext';
import { useMemo } from 'react';

/**
 * Custom hook for managing assignments with role-based access
 * Provides convenient methods and computed data for both students and admins
 */
export const useAssignments = () => {
  const context = useAssignmentContext();
  const { currentUser } = useAuth();

  if (!context) {
    throw new Error('useAssignments must be used within an AssignmentProvider');
  }

  const {
    assignments,
    submissions,
    students,
    addAssignment,
    submitAssignment,
    deleteAssignment,
    updateAssignment,
    getStudentSubmissions,
    getAssignmentSubmissions,
    getAssignmentStats,
    resetData
  } = context;

  // Filter assignments based on user role
  const userAssignments = useMemo(() => {
    if (!currentUser) return [];

    if (currentUser.role === 'admin') {
      // Admins see only their created assignments
      return assignments.filter(a => a.createdBy === currentUser.id);
    }

    // Students see all assignments
    return assignments;
  }, [assignments, currentUser]);

  // Get user's submissions
  const userSubmissions = useMemo(() => {
    if (!currentUser || currentUser.role !== 'student') return [];
    return getStudentSubmissions(currentUser.id);
  }, [submissions, currentUser, getStudentSubmissions]);

  // Get assignments with submission status for students
  const assignmentsWithStatus = useMemo(() => {
    if (!currentUser || currentUser.role !== 'student') return [];

    return assignments.map(assignment => {
      const submission = userSubmissions.find(
        sub => sub.assignmentId === assignment.id
      );

      return {
        ...assignment,
        submission: submission || null,
        status: submission?.status || 'not_started',
        isSubmitted: submission?.status === 'submitted',
        submittedAt: submission?.submittedAt || null
      };
    });
  }, [assignments, userSubmissions, currentUser]);

  // Calculate student statistics
  const studentStats = useMemo(() => {
    if (!currentUser || currentUser.role !== 'student') {
      return {
        total: 0,
        submitted: 0,
        pending: 0,
        percentage: 0
      };
    }

    const total = assignments.length;
    const submitted = userSubmissions.filter(s => s.status === 'submitted').length;
    const pending = total - submitted;
    const percentage = total > 0 ? (submitted / total) * 100 : 0;

    return { total, submitted, pending, percentage };
  }, [assignments, userSubmissions, currentUser]);

  // Calculate admin statistics
  const adminStats = useMemo(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      return {
        totalAssignments: 0,
        totalStudents: 0,
        totalSubmissions: 0,
        totalPossible: 0,
        avgCompletion: 0
      };
    }

    const myAssignments = assignments.filter(a => a.createdBy === currentUser.id);
    const totalAssignments = myAssignments.length;
    const totalStudents = students.length;
    const totalPossible = totalAssignments * totalStudents;

    const totalSubmissions = submissions.filter(
      sub => sub.status === 'submitted' && 
      myAssignments.some(a => a.id === sub.assignmentId)
    ).length;

    const avgCompletion = totalPossible > 0 
      ? (totalSubmissions / totalPossible) * 100 
      : 0;

    return {
      totalAssignments,
      totalStudents,
      totalSubmissions,
      totalPossible,
      avgCompletion
    };
  }, [assignments, students, submissions, currentUser]);

  // Get pending assignments for students
  const pendingAssignments = useMemo(() => {
    if (!currentUser || currentUser.role !== 'student') return [];
    
    return assignmentsWithStatus.filter(a => a.status !== 'submitted');
  }, [assignmentsWithStatus, currentUser]);

  // Get completed assignments for students
  const completedAssignments = useMemo(() => {
    if (!currentUser || currentUser.role !== 'student') return [];
    
    return assignmentsWithStatus.filter(a => a.status === 'submitted');
  }, [assignmentsWithStatus, currentUser]);

  // Get overdue assignments
  const overdueAssignments = useMemo(() => {
    if (!currentUser || currentUser.role !== 'student') return [];
    
    const now = new Date();
    return assignmentsWithStatus.filter(a => {
      const deadline = new Date(a.deadline);
      return deadline < now && a.status !== 'submitted';
    });
  }, [assignmentsWithStatus, currentUser]);

  // Check if student can submit an assignment
  const canSubmitAssignment = (assignmentId) => {
    if (!currentUser || currentUser.role !== 'student') return false;

    const submission = userSubmissions.find(s => s.assignmentId === assignmentId);
    return !submission || submission.status !== 'submitted';
  };

  // Get assignment by ID
  const getAssignmentById = (assignmentId) => {
    return assignments.find(a => a.id === assignmentId);
  };

  // Get submission by assignment ID (for current student)
  const getSubmissionByAssignmentId = (assignmentId) => {
    if (!currentUser || currentUser.role !== 'student') return null;
    
    return userSubmissions.find(s => s.assignmentId === assignmentId);
  };

  // Sort assignments by different criteria
  const sortAssignments = (assignmentsList, sortBy = 'deadline') => {
    const sorted = [...assignmentsList];

    switch (sortBy) {
      case 'deadline':
        return sorted.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
      case 'title':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case 'status':
        return sorted.sort((a, b) => {
          const statusOrder = { submitted: 0, not_started: 1 };
          return (statusOrder[a.status] || 2) - (statusOrder[b.status] || 2);
        });
      case 'created':
        return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      default:
        return sorted;
    }
  };

  // Filter assignments by status
  const filterAssignmentsByStatus = (status) => {
    if (!currentUser || currentUser.role !== 'student') return [];

    if (status === 'all') return assignmentsWithStatus;
    if (status === 'pending') return pendingAssignments;
    if (status === 'submitted') return completedAssignments;
    if (status === 'overdue') return overdueAssignments;

    return assignmentsWithStatus;
  };

  return {
    // Core data
    assignments: userAssignments,
    allAssignments: assignments,
    submissions,
    students,
    
    // Student-specific data
    assignmentsWithStatus,
    userSubmissions,
    pendingAssignments,
    completedAssignments,
    overdueAssignments,
    
    // Statistics
    studentStats,
    adminStats,
    
    // CRUD operations
    addAssignment,
    submitAssignment,
    deleteAssignment,
    updateAssignment,
    
    // Query functions
    getAssignmentById,
    getSubmissionByAssignmentId,
    getStudentSubmissions,
    getAssignmentSubmissions,
    getAssignmentStats,
    canSubmitAssignment,
    
    // Utility functions
    sortAssignments,
    filterAssignmentsByStatus,
    resetData
  };
};

export default useAssignments;