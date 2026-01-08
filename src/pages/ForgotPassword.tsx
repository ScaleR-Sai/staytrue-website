import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import { ChevronLeft } from 'lucide-react';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Mock password reset
    await new Promise(resolve => setTimeout(resolve, 500));
    setSubmitted(true);
    toast.success('Password reset email sent!');
  };

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-md">
        <div className="bg-white p-8 rounded">
          <Link to="/login" className="inline-flex items-center text-sm text-[#0C0C0C]/70 hover:text-[#0C0C0C] mb-6">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Sign In
          </Link>

          <h1 className="font-bebas text-4xl mb-2 tracking-wide">RESET PASSWORD</h1>
          <p className="text-[#0C0C0C]/70 mb-8">
            Enter your email and we'll send you a reset link
          </p>

          {!submitted ? (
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

              <Button type="submit" className="w-full bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90 h-12">
                SEND RESET LINK
              </Button>
            </form>
          ) : (
            <div className="text-center py-8">
              <p className="text-lg mb-4">Check your email!</p>
              <p className="text-[#0C0C0C]/70 mb-6">
                We've sent a password reset link to <strong>{email}</strong>
              </p>
              <Link to="/login">
                <Button variant="outline">Back to Sign In</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
