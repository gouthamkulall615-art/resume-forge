import { useState } from 'react';
import { useResumeApi } from '../hooks/useResumeApi';
import { useResumeContext } from '../context/ResumeContext';
import { PenTool, Loader2, Copy, Check } from 'lucide-react';
import { CoverLetterResult } from '../../../../shared/types/resume';

export const CoverLetterPage = () => {
  const { resumeData } = useResumeContext();
  const { coverLetter, isLoading, error } = useResumeApi();
  
  const [jobDescription, setJobDescription] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [tone, setTone] = useState<'professional' | 'enthusiastic' | 'conversational'>('professional');
  const [result, setResult] = useState<CoverLetterResult | null>(null);
  const [copied, setCopied] = useState(false);

  if (!resumeData || !resumeData.contact.fullName) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <PenTool size={48} className="text-slate-600" />
        <h2 className="text-xl font-medium text-slate-400">Please build or import a resume first.</h2>
      </div>
    );
  }

  const handleGenerate = async () => {
    if (!jobDescription.trim() || !companyName.trim()) return;
    try {
      const data = await coverLetter({ resume: resumeData, jobDescription, companyName, tone });
      setResult(data);
    } catch (err) {
      console.error(err);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result.coverLetter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <PenTool className="text-primary-400" /> Cover Letter Generator
        </h1>
        <p className="text-slate-400">Generate a personalized cover letter instantly based on your resume.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Input Form */}
        <div className="lg:col-span-4 glass-panel p-6 rounded-2xl flex flex-col space-y-4 h-[600px]">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400 uppercase">Company Name</label>
            <input 
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g., Google"
              className="w-full bg-dark-bg border border-dark-border rounded-lg p-2.5 text-slate-200 focus:border-primary-500 outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400 uppercase">Tone</label>
            <select 
              value={tone}
              onChange={(e) => setTone(e.target.value as any)}
              className="w-full bg-dark-bg border border-dark-border rounded-lg p-2.5 text-slate-200 focus:border-primary-500 outline-none"
            >
              <option value="professional">Professional & Formal</option>
              <option value="enthusiastic">Enthusiastic & Passionate</option>
              <option value="conversational">Conversational & Direct</option>
            </select>
          </div>

          <div className="space-y-1 flex-1 flex flex-col">
            <label className="text-xs font-semibold text-slate-400 uppercase">Job Description</label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste job description here..."
              className="flex-1 w-full bg-dark-bg border border-dark-border rounded-lg p-3 text-slate-200 focus:border-primary-500 outline-none resize-none"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading || !jobDescription.trim() || !companyName.trim()}
            className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white py-3 rounded-xl font-medium transition-colors mt-auto"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <PenTool size={18} />}
            {isLoading ? 'Generating...' : 'Generate Letter'}
          </button>
          
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </div>

        {/* Right: Generated Letter */}
        <div className="lg:col-span-8 glass-panel p-8 rounded-2xl h-[600px] flex flex-col relative group">
          {isLoading ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4 text-primary-400">
              <Loader2 size={48} className="animate-spin" />
              <p className="animate-pulse text-lg">Writing your perfect cover letter...</p>
            </div>
          ) : result ? (
            <>
              <button 
                onClick={copyToClipboard}
                className="absolute top-4 right-4 bg-dark-bg/80 backdrop-blur border border-dark-border p-2 rounded-lg text-slate-300 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                title="Copy to clipboard"
              >
                {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
              </button>
              
              <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar space-y-4 text-slate-200 leading-relaxed font-serif text-lg">
                {result.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-500">
              Your generated cover letter will appear here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
