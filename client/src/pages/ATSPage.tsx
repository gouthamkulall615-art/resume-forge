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
        <BarChart size={48} className="text-text-muted" />
        <h2 className="text-xl font-medium text-text-muted">Please build or import a resume first.</h2>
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
      <div className="text-center space-y-3 mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-3 text-text-main">
          <BarChart className="text-primary-600 dark:text-primary-400" size={28} /> ATS Score Checker
        </h1>
        <p className="text-text-muted max-w-xl mx-auto">See how well your resume is formatted for ATS parsers and keyword-aligned with a job description.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Input */}
        <div className="lg:col-span-1 bg-dark-card border border-dark-border shadow-sm p-6 md:p-8 rounded-2xl flex flex-col h-[500px]">
          <h2 className="font-semibold mb-4 text-text-main text-lg">Target Job Description (Optional)</h2>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description to check keyword alignment..."
            className="flex-1 w-full bg-dark-bg border border-dark-border rounded-xl p-4 text-text-main focus:border-primary-500 transition-all resize-none mb-6 text-sm placeholder:text-text-muted/50"
          />
          <button
            onClick={handleScore}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white py-3.5 rounded-xl font-medium transition-all shadow-sm"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <BarChart size={18} />}
            {isLoading ? 'Scanning...' : 'Check Score'}
          </button>
          {error && <p className="text-red-500 text-sm mt-3 font-medium">{error}</p>}
        </div>

        {/* Right: Score Dashboard */}
        <div className="lg:col-span-2 space-y-6">
          {isLoading && (
            <div className="bg-dark-card border border-dark-border shadow-sm h-full rounded-2xl flex flex-col items-center justify-center text-primary-600 dark:text-primary-400 min-h-[500px]">
              <Loader2 size={48} className="animate-spin mb-4" />
              <p className="animate-pulse text-lg font-medium">Simulating Applicant Tracking System...</p>
            </div>
          )}

          {!result && !isLoading && (
            <div className="bg-dark-card border border-dark-border shadow-sm h-full rounded-2xl flex items-center justify-center text-text-muted min-h-[500px]">
              Run the checker to see your ATS parseability score and keyword dashboard.
            </div>
          )}

          {result && !isLoading && (
            <>
              {/* Top Row: Overall Score */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-dark-card border border-dark-border shadow-sm p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-text-main">ATS Parse Score</h3>
                    <p className="text-text-muted text-sm mt-1">Based on structural formatting</p>
                  </div>
                  <div className={`text-5xl font-extrabold ${result.score >= 80 ? 'text-green-600 dark:text-green-400' : result.score >= 60 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'}`}>
                    {result.score}%
                  </div>
                </div>

                <div className="bg-dark-card border border-dark-border shadow-sm p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-text-main">Keyword Match</h3>
                    <p className="text-text-muted text-sm mt-1">Alignment with job description</p>
                  </div>
                  <div className={`text-5xl font-extrabold ${result.keyword_coverage !== undefined ? (result.keyword_coverage >= 80 ? 'text-green-600 dark:text-green-400' : result.keyword_coverage >= 60 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400') : 'text-text-muted'}`}>
                    {result.keyword_coverage !== undefined ? `${result.keyword_coverage}%` : 'N/A'}
                  </div>
                </div>
              </div>

              {/* Structural Issues */}
              <div className="bg-dark-card border border-dark-border shadow-sm p-6 rounded-2xl space-y-4">
                <h4 className="font-semibold flex items-center gap-2 text-text-main text-lg border-b border-dark-border pb-3">
                   <AlertTriangle size={20} className="text-amber-500" /> Structural Issues Found
                </h4>
                {result.structural_issues.length === 0 ? (
                  <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-2 font-medium bg-green-50 dark:bg-green-500/10 p-3 rounded-lg"><CheckCircle2 size={18}/> No structural issues detected!</p>
                ) : (
                  <ul className="text-sm text-text-muted space-y-2 list-disc pl-5 marker:text-amber-500/50">
                    {result.structural_issues.map((iss, i) => <li key={i} className="leading-relaxed">{iss}</li>)}
                  </ul>
                )}
              </div>

              {/* Fixes */}
              <div className="bg-dark-card border border-dark-border shadow-sm p-6 rounded-2xl">
                <h4 className="font-semibold mb-5 border-b border-dark-border pb-3 flex items-center gap-2 text-text-main text-lg">
                  <Lightbulb size={20} className="text-primary-600 dark:text-primary-400" /> Actionable Fixes
                </h4>
                <div className="space-y-5">
                  {result.fixes.length === 0 ? (
                    <p className="text-sm text-text-muted bg-dark-bg p-4 rounded-xl border border-dark-border">Your resume is perfectly aligned. No fixes required.</p>
                  ) : (
                    result.fixes.map((fix, i) => (
                      <div key={i} className="bg-dark-bg border border-dark-border rounded-xl p-5 shadow-sm">
                        <div className="font-semibold text-text-main mb-2 text-base">{fix.issue}</div>
                        <div className="text-sm text-text-muted mb-4 leading-relaxed">{fix.why_it_matters}</div>
                        <div className="text-sm bg-primary-50 dark:bg-primary-900/10 text-primary-700 dark:text-primary-300 p-3.5 rounded-lg border border-primary-200 dark:border-primary-500/20 flex items-start gap-3">
                          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                          <span className="font-medium leading-relaxed">{fix.suggested_fix}</span>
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
