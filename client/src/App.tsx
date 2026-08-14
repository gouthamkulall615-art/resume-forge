import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ResumeProvider } from './context/ResumeContext';
import { ThemeProvider } from './context/ThemeProvider';
import { Layout } from './components/layout/Layout';
import { LandingPage } from './pages/LandingPage';
import { BuilderPage } from './pages/BuilderPage';
import { TailorPage } from './pages/TailorPage';
import { ATSPage } from './pages/ATSPage';
import { CoverLetterPage } from './pages/CoverLetterPage';

function App() {
  return (
    <ThemeProvider>
      <ResumeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<LandingPage />} />
            <Route path="builder" element={<BuilderPage />} />
            <Route path="tailor" element={<TailorPage />} />
            <Route path="ats" element={<ATSPage />} />
            <Route path="cover-letter" element={<CoverLetterPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ResumeProvider>
    </ThemeProvider>
  );
}

export default App;
