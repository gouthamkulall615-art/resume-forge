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
        <Target size={48} className="text-slate-600" />
        <h2 className="text-xl font-medium text-slate-400">Please build or import a resume first.</h2>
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
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Target className="text-primary-400" /> Job Tailoring
        </h1>
        <p className="text-slate-400">Paste a job description and Gemini will align your resume to match it perfectly.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Left: Input */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col h-[700px]">
          <h2 className="font-semibold mb-2">Job Description</h2>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            className="flex-1 w-full bg-dark-bg border border-dark-border rounded-xl p-4 text-slate-200 focus:border-primary-500 transition-all resize-none mb-4"
          />
          <button
            onClick={handleTailor}
            disabled={isLoading || !jobDescription.trim()}
            className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white py-3 rounded-xl font-medium transition-colors"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 />}
            {isLoading ? 'Tailoring Resume...' : 'Tailor My Resume'}
          </button>
          {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
        </div>

        {/* Right: Results / Notes */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col h-[700px] overflow-hidden">
          <h2 className="font-semibold mb-4">AI Tailoring Report</h2>
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6">
            {!result && !isLoading && (
              <div className="h-full flex items-center justify-center text-slate-500 text-sm text-center">
                Results will appear here. The AI will explain every change it makes to your resume, and flag any missing skills.
              </div>
            )}
            
            {isLoading && (
              <div className="h-full flex flex-col items-center justify-center space-y-4 text-primary-400">
                <Loader2 size={40} className="animate-spin" />
                <p className="animate-pulse">Analyzing job requirements...</p>
              </div>
            )}

            {result && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                    <h3 className="text-xs font-bold text-green-400 uppercase mb-2 flex items-center gap-1"><CheckCircle2 size={14}/> Matched Keywords</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {result.matched_keywords.map((kw, i) => (
                        <span key={i} className="text-xs bg-green-500/10 text-green-400 px-2 py-0.5 rounded border border-green-500/20">{kw}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                    <h3 className="text-xs font-bold text-red-400 uppercase mb-2 flex items-center gap-1"><XCircle size={14}/> Missing Keywords</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {result.missing_keywords.map((kw, i) => (
                        <span key={i} className="text-xs bg-red-500/10 text-red-400 px-2 py-0.5 rounded border border-red-500/20">{kw}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {result.gap_notes.length > 0 && (
                  <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                    <h3 className="text-xs font-bold text-yellow-400 uppercase mb-2 flex items-center gap-1"><AlertTriangle size={14}/> Gap Notes</h3>
                    <ul className="text-sm text-yellow-200/80 space-y-1 list-disc pl-4">
                      {result.gap_notes.map((note, i) => <li key={i}>{note}</li>)}
                    </ul>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-bold text-slate-300 border-b border-dark-border pb-2 mb-3">Bullet Change Log</h3>
                  <div className="space-y-3">
                    {result.bullet_change_log.length === 0 ? (
                      <p className="text-sm text-slate-500 italic">No bullets were changed.</p>
                    ) : (
                      result.bullet_change_log.map((change, i) => (
                        <div key={i} className="bg-dark-bg border border-dark-border rounded-lg p-3 space-y-2">
                          <div className="text-xs font-bold text-accent uppercase">{change.section}</div>
                          <div className="text-sm text-slate-400 line-through">{change.before}</div>
                          <div className="flex items-start gap-2">
                            <ArrowRight size={14} className="text-primary-500 mt-1 shrink-0" />
                            <div className="text-sm text-slate-200">{change.after}</div>
                          </div>
                          <div className="text-xs text-slate-400 italic bg-dark-card p-2 rounded mt-2">
                            Why: {change.reason}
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
