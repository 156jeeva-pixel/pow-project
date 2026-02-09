import React from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { PublicNavbar } from './PublicNavbar';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../../lib/utils';
import { Outlet } from 'react-router-dom';

export function AppLayout() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar />
      {user ? <Navbar /> : <PublicNavbar />}
      <main className={cn("p-6 transition-all", user ? "ml-64" : "")}>
        <Outlet />
      </main>
    </div>
  );
}
