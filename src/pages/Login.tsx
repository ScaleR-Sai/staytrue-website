import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate('/account');
    } catch (error) {
      toast.error('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-md">
        <div className="bg-white p-8 rounded">
          <h1 className="font-bebas text-4xl mb-2 tracking-wide text-center">SIGN IN</h1>
          <p className="text-center text-[#0C0C0C]/70 mb-8">
            Welcome back to StayTrue
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>

            <Link to="/forgot-password" className="text-sm text-[#0C0C0C]/70 hover:text-[#0C0C0C] block">
              Forgot password?
            </Link>

            <Button type="submit" className="w-full bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90 h-12">
              SIGN IN
            </Button>
          </form>

          <p className="text-center mt-6 text-sm">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#0C0C0C] hover:text-[#E6B325]">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
