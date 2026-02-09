import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Briefcase, 
  CreditCard, 
  Users, 
  ShieldCheck, 
  Settings, 
  Search, 
  FileText, 
  MessageSquare,
  AlertTriangle,
  Database
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../../lib/utils';

export function Sidebar() {
  const { user } = useAuth();
  
  if (!user) return null;

  const clientLinks = [
    { to: '/client/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/client/post-job', icon: PlusCircle, label: 'Post Job' },
    { to: '/client/projects', icon: Briefcase, label: 'Active Projects' },
    { to: '/escrow', icon: CreditCard, label: 'Escrow Payments' },
    { to: '/community', icon: Users, label: 'Community Hub' },
    { to: '/trust', icon: ShieldCheck, label: 'Trust Scores' },
    { to: '/client/settings', icon: Settings, label: 'Settings' },
  ];

  const freelancerLinks = [
    { to: '/freelancer/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/marketplace', icon: Search, label: 'Browse Jobs' },
    { to: '/freelancer/services', icon: FileText, label: 'My Services' },
    { to: '/freelancer/portfolio', icon: Briefcase, label: 'Portfolio' },
    { to: '/community', icon: Users, label: 'Community Hub' },
    { to: '/escrow', icon: CreditCard, label: 'Payments' },
    { to: '/trust', icon: ShieldCheck, label: 'My Trust Score' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/users', icon: Users, label: 'Users' },
    { to: '/admin/jobs', icon: Briefcase, label: 'Jobs' },
    { to: '/admin/disputes', icon: AlertTriangle, label: 'Disputes' },
    { to: '/ledger', icon: Database, label: 'Blockchain Ledger' },
  ];

  const links = user.role === 'client' ? clientLinks : 
                user.role === 'freelancer' ? freelancerLinks : 
                adminLinks;

  return (
    <div className="h-screen w-64 bg-slate-900 text-white flex flex-col fixed left-0 top-0 border-r border-slate-800">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold font-poppins flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-blue-500" />
          TrustLance
        </h1>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                    isActive 
                      ? "bg-blue-600 text-white" 
                      : "text-slate-400 hover:text-white hover:bg-slate-800"
                  )
                }
              >
                <link.icon className="h-5 w-5" />
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <img 
            src={user.avatarUrl} 
            alt={user.name} 
            className="h-10 w-10 rounded-full bg-slate-700"
          />
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-white truncate">{user.name}</p>
            <p className="text-xs text-slate-400 capitalize">{user.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
