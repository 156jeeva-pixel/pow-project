import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Lock, ShieldCheck, CheckCircle, UploadCloud } from 'lucide-react';

export function EscrowPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-poppins">Escrow Management</h1>
        <Button variant="outline" className="gap-2">
           <ShieldCheck className="h-4 w-4" />
           Escrow Rules
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Escrow Card */}
        <Card className="border-t-4 border-t-green-500 shadow-md">
           <CardHeader>
             <div className="flex justify-between items-start">
               <div>
                 <CardTitle>Smart Contract Audit</CardTitle>
                 <CardDescription>Job ID: #8291 • Freelancer: Alex Chain</CardDescription>
               </div>
               <Badge className="bg-green-100 text-green-700 hover:bg-green-200">Funds Locked</Badge>
             </div>
           </CardHeader>
           <CardContent className="space-y-6">
             <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 text-center">
               <p className="text-sm text-slate-500 mb-1">Total Amount in Escrow</p>
               <div className="text-4xl font-bold text-slate-900 flex items-center justify-center gap-2">
                 <Lock className="h-6 w-6 text-slate-400" />
                 $5,000.00
               </div>
               <p className="text-xs text-slate-400 mt-2">Held securely in Smart Contract 0x8f...3a1b</p>
             </div>

             <div>
               <h3 className="font-semibold mb-3">Proof-of-Work Verification</h3>
               <div className="space-y-3">
                 <div className="flex items-center gap-3 p-3 border rounded-lg bg-white">
                   <CheckCircle className="h-5 w-5 text-green-600" />
                   <div className="flex-1">
                     <p className="text-sm font-medium">Milestone 1: Initial Review</p>
                     <p className="text-xs text-slate-500">Completed on Oct 10</p>
                   </div>
                   <Button variant="ghost" size="sm" disabled>Paid</Button>
                 </div>
                 
                 <div className="flex items-center gap-3 p-3 border rounded-lg bg-blue-50 border-blue-200">
                   <UploadCloud className="h-5 w-5 text-blue-600" />
                   <div className="flex-1">
                     <p className="text-sm font-medium">Milestone 2: Final Report</p>
                     <p className="text-xs text-slate-500">Files uploaded. Awaiting approval.</p>
                   </div>
                   <Button size="sm" className="bg-green-600 hover:bg-green-700">Release Funds</Button>
                 </div>
               </div>
             </div>
           </CardContent>
           <CardFooter className="bg-slate-50 border-t p-4">
             <div className="flex items-center gap-2 text-xs text-slate-500 mx-auto">
               <ShieldCheck className="h-4 w-4" />
               Funds are released only when you approve the work.
             </div>
           </CardFooter>
        </Card>

        {/* Transaction History Mockup */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="relative border-l border-slate-200 ml-3 space-y-6">
                <div className="mb-8 ml-6">
                  <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-8 ring-white">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </span>
                  <h3 className="flex items-center mb-1 text-lg font-semibold text-slate-900">Contract Deployed</h3>
                  <time className="block mb-2 text-sm font-normal leading-none text-slate-400">October 1st, 2023</time>
                  <p className="text-base font-normal text-slate-500">Escrow contract initialized with 5000 USDC.</p>
                </div>
                <div className="mb-8 ml-6">
                  <span className="absolute flex items-center justify-center w-6 h-6 bg-green-100 rounded-full -left-3 ring-8 ring-white">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </span>
                  <h3 className="flex items-center mb-1 text-lg font-semibold text-slate-900">Milestone 1 Paid</h3>
                  <time className="block mb-2 text-sm font-normal leading-none text-slate-400">October 10th, 2023</time>
                  <p className="text-base font-normal text-slate-500">Released 1500 USDC to Freelancer.</p>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
