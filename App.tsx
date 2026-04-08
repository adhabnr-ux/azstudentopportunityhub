import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import BrowsePage from '@/pages/BrowsePage';
import SubmitPage from '@/pages/SubmitPage';
import LoginPage from '@/pages/LoginPage';
import AdminPage from '@/pages/AdminPage';
import AdminSourcesPage from '@/pages/AdminSourcesPage';
import AdminSyncPage from '@/pages/AdminSyncPage';
import CityPage from '@/pages/CityPage';
import PrivacyPage from '@/pages/PrivacyPage';
import TermsPage from '@/pages/TermsPage';
import FAQPage from '@/pages/FAQPage';
import ContactPage from '@/pages/ContactPage';

export function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#060609' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/browse" element={<BrowsePage />} />
            <Route path="/submit" element={<SubmitPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/sources" element={<AdminSourcesPage />} />
            <Route path="/admin/sync" element={<AdminSyncPage />} />
            <Route path="/city/:slug" element={<CityPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={
              <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <h1 style={{ fontSize: '3.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.15)', marginBottom: 16 }}>404</h1>
                  <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.4)', marginBottom: 24 }}>Page not found</p>
                  <a href="/" style={{ padding: '12px 24px', background: '#3b82f6', color: '#fff', borderRadius: 12, fontWeight: 500, textDecoration: 'none' }}>
                    Go Home
                  </a>
                </div>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
