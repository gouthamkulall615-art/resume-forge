import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { ResumeData } from '@shared/types/resume';

interface ResumeContextType {
  resumeData: ResumeData | null;
  setResumeData: (data: ResumeData | null) => void;
  updateSection: <K extends keyof ResumeData>(section: K, data: ResumeData[K]) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

const emptyResume: ResumeData = {
  contact: { fullName: '', email: '' },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  projects: [],
  achievements: [],
  interests: [],
};

export const ResumeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [resumeData, setResumeData] = useState<ResumeData | null>(emptyResume);

  const updateSection = <K extends keyof ResumeData>(section: K, data: ResumeData[K]) => {
    setResumeData((prev) => {
      if (!prev) return prev;
      return { ...prev, [section]: data };
    });
  };

  return (
    <ResumeContext.Provider value={{ resumeData, setResumeData, updateSection }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResumeContext = () => {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResumeContext must be used within a ResumeProvider');
  }
  return context;
};
