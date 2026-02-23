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

export type ProfileStatus = 'approved' | 'rejected' | 'pending';

export interface StudentProfile {
  id?: number;
  userId: string;
  name: string;
  email?: string;
  major: string;
  year: string;
  gpa: string;
  about?: string;
  skills?: string[];
  skillsString?: string;
  cvUrl?: string;
  imageUrl?: string;
  phone?: string;
  studentCode?: string;
  feCerificateUrl?: string;
  japaneseCerificateUrl?: string;
  isVerified?: boolean;
  status?: ProfileStatus;
  createdAt?: string;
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
  requirements: string[];     // Maps to requiredSkills
  requiredMajors?: string[];  // NEW: Maps to requiredMajors
  employmentType: 'full-time' | 'part-time' | 'remote' | 'hybrid';
  slots: number;
  slotsAvailable: number;
  duration?: string;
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

export interface InterviewScheduleItem {
  id: string;
  applicationId: string;
  studentId: string;
  companyName: string;
  positionTitle: string;
  date: string;
  time: string;
  format: 'video' | 'in-person';
  locationOrLink: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

/** Matches PostgreSQL interview_results table / backend InterviewResult. */
export interface InterviewResult {
  id: string;
  interviewId?: string | null;
  applicationId?: string | null;
  companyId?: string | null;
  studentId: number | null;
  studentCode?: string | null;
  name?: string | null;
  companyName?: string | null;
  major?: string | null;
  year?: string | null;
  result: string;
  notes?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface SeniorExperience {
  id: string;
  seniorName: string;
  companyName: string;
  rating: number;
  isAnonymous: boolean;
  reviewBody: string;
  avatar?: string;
  createdAt: string;
}

export interface SystemSettings {
  maxApplicationLimit: number;
  internshipDurationDefault: number;
}
export interface Internship {
  id: string;
  title: string;
  // ... existing fields
  type: 'LOCAL' | 'GLOBAL'; 
  published: boolean;
  createdAt: string;
}