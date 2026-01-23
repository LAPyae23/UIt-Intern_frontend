export type UserRole = 'student' | 'company' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student {
  id: string;
  username: string;
  email: string;
  studentCode: string;
  major: string;
  gpa: number;
  year: number;
  bio?: string;
  phone?: string;
  resumeUrl?: string;
}

export interface Company {
  id: string;
  name: string;
  email: string;
  website: string;
  address: string;
  logo?: string;
  verified: boolean;
  description?: string;
}

export interface Internship {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  companyLogo?: string;
  description: string;
  location: string;
  requirements: string[];
  employmentType: 'full-time' | 'part-time' | 'remote' | 'hybrid';
  slots: number;
  slotsAvailable: number;
  startDate: string;
  endDate: string;
  published: boolean;
  createdAt: string;
}

export type ApplicationStatus = 'applied' | 'cv-review' | 'interview-invite' | 'result';

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  studentMajor: string;
  studentGpa: number;
  studentYear: number;
  internshipId: string;
  internshipTitle: string;
  companyName: string;
  status: ApplicationStatus;
  kanbanColumn: 'new' | 'review' | 'interview' | 'hired' | 'rejected';
  appliedAt: string;
  interviewDate?: string;
}

export interface SeniorExperience {
  id: string;
  seniorName: string;
  companyName: string;
  rating: number;
  reviewBody: string;
  avatar?: string;
  createdAt: string;
}

export interface SystemSettings {
  maxApplicationLimit: number;
  internshipDurationDefault: number;
}
