import { useState, useEffect } from 'react';
import { sanityFetch, getImageUrl, SanityLookbook } from '../lib/sanity';

const LOOKBOOKS_QUERY = `*[_type == "lookbook"] | order(featured desc, _createdAt desc){
  _id,
  title,
  slug,
  description,
  images,
  season,
  featured
}`;

export function Lookbook() {
  const [lookbooks, setLookbooks] = useState<SanityLookbook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLookbooks() {
      try {
        const data = await sanityFetch<SanityLookbook[]>(LOOKBOOKS_QUERY);
        setLookbooks(data);
      } catch (error) {
        console.error('Error loading lookbooks:', error);
      } finally {
        setLoading(false);
      }
    }

    loadLookbooks();
  }, []);

  // Flatten all images from all lookbooks
  const lookbookImages = lookbooks.flatMap(lookbook =>
    lookbook.images?.map(img => ({
      src: getImageUrl(img.image, 1200),
      title: img.caption || lookbook.title
    })) || []
  );

  return (
    <div className="min-h-screen bg-[#0C0C0C]">
      {/* Hero */}
      <div className="pt-24 pb-16 container mx-auto px-4 text-center">
        <h1 className="font-bebas text-6xl md:text-8xl text-[#F3F3F3] mb-6 tracking-wide">
          LOOKBOOK
        </h1>
        <p className="text-lg md:text-xl text-[#D9D9D9] max-w-2xl mx-auto">
          Street style captured. Real people. Real moments. Pure authenticity.
        </p>
      </div>

      {/* Gallery */}
      <div className="container mx-auto px-4 pb-16">
        {loading ? (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="break-inside-avoid mb-4 h-96 bg-[#F3F3F3]/20 animate-pulse rounded" />
            ))}
          </div>
        ) : lookbookImages.length > 0 ? (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {lookbookImages.map((item, index) => (
              <div
                key={index}
                className="break-inside-avoid mb-4 hover-zoom rounded overflow-hidden group"
              >
                <div className="relative">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full rounded"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end p-6">
                    <h3 className="font-bebas text-2xl text-[#F3F3F3] opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-[#F3F3F3]/70 py-12">
            <p>No lookbook images available yet.</p>
          </div>
        )}
      </div>

      {/* Behind the Scenes - Only show if there are lookbooks */}
      {!loading && lookbooks.length > 0 && lookbooks[0]?.images?.length >= 2 && (
        <div className="bg-[#F3F3F3] py-20">
          <div className="container mx-auto px-4">
            <h2 className="font-bebas text-4xl md:text-5xl text-center mb-12 tracking-wide">
              BEHIND THE SCENES
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <img
                src={getImageUrl(lookbooks[0].images[0].image, 800)}
                alt="Behind the scenes"
                className="w-full aspect-video object-cover rounded"
              />
              <img
                src={getImageUrl(lookbooks[0].images[1].image, 800)}
                alt="Behind the scenes"
                className="w-full aspect-video object-cover rounded"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Lookbook;
