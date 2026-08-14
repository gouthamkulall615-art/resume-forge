import { useState } from 'react';
import { ResumeData, ExtractRequest, GenerateRequest, TailorRequest, ATSScoreRequest, CoverLetterRequest, TailorResult, ATSScoreResult, CoverLetterResult } from '../../../../shared/types/resume';

const API_URL = 'http://localhost:3001/api';

export const useResumeApi = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchApi = async <T>(endpoint: string, body: any): Promise<T> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error ${response.status}`);
      }
      
      return await response.json();
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    error,
    extract: (data: ExtractRequest) => fetchApi<ResumeData>('/extract', data),
    generate: (data: GenerateRequest) => fetchApi<ResumeData>('/generate', data),
    tailor: (data: TailorRequest) => fetchApi<TailorResult>('/tailor', data),
    atsScore: (data: ATSScoreRequest) => fetchApi<ATSScoreResult>('/ats-score', data),
    coverLetter: (data: CoverLetterRequest) => fetchApi<CoverLetterResult>('/cover-letter', data),
  };
};
