import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { RotateCcw } from 'lucide-react';

export function ServerError() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#F3F3F3] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="font-bebas text-9xl mb-4 tracking-wide">500</h1>
        <h2 className="font-bebas text-4xl mb-6 tracking-wide">
          SOMETHING WENT WRONG
        </h2>
        <p className="text-lg text-[#D9D9D9] mb-8">
          We're working on fixing this. Stay determined, we'll be back soon.
        </p>
        <Button
          onClick={() => window.location.reload()}
          className="bg-[#E6B325] text-[#0C0C0C] hover:bg-[#E6B325]/90 h-12 px-8"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          TRY AGAIN
        </Button>
      </div>
    </div>
  );
}

export default ServerError;
