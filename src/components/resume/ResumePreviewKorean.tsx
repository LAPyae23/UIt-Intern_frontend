import { forwardRef } from 'react';
import type { ResumeFormValues } from '@/types/resume';

interface ResumePreviewKoreanProps {
  data: ResumeFormValues;
}

/** Korean Standard Basic resume - table-based bordered layout */
export const ResumePreviewKorean = forwardRef<HTMLDivElement, ResumePreviewKoreanProps>(
  function ResumePreviewKorean({ data }, ref) {
    const {
      personalInfo,
      professionalSummary,
      education,
      experience,
      certifications,
      itpecEnabled,
      itpecCerts,
    } = data;

    const allCerts = [
      ...(certifications ?? []),
      ...(itpecEnabled
        ? (itpecCerts ?? []).map((c) => c.name + (c.level ? ` (${c.level})` : ''))
        : []),
    ];

    return (
      <div
        ref={ref}
        className="bg-white text-gray-900 p-6 max-w-[210mm] mx-auto font-sans text-sm"
        style={{ minHeight: '297mm', boxSizing: 'border-box' }}
      >
        <h1 className="text-center text-lg font-bold mb-6 border-b-2 border-gray-800 pb-2">
          이력서 (Resume)
        </h1>

        {/* Photo & Info Table */}
        <table className="w-full border-collapse border border-gray-700 text-sm mb-4">
          <tbody>
            <tr>
              <td
                rowSpan={5}
                className="border border-gray-700 w-28 p-2 align-top bg-gray-50"
              >
                {personalInfo.photo ? (
                  <img
                    src={personalInfo.photo}
                    alt=""
                    className="w-full aspect-[3/4] object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[3/4] bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                    사진
                  </div>
                )}
              </td>
              <td className="border border-gray-700 w-24 px-2 py-1 bg-gray-100 font-medium">
                성명
              </td>
              <td className="border border-gray-700 px-3 py-2">
                {personalInfo.fullName}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-700 px-2 py-1 bg-gray-100 font-medium">
                생년월일
              </td>
              <td className="border border-gray-700 px-3 py-1">
                {personalInfo.birthDate || '—'}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-700 px-2 py-1 bg-gray-100 font-medium">
                연락처
              </td>
              <td className="border border-gray-700 px-3 py-1">
                {personalInfo.phone || '—'} / {personalInfo.email}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-700 px-2 py-1 bg-gray-100 font-medium">
                주소
              </td>
              <td className="border border-gray-700 px-3 py-2">
                {personalInfo.address || personalInfo.location || '—'}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-700 px-2 py-1 bg-gray-100 font-medium">
                성별
              </td>
              <td className="border border-gray-700 px-3 py-1">
                {personalInfo.gender || '—'}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Education */}
        <table className="w-full border-collapse border border-gray-700 text-sm mb-4">
          <thead>
            <tr>
              <th
                colSpan={4}
                className="border border-gray-700 px-3 py-2 bg-gray-100 font-semibold text-left"
              >
                학력사항
              </th>
            </tr>
            <tr>
              <th className="border border-gray-700 px-2 py-1 bg-gray-50 w-24">
                기간
              </th>
              <th className="border border-gray-700 px-2 py-1 bg-gray-50">
                학교명
              </th>
              <th className="border border-gray-700 px-2 py-1 bg-gray-50">
                전공
              </th>
              <th className="border border-gray-700 px-2 py-1 bg-gray-50">
                학위
              </th>
            </tr>
          </thead>
          <tbody>
            {education.length > 0 ? (
              education.map((edu, i) => (
                <tr key={i}>
                  <td className="border border-gray-700 px-2 py-1">
                    {edu.startDate} ~ {edu.endDate}
                  </td>
                  <td className="border border-gray-700 px-2 py-1">{edu.school}</td>
                  <td className="border border-gray-700 px-2 py-1">{edu.major}</td>
                  <td className="border border-gray-700 px-2 py-1">{edu.degree}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="border border-gray-700 px-2 py-2" colSpan={4}>
                  —
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Experience */}
        <table className="w-full border-collapse border border-gray-700 text-sm mb-4">
          <thead>
            <tr>
              <th
                colSpan={4}
                className="border border-gray-700 px-3 py-2 bg-gray-100 font-semibold text-left"
              >
                경력사항
              </th>
            </tr>
            <tr>
              <th className="border border-gray-700 px-2 py-1 bg-gray-50 w-24">
                기간
              </th>
              <th className="border border-gray-700 px-2 py-1 bg-gray-50">
                회사명
              </th>
              <th className="border border-gray-700 px-2 py-1 bg-gray-50">
                직위
              </th>
              <th className="border border-gray-700 px-2 py-1 bg-gray-50">
                업무내용
              </th>
            </tr>
          </thead>
          <tbody>
            {experience.length > 0 ? (
              experience.map((exp, i) => (
                <tr key={i}>
                  <td className="border border-gray-700 px-2 py-1">
                    {exp.startDate} ~ {exp.endDate}
                  </td>
                  <td className="border border-gray-700 px-2 py-1">{exp.company}</td>
                  <td className="border border-gray-700 px-2 py-1">{exp.role}</td>
                  <td className="border border-gray-700 px-2 py-1">
                    {exp.description}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="border border-gray-700 px-2 py-2" colSpan={4}>
                  —
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Certifications */}
        <table className="w-full border-collapse border border-gray-700 text-sm mb-4">
          <thead>
            <tr>
              <th
                colSpan={2}
                className="border border-gray-700 px-3 py-2 bg-gray-100 font-semibold text-left"
              >
                자격증
              </th>
            </tr>
          </thead>
          <tbody>
            {allCerts.length > 0 ? (
              allCerts.map((c, i) => (
                <tr key={i}>
                  <td className="border border-gray-700 px-3 py-2" colSpan={2}>
                    {c}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="border border-gray-700 px-3 py-2" colSpan={2}>
                  —
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Self Introduction (자기소개서) */}
        <table className="w-full border-collapse border border-gray-700 text-sm">
          <thead>
            <tr>
              <th className="border border-gray-700 px-3 py-2 bg-gray-100 font-semibold text-left">
                자기소개
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-700 px-3 py-4 align-top">
                {professionalSummary || '—'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
);
