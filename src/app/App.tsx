import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { PublicLayout } from './components/layout/PublicLayout';

import { LoginPage } from './pages/auth/Login';
import { RegisterPage } from './pages/auth/Register';

// Landing Pages
import { HomePage } from './pages/landing/HomePage';
import { AboutPage } from './pages/landing/AboutPage';
import { HowItWorksPage } from './pages/landing/HowItWorksPage';
import { SecurityPage } from './pages/landing/SecurityPage';
import { HireFreelancerPage } from './pages/landing/HireFreelancerPage';

// App Pages
import { ClientDashboard } from './pages/client/ClientDashboard';
import { PostJobPage } from './pages/client/PostJob';
import { FreelancerDashboard } from './pages/freelancer/FreelancerDashboard';
import { JobMarketplace } from './pages/marketplace/JobMarketplace';
import { PostServicePage } from './pages/freelancer/PostService';
import { ServicesMarketplace } from './pages/marketplace/ServicesMarketplace';
import { TrustPage } from './pages/trust/TrustPage';
import { LedgerPage } from './pages/ledger/LedgerPage';
import { EscrowPage } from './pages/escrow/EscrowPage';
import { CommunityPage } from './pages/community/CommunityPage';
import { DisputesPage } from './pages/disputes/DisputesPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProblemSolutionPage } from './pages/problems/ProblemSolutionPage';
import { ProfilePage } from './pages/profile/ProfilePage';

// Placeholder for missing pages to prevent errors
const Placeholder = ({ title }: { title: string }) => (
  <div className="p-8 text-center text-slate-500">
    <h1 className="text-2xl font-bold mb-2">{title}</h1>
    <p>This feature is under development.</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Public Layout Routes (Full Width, No Sidebar) */}
          <Route element={<PublicLayout />}>
             <Route path="/" element={<HomePage />} />
             <Route path="/about" element={<AboutPage />} />
             <Route path="/how-it-works" element={<HowItWorksPage />} />
             <Route path="/security" element={<SecurityPage />} />
          </Route>

          {/* App Layout Routes (Has Sidebar if logged in, otherwise PublicNavbar + Padding) */}
          <Route element={<AppLayout />}>
            
            {/* Landing Extensions that fit App Layout */}
            <Route path="/hire" element={<HireFreelancerPage />} />
            <Route path="/find-work" element={<JobMarketplace />} />
            <Route path="/marketplace" element={<JobMarketplace />} />
            <Route path="/services" element={<ServicesMarketplace />} />
            <Route path="/problems" element={<ProblemSolutionPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile/:id" element={<ProfilePage />} />
            
            {/* Client Routes */}
            <Route path="/client/dashboard" element={<ClientDashboard />} />
            <Route path="/client/post-job" element={<PostJobPage />} />
            <Route path="/client/projects" element={<ClientDashboard />} />
            <Route path="/client/settings" element={<Placeholder title="Settings" />} />

            {/* Freelancer Routes */}
            <Route path="/freelancer/dashboard" element={<FreelancerDashboard />} />
            <Route path="/freelancer/services" element={<PostServicePage />} />
            <Route path="/freelancer/portfolio" element={<Placeholder title="Portfolio" />} />

            {/* Shared / Public Routes */}
            <Route path="/trust" element={<TrustPage />} />
            <Route path="/ledger" element={<LedgerPage />} />
            <Route path="/escrow" element={<EscrowPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/disputes" element={<DisputesPage />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<Placeholder title="User Management" />} />
            <Route path="/admin/jobs" element={<Placeholder title="Job Management" />} />
            <Route path="/admin/disputes" element={<DisputesPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
