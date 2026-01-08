import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Instagram } from 'lucide-react';

export function Community() {
  const communityPhotos = [
    'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600',
    'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?w=600',
    'https://images.unsplash.com/photo-1558769132-cb1aea00f4fe?w=600',
    'https://images.unsplash.com/photo-1490092772179-8a2e23d95672?w=600',
    'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600',
    'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600',
    'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600',
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600',
  ];

  return (
    <div className="min-h-screen bg-[#F3F3F3]">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[#0C0C0C] text-[#F3F3F3]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-bebas text-6xl md:text-8xl mb-6 tracking-wide">
            THE MOVEMENT
          </h1>
          <p className="text-xl md:text-2xl text-[#D9D9D9] max-w-3xl mx-auto mb-8">
            Real people. Real stories. United by authenticity.
          </p>
          <p className="text-lg text-[#D9D9D9]/80">
            Tag us #StayTrueMovement to be featured
          </p>
        </div>
      </section>

      {/* Community Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {communityPhotos.map((photo, index) => (
              <div key={index} className="relative group hover-zoom rounded overflow-hidden">
                <ImageWithFallback
                  src={photo}
                  alt={`Community ${index + 1}`}
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <Instagram className="text-[#F3F3F3] h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="font-bebas text-4xl md:text-5xl mb-12 tracking-wide">
            POWERED BY YOU
          </h2>
          <p className="text-lg text-[#0C0C0C]/80 leading-relaxed mb-12">
            StayTrue is more than a brand—it's a community of individuals who believe 
            in staying determined, spreading positivity, and living authentically. 
            Every person wearing StayTrue is part of this movement.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bebas text-xl mb-2 tracking-wide">CONNECT</h3>
              <p className="text-[#0C0C0C]/70">
                Find your tribe. Build genuine connections.
              </p>
            </div>
            <div>
              <div className="text-4xl mb-4">💫</div>
              <h3 className="font-bebas text-xl mb-2 tracking-wide">INSPIRE</h3>
              <p className="text-[#0C0C0C]/70">
                Share your story. Motivate others.
              </p>
            </div>
            <div>
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-bebas text-xl mb-2 tracking-wide">GROW</h3>
              <p className="text-[#0C0C0C]/70">
                Level up together. Support each other.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-bebas text-4xl md:text-5xl mb-12 text-center tracking-wide">
            UPCOMING EVENTS
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded">
              <div className="text-sm text-[#E6B325] mb-2">MARCH 15, 2024</div>
              <h3 className="font-bebas text-2xl mb-3 tracking-wide">
                STREET BASKETBALL TOURNAMENT
              </h3>
              <p className="text-[#0C0C0C]/70 mb-4">
                Join us for a community tournament. All skill levels welcome.
              </p>
              <div className="text-sm">📍 Downtown Courts</div>
            </div>
            <div className="bg-white p-6 rounded">
              <div className="text-sm text-[#E6B325] mb-2">APRIL 2, 2024</div>
              <h3 className="font-bebas text-2xl mb-3 tracking-wide">
                MURAL ART PROJECT
              </h3>
              <p className="text-[#0C0C0C]/70 mb-4">
                Collaborate on a community mural celebrating authenticity.
              </p>
              <div className="text-sm">📍 East Side Art District</div>
            </div>
            <div className="bg-white p-6 rounded">
              <div className="text-sm text-[#E6B325] mb-2">MAY 20, 2024</div>
              <h3 className="font-bebas text-2xl mb-3 tracking-wide">
                STAYTRUE MEETUP
              </h3>
              <p className="text-[#0C0C0C]/70 mb-4">
                Connect with the community. Music, food, and good vibes.
              </p>
              <div className="text-sm">📍 The Warehouse</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0C0C0C] text-[#F3F3F3]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-bebas text-5xl md:text-6xl mb-6 tracking-wide">
            BE PART OF IT
          </h2>
          <p className="text-lg text-[#D9D9D9] mb-8 max-w-2xl mx-auto">
            Follow us on Instagram and tag #StayTrueMovement to share your story
          </p>
          <a
            href="https://instagram.com/staytrue"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#E6B325] hover:text-[#E6B325]/80 transition-colors"
          >
            <Instagram className="h-6 w-6" />
            <span className="font-bebas text-xl">@STAYTRUE</span>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Community;
