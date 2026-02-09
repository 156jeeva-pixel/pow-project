import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { MOCK_LEDGER } from '../../data/mock';
import { Database, Link as LinkIcon, Clock, ArrowRight } from 'lucide-react';

export function LedgerPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
         <div className="p-3 bg-slate-900 rounded-lg">
           <Database className="h-6 w-6 text-white" />
         </div>
         <div>
           <h1 className="text-3xl font-bold font-poppins text-slate-900">Blockchain Ledger</h1>
           <p className="text-slate-500">Immutable record of all platform transactions</p>
         </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {MOCK_LEDGER.map((block) => (
          <Card key={block.hash} className="font-mono border-l-4 border-l-blue-600 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                   <span className="font-bold text-slate-900">Block #{block.nonce}</span>
                   <span>•</span>
                   <Clock className="h-3 w-3" />
                   <span>{block.timestamp}</span>
                </div>
                <div className="px-3 py-1 rounded bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider">
                  {block.status}
                </div>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-md border border-slate-200 overflow-x-auto">
                <div className="flex items-center gap-2 text-xs md:text-sm text-slate-600 mb-2">
                  <span className="font-bold text-slate-400">HASH:</span>
                  <span className="text-blue-600 break-all">{block.hash}</span>
                </div>
                
                <div className="flex flex-col md:flex-row items-center gap-4 mt-4">
                   <div className="flex-1 border p-3 rounded bg-white w-full">
                     <p className="text-xs text-slate-400">SENDER</p>
                     <p className="font-bold">{block.sender}</p>
                   </div>
                   <ArrowRight className="h-4 w-4 text-slate-400 hidden md:block" />
                   <div className="flex-1 border p-3 rounded bg-white w-full">
                     <p className="text-xs text-slate-400">RECEIVER</p>
                     <p className="font-bold">{block.receiver}</p>
                   </div>
                   <div className="flex-1 text-right">
                     <p className="text-xl font-bold text-slate-900">{block.amount}</p>
                   </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
