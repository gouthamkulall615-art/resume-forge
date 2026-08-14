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
      const response = await fetch('http://localhost:3001/api/export/pdf', {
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
        <div className="max-w-[21cm] mx-auto bg-white min-h-[29.7cm] p-10 shadow-sm border border-slate-200">
          <div className="text-center border-b border-slate-300 pb-4 mb-4">
            <h1 className="text-3xl font-bold uppercase mb-1">{resumeData.contact.fullName || 'Your Name'}</h1>
            <p className="text-sm text-slate-600">
              {resumeData.contact.email} {resumeData.contact.phone && `| ${resumeData.contact.phone}`}
            </p>
          </div>

          {resumeData.summary && (
            <div className="mb-6">
              <p className="text-sm">{resumeData.summary}</p>
            </div>
          )}

          {resumeData.experience.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase border-b border-slate-800 mb-2">Experience</h2>
              <div className="space-y-4">
                {resumeData.experience.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-sm font-bold">{exp.title} <span className="font-normal">at {exp.company}</span></h3>
                      <span className="text-xs text-slate-600">{exp.startDate} - {exp.endDate || 'Present'}</span>
                    </div>
                    <ul className="list-disc list-inside text-sm space-y-0.5">
                      {exp.bullets.map((b, i) => <li key={i} className="text-slate-700">{b}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Education & Skills omitted for brevity but visible in exported PDF */}
        </div>
      </div>
    </div>
  );
};
