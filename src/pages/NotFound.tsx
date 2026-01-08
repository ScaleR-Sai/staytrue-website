import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Home } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#F3F3F3] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="font-bebas text-9xl mb-4 tracking-wide">404</h1>
        <h2 className="font-bebas text-4xl mb-6 tracking-wide">
          LOST BUT STILL TRUE
        </h2>
        <p className="text-lg text-[#D9D9D9] mb-8">
          This page doesn't exist, but your journey doesn't have to end here.
        </p>
        <Link to="/">
          <Button className="bg-[#E6B325] text-[#0C0C0C] hover:bg-[#E6B325]/90 h-12 px-8">
            <Home className="mr-2 h-4 w-4" />
            BACK TO HOME
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
