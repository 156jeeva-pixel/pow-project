import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Briefcase, Clock, CreditCard, ArrowUpRight } from 'lucide-react';
import { MOCK_JOBS } from '../../data/mock';
import { Button } from '../../components/ui/button';
import { Link } from 'react-router-dom';

export function ClientDashboard() {
  const activeJobs = MOCK_JOBS.length;
  const escrowBalance = 12500;
  const totalSpent = 45000;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of your hiring activity</p>
        </div>
        <Link to="/client/post-job">
          <Button>Post a New Job</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Jobs Posted</CardTitle>
            <Briefcase className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeJobs}</div>
            <p className="text-xs text-slate-500">+1 from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Clock className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-slate-500">In progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Escrow Balance</CardTitle>
            <CreditCard className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${escrowBalance.toLocaleString()}</div>
            <p className="text-xs text-slate-500">Locked in smart contracts</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Recent Job Postings</CardTitle>
            <CardDescription>Your latest job listings.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_JOBS.map((job) => (
                <div key={job.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">{job.title}</p>
                    <p className="text-sm text-slate-500">Posted {job.postedAt}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${job.budget}</p>
                    <p className="text-xs text-blue-600 cursor-pointer hover:underline">View Bids</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Escrow Activity</CardTitle>
            <CardDescription>Recent transaction updates.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-9 w-9 rounded-full bg-green-100 flex items-center justify-center">
                  <ArrowUpRight className="h-5 w-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Contract Funded</p>
                  <p className="text-xs text-slate-500">DeFi Smart Contract Audit</p>
                </div>
                <div className="text-sm font-bold">-$5,000</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Milestone Released</p>
                  <p className="text-xs text-slate-500">React Frontend Development</p>
                </div>
                <div className="text-sm font-bold">-$1,500</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
