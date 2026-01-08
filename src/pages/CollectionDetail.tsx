import { useParams, Link } from 'react-router-dom';
import { ProductCard } from '../components/product/ProductCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ChevronLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sanityFetch, COLLECTION_BY_SLUG_QUERY, SanityCollection, getImageUrl } from '../lib/sanity';

export function CollectionDetail() {
  const { id } = useParams<{ id: string }>();
  const [collection, setCollection] = useState<SanityCollection | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCollection() {
      if (!id) return;
      try {
        const data = await sanityFetch<SanityCollection>(COLLECTION_BY_SLUG_QUERY, { slug: id });
        setCollection(data);
      } catch (error) {
        console.error('Error loading collection:', error);
      } finally {
        setLoading(false);
      }
    }
    loadCollection();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="h-[60vh] bg-[#0C0C0C]/5 animate-pulse" />
      </div>
    );
  }

  if (!collection) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-bebas text-4xl mb-4">COLLECTION NOT FOUND</h1>
          <Link to="/collections" className="text-[#0C0C0C]/70 hover:text-[#0C0C0C]">
            Back to Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F3F3]">
      {/* Hero Banner */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <ImageWithFallback
          src={getImageUrl(collection.image, 1200)}
          alt={collection.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-12">
            <h1 className="font-bebas text-5xl md:text-7xl text-[#F3F3F3] mb-4 tracking-wide">
              {collection.name}
            </h1>
            <p className="text-lg md:text-xl text-[#F3F3F3]/90 max-w-2xl">
              {collection.description}
            </p>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="container mx-auto px-4 py-16">
        <Link
          to="/collections"
          className="inline-flex items-center text-[#0C0C0C]/70 hover:text-[#0C0C0C] mb-8 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Collections
        </Link>

        <div className="mb-8">
          <p className="text-[#0C0C0C]/70">
            {collection.products?.length || 0} products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collection.products?.map(product => (
            <ProductCard key={product._id} product={{
              id: product._id,
              name: product.name,
              price: product.price,
              image: getImageUrl(product.images[0]),
              category: product.category,
              collection: collection.name,
              description: product.description,
              sizes: product.sizes,
              colors: product.colors,
              featured: product.featured || false,
              drop: product.drop,
              images: product.images.map(img => getImageUrl(img)),
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CollectionDetail;
