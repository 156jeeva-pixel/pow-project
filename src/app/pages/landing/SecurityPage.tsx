import React from 'react';
import { Shield, Lock, Eye, Server, Key, FileCheck } from 'lucide-react';
import { Button } from '../../components/ui/button';

export function SecurityPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Shield className="h-16 w-16 text-blue-500 mx-auto mb-6" />
          <h1 className="text-4xl font-bold font-poppins mb-6">Security by Design</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            TrustLance isn't just a platform; it's a fortress for your work and payments. 
            Built on decentralized architecture to eliminate single points of failure.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <Lock className="h-10 w-10 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">Smart Contract Escrow</h3>
            <p className="text-slate-600">
              Funds are held in audited smart contracts, not in a company bank account. 
              Only code controls the release of funds based on pre-agreed conditions.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <Eye className="h-10 w-10 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">Transparent Logic</h3>
            <p className="text-slate-600">
              Our business logic is open-source and verifiable on the blockchain. 
              No hidden fees, no shadow banning, and no secret algorithms.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <Server className="h-10 w-10 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">Decentralized Data</h3>
            <p className="text-slate-600">
              Critical data like reputation and transaction history is stored on IPFS and the blockchain, 
              ensuring it cannot be tampered with or lost.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <Key className="h-10 w-10 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">Non-Custodial</h3>
            <p className="text-slate-600">
              You own your keys. We never have access to your private wallet keys. 
              You are in full control of your assets at all times.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <FileCheck className="h-10 w-10 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">Dispute Resolution</h3>
            <p className="text-slate-600">
              A decentralized court system allows unbiased jurors to resolve disputes 
              based on evidence, with incentives for fair judgment.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <Shield className="h-10 w-10 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">Identity Verification</h3>
            <p className="text-slate-600">
              Optional Zero-Knowledge Proof (ZKP) identity verification allows you to prove 
              you are human without revealing sensitive personal data.
            </p>
          </div>
        </div>

        <div className="mt-20 bg-white border border-slate-200 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold font-poppins mb-4">Audited & Verified</h2>
            <p className="text-slate-600 mb-6">
              Our smart contracts have been audited by top security firms to ensure the safety of your funds. 
              We run a continuous bug bounty program.
            </p>
            <Button variant="outline">View Audit Reports</Button>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
             <div className="bg-slate-100 h-24 rounded-lg flex items-center justify-center font-bold text-slate-400">CertiK</div>
             <div className="bg-slate-100 h-24 rounded-lg flex items-center justify-center font-bold text-slate-400">OpenZeppelin</div>
             <div className="bg-slate-100 h-24 rounded-lg flex items-center justify-center font-bold text-slate-400">ConsenSys</div>
             <div className="bg-slate-100 h-24 rounded-lg flex items-center justify-center font-bold text-slate-400">Trail of Bits</div>
          </div>
        </div>
      </div>
    </div>
  );
}
