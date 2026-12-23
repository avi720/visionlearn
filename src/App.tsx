import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { GradePage } from './pages/GradePage';
import { AppViewerPage } from './pages/AppViewerPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/grade/:pageId" element={<GradePage />} />
        <Route path="/app/:appId" element={<AppViewerPage />} />

        {/* Legacy static HTML redirects so previously shared links keep working */}
        <Route path="/grade-5.html" element={<Navigate to="/grade/grade-5" replace />} />
        <Route path="/grade-6.html" element={<Navigate to="/grade/grade-6" replace />} />
        <Route path="/grade-7.html" element={<Navigate to="/grade/grade-7" replace />} />
        <Route path="/grade-8.html" element={<Navigate to="/grade/grade-8" replace />} />
        <Route path="/grade-9.html" element={<Navigate to="/grade/grade-9" replace />} />
        <Route path="/grade-10.html" element={<Navigate to="/grade/grade-10" replace />} />
        <Route path="/exam-371.html" element={<Navigate to="/grade/exam-371" replace />} />
        <Route path="/exam-372.html" element={<Navigate to="/grade/exam-372" replace />} />
        <Route path="/exam-471.html" element={<Navigate to="/grade/exam-471" replace />} />
        <Route path="/exam-472.html" element={<Navigate to="/grade/exam-472" replace />} />
        <Route path="/exam-571.html" element={<Navigate to="/grade/exam-571" replace />} />
        <Route path="/exam-572.html" element={<Navigate to="/grade/exam-572" replace />} />
        <Route path="/english-grade-3.html" element={<Navigate to="/grade/english-3" replace />} />
        <Route path="/english-grade-4.html" element={<Navigate to="/grade/english-4" replace />} />
        <Route path="/english-grade-5.html" element={<Navigate to="/grade/english-5" replace />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
