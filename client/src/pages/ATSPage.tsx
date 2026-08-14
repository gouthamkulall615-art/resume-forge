import { useState } from 'react';
import { useResumeApi } from '../hooks/useResumeApi';
import { useResumeContext } from '../context/ResumeContext';
import { BarChart, Loader2, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';
import type { ATSScoreResult } from '@shared/types/resume';

export const ATSPage = () => {
  const { resumeData } = useResumeContext();
  const { atsScore, isLoading, error } = useResumeApi();
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState<ATSScoreResult | null>(null);

  if (!resumeData || !resumeData.contact.fullName) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <BarChart size={48} className="text-slate-600" />
        <h2 className="text-xl font-medium text-slate-400">Please build or import a resume first.</h2>
      </div>
    );
  }

  const handleScore = async () => {
    try {
      const scoreData = await atsScore({ resume: resumeData, jobDescription: jobDescription.trim() || undefined });
      setResult(scoreData);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <BarChart className="text-primary-400" /> ATS Score Checker
        </h1>
        <p className="text-slate-400">See how well your resume is formatted for ATS parsers and keyword-aligned with a job description.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Input */}
        <div className="lg:col-span-1 glass-panel p-6 rounded-2xl flex flex-col h-[500px]">
          <h2 className="font-semibold mb-2">Target Job Description (Optional)</h2>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description to check keyword alignment..."
            className="flex-1 w-full bg-dark-bg border border-dark-border rounded-xl p-4 text-slate-200 focus:border-primary-500 transition-all resize-none mb-4 text-sm"
          />
          <button
            onClick={handleScore}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white py-3 rounded-xl font-medium transition-colors"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <BarChart size={18} />}
            {isLoading ? 'Scanning...' : 'Check Score'}
          </button>
          {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
        </div>

        {/* Right: Score Dashboard */}
        <div className="lg:col-span-2 space-y-6">
          {isLoading && (
            <div className="glass-panel h-full rounded-2xl flex flex-col items-center justify-center text-primary-400 min-h-[500px]">
              <Loader2 size={48} className="animate-spin mb-4" />
              <p className="animate-pulse text-lg">Simulating Applicant Tracking System...</p>
            </div>
          )}

          {!result && !isLoading && (
            <div className="glass-panel h-full rounded-2xl flex items-center justify-center text-slate-500 min-h-[500px]">
              Run the checker to see your ATS parseability score and keyword dashboard.
            </div>
          )}

          {result && !isLoading && (
            <>
              {/* Top Row: Overall Score */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="glass-panel p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">ATS Parse Score</h3>
                    <p className="text-slate-400 text-sm mt-1">Based on structural formatting</p>
                  </div>
                  <div className={`text-5xl font-extrabold ${result.score >= 80 ? 'text-green-400' : result.score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {result.score}%
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">Keyword Match</h3>
                    <p className="text-slate-400 text-sm mt-1">Alignment with job description</p>
                  </div>
                  <div className={`text-5xl font-extrabold ${result.keyword_coverage !== undefined ? (result.keyword_coverage >= 80 ? 'text-green-400' : result.keyword_coverage >= 60 ? 'text-yellow-400' : 'text-red-400') : 'text-slate-500'}`}>
                    {result.keyword_coverage !== undefined ? `${result.keyword_coverage}%` : 'N/A'}
                  </div>
                </div>
              </div>

              {/* Structural Issues */}
              <div className="glass-panel p-6 rounded-2xl space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                   <AlertTriangle size={18} className="text-yellow-400" /> Structural Issues Found
                </h4>
                {result.structural_issues.length === 0 ? (
                  <p className="text-sm text-green-400 flex items-center gap-2"><CheckCircle2 size={16}/> No structural issues detected!</p>
                ) : (
                  <ul className="text-sm text-slate-300 space-y-1 list-disc pl-4">
                    {result.structural_issues.map((iss, i) => <li key={i}>{iss}</li>)}
                  </ul>
                )}
              </div>

              {/* Fixes */}
              <div className="glass-panel p-6 rounded-2xl">
                <h4 className="font-semibold mb-4 border-b border-dark-border pb-2 flex items-center gap-2">
                  <Lightbulb size={18} className="text-primary-400" /> Actionable Fixes
                </h4>
                <div className="space-y-4">
                  {result.fixes.length === 0 ? (
                    <p className="text-sm text-slate-500">Your resume is perfectly aligned. No fixes required.</p>
                  ) : (
                    result.fixes.map((fix, i) => (
                      <div key={i} className="bg-dark-bg border border-dark-border rounded-xl p-4">
                        <div className="font-medium text-slate-200 mb-1">{fix.issue}</div>
                        <div className="text-sm text-slate-400 mb-3">{fix.why_it_matters}</div>
                        <div className="text-sm bg-primary-900/20 text-primary-300 p-2.5 rounded border border-primary-500/20 flex items-start gap-2">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                          <span>{fix.suggested_fix}</span>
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
  );
};
