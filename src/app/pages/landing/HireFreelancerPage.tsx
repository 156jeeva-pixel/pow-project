import React from 'react';
import { Card, CardContent, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Star, MapPin, ShieldCheck, Filter, Search } from 'lucide-react';

const FREELANCERS = [
  {
    id: 1,
    name: "Alex Johnson",
    title: "Senior Blockchain Developer",
    location: "San Francisco, CA",
    trustScore: 98,
    rating: 4.9,
    reviews: 124,
    skills: ["Solidity", "React", "Rust", "Smart Contracts"],
    hourlyRate: 85,
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA1MTYwNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    verified: true
  },
  {
    id: 2,
    name: "Sarah Chen",
    title: "UI/UX Designer",
    location: "London, UK",
    trustScore: 95,
    rating: 5.0,
    reviews: 89,
    skills: ["Figma", "Web Design", "Prototyping"],
    hourlyRate: 65,
    image: "https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDUxOTYxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    verified: true
  },
  {
    id: 3,
    name: "Michael Ross",
    title: "Full Stack Engineer",
    location: "Toronto, Canada",
    trustScore: 92,
    rating: 4.8,
    reviews: 210,
    skills: ["Node.js", "TypeScript", "PostgreSQL"],
    hourlyRate: 70,
    image: "https://images.unsplash.com/photo-1573497620166-aef748c8c792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjB3b3JraW5nJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcwNTMxMDk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    verified: true
  },
   {
    id: 4,
    name: "Elena Rodriguez",
    title: "Mobile App Developer",
    location: "Barcelona, Spain",
    trustScore: 96,
    rating: 4.9,
    reviews: 56,
    skills: ["React Native", "Swift", "Android"],
    hourlyRate: 60,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200",
    verified: true
  }
];

export function HireFreelancerPage() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 bg-slate-900 text-white p-8 rounded-2xl">
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-3xl font-bold font-poppins">Hire Top Blockchain Talent</h1>
          <p className="text-slate-300">
            Connect with vetted professionals who have proven their skills on-chain.
          </p>
          <div className="relative max-w-lg">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <Input 
              className="pl-10 h-12 bg-white text-slate-900 border-0 focus-visible:ring-offset-0" 
              placeholder="Search by skill (e.g., Solidity, React)..." 
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Button variant="outline" className="gap-2 whitespace-nowrap">
          <Filter className="h-4 w-4" /> Filters
        </Button>
        <Badge variant="secondary" className="px-3 py-1.5 cursor-pointer hover:bg-slate-200">Development</Badge>
        <Badge variant="secondary" className="px-3 py-1.5 cursor-pointer hover:bg-slate-200">Design</Badge>
        <Badge variant="secondary" className="px-3 py-1.5 cursor-pointer hover:bg-slate-200">Marketing</Badge>
        <Badge variant="secondary" className="px-3 py-1.5 cursor-pointer hover:bg-slate-200">Writing</Badge>
        <Badge variant="secondary" className="px-3 py-1.5 cursor-pointer hover:bg-slate-200">Consulting</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {FREELANCERS.map((freelancer) => (
          <Card key={freelancer.id} className="hover:shadow-lg transition-all border-slate-200 group">
            <CardContent className="p-6 text-center space-y-4">
              <div className="relative inline-block">
                <img 
                  src={freelancer.image} 
                  alt={freelancer.name} 
                  className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-slate-50"
                />
                {freelancer.verified && (
                  <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-sm" title="Identity Verified">
                    <ShieldCheck className="h-5 w-5 text-blue-500" />
                  </div>
                )}
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-slate-900">{freelancer.name}</h3>
                <p className="text-sm text-slate-500">{freelancer.title}</p>
              </div>

              <div className="flex items-center justify-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="font-bold">{freelancer.rating}</span>
                  <span className="text-slate-400">({freelancer.reviews})</span>
                </div>
                <div className="text-blue-600 font-semibold">
                  {freelancer.trustScore} Trust
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {freelancer.skills.slice(0, 3).map(skill => (
                  <Badge key={skill} variant="secondary" className="font-normal bg-slate-100 text-slate-600">
                    {skill}
                  </Badge>
                ))}
              </div>
              
              <div className="flex items-center justify-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3 w-3" />
                {freelancer.location}
              </div>
            </CardContent>
            
            <CardFooter className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="text-left">
                <p className="text-xs text-slate-500">Rate</p>
                <p className="font-bold text-slate-900">${freelancer.hourlyRate}/hr</p>
              </div>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                Hire Now
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
