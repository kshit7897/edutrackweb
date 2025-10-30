
export interface Student {
  name: string;
  email: string;
  course: string;
  year: number;
  avatar: string;
  gpa: number;
}

export interface Assignment {
  id: number;
  subject: string;
  title: string;
  deadline: string;
  status: 'Pending' | 'Submitted';
}

export interface Grade {
  subject: string;
  marks: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
}

export interface SemesterGrade {
  semester: string;
  gpa: number;
}

export interface AttendanceRecord {
  month: string;
  attended: number;
  total: number;
}

export interface SubjectAttendance {
  subject: string;
  records: AttendanceRecord[];
}

export interface Notification {
  id: number;
  message: string;
  details: string;
  timestamp: string;
  read: boolean;
}
