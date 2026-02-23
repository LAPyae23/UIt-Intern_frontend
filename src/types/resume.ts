export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  website?: string;
  /** For Asian CV formats (e.g. JIS Rirekisho, Korean) */
  birthDate?: string;
  gender?: string;
  address?: string;
  /** Image URL or base64 data URL for photo */
  photo?: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  major: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  url?: string;
}

export interface ItpecCert {
  name: string;
  level?: string;
}

export interface ResumeFormValues {
  personalInfo: PersonalInfo;
  professionalSummary: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: string[];
  certifications: string[];
  itpecEnabled: boolean;
  itpecCerts: ItpecCert[];
}
