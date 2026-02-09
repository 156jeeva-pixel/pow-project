import React from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { ShieldCheck, MapPin, Calendar, Star, Github, Globe, Twitter, Link as LinkIcon } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';

export function ProfilePage() {
  // Mock Profile Data
  const profile = {
    name: "Alex Johnson",
    role: "Freelancer",
    title: "Senior Blockchain Developer",
    location: "San Francisco, CA",
    joined: "March 2023",
    trustScore: 98,
    earnings: "$145k+",
    jobsCompleted: 32,
    hoursWorked: 1250,
    skills: ["Solidity", "React", "Rust", "Smart Contracts", "Web3.js", "TypeScript"],
    about: "I am a full-stack blockchain developer with 5+ years of experience in building decentralized applications. I specialize in Ethereum smart contracts and React frontends. I have audited contracts for major DeFi protocols and built NFT marketplaces from scratch.",
    history: [
      { id: 1, title: "DeFi Exchange Frontend", client: "CryptoFin Ltd", date: "Oct 2023", rating: 5.0, price: "$12,000" },
      { id: 2, title: "NFT Smart Contract Audit", client: "ArtBlock Inc", date: "Sep 2023", rating: 5.0, price: "$4,500" },
      { id: 3, title: "DAO Voting System", client: "GovernanceDAO", date: "Aug 2023", rating: 4.8, price: "$8,000" },
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header Card */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700" />
        <CardContent className="relative px-8 pb-8">
          <div className="absolute -top-16 left-8">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA1MTYwNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Profile" 
                className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
              />
              <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white" title="Online" />
            </div>
          </div>
          
          <div className="ml-0 md:ml-40 pt-4 md:pt-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900">{profile.name}</h1>
                <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">
                  <ShieldCheck className="h-3 w-3 mr-1" />
                  Verified
                </Badge>
              </div>
              <p className="text-slate-500 font-medium">{profile.title}</p>
              <div className="flex items-center gap-4 text-sm text-slate-500 mt-2">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {profile.location}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Joined {profile.joined}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Globe className="h-4 w-4" />
              </Button>
              <Button className="bg-blue-600">Hire Me</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar Stats */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-6">
               <div>
                 <h3 className="text-lg font-semibold mb-4">Trust Score</h3>
                 <div className="flex items-center gap-3 mb-2">
                   <div className="text-4xl font-bold text-slate-900">{profile.trustScore}</div>
                   <div className="text-sm text-green-600 font-medium">+2 this month</div>
                 </div>
                 <div className="w-full bg-slate-100 rounded-full h-2">
                   <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${profile.trustScore}%` }} />
                 </div>
                 <p className="text-xs text-slate-400 mt-2">Based on blockchain verification</p>
               </div>

               <hr className="border-slate-100" />

               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <div className="text-slate-500 text-sm">Job Success</div>
                   <div className="font-bold text-slate-900">100%</div>
                 </div>
                 <div>
                   <div className="text-slate-500 text-sm">Total Earnings</div>
                   <div className="font-bold text-slate-900">{profile.earnings}</div>
                 </div>
                 <div>
                   <div className="text-slate-500 text-sm">Jobs</div>
                   <div className="font-bold text-slate-900">{profile.jobsCompleted}</div>
                 </div>
                 <div>
                   <div className="text-slate-500 text-sm">Hours</div>
                   <div className="font-bold text-slate-900">{profile.hoursWorked}</div>
                 </div>
               </div>

               <hr className="border-slate-100" />

               <div>
                 <h3 className="text-lg font-semibold mb-3">Skills</h3>
                 <div className="flex flex-wrap gap-2">
                   {profile.skills.map(skill => (
                     <Badge key={skill} variant="secondary" className="font-normal">
                       {skill}
                     </Badge>
                   ))}
                 </div>
               </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4">About Me</h3>
              <p className="text-slate-600 leading-relaxed">
                {profile.about}
              </p>
            </CardContent>
          </Card>

          <Tabs defaultValue="history">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="history">Work History</TabsTrigger>
              <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            </TabsList>
            <TabsContent value="history" className="mt-4">
              <Card>
                <CardContent className="p-0">
                  {profile.history.map((job, index) => (
                    <div key={job.id} className={`p-6 flex flex-col md:flex-row justify-between gap-4 ${index !== profile.history.length - 1 ? 'border-b border-slate-100' : ''}`}>
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-900">{job.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <span>{job.date}</span>
                          <span>•</span>
                          <span>Private Job</span>
                        </div>
                        <div className="flex items-center gap-1 text-yellow-500 text-sm">
                           <Star className="h-4 w-4 fill-current" />
                           <Star className="h-4 w-4 fill-current" />
                           <Star className="h-4 w-4 fill-current" />
                           <Star className="h-4 w-4 fill-current" />
                           <Star className="h-4 w-4 fill-current" />
                           <span className="font-bold ml-1 text-slate-900">{job.rating}.0</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-slate-900">{job.price}</div>
                        <div className="text-sm text-slate-500">Fixed Price</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="portfolio">
              <Card>
                <CardContent className="p-6 text-center text-slate-500">
                  Portfolio items would be displayed here.
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
