import { useState } from 'react';
import { useResumeApi } from '../../hooks/useResumeApi';
import { useResumeContext } from '../../context/ResumeContext';
import { Loader2, FileText, Upload } from 'lucide-react';

export const IntakeForm = ({ onComplete }: { onComplete: () => void }) => {
  const [text, setText] = useState('');
  const { extract, isLoading, error } = useResumeApi();
  const { setResumeData } = useResumeContext();

  const handleExtract = async () => {
    if (!text.trim()) return;
    try {
      const data = await extract({ rawText: text });
      setResumeData(data);
      onComplete(); // Move to the editor view
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
          <FileText size={20} className="text-primary-400" />
          Paste Resume Text
        </h2>
        <p className="text-slate-400 text-sm mb-4">
          Paste your existing resume or LinkedIn profile. Gemini AI will structure it for you.
        </p>
        
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here..."
          className="w-full h-64 bg-dark-bg border border-dark-border rounded-xl p-4 text-slate-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all resize-none mb-4"
          disabled={isLoading}
        />
        
        {error && (
          <div className="p-3 mb-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="flex justify-between items-center">
          <button className="text-sm text-slate-400 flex items-center gap-2 hover:text-slate-200 transition-colors">
            <Upload size={16} /> Upload PDF/DOCX (Coming soon)
          </button>
          <button
            onClick={handleExtract}
            disabled={isLoading || !text.trim()}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <FileText size={18} />}
            {isLoading ? 'Extracting...' : 'Extract with AI'}
          </button>
        </div>
      </div>
    </div>
  );
};
