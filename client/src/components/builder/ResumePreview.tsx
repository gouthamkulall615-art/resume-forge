import { useState } from 'react';
import { useResumeContext } from '../../context/ResumeContext';
import { Download, Loader2 } from 'lucide-react';
import type { TemplateId } from '@shared/types/resume';

export const ResumePreview = () => {
  const { resumeData } = useResumeContext();
  const [isExporting, setIsExporting] = useState(false);
  const [template, setTemplate] = useState<TemplateId>('professional');

  if (!resumeData) return null;

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const response = await fetch(`${baseUrl}/api/export/pdf`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume: resumeData, templateId: template }),
      });

      if (!response.ok) throw new Error('Export failed');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `resume_${resumeData.contact.fullName.replace(/\s+/g, '_')}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert('Failed to export PDF');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-100 rounded-2xl overflow-hidden shadow-sm border border-dark-border">
      <div className="bg-dark-card border-b border-dark-border p-4 flex justify-between items-center text-text-main">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-sm">Template:</span>
          <select 
            value={template} 
            onChange={(e) => setTemplate(e.target.value as TemplateId)}
            className="bg-dark-bg border border-dark-border rounded-lg px-3 py-1.5 text-sm outline-none focus:border-primary-500 transition-colors"
          >
            <option value="professional">Professional</option>
            <option value="modern">Modern</option>
            <option value="minimal">Minimal</option>
          </select>
        </div>
        <button 
          onClick={handleExport}
          disabled={isExporting}
          className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm"
        >
          {isExporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
          Export PDF
        </button>
      </div>

      <div className="p-4 md:p-8 overflow-y-auto flex-1 custom-scrollbar">
        {/* Simple React render of the resume for preview */}
        <div className="max-w-[21cm] mx-auto bg-white min-h-[29.7cm] p-10 shadow-sm border border-slate-200 text-slate-900 font-sans">
          
          {/* CONTACT INFO */}
          <div className="text-center border-b border-slate-300 pb-4 mb-4">
            <h1 className="text-3xl font-bold uppercase mb-1">{resumeData.contact.fullName || 'Your Name'}</h1>
            <p className="text-sm text-slate-600 flex flex-wrap justify-center gap-x-2 gap-y-1">
              <span>{resumeData.contact.email}</span>
              {resumeData.contact.phone && <span>| {resumeData.contact.phone}</span>}
              {resumeData.contact.location && <span>| {resumeData.contact.location}</span>}
              {resumeData.contact.linkedin && <span>| {resumeData.contact.linkedin}</span>}
              {resumeData.contact.github && <span>| {resumeData.contact.github}</span>}
              {resumeData.contact.portfolio && <span>| {resumeData.contact.portfolio}</span>}
            </p>
          </div>

          {/* SUMMARY */}
          {resumeData.summary && (
            <div className="mb-6">
              <p className="text-sm leading-relaxed">{resumeData.summary}</p>
            </div>
          )}

          {/* EXPERIENCE */}
          {resumeData.experience && resumeData.experience.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase border-b border-slate-800 mb-2 pb-0.5">Experience</h2>
              <div className="space-y-4">
                {resumeData.experience.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-sm font-bold">{exp.title} <span className="font-normal">at {exp.company}</span></h3>
                      <span className="text-xs text-slate-600 whitespace-nowrap">
                        {exp.startDate} – {exp.endDate || 'Present'} {exp.location && `| ${exp.location}`}
                      </span>
                    </div>
                    {exp.bullets && exp.bullets.length > 0 && (
                      <ul className="list-disc list-outside ml-4 text-sm space-y-0.5">
                        {exp.bullets.map((b, i) => <li key={i} className="text-slate-700">{b}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EDUCATION */}
          {resumeData.education && resumeData.education.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase border-b border-slate-800 mb-2 pb-0.5">Education</h2>
              <div className="space-y-3">
                {resumeData.education.map(edu => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h3 className="text-sm font-bold">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                      <span className="text-xs text-slate-600 whitespace-nowrap">{edu.institution} | {edu.graduationDate}</span>
                    </div>
                    {edu.gpa && <p className="text-xs text-slate-600">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {resumeData.projects && resumeData.projects.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase border-b border-slate-800 mb-2 pb-0.5">Projects</h2>
              <div className="space-y-4">
                {resumeData.projects.map(proj => (
                  <div key={proj.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-sm font-bold">{proj.name}</h3>
                      {proj.url && <span className="text-xs text-slate-600">{proj.url}</span>}
                    </div>
                    {proj.description && <p className="text-sm italic text-slate-700 mb-1">{proj.description}</p>}
                    {proj.bullets && proj.bullets.length > 0 && (
                      <ul className="list-disc list-outside ml-4 text-sm space-y-0.5">
                        {proj.bullets.map((b, i) => <li key={i} className="text-slate-700">{b}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SKILLS */}
          {resumeData.skills && resumeData.skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase border-b border-slate-800 mb-2 pb-0.5">Skills</h2>
              <div className="space-y-1">
                {resumeData.skills.map(skillGroup => (
                  <div key={skillGroup.id} className="text-sm leading-relaxed">
                    <strong className="mr-2 inline-block min-w-[120px]">{skillGroup.category}:</strong> 
                    <span className="text-slate-700">{skillGroup.items.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CERTIFICATIONS */}
          {resumeData.certifications && resumeData.certifications.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase border-b border-slate-800 mb-2 pb-0.5">Certifications</h2>
              <div className="space-y-2">
                {resumeData.certifications.map(cert => (
                  <div key={cert.id} className="flex justify-between items-baseline">
                    <h3 className="text-sm font-bold">{cert.name} {cert.issuer && <span className="font-normal text-slate-700">({cert.issuer})</span>}</h3>
                    {cert.date && <span className="text-xs text-slate-600">{cert.date}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ACHIEVEMENTS */}
          {resumeData.achievements && resumeData.achievements.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase border-b border-slate-800 mb-2 pb-0.5">Achievements</h2>
              <ul className="list-disc list-outside ml-4 text-sm space-y-0.5">
                {resumeData.achievements.map((ach, i) => <li key={i} className="text-slate-700">{ach}</li>)}
              </ul>
            </div>
          )}

          {/* INTERESTS */}
          {resumeData.interests && resumeData.interests.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase border-b border-slate-800 mb-2 pb-0.5">Interests</h2>
              <div className="text-sm text-slate-700 flex flex-wrap gap-4">
                {resumeData.interests.map((int, i) => <span key={i}>{int}</span>)}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
