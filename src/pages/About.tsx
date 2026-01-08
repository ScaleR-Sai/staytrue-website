import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ArrowRight } from 'lucide-react';

export function About() {
  const timeline = [
    { year: '2023', event: 'The Idea', description: 'StayTrue was born from a simple belief: authenticity matters.' },
    { year: '2024', event: 'Drop 001', description: 'Our debut collection launched. The movement began.' },
    { year: '2024', event: 'Growing Community', description: 'Thousands joined the movement. The culture spread.' },
    { year: 'Now', event: 'The Future', description: 'We\'re just getting started. Stay tuned.' }
  ];

  return (
    <div className="min-h-screen bg-[#F3F3F3]">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[#0C0C0C] text-[#F3F3F3]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-bebas text-6xl md:text-8xl mb-6 tracking-wide">ABOUT STAYTRUE</h1>
          <p className="text-xl md:text-2xl text-[#D9D9D9] max-w-3xl mx-auto">
            More than clothing. A movement for those who refuse to compromise their authenticity.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="font-bebas text-4xl md:text-5xl mb-6 tracking-wide">OUR STORY</h2>
              <div className="space-y-4 text-lg text-[#0C0C0C]/80 leading-relaxed">
                <p>
                  StayTrue was born on the basketball courts, in the streets, from conversations 
                  with friends who felt like they didn't fit the mold. We saw too many brands 
                  lose their soul chasing trends.
                </p>
                <p>
                  We wanted something different. Something real. A brand that spoke to the youth 
                  culture we lived—streetwear rooted in authenticity, determination, and positive energy.
                </p>
                <p>
                  This isn't just clothing. This is identity. This is for the ones who know 
                  that staying true to yourself is the ultimate flex.
                </p>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800"
                alt="Our Story"
                className="w-full aspect-[4/5] object-cover rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="font-bebas text-4xl md:text-5xl mb-8 tracking-wide">OUR MISSION</h2>
          <p className="text-xl text-[#0C0C0C]/80 leading-relaxed mb-12">
            To create clothing that empowers young people to express their authentic selves. 
            To build a community rooted in determination, positivity, and genuine connection. 
            To prove that staying true to who you are is the greatest strength.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bebas text-2xl mb-3 tracking-wide">QUALITY</h3>
              <p className="text-[#0C0C0C]/70">
                Premium materials. Expert craftsmanship. Built to last.
              </p>
            </div>
            <div>
              <h3 className="font-bebas text-2xl mb-3 tracking-wide">COMMUNITY</h3>
              <p className="text-[#0C0C0C]/70">
                More than customers. A family united by shared values.
              </p>
            </div>
            <div>
              <h3 className="font-bebas text-2xl mb-3 tracking-wide">AUTHENTICITY</h3>
              <p className="text-[#0C0C0C]/70">
                No fake hype. No empty promises. Just real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-bebas text-4xl md:text-5xl mb-12 text-center tracking-wide">
            OUR JOURNEY
          </h2>
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-20">
                  <div className="font-bebas text-2xl text-[#E6B325]">{item.year}</div>
                </div>
                <div className="flex-1 border-l-2 border-[#E6B325] pl-6 pb-8">
                  <h3 className="font-bebas text-xl mb-2 tracking-wide">{item.event}</h3>
                  <p className="text-[#0C0C0C]/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#0C0C0C] text-[#F3F3F3]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-bebas text-4xl md:text-5xl mb-12 tracking-wide">WHAT WE STAND FOR</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="border-l-4 border-[#E6B325] pl-6 text-left">
              <h3 className="font-bebas text-2xl mb-3 tracking-wide">DETERMINATION</h3>
              <p className="text-[#D9D9D9]">Never quit. Keep pushing forward.</p>
            </div>
            <div className="border-l-4 border-[#E6B325] pl-6 text-left">
              <h3 className="font-bebas text-2xl mb-3 tracking-wide">POSITIVITY</h3>
              <p className="text-[#D9D9D9]">Spread good energy. Lift others up.</p>
            </div>
            <div className="border-l-4 border-[#E6B325] pl-6 text-left">
              <h3 className="font-bebas text-2xl mb-3 tracking-wide">AUTHENTICITY</h3>
              <p className="text-[#D9D9D9]">Stay real. Be genuine always.</p>
            </div>
            <div className="border-l-4 border-[#E6B325] pl-6 text-left">
              <h3 className="font-bebas text-2xl mb-3 tracking-wide">COMMUNITY</h3>
              <p className="text-[#D9D9D9]">Together we're stronger.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#E6B325]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-bebas text-5xl md:text-6xl text-[#0C0C0C] mb-6 tracking-wide">
            JOIN THE MOVEMENT
          </h2>
          <p className="text-lg text-[#0C0C0C]/80 mb-8 max-w-2xl mx-auto">
            Be part of something bigger. Wear your truth.
          </p>
          <Link to="/shop">
            <Button className="bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90 h-12 px-8">
              SHOP NOW
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;