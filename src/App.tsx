import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LenisProvider } from './components/LenisProvider';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
const HomePage = lazy(() => import('./pages/HomePage').then(module => ({ default: module.HomePage })));
const ManifestoPage = lazy(() => import('./pages/ManifestoPage').then(module => ({ default: module.ManifestoPage })));
const PartnersPage = lazy(() => import('./pages/PartnersPage').then(module => ({ default: module.PartnersPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then(module => ({ default: module.BlogPage })));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage').then(module => ({ default: module.BlogPostPage })));
const MembersPage = lazy(() => import('./pages/MembersPage').then(module => ({ default: module.MembersPage })));

function AppRoutes() {
  const { pathname } = useLocation();
  const isMemberArea = pathname === '/' || pathname.startsWith('/miembros');
  return (
    <LenisProvider>
      {!isMemberArea && <Navbar />}
      <Suspense fallback={<main className="circle-app"><div className="circle-app-container"><div className="circle-surface circle-loading">Preparando THE CIRCLE…</div></div></main>}>
      <Routes>
        <Route path="/" element={<MembersPage />} />
        <Route path="/inicio" element={<HomePage />} />
        <Route path="/manifiesto" element={<ManifestoPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/cultura" element={<BlogPage />} />
        <Route path="/miembros/*" element={<MembersPage />} />
        <Route path="*" element={<MembersPage />} />
      </Routes>
      </Suspense>
      {!isMemberArea && <Footer />}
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
