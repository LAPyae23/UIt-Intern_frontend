import { z } from 'zod';

const personalInfoSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string(),
  location: z.string(),
  linkedin: z.string().optional(),
  website: z.string().optional(),
  birthDate: z.string().optional(),
  gender: z.string().optional(),
  address: z.string().optional(),
  photo: z.string().optional(),
});

const educationItemSchema = z.object({
  school: z.string().min(1, 'School is required'),
  degree: z.string(),
  major: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  description: z.string().optional(),
});

const experienceItemSchema = z.object({
  company: z.string().min(1, 'Company is required'),
  role: z.string().min(1, 'Role is required'),
  startDate: z.string(),
  endDate: z.string(),
  description: z.string().min(1, 'Description is required'),
});

const projectItemSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  description: z.string().min(1, 'Description is required'),
  url: z.string().optional(),
});

const itpecCertSchema = z.object({
  name: z.string().min(1, 'Certification name is required'),
  level: z.string().optional(),
});

export const resumeBuilderSchema = z.object({
  personalInfo: personalInfoSchema,
  professionalSummary: z.string(),
  education: z.array(educationItemSchema).min(1, 'At least one education entry is required'),
  experience: z.array(experienceItemSchema),
  projects: z.array(projectItemSchema),
  skills: z.array(z.string()),
  certifications: z.array(z.string()),
  itpecEnabled: z.boolean().default(false),
  itpecCerts: z.array(itpecCertSchema),
});

export type ResumeBuilderSchemaType = z.infer<typeof resumeBuilderSchema>;
