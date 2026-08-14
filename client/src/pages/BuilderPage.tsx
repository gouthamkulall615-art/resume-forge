import { useState } from 'react';
import { IntakeForm } from '../components/builder/IntakeForm';
import { ResumeEditor } from '../components/builder/ResumeEditor';
import { ResumePreview } from '../components/builder/ResumePreview';
import { useResumeContext } from '../context/ResumeContext';

export const BuilderPage = () => {
  const { resumeData } = useResumeContext();
  
  // Simple state machine: 'intake' -> 'edit'
  // If we already have data, we're in edit mode.
  const isEditing = Boolean(resumeData && resumeData.contact.fullName);

  return (
    <div className="h-[calc(100vh-8rem)]">
      {/* 2-column layout when editing, 1-column center when intake */}
      {!isEditing ? (
        <div className="max-w-2xl mx-auto pt-10">
          <IntakeForm onComplete={() => {}} />
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6 h-full">
          {/* Left Column: Editor */}
          <div className="h-full overflow-y-auto pr-2 custom-scrollbar">
            <ResumeEditor />
          </div>

          {/* Right Column: Preview */}
          <div className="h-full overflow-hidden">
            <ResumePreview />
          </div>
        </div>
      )}
    </div>
  );
};
