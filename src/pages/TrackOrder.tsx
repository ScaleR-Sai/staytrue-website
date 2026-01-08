import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Package, CheckCircle2 } from 'lucide-react';

export function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [trackingResult, setTrackingResult] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock tracking result
    setTrackingResult({
      orderNumber,
      status: 'shipped',
      trackingNumber: 'ST123456789',
      updates: [
        { date: '2024-02-20', status: 'Order Placed', completed: true },
        { date: '2024-02-21', status: 'Processing', completed: true },
        { date: '2024-02-22', status: 'Shipped', completed: true },
        { date: '2024-02-25', status: 'Out for Delivery', completed: false },
        { date: '2024-02-26', status: 'Delivered', completed: false }
      ]
    });
  };

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <Package className="h-16 w-16 mx-auto mb-4 text-[#E6B325]" />
          <h1 className="font-bebas text-5xl mb-4 tracking-wide">TRACK YOUR ORDER</h1>
          <p className="text-[#0C0C0C]/70">
            Enter your order details to track your package
          </p>
        </div>

        <div className="bg-white p-8 rounded mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="orderNumber">Order Number</Label>
              <Input
                id="orderNumber"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                required
                placeholder="ST123456"
              />
            </div>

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
              TRACK ORDER
            </Button>
          </form>
        </div>

        {trackingResult && (
          <div className="bg-white p-8 rounded">
            <h2 className="font-bebas text-2xl mb-6 tracking-wide">ORDER STATUS</h2>
            <div className="mb-6">
              <p className="text-sm text-[#0C0C0C]/70">Order Number</p>
              <p className="font-bebas text-lg">{trackingResult.orderNumber}</p>
            </div>
            <div className="mb-8">
              <p className="text-sm text-[#0C0C0C]/70">Tracking Number</p>
              <p className="font-bebas text-lg">{trackingResult.trackingNumber}</p>
            </div>

            <div className="space-y-6">
              {trackingResult.updates.map((update: any, idx: number) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0">
                    {update.completed ? (
                      <CheckCircle2 className="h-6 w-6 text-[#E6B325]" />
                    ) : (
                      <div className="h-6 w-6 rounded-full border-2 border-[#D9D9D9]" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`font-bebas tracking-wide ${update.completed ? 'text-[#0C0C0C]' : 'text-[#0C0C0C]/50'}`}>
                      {update.status}
                    </p>
                    <p className="text-sm text-[#0C0C0C]/70">{update.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TrackOrder;
