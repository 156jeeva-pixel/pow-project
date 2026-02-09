import React from 'react';
import { Outlet } from 'react-router-dom';
import { PublicNavbar } from './PublicNavbar';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { AppLayout } from './AppLayout';

export function PublicLayout() {
  const { user } = useAuth();
  
  // If user is logged in, they might still want to see public pages, 
  // but with the Dashboard Navbar? Or maybe just the Public Navbar?
  // Usually, if logged in, you see the Dashboard version.
  // But let's keep it simple: Public pages always show Public Navbar unless we decide otherwise.
  // Actually, if I am logged in and go to Home, I might expect to go to Dashboard.
  
  // For now, let's just render PublicNavbar and Outlet.
  
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <PublicNavbar />
      <main>
        <Outlet />
      </main>
      
      {/* Footer can go here */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
           <div>
             <h4 className="text-white font-bold mb-4">TrustLance</h4>
             <ul className="space-y-2 text-sm">
               <li><a href="/about" className="hover:text-white">About Us</a></li>
               <li><a href="/careers" className="hover:text-white">Careers</a></li>
               <li><a href="/press" className="hover:text-white">Press</a></li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-4">Talent</h4>
             <ul className="space-y-2 text-sm">
               <li><a href="/find-work" className="hover:text-white">Find Work</a></li>
               <li><a href="/profile" className="hover:text-white">Profile</a></li>
               <li><a href="/community" className="hover:text-white">Community</a></li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-4">Clients</h4>
             <ul className="space-y-2 text-sm">
               <li><a href="/hire" className="hover:text-white">Hire Freelancers</a></li>
               <li><a href="/services" className="hover:text-white">Services Marketplace</a></li>
               <li><a href="/problems" className="hover:text-white">Post a Problem</a></li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-4">Support</h4>
             <ul className="space-y-2 text-sm">
               <li><a href="/how-it-works" className="hover:text-white">How it Works</a></li>
               <li><a href="/security" className="hover:text-white">Security</a></li>
               <li><a href="/help" className="hover:text-white">Help Center</a></li>
             </ul>
           </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          © 2024 TrustLance. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
