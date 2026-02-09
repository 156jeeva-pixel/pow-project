import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { ShieldCheck, Menu } from 'lucide-react';

export function PublicNavbar() {
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto h-full px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-blue-600" />
          <span className="text-xl font-bold font-poppins text-slate-900">TrustLance</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/find-work" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Find Work
          </Link>
          <Link to="/hire" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Hire Freelancers
          </Link>
          <Link to="/services" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Marketplace
          </Link>
          <Link to="/community" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Community
          </Link>
          <Link to="/how-it-works" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            How it Works
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/login')}>
              Log In
            </Button>
            <Button onClick={() => navigate('/register')}>
              Sign Up
            </Button>
          </div>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
