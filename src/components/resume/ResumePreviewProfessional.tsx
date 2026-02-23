import { forwardRef } from 'react';
import type { ResumeFormValues } from '@/types/resume';
import { Mail, Phone, MapPin, Linkedin, Globe, Award, Briefcase, GraduationCap, FolderOpen } from 'lucide-react';

interface ResumePreviewProfessionalProps {
  data: ResumeFormValues;
}

export const ResumePreviewProfessional = forwardRef<HTMLDivElement, ResumePreviewProfessionalProps>(
  function ResumePreviewProfessional({ data }, ref) {
    const { personalInfo, professionalSummary, education, experience, projects, skills, certifications, itpecEnabled, itpecCerts } = data;

    return (
      <div
        ref={ref}
        className="bg-white text-gray-900 p-8 max-w-[210mm] mx-auto font-sans text-sm leading-snug"
        style={{ minHeight: '297mm', boxSizing: 'border-box' }}
      >
        {/* Header */}
        <header className="border-b-2 border-slate-800 pb-4 mb-6">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{personalInfo.fullName}</h1>
          <div className="flex flex-wrap gap-4 mt-2 text-slate-600 text-xs">
            <span className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              {personalInfo.email}
            </span>
            {personalInfo.phone && (
              <span className="flex items-center gap-1">
                <Phone className="h-3 w-3" />
                {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {personalInfo.location}
              </span>
            )}
            {personalInfo.linkedin && (
              <span className="flex items-center gap-1">
                <Linkedin className="h-3 w-3" />
                {personalInfo.linkedin}
              </span>
            )}
            {personalInfo.website && (
              <span className="flex items-center gap-1">
                <Globe className="h-3 w-3" />
                {personalInfo.website}
              </span>
            )}
          </div>
        </header>

        {/* Professional Summary */}
        {professionalSummary && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2 flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Professional Summary
            </h2>
            <p className="text-slate-700 text-justify">{professionalSummary}</p>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2 flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Education
            </h2>
            {education.map((edu, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-slate-900">{edu.school}</h3>
                  <span className="text-xs text-slate-500">{edu.startDate} – {edu.endDate}</span>
                </div>
                <p className="text-slate-700">
                  {edu.degree}{edu.major ? ` in ${edu.major}` : ''}
                </p>
                {edu.description && <p className="text-slate-600 mt-1 text-xs">{edu.description}</p>}
              </div>
            ))}
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2 flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Experience
            </h2>
            {experience.map((exp, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-slate-900">{exp.role} at {exp.company}</h3>
                  <span className="text-xs text-slate-500">{exp.startDate} – {exp.endDate}</span>
                </div>
                <p className="text-slate-600 mt-1">{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2 flex items-center gap-2">
              <FolderOpen className="h-4 w-4" />
              Projects
            </h2>
            {projects.map((proj, i) => (
              <div key={i} className="mb-4">
                <h3 className="font-semibold text-slate-900">{proj.name}</h3>
                {proj.url && (
                  <a href={proj.url} className="text-xs text-blue-600 hover:underline">{proj.url}</a>
                )}
                <p className="text-slate-600 mt-1">{proj.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Skills
            </h2>
            <p className="text-slate-700">{skills.join(' • ')}</p>
          </section>
        )}

        {/* Certifications */}
        {(certifications.length > 0 || (itpecEnabled && itpecCerts.length > 0)) && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2 flex items-center gap-2">
              <Award className="h-4 w-4" />
              Certifications
            </h2>
            <ul className="list-disc list-inside text-slate-700 space-y-1">
              {certifications.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
              {itpecEnabled && itpecCerts.map((c, i) => (
                <li key={`itpec-${i}`}>{c.name}{c.level ? ` (${c.level})` : ''}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }
);
