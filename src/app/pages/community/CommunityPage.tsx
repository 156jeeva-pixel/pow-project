import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { MessageSquare, ThumbsUp, Search, PlusCircle } from 'lucide-react';

const threads = [
  {
    id: 1,
    title: "Best practices for Solidity smart contract auditing?",
    author: "DevSecure",
    replies: 12,
    upvotes: 45,
    tags: ["Solidity", "Security"],
    preview: "I'm starting my journey into auditing and wondering what tools everyone recommends..."
  },
  {
    id: 2,
    title: "How to handle dispute resolution effectively as a freelancer?",
    author: "Alice Freelancer",
    replies: 8,
    upvotes: 23,
    tags: ["Freelancing", "Tips"],
    preview: "I recently had a client who was unresponsive. How do you document proof of work effectively?"
  },
  {
    id: 3,
    title: "Feedback on the new Escrow UI?",
    author: "TrustLance Team",
    replies: 34,
    upvotes: 120,
    tags: ["Platform Update"],
    preview: "We just rolled out the new escrow dashboard. Let us know what you think!"
  }
];

export function CommunityPage() {
  const [votes, setVotes] = useState<Record<number, number>>(
    threads.reduce((acc, thread) => ({ ...acc, [thread.id]: thread.upvotes }), {})
  );

  const handleVote = (id: number) => {
    setVotes(prev => ({ ...prev, [id]: prev[id] + 1 }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-poppins">Community Hub</h1>
          <p className="text-slate-500">Discuss, share, and learn from peers.</p>
        </div>
        <Button className="gap-2">
          <PlusCircle className="h-4 w-4" />
          New Discussion
        </Button>
      </div>

      <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
        <Search className="h-5 w-5 text-slate-400 ml-2" />
        <Input className="border-0 shadow-none focus-visible:ring-0" placeholder="Search topics..." />
      </div>

      <div className="space-y-4">
        {threads.map((thread) => (
          <Card key={thread.id} className="hover:border-blue-300 transition-colors cursor-pointer">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="flex flex-col items-center gap-1 min-w-[3rem]">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 hover:text-blue-600 hover:bg-blue-50"
                    onClick={() => handleVote(thread.id)}
                  >
                    <ThumbsUp className="h-5 w-5" />
                  </Button>
                  <span className="font-bold text-slate-700">{votes[thread.id]}</span>
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold hover:text-blue-600">{thread.title}</h3>
                    <div className="text-xs text-slate-500 flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" />
                      {thread.replies} replies
                    </div>
                  </div>
                  
                  <p className="text-slate-600 text-sm line-clamp-2">{thread.preview}</p>
                  
                  <div className="flex items-center gap-2 pt-1">
                    {thread.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs font-normal text-slate-500">
                        #{tag}
                      </Badge>
                    ))}
                    <span className="text-xs text-slate-400 ml-auto">Posted by {thread.author}</span>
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
