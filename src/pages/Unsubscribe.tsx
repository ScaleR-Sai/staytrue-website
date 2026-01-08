import { useState } from 'react';
import { Button } from '../components/ui/button';
import { XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Unsubscribe() {
  const [unsubscribed, setUnsubscribed] = useState(false);

  const handleUnsubscribe = () => {
    setUnsubscribed(true);
  };

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-md text-center">
        {!unsubscribed ? (
          <>
            <h1 className="font-bebas text-4xl mb-4 tracking-wide">
              UNSUBSCRIBE
            </h1>
            <p className="text-lg text-[#0C0C0C]/80 mb-8">
              Sorry to see you go. Are you sure you want to unsubscribe from StayTrue emails?
            </p>
            <div className="space-y-3">
              <Button
                onClick={handleUnsubscribe}
                variant="outline"
                className="w-full"
              >
                Yes, Unsubscribe
              </Button>
              <Link to="/">
                <Button className="w-full bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90">
                  Never Mind, Stay True
                </Button>
              </Link>
            </div>
          </>
        ) : (
          <>
            <XCircle className="h-20 w-20 text-[#0C0C0C]/50 mx-auto mb-6" />
            <h1 className="font-bebas text-4xl mb-4 tracking-wide">
              YOU'VE BEEN UNSUBSCRIBED
            </h1>
            <p className="text-lg text-[#0C0C0C]/80 mb-8">
              You won't receive any more emails from us. You can resubscribe anytime.
            </p>
            <Link to="/">
              <Button className="bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90">
                BACK TO HOME
              </Button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Unsubscribe;
