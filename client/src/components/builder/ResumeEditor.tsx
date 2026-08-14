import { useResumeContext } from '../../context/ResumeContext';

export const ResumeEditor = () => {
  const { resumeData, updateSection } = useResumeContext();

  if (!resumeData) return null;

  return (
    <div className="space-y-6">
      <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
        <h2 className="text-lg font-bold mb-4 border-b border-dark-border pb-3 text-text-main">Contact Info</h2>
        <div className="grid grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-xs text-text-muted uppercase font-semibold tracking-wider">Full Name</label>
            <input 
              value={resumeData.contact.fullName}
              onChange={(e) => updateSection('contact', { ...resumeData.contact, fullName: e.target.value })}
              className="w-full bg-dark-bg border border-dark-border rounded-lg p-2.5 text-text-main focus:border-primary-500 outline-none transition-colors"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-text-muted uppercase font-semibold tracking-wider">Email</label>
            <input 
              value={resumeData.contact.email}
              onChange={(e) => updateSection('contact', { ...resumeData.contact, email: e.target.value })}
              className="w-full bg-dark-bg border border-dark-border rounded-lg p-2.5 text-text-main focus:border-primary-500 outline-none transition-colors"
            />
          </div>
          {/* More fields can be added easily */}
        </div>
      </div>

      <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
        <h2 className="text-lg font-bold mb-4 border-b border-dark-border pb-3 text-text-main">Professional Summary</h2>
        <textarea 
          value={resumeData.summary}
          onChange={(e) => updateSection('summary', e.target.value)}
          className="w-full h-32 bg-dark-bg border border-dark-border rounded-lg p-3 text-text-main focus:border-primary-500 outline-none resize-y transition-colors leading-relaxed"
        />
        {/* We would add the /generate button here to rephrase the summary */}
      </div>

      {/* Other sections (Experience, Education) would map over their arrays similarly */}
      <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
        <h2 className="text-lg font-bold mb-4 border-b border-dark-border pb-3 text-text-main">Experience ({resumeData.experience.length})</h2>
        <p className="text-text-muted text-sm">Experience editing coming soon.</p>
      </div>
    </div>
  );
};
