import { forwardRef } from 'react';
import type { ResumeFormValues } from '@/types/resume';

interface ResumePreviewJapaneseProps {
  data: ResumeFormValues;
}

/** JIS Standard Rirekisho (履歴書) - table-based bordered layout */
export const ResumePreviewJapanese = forwardRef<HTMLDivElement, ResumePreviewJapaneseProps>(
  function ResumePreviewJapanese({ data }, ref) {
    const { personalInfo, professionalSummary, education, experience, certifications, itpecEnabled, itpecCerts } = data;

    const allCerts: string[] = [
      ...(certifications ?? []),
      ...(itpecEnabled ? (itpecCerts ?? []).map((c) => c.name + (c.level ? ` (${c.level})` : '')) : []),
    ];

    return (
      <div
        ref={ref}
        className="bg-white text-gray-900 p-6 max-w-[210mm] mx-auto font-sans text-sm"
        style={{ minHeight: '297mm', boxSizing: 'border-box' }}
      >
        {/* Title */}
        <h1 className="text-center text-lg font-bold mb-6 border-b border-black pb-2">
          履歴書 (Rirekisho)
        </h1>

        {/* Profile Table */}
        <table className="w-full border-collapse border border-black text-sm mb-4">
          <tbody>
            <tr>
              <td className="border border-black w-24 px-2 py-1 align-top bg-gray-50 font-medium">
                氏名
              </td>
              <td className="border border-black px-3 py-2" colSpan={3}>
                {personalInfo.fullName}
              </td>
              <td rowSpan={4} className="border border-black w-28 align-top p-2">
                {personalInfo.photo ? (
                  <img src={personalInfo.photo} alt="" className="w-full aspect-[3/4] object-cover" />
                ) : (
                  <div className="w-full aspect-[3/4] bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                    Photo
                  </div>
                )}
              </td>
            </tr>
            <tr>
              <td className="border border-black px-2 py-1 align-top bg-gray-50 font-medium">
                生年月日
              </td>
              <td className="border border-black px-3 py-1">{personalInfo.birthDate || '—'}</td>
              <td className="border border-black w-16 px-2 py-1 align-top bg-gray-50 font-medium">
                性別
              </td>
              <td className="border border-black px-3 py-1">{personalInfo.gender || '—'}</td>
            </tr>
            <tr>
              <td className="border border-black px-2 py-1 align-top bg-gray-50 font-medium">
                現住所
              </td>
              <td className="border border-black px-3 py-2" colSpan={3}>
                {personalInfo.address || personalInfo.location || '—'}
              </td>
            </tr>
            <tr>
              <td className="border border-black px-2 py-1 align-top bg-gray-50 font-medium">
                連絡先
              </td>
              <td className="border border-black px-3 py-2" colSpan={3}>
                {personalInfo.phone && <span>{personalInfo.phone} / </span>}
                {personalInfo.email}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Education & Work Experience - Combined chronological */}
        <table className="w-full border-collapse border border-black text-sm mb-4">
          <thead>
            <tr>
              <th className="border border-black px-2 py-2 bg-gray-50 font-medium w-28">
                年月
              </th>
              <th className="border border-black px-3 py-2 bg-gray-50 font-medium text-left">
                学歴・職歴
              </th>
            </tr>
          </thead>
          <tbody>
            {education.map((edu, i) => (
              <tr key={`edu-${i}`}>
                <td className="border border-black px-2 py-1 align-top">
                  {edu.startDate} ～ {edu.endDate}
                </td>
                <td className="border border-black px-3 py-1">
                  {edu.school} {edu.degree}{edu.major ? ` ${edu.major}` : ''}
                  {edu.description && <span className="block text-gray-600 text-xs mt-0.5">{edu.description}</span>}
                </td>
              </tr>
            ))}
            {experience.map((exp, i) => (
              <tr key={`exp-${i}`}>
                <td className="border border-black px-2 py-1 align-top">
                  {exp.startDate} ～ {exp.endDate}
                </td>
                <td className="border border-black px-3 py-1">
                  {exp.company} - {exp.role}
                  <span className="block text-gray-600 text-xs mt-0.5">{exp.description}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Licenses & Qualifications */}
        <table className="w-full border-collapse border border-black text-sm mb-4">
          <thead>
            <tr>
              <th className="border border-black px-2 py-2 bg-gray-50 font-medium w-28">
                免許・資格
              </th>
              <th className="border border-black px-3 py-2 bg-gray-50 font-medium text-left">
                取得年月
              </th>
            </tr>
          </thead>
          <tbody>
            {allCerts.length > 0 ? (
              allCerts.map((c, i) => (
                <tr key={i}>
                  <td className="border border-black px-3 py-2">{c}</td>
                  <td className="border border-black px-3 py-2">—</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="border border-black px-3 py-2">—</td>
                <td className="border border-black px-3 py-2">—</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Motivation / 志望動機・本人希望欄 */}
        <table className="w-full border-collapse border border-black text-sm">
          <thead>
            <tr>
              <th className="border border-black px-2 py-2 bg-gray-50 font-medium w-28 align-top">
                志望動機・本人希望
              </th>
              <th className="border border-black px-3 py-2 bg-gray-50 font-medium text-left">
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-black px-3 py-4 align-top" colSpan={2}>
                {professionalSummary || '—'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
);
