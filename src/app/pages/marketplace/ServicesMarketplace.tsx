import React from 'react';
import { Card, CardContent, CardFooter } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { MOCK_SERVICES } from '../../data/mock';
import { Star, Clock, ShieldCheck } from 'lucide-react';

export function ServicesMarketplace() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-poppins">Explore Services</h1>
        <p className="text-slate-500">Find the right freelance service, right away.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {MOCK_SERVICES.map((service) => (
          <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow border-slate-200">
            <div className="aspect-[4/3] bg-slate-100 relative">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover"
              />
              <Badge className="absolute top-2 right-2 bg-white/90 text-slate-900 hover:bg-white">
                <ShieldCheck className="h-3 w-3 mr-1 text-blue-600" />
                {service.trustScore} Trust
              </Badge>
            </div>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-slate-200" />
                <span className="text-sm font-medium">{service.freelancer}</span>
              </div>
              <h3 className="font-medium hover:text-blue-600 cursor-pointer line-clamp-2 min-h-[48px]">
                {service.title}
              </h3>
              <div className="flex items-center gap-1 text-sm text-yellow-500">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-bold">{service.rating}</span>
                <span className="text-slate-400">({service.reviews})</span>
              </div>
            </CardContent>
            <CardFooter className="p-4 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {service.deliveryTime}
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-lg">From ${service.price}</span>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
