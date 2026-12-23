import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LenisProvider } from './components/LenisProvider';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ManifestoPage } from './pages/ManifestoPage';
import { PartnersPage } from './pages/PartnersPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { MembersPage } from './pages/MembersPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <LenisProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<MembersPage />} />
            <Route path="/inicio" element={<HomePage />} />
            <Route path="/manifiesto" element={<ManifestoPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/cultura" element={<BlogPage />} />
            <Route path="/miembros" element={<MembersPage />} />
            <Route path="*" element={<MembersPage />} />
          </Routes>
          <Footer />
        </LenisProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
