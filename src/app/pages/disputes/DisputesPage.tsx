import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { MOCK_DISPUTES } from '../../data/mock';
import { AlertTriangle, Gavel, FileText } from 'lucide-react';
import { Badge } from '../../components/ui/badge';

export function DisputesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold font-poppins">Dispute Resolution Center</h1>
        <Button variant="destructive" className="gap-2">
           <AlertTriangle className="h-4 w-4" />
           Raise New Dispute
        </Button>
      </div>

      <div className="grid gap-6">
         {MOCK_DISPUTES.map((dispute) => (
           <Card key={dispute.id} className="border-l-4 border-l-red-500">
             <CardHeader>
               <div className="flex justify-between">
                 <div className="flex items-center gap-2">
                   <CardTitle className="text-xl">Dispute #{dispute.id}</CardTitle>
                   <Badge variant="destructive">{dispute.status}</Badge>
                 </div>
                 <span className="text-sm font-bold text-slate-500">Amount at Risk: ${dispute.amount}</span>
               </div>
               <CardDescription>Regarding Job: {dispute.jobTitle}</CardDescription>
             </CardHeader>
             <CardContent className="grid md:grid-cols-2 gap-6">
               <div className="space-y-4">
                 <div>
                   <h4 className="font-semibold text-sm text-slate-500 uppercase">Parties Involved</h4>
                   <div className="flex justify-between mt-1 bg-slate-50 p-2 rounded border">
                     <span>{dispute.plaintiff} (Plaintiff)</span>
                     <span className="text-slate-400">vs</span>
                     <span>{dispute.defendant} (Defendant)</span>
                   </div>
                 </div>
                 <div>
                   <h4 className="font-semibold text-sm text-slate-500 uppercase">Reason</h4>
                   <p className="mt-1 text-slate-900">{dispute.reason}</p>
                 </div>
               </div>

               <div className="border rounded-lg p-4 bg-slate-50">
                 <h4 className="font-semibold text-sm text-slate-900 flex items-center gap-2 mb-3">
                   <Gavel className="h-4 w-4" />
                   Admin Decision Panel
                 </h4>
                 <p className="text-sm text-slate-500 mb-4">
                   This dispute is currently under review by platform administrators. Both parties have submitted evidence.
                 </p>
                 <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">View Evidence ({dispute.evidenceCount})</Button>
                    <Button variant="outline" size="sm" className="flex-1">Add Comment</Button>
                 </div>
               </div>
             </CardContent>
           </Card>
         ))}
      </div>
    </div>
  );
}
