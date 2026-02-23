import { forwardRef } from 'react';
import type { ResumeFormValues } from '@/types/resume';

interface ResumePreviewCreativeProps {
  data: ResumeFormValues;
}

export const ResumePreviewCreative = forwardRef<HTMLDivElement, ResumePreviewCreativeProps>(
  function ResumePreviewCreative({ data }, ref) {
    const { personalInfo, professionalSummary, education, experience, projects, skills, certifications, itpecEnabled, itpecCerts } = data;

    return (
      <div
        ref={ref}
        className="bg-gradient-to-br from-slate-50 to-slate-100 text-gray-900 p-8 max-w-[210mm] mx-auto font-sans text-sm leading-snug rounded-lg shadow-inner"
        style={{ minHeight: '297mm', boxSizing: 'border-box' }}
      >
        {/* Creative header with accent */}
        <header className="relative pl-4 border-l-4 border-amber-500 mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{personalInfo.fullName}</h1>
          <div className="mt-2 space-y-1 text-slate-600 text-sm">
            <p>{personalInfo.email}</p>
            {personalInfo.phone && <p>{personalInfo.phone}</p>}
            {personalInfo.location && <p>{personalInfo.location}</p>}
            {personalInfo.linkedin && <p className="text-amber-600">{personalInfo.linkedin}</p>}
            {personalInfo.website && <p className="text-amber-600">{personalInfo.website}</p>}
          </div>
        </header>

        {/* Professional Summary */}
        {professionalSummary && (
          <section className="mb-6">
            <h2 className="text-sm font-bold text-amber-700 uppercase tracking-widest mb-2">Summary</h2>
            <p className="text-slate-700 text-justify bg-white/60 p-4 rounded">{professionalSummary}</p>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold text-amber-700 uppercase tracking-widest mb-2">Education</h2>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <div key={i} className="bg-white/80 p-4 rounded-lg">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-slate-900">{edu.school}</h3>
                    <span className="text-xs text-slate-500">{edu.startDate} – {edu.endDate}</span>
                  </div>
                  <p className="text-slate-700">{edu.degree}{edu.major ? `, ${edu.major}` : ''}</p>
                  {edu.description && <p className="text-slate-600 mt-1 text-xs">{edu.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold text-amber-700 uppercase tracking-widest mb-2">Experience</h2>
            <div className="space-y-4">
              {experience.map((exp, i) => (
                <div key={i} className="bg-white/80 p-4 rounded-lg">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-slate-900">{exp.role} • {exp.company}</h3>
                    <span className="text-xs text-slate-500">{exp.startDate} – {exp.endDate}</span>
                  </div>
                  <p className="text-slate-600 mt-2">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold text-amber-700 uppercase tracking-widest mb-2">Projects</h2>
            <div className="space-y-4">
              {projects.map((proj, i) => (
                <div key={i} className="bg-white/80 p-4 rounded-lg">
                  <h3 className="font-semibold text-slate-900">{proj.name}</h3>
                  {proj.url && <p className="text-xs text-amber-600">{proj.url}</p>}
                  <p className="text-slate-600 mt-1">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold text-amber-700 uppercase tracking-widest mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((s, i) => (
                <span key={i} className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {(certifications.length > 0 || (itpecEnabled && itpecCerts.length > 0)) && (
          <section className="mb-6">
            <h2 className="text-sm font-bold text-amber-700 uppercase tracking-widest mb-2">Certifications</h2>
            <ul className="space-y-1 text-slate-700">
              {certifications.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  {c}
                </li>
              ))}
              {itpecEnabled && itpecCerts.map((c, i) => (
                <li key={`itpec-${i}`} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  {c.name}{c.level ? ` (${c.level})` : ''}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }
);
