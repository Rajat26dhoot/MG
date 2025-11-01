/**
 * Mock data for development and testing
 * This data will be used to initialize localStorage
 */

// Mock Students
export const initialStudents = [
    {
      id: 'student_1',
      name: 'Alice Johnson',
      email: 'alice@student.com',
      role: 'student',
      enrolledDate: '2025-09-01T00:00:00.000Z'
    },
    {
      id: 'student_2',
      name: 'Bob Smith',
      email: 'bob@student.com',
      role: 'student',
      enrolledDate: '2025-09-01T00:00:00.000Z'
    },
    {
      id: 'student_3',
      name: 'Charlie Davis',
      email: 'charlie@student.com',
      role: 'student',
      enrolledDate: '2025-09-01T00:00:00.000Z'
    },
    {
      id: 'student_4',
      name: 'Diana Martinez',
      email: 'diana@student.com',
      role: 'student',
      enrolledDate: '2025-09-01T00:00:00.000Z'
    },
    {
      id: 'student_5',
      name: 'Ethan Wilson',
      email: 'ethan@student.com',
      role: 'student',
      enrolledDate: '2025-09-01T00:00:00.000Z'
    }
  ];
  
  // Mock Admins
  export const initialAdmins = [
    {
      id: 'admin_1',
      name: 'Dr. Sarah Smith',
      email: 'sarah@professor.com',
      role: 'admin',
      department: 'Computer Science',
      joinedDate: '2024-01-15T00:00:00.000Z'
    },
    {
      id: 'admin_2',
      name: 'Prof. Michael Chen',
      email: 'michael@professor.com',
      role: 'admin',
      department: 'Software Engineering',
      joinedDate: '2024-02-20T00:00:00.000Z'
    }
  ];
  
  // Mock Assignments
  export const initialAssignments = [
    {
      id: 'assign_1',
      title: 'React Fundamentals Project',
      description: 'Build a complete React application demonstrating core concepts including components, props, state, hooks, and event handling. The project should be well-structured and follow best practices.',
      deadline: '2025-11-15T23:59:00.000Z',
      driveLink: 'https://drive.google.com/drive/folders/1example-react-fundamentals',
      createdBy: 'admin_1',
      createdAt: '2025-10-25T10:00:00.000Z'
    },
    {
      id: 'assign_2',
      title: 'JavaScript ES6+ Features',
      description: 'Create a comprehensive guide demonstrating modern JavaScript features including arrow functions, destructuring, spread operators, async/await, and modules. Include practical examples and use cases.',
      deadline: '2025-11-20T23:59:00.000Z',
      driveLink: 'https://drive.google.com/drive/folders/2example-javascript-es6',
      createdBy: 'admin_1',
      createdAt: '2025-10-26T14:30:00.000Z'
    },
    {
      id: 'assign_3',
      title: 'Responsive Web Design Challenge',
      description: 'Design and develop a fully responsive website that works seamlessly across desktop, tablet, and mobile devices. Use Tailwind CSS or CSS Grid/Flexbox. Include accessibility features.',
      deadline: '2025-11-25T23:59:00.000Z',
      driveLink: 'https://drive.google.com/drive/folders/3example-responsive-design',
      createdBy: 'admin_1',
      createdAt: '2025-10-27T09:15:00.000Z'
    },
    {
      id: 'assign_4',
      title: 'REST API Integration',
      description: 'Build an application that consumes a REST API, displays the data in a user-friendly interface, and implements proper error handling. Use fetch or axios for API calls.',
      deadline: '2025-12-01T23:59:00.000Z',
      driveLink: 'https://drive.google.com/drive/folders/4example-rest-api',
      createdBy: 'admin_1',
      createdAt: '2025-10-28T16:45:00.000Z'
    },
    {
      id: 'assign_5',
      title: 'State Management with Context API',
      description: 'Create a multi-page application using React Context API for state management. Demonstrate proper context usage, avoiding prop drilling, and implementing global state.',
      deadline: '2025-12-05T23:59:00.000Z',
      driveLink: 'https://drive.google.com/drive/folders/5example-context-api',
      createdBy: 'admin_1',
      createdAt: '2025-10-29T11:20:00.000Z'
    },
    {
      id: 'assign_6',
      title: 'Testing React Components',
      description: 'Write comprehensive unit tests for React components using Jest and React Testing Library. Include tests for component rendering, user interactions, and edge cases.',
      deadline: '2025-12-10T23:59:00.000Z',
      driveLink: 'https://drive.google.com/drive/folders/6example-testing',
      createdBy: 'admin_1',
      createdAt: '2025-10-30T13:00:00.000Z'
    }
  ];
  
  // Mock Submissions
  // Generate submissions for all students for each assignment
  export const initialSubmissions = [];
  
  initialAssignments.forEach(assignment => {
    initialStudents.forEach((student, index) => {
      // Create varied submission statuses for realism
      let status = 'not_started';
      let submittedAt = null;
      let confirmedAt = null;
  
      // First two assignments: most students have submitted
      if (assignment.id === 'assign_1' || assignment.id === 'assign_2') {
        if (index < 4) { // 4 out of 5 students submitted
          status = 'submitted';
          submittedAt = new Date(new Date(assignment.createdAt).getTime() + (index + 1) * 24 * 60 * 60 * 1000).toISOString();
          confirmedAt = submittedAt;
        }
      }
      // Third assignment: half submitted
      else if (assignment.id === 'assign_3') {
        if (index < 3) { // 3 out of 5 students submitted
          status = 'submitted';
          submittedAt = new Date(new Date(assignment.createdAt).getTime() + (index + 2) * 24 * 60 * 60 * 1000).toISOString();
          confirmedAt = submittedAt;
        }
      }
      // Fourth assignment: few submitted
      else if (assignment.id === 'assign_4') {
        if (index < 2) { // 2 out of 5 students submitted
          status = 'submitted';
          submittedAt = new Date(new Date(assignment.createdAt).getTime() + (index + 1) * 24 * 60 * 60 * 1000).toISOString();
          confirmedAt = submittedAt;
        }
      }
      // Last two assignments: none submitted (future deadlines)
      else {
        status = 'not_started';
      }
  
      initialSubmissions.push({
        id: `sub_${assignment.id}_${student.id}`,
        assignmentId: assignment.id,
        studentId: student.id,
        status,
        submittedAt,
        confirmedAt
      });
    });
  });
  
  // All users (students + admins)
  export const initialUsers = [...initialStudents, ...initialAdmins];
  
  // Export default mock data object
  export default {
    students: initialStudents,
    admins: initialAdmins,
    assignments: initialAssignments,
    submissions: initialSubmissions,
    users: initialUsers
  };