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
      <div className="bg-dark-card border border-dark-border p-8 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2 text-text-main">
          <FileText size={24} className="text-primary-600 dark:text-primary-400" />
          Import Resume Data
        </h2>
        <p className="text-text-muted text-base mb-6">
          Paste your existing resume, LinkedIn profile, or rough notes. Our AI will automatically extract and structure it into a professional format.
        </p>
        
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here..."
          className="w-full h-64 bg-dark-bg border border-dark-border rounded-xl p-4 text-text-main focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all resize-none mb-6 placeholder:text-text-muted/50"
          disabled={isLoading}
        />
        
        {error && (
          <div className="p-4 mb-6 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm font-medium">
            {error}
          </div>
        )}

        <div className="flex justify-between items-center">
          <button className="text-sm text-text-muted flex items-center gap-2 hover:text-text-main transition-colors">
            <Upload size={16} /> Upload PDF/DOCX (Coming soon)
          </button>
          <button
            onClick={handleExtract}
            disabled={isLoading || !text.trim()}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-sm"
          >
            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <FileText size={18} />}
            {isLoading ? 'Extracting...' : 'Extract with AI'}
          </button>
        </div>
      </div>
    </div>
  );
};
