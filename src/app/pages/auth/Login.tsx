import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, User, Briefcase } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/card';
import { useAuth } from '../../context/AuthContext';

export function LoginPage() {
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
          <div className="mx-auto mb-4 bg-blue-100 p-3 rounded-full w-16 h-16 flex items-center justify-center">
            <ShieldCheck className="h-8 w-8 text-blue-600" />
          </div>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>Secure login to TrustLance</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex gap-4 mb-6">
              <div 
                className={`flex-1 p-4 border rounded-lg cursor-pointer transition-all flex flex-col items-center gap-2 ${role === 'client' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 hover:border-slate-300'}`}
                onClick={() => setRole('client')}
              >
                <Briefcase className="h-5 w-5" />
                <span className="text-sm font-medium">Client</span>
              </div>
              <div 
                className={`flex-1 p-4 border rounded-lg cursor-pointer transition-all flex flex-col items-center gap-2 ${role === 'freelancer' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 hover:border-slate-300'}`}
                onClick={() => setRole('freelancer')}
              >
                <User className="h-5 w-5" />
                <span className="text-sm font-medium">Freelancer</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="name@example.com" {...register('email', { required: true })} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input type="password" placeholder="••••••••" {...register('password', { required: true })} />
            </div>
            
            <div className="flex justify-end">
              <Link to="#" className="text-sm text-blue-600 hover:underline">Forgot password?</Link>
            </div>

            <Button type="submit" className="w-full">Login</Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t pt-4">
          <p className="text-sm text-slate-500">
            Don't have an account? <Link to="/register" className="text-blue-600 font-medium hover:underline">Register</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
