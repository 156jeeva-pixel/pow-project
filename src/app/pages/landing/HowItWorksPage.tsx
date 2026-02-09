import React from 'react';
import { 
  FileText, 
  ShieldCheck, 
  CheckCircle, 
  CreditCard, 
  UserCheck, 
  ArrowRight
} from 'lucide-react';

export function HowItWorksPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold font-poppins mb-6">How TrustLance Works</h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
          A transparent workflow powered by blockchain technology to ensure security for both clients and freelancers.
        </p>
      </div>

      <div className="relative border-l-2 border-slate-200 ml-4 md:ml-0 space-y-12 md:space-y-24 md:border-l-0 md:relative">
        {/* Step 1 */}
        <div className="flex flex-col md:flex-row items-center gap-8 relative">
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-blue-600 border-4 border-white z-10 text-white flex items-center justify-center font-bold">1</div>
          <div className="flex-1 md:text-right md:pr-12">
            <div className="inline-block p-3 rounded-xl bg-blue-50 text-blue-600 mb-4">
              <UserCheck className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Post & Hire</h3>
            <p className="text-slate-600">
              Clients post jobs or browse services. Freelancers with verified trust scores submit proposals. 
              The client selects the best fit based on on-chain reputation.
            </p>
          </div>
          <div className="flex-1 md:pl-12">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 bg-slate-200 rounded-full" />
                <div className="h-4 w-32 bg-slate-200 rounded" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-full bg-slate-200 rounded" />
                <div className="h-3 w-4/5 bg-slate-200 rounded" />
              </div>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-8 relative">
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-blue-600 border-4 border-white z-10 text-white flex items-center justify-center font-bold">2</div>
          <div className="flex-1 md:text-left md:pl-12">
            <div className="inline-block p-3 rounded-xl bg-indigo-50 text-indigo-600 mb-4">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Escrow Deposit</h3>
            <p className="text-slate-600">
              Upon hiring, the agreed amount is deposited into a smart contract escrow. 
              This guarantees the freelancer that funds are available and protects the client from non-delivery.
            </p>
          </div>
          <div className="flex-1 md:pr-12">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 flex items-center justify-center h-48">
              <div className="text-center">
                 <ShieldCheck className="h-16 w-16 text-green-500 mx-auto mb-2 opacity-50" />
                 <p className="font-mono text-sm text-slate-400">0x71C...39A Secured</p>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col md:flex-row items-center gap-8 relative">
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-blue-600 border-4 border-white z-10 text-white flex items-center justify-center font-bold">3</div>
          <div className="flex-1 md:text-right md:pr-12">
            <div className="inline-block p-3 rounded-xl bg-purple-50 text-purple-600 mb-4">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Proof-of-Work & Approval</h3>
            <p className="text-slate-600">
              The freelancer submits work. The client reviews it. 
              If approved, the smart contract automatically releases funds. 
              If disputed, decentralized arbitration kicks in.
            </p>
          </div>
          <div className="flex-1 md:pl-12">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between mb-4">
                 <span className="text-sm font-bold">Milestone 1</span>
                 <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Completed</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full w-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-8 relative">
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-blue-600 border-4 border-white z-10 text-white flex items-center justify-center font-bold">4</div>
          <div className="flex-1 md:text-left md:pl-12">
            <div className="inline-block p-3 rounded-xl bg-orange-50 text-orange-600 mb-4">
              <CreditCard className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Payment & Reputation</h3>
            <p className="text-slate-600">
              Funds are transferred instantly. Both parties rate each other. 
              These ratings are stored on-chain, updating the Trust Score permanently and transparently.
            </p>
          </div>
          <div className="flex-1 md:pr-12">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-center">
               <div className="text-4xl font-bold text-slate-900 mb-2">TrustScore™</div>
               <div className="text-green-600 font-bold text-xl">+5 Points</div>
               <p className="text-xs text-slate-400 mt-2">Transaction ID: 0x82...99</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
