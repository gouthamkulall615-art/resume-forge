import { useState } from 'react';
import { useResumeApi } from '../hooks/useResumeApi';
import { useResumeContext } from '../context/ResumeContext';
import { Wand2, Loader2, Target, ArrowRight, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import type { TailorResult } from '@shared/types/resume';

export const TailorPage = () => {
  const { resumeData, setResumeData } = useResumeContext();
  const { tailor, isLoading, error } = useResumeApi();
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState<TailorResult | null>(null);

  if (!resumeData || !resumeData.contact.fullName) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <Target size={48} className="text-text-muted" />
        <h2 className="text-xl font-medium text-text-muted">Please build or import a resume first.</h2>
      </div>
    );
  }

  const handleTailor = async () => {
    if (!jobDescription.trim()) return;
    try {
      const data = await tailor({ resume: resumeData, jobDescription });
      setResumeData(data.tailored_resume);
      setResult(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="text-center space-y-3 mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-3 text-text-main">
          <Target className="text-primary-600 dark:text-primary-400" size={28} /> Job Tailoring
        </h1>
        <p className="text-text-muted max-w-xl mx-auto">Paste a job description and our AI will align your resume to match it perfectly, highlighting your most relevant experience.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Left: Input */}
        <div className="bg-dark-card border border-dark-border shadow-sm p-6 md:p-8 rounded-2xl flex flex-col h-[700px]">
          <h2 className="font-semibold mb-4 text-text-main text-lg">Job Description</h2>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            className="flex-1 w-full bg-dark-bg border border-dark-border rounded-xl p-4 text-text-main focus:border-primary-500 transition-all resize-none mb-6 placeholder:text-text-muted/50"
          />
          <button
            onClick={handleTailor}
            disabled={isLoading || !jobDescription.trim()}
            className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white py-3.5 rounded-xl font-medium transition-all shadow-sm"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 />}
            {isLoading ? 'Tailoring Resume...' : 'Tailor My Resume'}
          </button>
          {error && <p className="text-red-500 text-sm mt-3 font-medium">{error}</p>}
        </div>

        {/* Right: Results / Notes */}
        <div className="bg-dark-card border border-dark-border shadow-sm p-6 md:p-8 rounded-2xl flex flex-col h-[700px] overflow-hidden">
          <h2 className="font-semibold mb-6 text-text-main text-lg border-b border-dark-border pb-3">AI Tailoring Report</h2>
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6">
            {!result && !isLoading && (
              <div className="h-full flex items-center justify-center text-text-muted text-sm text-center">
                Results will appear here. The AI will explain every change it makes to your resume, and flag any missing skills.
              </div>
            )}
            
            {isLoading && (
              <div className="h-full flex flex-col items-center justify-center space-y-4 text-primary-600 dark:text-primary-400">
                <Loader2 size={40} className="animate-spin" />
                <p className="animate-pulse font-medium">Analyzing job requirements...</p>
              </div>
            )}

            {result && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-500/5 dark:bg-dark-bg border border-green-500/20 dark:border-dark-border rounded-xl p-4">
                    <h3 className="text-xs font-bold text-green-600 dark:text-green-400 uppercase mb-3 flex items-center gap-1.5 tracking-wider"><CheckCircle2 size={14}/> Matched</h3>
                    <div className="flex flex-wrap gap-2">
                      {result.matched_keywords.map((kw, i) => (
                        <span key={i} className="text-xs bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 px-2 py-1 rounded border border-green-200 dark:border-green-500/20 font-medium">{kw}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-red-500/5 dark:bg-dark-bg border border-red-500/20 dark:border-dark-border rounded-xl p-4">
                    <h3 className="text-xs font-bold text-red-600 dark:text-red-400 uppercase mb-3 flex items-center gap-1.5 tracking-wider"><XCircle size={14}/> Missing</h3>
                    <div className="flex flex-wrap gap-2">
                      {result.missing_keywords.map((kw, i) => (
                        <span key={i} className="text-xs bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400 px-2 py-1 rounded border border-red-200 dark:border-red-500/20 font-medium">{kw}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {result.gap_notes.length > 0 && (
                  <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-5">
                    <h3 className="text-xs font-bold text-amber-600 dark:text-amber-500 uppercase mb-3 flex items-center gap-1.5 tracking-wider"><AlertTriangle size={14}/> Gap Notes</h3>
                    <ul className="text-sm text-amber-800 dark:text-amber-200/90 space-y-2 list-disc pl-5 marker:text-amber-500/50">
                      {result.gap_notes.map((note, i) => <li key={i} className="leading-relaxed">{note}</li>)}
                    </ul>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-bold text-text-main border-b border-dark-border pb-3 mb-4">Bullet Change Log</h3>
                  <div className="space-y-4">
                    {result.bullet_change_log.length === 0 ? (
                      <p className="text-sm text-text-muted italic">No bullets were changed.</p>
                    ) : (
                      result.bullet_change_log.map((change, i) => (
                        <div key={i} className="bg-dark-bg border border-dark-border rounded-xl p-4 space-y-3">
                          <div className="text-xs font-bold text-accent uppercase tracking-wider">{change.section}</div>
                          <div className="text-sm text-text-muted line-through opacity-80">{change.before}</div>
                          <div className="flex items-start gap-3 bg-primary-500/5 p-3 rounded-lg border border-primary-500/10">
                            <ArrowRight size={16} className="text-primary-500 mt-0.5 shrink-0" />
                            <div className="text-sm text-text-main font-medium leading-relaxed">{change.after}</div>
                          </div>
                          <div className="text-xs text-text-muted bg-dark-card border border-dark-border p-3 rounded-lg mt-2 flex gap-2">
                            <span className="font-bold text-text-main">Why:</span> {change.reason}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
