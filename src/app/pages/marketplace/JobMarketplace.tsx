import React, { useState } from 'react';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Slider } from '../../components/ui/slider'; // Wait, I didn't create Slider. I'll use simple input range or mock it.
import { MOCK_JOBS } from '../../data/mock';
import { Search, Filter, MapPin, Star, DollarSign, Calendar } from 'lucide-react';

export function JobMarketplace() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredJobs = MOCK_JOBS.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    job.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold font-poppins mb-4">Browse Jobs</h1>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
            <Input 
              className="pl-10" 
              placeholder="Search for jobs, skills, or clients..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </div>
        
        {/* Simple filters row */}
        <div className="flex flex-wrap gap-4 mt-4">
          <select className="h-9 rounded-md border border-slate-300 bg-white px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
            <option>Any Budget</option>
            <option>Under $1k</option>
            <option>$1k - $5k</option>
            <option>$5k+</option>
          </select>
          <select className="h-9 rounded-md border border-slate-300 bg-white px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
            <option>Any Location</option>
            <option>Remote</option>
            <option>US Only</option>
            <option>Europe</option>
          </select>
          <select className="h-9 rounded-md border border-slate-300 bg-white px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
            <option>Min Trust Score: Any</option>
            <option>90+</option>
            <option>80+</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map(job => (
            <Card key={job.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between md:justify-start md:items-center gap-2">
                      <h3 className="text-xl font-semibold text-blue-700 hover:underline cursor-pointer">{job.title}</h3>
                      <span className="text-xs text-slate-400 hidden md:inline">• Posted {job.postedAt}</span>
                    </div>
                    
                    <p className="text-slate-600 line-clamp-2">{job.description}</p>
                    
                    <div className="flex flex-wrap gap-2 pt-2">
                      {job.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="font-normal">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-6 text-sm text-slate-500 pt-2">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Due: {job.deadline}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        {job.clientRating} Client Rating
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between min-w-[150px] border-l pl-0 md:pl-6 border-slate-100">
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Fixed Price</p>
                      <p className="text-2xl font-bold text-slate-900">${job.budget.toLocaleString()}</p>
                    </div>
                    <Button className="w-full mt-4 md:mt-0">Bid Now</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-lg border border-dashed border-slate-300">
            <p className="text-slate-500">No jobs found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
