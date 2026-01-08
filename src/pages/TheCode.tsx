import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function TheCode() {
  const principles = [
    {
      title: 'BE DETERMINED',
      icon: '💪',
      description: 'Never give up. Push through when others quit. Your determination sets you apart.',
      values: [
        'Set goals and chase them relentlessly',
        'Turn obstacles into opportunities',
        'Stay focused on your vision',
        'Work harder than yesterday'
      ]
    },
    {
      title: 'BE POSITIVE',
      icon: '✨',
      description: 'Energy is contagious. Spread the right vibes. Lift others as you climb.',
      values: [
        'Choose optimism over negativity',
        'Encourage and support your community',
        'Find the lesson in every setback',
        'Radiate positive energy'
      ]
    },
    {
      title: 'STAY GENUINE',
      icon: '👑',
      description: 'Be real. Stay authentic. No fake energy. Your truth is your power.',
      values: [
        'Honor who you truly are',
        'Don\'t compromise your values',
        'Speak your truth with confidence',
        'Stay rooted in your identity'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#F3F3F3]">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden bg-[#0C0C0C]">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1920"
          alt="The Code"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl">
            <h1 className="font-bebas text-6xl md:text-8xl text-[#F3F3F3] mb-6 tracking-wide">
              THE CODE
            </h1>
            <p className="text-xl md:text-2xl text-[#F3F3F3]/90">
              These aren't just words. This is how we live. This is the StayTrue way.
            </p>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="font-bebas text-4xl md:text-5xl mb-8 tracking-wide">
            OUR PHILOSOPHY
          </h2>
          <p className="text-lg leading-relaxed text-[#0C0C0C]/80">
            StayTrue isn't just a brand—it's a mindset. A way of moving through the world 
            with purpose, passion, and authenticity. We believe in the power of determination, 
            the strength of positivity, and the courage to stay genuine in a world that constantly 
            asks you to be someone else.
          </p>
        </div>
      </section>

      {/* The Three Principles */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="text-6xl mb-6">{principle.icon}</div>
                  <h3 className="font-bebas text-4xl md:text-5xl mb-4 tracking-wide">
                    {principle.title}
                  </h3>
                  <p className="text-xl text-[#0C0C0C]/80 mb-8 leading-relaxed">
                    {principle.description}
                  </p>
                  <ul className="space-y-3">
                    {principle.values.map((value, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-[#E6B325] mt-1">▸</span>
                        <span className="text-[#0C0C0C]/80">{value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <ImageWithFallback
                    src={`https://images.unsplash.com/photo-${
                      index === 0 ? '1490367532201-b9bc1dc483f6' :
                      index === 1 ? '1558769132-cb1aea00f4fe' :
                      '1529374255404-311a2a4f1fd9'
                    }?w=800`}
                    alt={principle.title}
                    className="w-full aspect-square object-cover rounded"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-[#0C0C0C] text-[#F3F3F3]">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <blockquote className="font-bebas text-4xl md:text-5xl mb-8 leading-tight tracking-wide">
            "FOR THE ONES WHO DON'T FOLD UNDER PRESSURE. 
            FOR THOSE WHO STAY TRUE TO WHO THEY ARE."
          </blockquote>
          <p className="text-[#D9D9D9] text-lg">— The StayTrue Manifesto</p>
        </div>
      </section>

      {/* Culture Influence */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-bebas text-4xl md:text-5xl mb-12 text-center tracking-wide">
              ROOTED IN CULTURE
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="font-bebas text-2xl mb-3 tracking-wide">STREET</h3>
                <p className="text-[#0C0C0C]/70">
                  Born in the streets, shaped by the culture. We represent the concrete jungle.
                </p>
              </div>
              <div className="text-center">
                <h3 className="font-bebas text-2xl mb-3 tracking-wide">SPORT</h3>
                <p className="text-[#0C0C0C]/70">
                  The hustle, the grind, the never-quit mentality of athletes who push beyond limits.
                </p>
              </div>
              <div className="text-center">
                <h3 className="font-bebas text-2xl mb-3 tracking-wide">ART</h3>
                <p className="text-[#0C0C0C]/70">
                  Expression without boundaries. Creativity as a form of truth and resistance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#E6B325]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-bebas text-5xl md:text-6xl text-[#0C0C0C] mb-6 tracking-wide">
            LIVE BY THE CODE
          </h2>
          <p className="text-lg text-[#0C0C0C]/80 mb-8 max-w-2xl mx-auto">
            Join the movement. Wear your truth. Stay determined, stay positive, stay genuine.
          </p>
        </div>
      </section>
    </div>
  );
}

export default TheCode;