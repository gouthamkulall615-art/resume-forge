import { useState } from 'react';
import { useResumeApi } from '../hooks/useResumeApi';
import { useResumeContext } from '../context/ResumeContext';
import { BarChart, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { ATSScoreResult } from '../../../../shared/types/resume';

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
    if (!jobDescription.trim()) return;
    try {
      const scoreData = await atsScore({ resume: resumeData, jobDescription });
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
        <p className="text-slate-400">See how well your resume matches the job description in the eyes of an ATS.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Input */}
        <div className="lg:col-span-1 glass-panel p-6 rounded-2xl flex flex-col h-[500px]">
          <h2 className="font-semibold mb-2">Job Description</h2>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description..."
            className="flex-1 w-full bg-dark-bg border border-dark-border rounded-xl p-4 text-slate-200 focus:border-primary-500 transition-all resize-none mb-4 text-sm"
          />
          <button
            onClick={handleScore}
            disabled={isLoading || !jobDescription.trim()}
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
              Paste a JD and run the checker to see your score dashboard.
            </div>
          )}

          {result && !isLoading && (
            <>
              {/* Top Row: Overall Score */}
              <div className="glass-panel p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">Overall Match Score</h3>
                  <p className="text-slate-400 text-sm mt-1">Based on keywords, formatting, and impact.</p>
                </div>
                <div className={`text-5xl font-extrabold ${result.overallScore >= 80 ? 'text-green-400' : result.overallScore >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {result.overallScore}%
                </div>
              </div>

              {/* Bottom Row: Breakdown */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="glass-panel p-5 rounded-xl space-y-3">
                  <h4 className="font-semibold flex justify-between">
                    Keywords <span className="text-primary-400">{result.keywordMatch.score}/100</span>
                  </h4>
                  <div className="space-y-1">
                    {result.keywordMatch.found.slice(0, 3).map((kw, i) => (
                      <div key={i} className="text-sm flex items-center gap-1.5 text-green-400">
                        <CheckCircle2 size={14} /> {kw}
                      </div>
                    ))}
                    {result.keywordMatch.missing.slice(0, 3).map((kw, i) => (
                      <div key={i} className="text-sm flex items-center gap-1.5 text-red-400">
                        <XCircle size={14} /> {kw}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel p-5 rounded-xl space-y-3">
                  <h4 className="font-semibold flex justify-between">
                    Formatting <span className="text-primary-400">{result.formatting.score}/100</span>
                  </h4>
                  <ul className="text-sm text-slate-300 space-y-1 list-disc pl-4">
                    {result.formatting.issues.length ? 
                      result.formatting.issues.map((iss, i) => <li key={i}>{iss}</li>) :
                      <li className="text-green-400 list-none flex items-center gap-1.5"><CheckCircle2 size={14} /> Formatting is ATS-friendly!</li>
                    }
                  </ul>
                </div>
              </div>

              {/* Suggestions */}
              <div className="glass-panel p-6 rounded-2xl">
                <h4 className="font-semibold mb-3 border-b border-dark-border pb-2">Improvement Suggestions</h4>
                <ul className="space-y-2">
                  {result.suggestions.map((sug, i) => (
                    <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                      <span className="text-accent shrink-0 mt-0.5">•</span> {sug}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
