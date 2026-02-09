import React from 'react';
import { ShieldCheck, Globe, Users, Award } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold font-poppins mb-6">About TrustLance</h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
          We are on a mission to build the world's most trusted freelance marketplace using the power of blockchain technology.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000" 
            alt="Team meeting" 
            className="rounded-2xl shadow-xl"
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-bold font-poppins text-slate-900">Our Vision</h2>
          <p className="text-slate-600 leading-relaxed">
            Freelancing has always been plagued by issues of trust, delayed payments, and fake reviews. 
            We envisioned a platform where reputation is immutable, payments are instant and guaranteed, 
            and talent is verified through Proof-of-Work.
          </p>
          <p className="text-slate-600 leading-relaxed">
            By leveraging smart contracts, we remove the middleman from the payment process, ensuring 
            that fees are low and security is high.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="text-center p-6 bg-slate-50 rounded-xl">
          <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">
            <Globe className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Global Access</h3>
          <p className="text-slate-500">Connecting talent from every corner of the world without banking restrictions.</p>
        </div>
        <div className="text-center p-6 bg-slate-50 rounded-xl">
          <div className="h-12 w-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-4">
            <Users className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Community Driven</h3>
          <p className="text-slate-500">Governance tokens give our users a say in the future of the platform.</p>
        </div>
        <div className="text-center p-6 bg-slate-50 rounded-xl">
          <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4">
            <Award className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Merit Based</h3>
          <p className="text-slate-500">Success is determined by skill and verified work history, not algorithms.</p>
        </div>
      </div>

      <div className="bg-slate-900 text-white rounded-3xl p-12 text-center">
        <h2 className="text-3xl font-bold font-poppins mb-4">Join the Revolution</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-8">
          Whether you're looking to hire the best or find your next big project, TrustLance is the place to be.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md font-semibold transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
