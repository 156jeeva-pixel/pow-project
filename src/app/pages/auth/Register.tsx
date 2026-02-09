import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, User, Briefcase, MapPin } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/card';
import { useAuth } from '../../context/AuthContext';

export function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const [role, setRole] = useState<'client' | 'freelancer'>('client');

  const onSubmit = (data: any) => {
    console.log(data);
    login(role);
    if (role === 'client') navigate('/client/dashboard');
    else navigate('/freelancer/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-lg border-t-4 border-t-blue-600">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Create Account</CardTitle>
          <CardDescription>Join the secure freelance marketplace</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex gap-4 mb-4">
              <div 
                className={`flex-1 p-3 border rounded-lg cursor-pointer transition-all flex items-center justify-center gap-2 ${role === 'client' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 hover:border-slate-300'}`}
                onClick={() => setRole('client')}
              >
                <Briefcase className="h-4 w-4" />
                <span className="text-sm font-medium">Client</span>
              </div>
              <div 
                className={`flex-1 p-3 border rounded-lg cursor-pointer transition-all flex items-center justify-center gap-2 ${role === 'freelancer' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 hover:border-slate-300'}`}
                onClick={() => setRole('freelancer')}
              >
                <User className="h-4 w-4" />
                <span className="text-sm font-medium">Freelancer</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Full Name</label>
              <Input placeholder="John Doe" {...register('name', { required: true })} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="name@example.com" {...register('email', { required: true })} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input type="password" placeholder="Create a strong password" {...register('password', { required: true })} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <Input className="pl-9" placeholder="New York, USA" {...register('location', { required: true })} />
              </div>
            </div>

            <Button type="submit" className="w-full mt-2">Register</Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t pt-4">
          <p className="text-sm text-slate-500">
            Already have an account? <Link to="/login" className="text-blue-600 font-medium hover:underline">Login</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
