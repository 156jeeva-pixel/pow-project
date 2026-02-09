import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { ShieldCheck, CheckCircle, AlertTriangle, Star } from 'lucide-react';

const data = [
  { name: 'Completed', value: 45, color: '#16a34a' },
  { name: 'Disputed', value: 2, color: '#dc2626' },
];

const ratingData = [
  { rating: '5 Star', count: 40 },
  { rating: '4 Star', count: 4 },
  { rating: '3 Star', count: 1 },
  { rating: '2 Star', count: 0 },
  { rating: '1 Star', count: 0 },
];

export function TrustPage() {
  const trustScore = 96;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <h1 className="text-3xl font-bold font-poppins">Trust Evaluation</h1>
        <Badge className="bg-blue-600 text-white text-base px-3 py-1">
          <ShieldCheck className="h-4 w-4 mr-2" />
          Verified ID
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 border-t-4 border-t-blue-600">
          <CardHeader>
            <CardTitle>Trust Score</CardTitle>
            <CardDescription>Based on blockchain activity & ratings</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-6">
            <div className="relative h-40 w-40 flex items-center justify-center rounded-full border-8 border-slate-100">
              <div className="absolute inset-0 rounded-full border-8 border-blue-600" style={{ clipPath: `inset(0 0 0 ${100 - trustScore}%)` /* Simplified radial progress simulation */ }} />
              <span className="text-5xl font-bold text-slate-900">{trustScore}</span>
            </div>
            <p className="mt-4 text-sm font-medium text-green-600">Excellent Reputation</p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Job Performance</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="text-center mt-2 flex justify-center gap-4">
                 <div className="flex items-center gap-1 text-sm"><div className="w-3 h-3 bg-green-600 rounded-full"></div> Completed (45)</div>
                 <div className="flex items-center gap-1 text-sm"><div className="w-3 h-3 bg-red-600 rounded-full"></div> Disputed (2)</div>
              </div>
            </div>

            <div className="space-y-4">
               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-green-100 rounded-full text-green-600">
                     <CheckCircle className="h-5 w-5" />
                   </div>
                   <div>
                     <p className="text-sm font-medium">Successful Jobs</p>
                     <p className="text-2xl font-bold">45</p>
                   </div>
                 </div>
               </div>
               
               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-red-100 rounded-full text-red-600">
                     <AlertTriangle className="h-5 w-5" />
                   </div>
                   <div>
                     <p className="text-sm font-medium">Disputes Lost</p>
                     <p className="text-2xl font-bold">0</p>
                   </div>
                 </div>
               </div>

               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-blue-100 rounded-full text-blue-600">
                     <ShieldCheck className="h-5 w-5" />
                   </div>
                   <div>
                     <p className="text-sm font-medium">Identity Verified</p>
                     <p className="text-sm text-slate-500">KYC Completed via Blockchain</p>
                   </div>
                 </div>
               </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
          <CardHeader>
            <CardTitle>Rating Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ratingData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="rating" type="category" width={60} tick={{fontSize: 12}} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
      </Card>
    </div>
  );
}
