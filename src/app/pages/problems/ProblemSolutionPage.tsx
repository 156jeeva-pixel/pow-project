import React, { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { MessageSquare, DollarSign, Clock, ThumbsUp, CheckCircle } from 'lucide-react';

const PROBLEMS = [
  {
    id: 1,
    client: "DeFi Protocol X",
    title: "Need to optimize gas costs for staking contract",
    description: "Our current staking contract consumes 250k gas per transaction. We need a Solidity expert to optimize this to under 150k gas without compromising security.",
    budget: "$2,000 - $5,000",
    solutions: 3,
    trustScore: 92,
    postedAt: "2 days ago"
  },
  {
    id: 2,
    client: "NFT Marketplace Y",
    title: "Integrate WalletConnect v2",
    description: "We are still using v1. Need a clean migration to WalletConnect v2 with support for multiple chains.",
    budget: "$1,500",
    solutions: 5,
    trustScore: 88,
    postedAt: "5 hours ago"
  },
  {
    id: 3,
    client: "CryptoGame Z",
    title: "Unity WebGL build crashing on mobile",
    description: "Our game crashes on iOS Safari due to memory limits. Need a developer experienced with Unity memory management and WebGL.",
    budget: "$3,000",
    solutions: 1,
    trustScore: 95,
    postedAt: "1 day ago"
  }
];

export function ProblemSolutionPage() {
  const [selectedProblem, setSelectedProblem] = useState<number | null>(null);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-slate-900">Problem & Solution Board</h1>
          <p className="text-slate-500">Clients post problems. Freelancers propose solutions.</p>
        </div>
        <Button className="bg-blue-600">Post a Problem</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Problems List */}
        <div className="lg:col-span-2 space-y-4">
          {PROBLEMS.map((problem) => (
            <Card key={problem.id} className="hover:border-blue-300 transition-colors">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{problem.title}</h3>
                  <Badge variant="secondary">{problem.postedAt}</Badge>
                </div>
                
                <p className="text-slate-600 mb-4">{problem.description}</p>
                
                <div className="flex items-center gap-6 text-sm text-slate-500 mb-6">
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    <span className="font-semibold text-slate-900">{problem.budget}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="h-4 w-4" />
                    {problem.solutions} Solutions Proposed
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    Client Trust: {problem.trustScore}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setSelectedProblem(problem.id)}>
                    View Details
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>Propose Solution</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[525px]">
                      <DialogHeader>
                        <DialogTitle>Propose Solution for "{problem.title}"</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <label className="text-sm font-medium">Your Approach</label>
                          <Textarea placeholder="Describe how you will solve this problem..." className="h-32" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="grid gap-2">
                             <label className="text-sm font-medium">Estimated Cost ($)</label>
                             <Input type="number" placeholder="2000" />
                           </div>
                           <div className="grid gap-2">
                             <label className="text-sm font-medium">Timeline (Days)</label>
                             <Input type="number" placeholder="7" />
                           </div>
                        </div>
                      </div>
                      <Button className="w-full">Submit Proposal</Button>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sidebar / Stats */}
        <div className="space-y-6">
          <Card className="bg-slate-900 text-white border-0">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold mb-2">For Freelancers</h3>
              <p className="text-slate-300 text-sm mb-4">
                Don't just apply to jobs. Solve real problems and demonstrate your expertise to win clients instantly.
              </p>
              <ul className="text-sm space-y-2 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Showcase your problem-solving skills
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Get hired faster by providing value upfront
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-bold mb-4">Top Solvers</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-slate-200 rounded-full" />
                    <div>
                      <div className="font-bold text-sm">SolverName {i}</div>
                      <div className="text-xs text-slate-500">15 Solutions Accepted</div>
                    </div>
                    <Badge className="ml-auto bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border-0">Top Rated</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
