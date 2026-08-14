import { useState } from 'react';
import { useResumeApi } from '../hooks/useResumeApi';
import { useResumeContext } from '../context/ResumeContext';
import { Wand2, Loader2, Target, ArrowRight } from 'lucide-react';

export const TailorPage = () => {
  const { resumeData, setResumeData } = useResumeContext();
  const { tailor, isLoading, error } = useResumeApi();
  const [jobDescription, setJobDescription] = useState('');
  const [notes, setNotes] = useState<{section: string, change: string, reason: string}[] | null>(null);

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
      const result = await tailor({ resume: resumeData, jobDescription });
      setResumeData(result.tailoredResume);
      setNotes(result.tailoringNotes);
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
        <div className="glass-panel p-6 rounded-2xl flex flex-col h-[600px]">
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
        <div className="glass-panel p-6 rounded-2xl flex flex-col h-[600px] overflow-hidden">
          <h2 className="font-semibold mb-4">AI Tailoring Notes</h2>
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
            {!notes && !isLoading && (
              <div className="h-full flex items-center justify-center text-slate-500 text-sm text-center">
                Results will appear here. The AI will explain every change it makes to your resume.
              </div>
            )}
            
            {isLoading && (
              <div className="h-full flex flex-col items-center justify-center space-y-4 text-primary-400">
                <Loader2 size={40} className="animate-spin" />
                <p className="animate-pulse">Analyzing job requirements...</p>
              </div>
            )}

            {notes && notes.map((note, i) => (
              <div key={i} className="bg-dark-bg border border-dark-border rounded-lg p-4">
                <div className="text-xs font-bold text-accent uppercase mb-1">{note.section}</div>
                <div className="flex items-start gap-2 mb-2">
                  <ArrowRight size={16} className="text-primary-500 mt-0.5 shrink-0" />
                  <p className="text-sm text-slate-200">{note.change}</p>
                </div>
                <div className="text-xs text-slate-400 italic bg-dark-card p-2 rounded">
                  Why: {note.reason}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
