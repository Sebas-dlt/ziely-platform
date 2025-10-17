import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnalyticsProvider } from './contexts/AnalyticsContext';
import { AnalyticsErrorBoundary } from './components/ErrorBoundary/AnalyticsErrorBoundary';
import Layout from './components/Layout/Layout';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import Developers from './components/Developers/Developers';
import DeveloperProfilePage from './components/Developers/DeveloperProfilePage';
import DeveloperDocsPage from './components/Developers/DeveloperDocsPage';
import BountyBoard from './components/Developers/BountyBoard';
import Clients from './components/Clients/Clients';
import Community from './components/Community/Community';
import Testimonials from './components/Testimonials/Testimonials';
import CTA from './components/CTA/CTA';
import ProjectPage from './components/ProjectPage/ProjectPage';
import PhilanthropySection from './components/Philanthropy/PhilanthropySection';
import ZielyForGoodPage from './components/Philanthropy/ZielyForGoodPage';
import PrivacyPolicy from './components/Legal/PrivacyPolicy';
import TermsOfService from './components/Legal/TermsOfService';
import GDPRCompliance from './components/Legal/GDPRCompliance';
import About from './components/Pages/About';
import HelpCenter from './components/Pages/HelpCenter';
import Contact from './components/Pages/Contact';
import LoginPage from './app/auth/login/page';
import SignupPage from './app/auth/signup/page';
import GoogleCallbackPage from './app/auth/google/callback/page';
import GitHubCallbackPage from './app/auth/github/callback/page';
import DeveloperDashboard from './app/dashboard/developer/page';
import CompanyDashboard from './app/dashboard/company/page';
import InvestorDashboard from './app/dashboard/investor/page';
import DashboardPage from './app/dashboard/page';
import DevDashboard from './app/dashboard/dev/page';
import ClienteDashboard from './app/dashboard/cliente/page';
import AdminDashboard from './app/dashboard/admin/page';

// Alias para compatibilidad con nuevos roles
const LegacyDevDashboard = DeveloperDashboard;
const LegacyClienteDashboard = CompanyDashboard;
const LegacyAdminDashboard = InvestorDashboard;

function App() {
  // En una implementación real, obtendrías el usuario del estado de autenticación
  const currentUser = null; // TODO: Integrar con sistema de autenticación real

  return (
    <AnalyticsErrorBoundary>
      <AnalyticsProvider user={currentUser}>
        <Router>
          <Routes>
            <Route path="/" element={
              <Layout>
                <Hero />
                <Features />
                <Developers />
                <Clients />
                <Community />
                <PhilanthropySection />
                <Testimonials />
                <CTA />
              </Layout>
            } />
            <Route path="/project/:projectId" element={
              <ProjectPage projectId={window.location.pathname.split('/')[2]} />
            } />
            <Route path="/developer/profile/:developerId" element={
              <DeveloperProfilePage developerId={window.location.pathname.split('/')[3]} />
            } />
            <Route path="/developer/docs" element={<DeveloperDocsPage />} />
            <Route path="/developer/bounties" element={<BountyBoard />} />
            <Route path="/ziely-for-good" element={<ZielyForGoodPage />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/gdpr" element={<GDPRCompliance />} />
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/signup" element={<SignupPage />} />
            <Route path="/auth/google/callback" element={<GoogleCallbackPage />} />
            <Route path="/auth/github/callback" element={<GitHubCallbackPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/dashboard/dev" element={<DevDashboard />} />
            <Route path="/dashboard/cliente" element={<ClienteDashboard />} />
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
            {/* Legacy routes for backward compatibility */}
            <Route path="/dashboard/developer" element={<LegacyDevDashboard />} />
            <Route path="/dashboard/company" element={<LegacyClienteDashboard />} />
            <Route path="/dashboard/investor" element={<LegacyAdminDashboard />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/help" element={<HelpCenter />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Router>
      </AnalyticsProvider>
    </AnalyticsErrorBoundary>
  );
}

export default App;