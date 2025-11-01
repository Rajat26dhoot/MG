import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from './AuthContext';
import { initialAssignments, initialSubmissions, initialStudents } from '../utils/mockData';

const AssignmentContext = createContext(null);

export const useAssignmentContext = () => {
  const context = useContext(AssignmentContext);
  if (!context) {
    throw new Error('useAssignmentContext must be used within an AssignmentProvider');
  }
  return context;
};

export const AssignmentProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [assignments, setAssignments] = useLocalStorage('assignments', initialAssignments);
  const [submissions, setSubmissions] = useLocalStorage('submissions', initialSubmissions);
  const [students] = useLocalStorage('students', initialStudents);

  // Add new assignment (Admin only)
  const addAssignment = (assignmentData) => {
    if (currentUser?.role !== 'admin') {
      throw new Error('Only admins can create assignments');
    }

    const newAssignment = {
      id: `assign_${Date.now()}`,
      ...assignmentData,
      createdBy: currentUser.id,
      createdAt: new Date().toISOString()
    };

    setAssignments(prev => [...prev, newAssignment]);

    // Create submission records for all students
    const newSubmissions = students.map(student => ({
      id: `sub_${Date.now()}_${student.id}`,
      assignmentId: newAssignment.id,
      studentId: student.id,
      status: 'not_started',
      submittedAt: null,
      confirmedAt: null
    }));

    setSubmissions(prev => [...prev, ...newSubmissions]);

    return newAssignment;
  };

  // Submit assignment (Student only)
  const submitAssignment = (assignmentId) => {
    if (currentUser?.role !== 'student') {
      throw new Error('Only students can submit assignments');
    }

    const now = new Date().toISOString();

    setSubmissions(prev =>
      prev.map(sub => {
        if (sub.assignmentId === assignmentId && sub.studentId === currentUser.id) {
          return {
            ...sub,
            status: 'submitted',
            submittedAt: now,
            confirmedAt: now
          };
        }
        return sub;
      })
    );
  };

  // Delete assignment (Admin only)
  const deleteAssignment = (assignmentId) => {
    if (currentUser?.role !== 'admin') {
      throw new Error('Only admins can delete assignments');
    }

    setAssignments(prev => prev.filter(a => a.id !== assignmentId));
    setSubmissions(prev => prev.filter(s => s.assignmentId !== assignmentId));
  };

  // Update assignment (Admin only)
  const updateAssignment = (assignmentId, updates) => {
    if (currentUser?.role !== 'admin') {
      throw new Error('Only admins can update assignments');
    }

    setAssignments(prev =>
      prev.map(assignment =>
        assignment.id === assignmentId
          ? { ...assignment, ...updates }
          : assignment
      )
    );
  };

  // Get student's submissions
  const getStudentSubmissions = (studentId) => {
    return submissions.filter(sub => sub.studentId === studentId);
  };

  // Get assignment submissions
  const getAssignmentSubmissions = (assignmentId) => {
    return submissions.filter(sub => sub.assignmentId === assignmentId);
  };

  // Get submission statistics for an assignment
  const getAssignmentStats = (assignmentId) => {
    const assignmentSubs = getAssignmentSubmissions(assignmentId);
    const total = assignmentSubs.length;
    const submitted = assignmentSubs.filter(s => s.status === 'submitted').length;
    const percentage = total > 0 ? (submitted / total) * 100 : 0;

    return {
      total,
      submitted,
      pending: total - submitted,
      percentage
    };
  };

  // Reset all data (for demo purposes)
  const resetData = () => {
    setAssignments(initialAssignments);
    setSubmissions(initialSubmissions);
  };

  const value = {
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
  };

  return (
    <AssignmentContext.Provider value={value}>
      {children}
    </AssignmentContext.Provider>
  );
};

export default AssignmentContext;