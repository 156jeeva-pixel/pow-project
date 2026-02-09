import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Briefcase, DollarSign, ShieldCheck, Clock, Search } from 'lucide-react';
import { MOCK_JOBS } from '../../data/mock';
import { Link } from 'react-router-dom';

export function FreelancerDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-slate-900">Freelancer Dashboard</h1>
          <p className="text-slate-500 mt-1">Track your work and find new opportunities</p>
        </div>
        <Link to="/marketplace">
          <Button variant="default" className="gap-2">
            <Search className="h-4 w-4" />
            Find Work
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Earnings in Escrow</CardTitle>
            <DollarSign className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$3,450</div>
            <p className="text-xs text-slate-500">Pending release</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Briefcase className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-slate-500">Currently ongoing</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trust Score</CardTitle>
            <ShieldCheck className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">96/100</div>
            <p className="text-xs text-slate-500">Top Rated</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Jobs</CardTitle>
            <Clock className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_JOBS.length + 12}</div>
            <p className="text-xs text-slate-500">Matches your skills</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recommended Jobs</CardTitle>
            <CardDescription>Based on your profile and past work.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_JOBS.map((job) => (
                <div key={job.id} className="border rounded-lg p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg">{job.title}</h3>
                    <span className="font-bold text-slate-900">${job.budget}</span>
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-2 mb-3">{job.description}</p>
                  <div className="flex items-center gap-2">
                    {job.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                    <div className="ml-auto text-xs text-slate-500">
                      Posted {job.postedAt} • {job.client}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="h-2 w-2 mt-2 rounded-full bg-blue-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">New Invitation</p>
                  <p className="text-xs text-slate-500">CryptoArt Inc invited you to bid.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="h-2 w-2 mt-2 rounded-full bg-green-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Payment Released</p>
                  <p className="text-xs text-slate-500">You received $500 for "Logo Design".</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="h-2 w-2 mt-2 rounded-full bg-yellow-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Dispute Update</p>
                  <p className="text-xs text-slate-500">Admin requested more evidence.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
