import type { Student, Assignment, Grade, SubjectAttendance, Notification, SemesterGrade } from '../types';

export const DUMMY_STUDENT: Student = {
  name: 'Parikshit',
  email: 'parikshit@university.edu',
  course: 'B.Sc. Computer Science',
  year: 3,
  avatar: 'https://picsum.photos/seed/student_avatar/200',
  gpa: 3.7, // Updated to latest semester GPA
};

export const DUMMY_ASSIGNMENTS: Assignment[] = [
  { id: 1, subject: 'Data Structures', title: 'Implement a Binary Search Tree', deadline: '2024-09-15', status: 'Pending' },
  { id: 2, subject: 'Algorithms', title: 'Analysis of Sorting Algorithms', deadline: '2024-09-20', status: 'Pending' },
  { id: 3, subject: 'Web Development', title: 'React Portfolio Project', deadline: '2024-08-30', status: 'Submitted' },
  { id: 4, subject: 'Database Systems', title: 'SQL Query Optimization', deadline: '2024-09-22', status: 'Pending' },
  { id: 5, subject: 'Operating Systems', title: 'Memory Management Simulation', deadline: '2024-09-05', status: 'Submitted' },
  { id: 6, subject: 'Computer Networks', title: 'Packet Sniffing Lab', deadline: '2024-09-28', status: 'Pending' },
  { id: 7, subject: 'Artificial Intelligence', title: 'Search Algorithms Paper', deadline: '2024-10-05', status: 'Pending' },
];

export const DUMMY_GRADES: Grade[] = [
  { subject: 'Data Structures', marks: 92, grade: 'A+' },
  { subject: 'Algorithms', marks: 88, grade: 'A' },
  { subject: 'Web Development', marks: 95, grade: 'A+' },
  { subject: 'Database Systems', marks: 85, grade: 'A' },
  { subject: 'Operating Systems', marks: 82, grade: 'B' },
  { subject: 'Linear Algebra', marks: 78, grade: 'B' },
];

export const DUMMY_SEMESTER_GRADES: SemesterGrade[] = [
    { semester: "Fall 2022", gpa: 3.5 },
    { semester: "Spring 2023", gpa: 3.9 },
    { semester: "Fall 2023", gpa: 3.4 },
    { semester: "Spring 2024", gpa: 3.8 },
    { semester: "Summer 2024", gpa: 3.2 },
    { semester: "Fall 2024", gpa: 3.7 },
];

export const DUMMY_ATTENDANCE: SubjectAttendance[] = [
  {
    subject: 'Overall',
    records: [
      { month: 'Jan', attended: 19, total: 20 },
      { month: 'Feb', attended: 12, total: 20 },
      { month: 'Mar', attended: 20, total: 20 },
      { month: 'Apr', attended: 15, total: 20 },
      { month: 'May', attended: 19, total: 20 },
      { month: 'Jun', attended: 10, total: 20 },
    ],
  },
  {
    subject: 'Data Structures',
    records: [
        { month: 'Jan', attended: 8, total: 8 },
        { month: 'Feb', attended: 5, total: 8 },
        { month: 'Mar', attended: 8, total: 8 },
    ]
  },
  {
    subject: 'Algorithms',
    records: [
        { month: 'Jan', attended: 6, total: 8 },
        { month: 'Feb', attended: 8, total: 8 },
        { month: 'Mar', attended: 4, total: 8 },
    ]
  }
];

export const DUMMY_NOTIFICATIONS: Notification[] = [
  { id: 1, message: 'Mid-term exam schedule released', details: 'The schedule for the upcoming mid-term examinations has been published on the university portal. Please check your respective courses for details.', timestamp: '2 days ago', read: false },
  { id: 2, message: 'Assignment deadline reminder', details: 'This is a reminder that your Web Development project is due tomorrow. No extensions will be granted.', timestamp: '1 day ago', read: true },
  { id: 3, message: 'Library closure notice', details: 'The central library will be closed this weekend for maintenance. All borrowed books due this weekend can be returned on Monday without a fine.', timestamp: '4 days ago', read: false },
  { id: 4, message: 'Guest lecture on AI', details: 'A guest lecture on "The Future of Artificial Intelligence" will be held on Friday at 3 PM in the main auditorium. All students are invited.', timestamp: '5 days ago', read: true },
];