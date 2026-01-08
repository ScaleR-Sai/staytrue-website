import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export function EmailConfirm() {
  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-md text-center">
        <CheckCircle2 className="h-20 w-20 text-[#E6B325] mx-auto mb-6" />
        <h1 className="font-bebas text-4xl mb-4 tracking-wide">
          YOU'RE IN!
        </h1>
        <p className="text-lg text-[#0C0C0C]/80 mb-8">
          Thanks for subscribing to the StayTrue newsletter. 
          Get ready for exclusive drops, early access, and community updates.
        </p>
        <Link to="/">
          <Button className="bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90">
            BACK TO HOME
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default EmailConfirm;
