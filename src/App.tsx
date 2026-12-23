import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LenisProvider } from './components/LenisProvider';

const MembersPage = lazy(() => import('./pages/MembersPage').then(module => ({ default: module.MembersPage })));

function AppRoutes() {
  return (
    <LenisProvider>
      <Suspense fallback={<main className="circle-app"><div className="circle-app-container"><div className="circle-surface circle-loading">Preparando THE CIRCLE…</div></div></main>}>
        <Routes>
          <Route path="/" element={<MembersPage />} />
          <Route path="/miembros/*" element={<MembersPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </LenisProvider>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
