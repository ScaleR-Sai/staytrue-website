import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Mail, MessageCircle, Package } from 'lucide-react';
import { toast } from 'sonner';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise(resolve => setTimeout(resolve, 500));
    toast.success('Message sent! We\'ll get back to you soon.');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="font-bebas text-5xl md:text-7xl mb-4 tracking-wide">GET IN TOUCH</h1>
          <p className="text-lg text-[#0C0C0C]/70">We're here to help</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded text-center">
            <Mail className="h-12 w-12 mx-auto mb-4 text-[#E6B325]" />
            <h3 className="font-bebas text-xl mb-2 tracking-wide">GENERAL INQUIRIES</h3>
            <p className="text-[#0C0C0C]/70 mb-2">For general questions</p>
            <a href="mailto:hello@staytrue.com" className="text-sm hover:text-[#E6B325]">
              hello@staytrue.com
            </a>
          </div>

          <div className="bg-white p-6 rounded text-center">
            <Package className="h-12 w-12 mx-auto mb-4 text-[#E6B325]" />
            <h3 className="font-bebas text-xl mb-2 tracking-wide">ORDER SUPPORT</h3>
            <p className="text-[#0C0C0C]/70 mb-2">Help with your order</p>
            <a href="mailto:support@staytrue.com" className="text-sm hover:text-[#E6B325]">
              support@staytrue.com
            </a>
          </div>

          <div className="bg-white p-6 rounded text-center">
            <MessageCircle className="h-12 w-12 mx-auto mb-4 text-[#E6B325]" />
            <h3 className="font-bebas text-xl mb-2 tracking-wide">PARTNERSHIPS</h3>
            <p className="text-[#0C0C0C]/70 mb-2">Wholesale & collaborations</p>
            <a href="mailto:partnerships@staytrue.com" className="text-sm hover:text-[#E6B325]">
              partnerships@staytrue.com
            </a>
          </div>
        </div>

        <div className="bg-white p-8 rounded max-w-2xl mx-auto">
          <h2 className="font-bebas text-3xl mb-6 tracking-wide text-center">SEND US A MESSAGE</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your name"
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
            </div>

            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                placeholder="What's this about?"
              />
            </div>

            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="Tell us more..."
                rows={6}
              />
            </div>

            <Button type="submit" className="w-full bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90 h-12">
              SEND MESSAGE
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
