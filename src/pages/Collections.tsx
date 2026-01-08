import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useEffect, useState } from 'react';
import { sanityFetch, COLLECTIONS_QUERY, SanityCollection, getImageUrl } from '../lib/sanity';

export function Collections() {
  const [collections, setCollections] = useState<SanityCollection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCollections() {
      try {
        const data = await sanityFetch<SanityCollection[]>(COLLECTIONS_QUERY);
        setCollections(data);
      } catch (error) {
        console.error('Error loading collections:', error);
      } finally {
        setLoading(false);
      }
    }
    loadCollections();
  }, []);
  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-bebas text-5xl md:text-7xl mb-6 tracking-wide">
            COLLECTIONS
          </h1>
          <p className="text-lg text-[#0C0C0C]/70 max-w-2xl mx-auto">
            Every collection tells a story. From our debut drop to our core essentials, 
            each piece is designed with purpose and authenticity.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="space-y-24">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="grid lg:grid-cols-2 gap-12">
                <div className="h-96 bg-[#0C0C0C]/5 animate-pulse rounded" />
                <div className="h-96 bg-[#0C0C0C]/5 animate-pulse rounded" />
              </div>
            ))
          ) : (
          collections.map((collection, index) => (
            <div
              key={collection._id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <Link
                  to={`/collection/${collection.slug.current}`}
                  className="block hover-zoom rounded overflow-hidden"
                >
                  <ImageWithFallback
                    src={getImageUrl(collection.image, 800)}
                    alt={collection.name}
                    className="w-full aspect-4/5 object-cover"
                  />
                </Link>
              </div>

              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <h2 className="font-bebas text-4xl md:text-5xl mb-4 tracking-wide">
                  {collection.name}
                </h2>
                <p className="text-lg text-[#0C0C0C]/80 mb-6 leading-relaxed">
                  {collection.description}
                </p>
                <p className="text-[#0C0C0C]/70 mb-8">
                  {collection.products?.length || 0} products
                </p>
                <Link to={`/collection/${collection.slug.current}`}>
                  <Button className="bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90">
                    EXPLORE COLLECTION
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Collections;
