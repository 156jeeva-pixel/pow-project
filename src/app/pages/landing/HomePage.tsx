import React from 'react';
import { Button } from '../../components/ui/button';
import { ShieldCheck, Briefcase, Users, Zap, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1660836709423-9e82461f957a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBibG9ja2NoYWluJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzA1MzEwNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
            alt="Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <Zap className="h-4 w-4" />
            <span>Powered by Blockchain Technology</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold font-poppins mb-6 leading-tight">
            The World's First <span className="text-blue-500">Trust-Based</span> Freelance Marketplace
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Hire with confidence and work with security. We use Proof-of-Work and Smart Contracts to ensure fair payments and verified skills.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white min-w-[160px] h-12 text-lg"
              onClick={() => navigate('/hire')}
            >
              Hire Freelancer
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-transparent border-white text-white hover:bg-white hover:text-slate-900 min-w-[160px] h-12 text-lg"
              onClick={() => navigate('/find-work')}
            >
              Find Work
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-50 py-12 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">$50M+</div>
              <div className="text-sm text-slate-500">Escrow Secured</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">120k+</div>
              <div className="text-sm text-slate-500">Verified Freelancers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">98%</div>
              <div className="text-sm text-slate-500">Dispute Resolution Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">0%</div>
              <div className="text-sm text-slate-500">Platform Fees (Beta)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-poppins text-slate-900 mb-4">Why Choose TrustLance?</h2>
            <p className="text-slate-600">
              We've reimagined freelancing by removing the uncertainty. Our blockchain-backed platform ensures transparency and trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Smart Contract Escrow</h3>
              <p className="text-slate-600">
                Funds are held securely in smart contracts and only released when milestones are met and verified.
              </p>
            </div>
            
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-6">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Proof-of-Work Validation</h3>
              <p className="text-slate-600">
                Freelancers build reputation through verified on-chain work history that cannot be faked or manipulated.
              </p>
            </div>
            
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-6">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Instant Global Payments</h3>
              <p className="text-slate-600">
                Get paid instantly in USDC, ETH, or local currency without waiting weeks for bank transfers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-6">Ready to start working?</h2>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
            Join thousands of professionals who are building the future of work on TrustLance.
          </p>
          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 h-14 px-8 text-lg"
            onClick={() => navigate('/register')}
          >
            Create Free Account
          </Button>
        </div>
      </section>
    </div>
  );
}
