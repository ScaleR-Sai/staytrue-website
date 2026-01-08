import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ProductCard } from '../components/product/ProductCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useEffect, useRef, useState } from 'react';
import { sanityFetch, FEATURED_PRODUCTS_QUERY, COLLECTIONS_QUERY, SanityProduct, SanityCollection, getImageUrl } from '../lib/sanity';

export function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<SanityProduct[]>([]);
  const [collections, setCollections] = useState<SanityCollection[]>([]);
  const [loading, setLoading] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [products, cols] = await Promise.all([
          sanityFetch<SanityProduct[]>(FEATURED_PRODUCTS_QUERY),
          sanityFetch<SanityCollection[]>(COLLECTIONS_QUERY),
        ]);
        setFeaturedProducts(products);
        setCollections(cols);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    // Parallax effect
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F3F3F3]">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden bg-[#0C0C0C]">
        <div ref={heroRef} className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1920"
            alt="StayTrue Hero"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl animate-slide-up">
            <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl text-[#F3F3F3] mb-6 leading-none tracking-wide">
              STAY<br />TRUE
            </h1>
            <p className="text-xl md:text-2xl text-[#F3F3F3] mb-8 max-w-2xl">
              Always be determined. Be positive. Stay genuine.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop">
                <Button className="bg-[#E6B325] text-[#0C0C0C] hover:bg-[#E6B325]/90 h-12 px-8">
                  SHOP NOW
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/the-code">
                <Button variant="outline" className="border-[#F3F3F3] text-[#F3F3F3] hover:bg-[#F3F3F3] hover:text-[#0C0C0C] h-12 px-8">
                  THE CODE
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="h-8 w-8 text-[#F3F3F3] rotate-90" />
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="py-24 bg-[#0C0C0C] text-[#F3F3F3]">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="font-bebas text-5xl md:text-6xl mb-8 tracking-wide animate-slide-up">
            THIS ISN'T JUST CLOTHING.<br />THIS IS IDENTITY.
          </h2>
          <p className="text-lg md:text-xl text-[#D9D9D9] leading-relaxed">
            StayTrue is a movement for the youth who refuse to compromise their authenticity. 
            For those who know that real strength comes from staying true to who you are. 
            We're rooted in the streets, in the culture that shapes our world.
          </p>
        </div>
      </section>

      {/* Featured Drop Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-bebas text-4xl md:text-5xl mb-2 tracking-wide">FEATURED DROP</h2>
              <p className="text-[#0C0C0C]/70">Latest pieces from our collection</p>
            </div>
            <Link to="/shop" className="hidden md:block">
              <Button variant="outline" className="border-[#0C0C0C]">
                VIEW ALL
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-96 bg-[#0C0C0C]/5 animate-pulse rounded" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map(product => (
                <ProductCard key={product._id} product={{
                  id: product._id,
                  name: product.name,
                  price: product.price,
                  image: getImageUrl(product.images[0]),
                  category: product.category,
                  collection: product.collection?.name || '',
                  description: product.description,
                  sizes: product.sizes,
                  colors: product.colors,
                  featured: product.featured || false,
                  drop: product.drop,
                  images: product.images.map(img => getImageUrl(img)),
                }} />
              ))}
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Link to="/shop">
              <Button variant="outline" className="border-[#0C0C0C]">
                VIEW ALL
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* The StayTrue Code Teaser */}
      <section className="py-20 bg-[#0C0C0C] text-[#F3F3F3]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="font-bebas text-5xl md:text-6xl mb-6 tracking-wide">THE CODE</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-[#E6B325] pl-6">
                  <h3 className="font-bebas text-2xl mb-2">BE DETERMINED</h3>
                  <p className="text-[#D9D9D9]">Never give up. Push through when others quit.</p>
                </div>
                <div className="border-l-4 border-[#E6B325] pl-6">
                  <h3 className="font-bebas text-2xl mb-2">BE POSITIVE</h3>
                  <p className="text-[#D9D9D9]">Energy is contagious. Spread the right vibes.</p>
                </div>
                <div className="border-l-4 border-[#E6B325] pl-6">
                  <h3 className="font-bebas text-2xl mb-2">STAY GENUINE</h3>
                  <p className="text-[#D9D9D9]">Be real. Stay authentic. No fake energy.</p>
                </div>
              </div>
              <Link to="/the-code" className="inline-block mt-8">
                <Button className="bg-[#E6B325] text-[#0C0C0C] hover:bg-[#E6B325]/90">
                  READ MORE
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="order-1 md:order-2">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?w=800"
                alt="The StayTrue Code"
                className="w-full h-[500px] object-cover rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-bebas text-4xl md:text-5xl mb-4 tracking-wide">COLLECTIONS</h2>
            <p className="text-[#0C0C0C]/70 max-w-2xl mx-auto">
              Explore our carefully curated collections, each telling its own story
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {loading ? (
              [1, 2, 3].map(i => (
                <div key={i} className="h-[400px] bg-[#0C0C0C]/5 animate-pulse rounded" />
              ))
            ) : (
              collections.map(collection => (
                <Link
                  key={collection._id}
                  to={`/collection/${collection.slug.current}`}
                  className="group relative overflow-hidden rounded hover-zoom"
                >
                  <ImageWithFallback
                    src={getImageUrl(collection.image)}
                    alt={collection.name}
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex items-end p-6">
                    <div>
                      <h3 className="font-bebas text-3xl text-[#F3F3F3] mb-2 tracking-wide">
                        {collection.name}
                      </h3>
                    <p className="text-[#D9D9D9] text-sm">{collection.description}</p>
                  </div>
                </div>
              </Link>
            ))
            )}
          </div>
        </div>
      </section>

      {/* Lookbook Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-bebas text-4xl md:text-5xl mb-2 tracking-wide">LOOKBOOK</h2>
              <p className="text-[#0C0C0C]/70">Street style captured</p>
            </div>
            <Link to="/lookbook" className="hidden md:block">
              <Button variant="outline" className="border-[#0C0C0C]">
                VIEW LOOKBOOK
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?w=600',
              'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600',
              'https://images.unsplash.com/photo-1490092772179-8a2e23d95672?w=600',
              'https://images.unsplash.com/photo-1558769132-cb1aea00f4fe?w=600'
            ].map((img, i) => (
              <div key={i} className="hover-zoom rounded overflow-hidden">
                <ImageWithFallback
                  src={img}
                  alt={`Lookbook ${i + 1}`}
                  className="w-full aspect-3/4 object-cover"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/lookbook">
              <Button variant="outline" className="border-[#0C0C0C]">
                VIEW LOOKBOOK
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Join the Movement */}
      <section className="py-24 bg-[#E6B325]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-bebas text-5xl md:text-6xl text-[#0C0C0C] mb-6 tracking-wide">
            JOIN THE MOVEMENT
          </h2>
          <p className="text-lg md:text-xl text-[#0C0C0C] mb-8 max-w-2xl mx-auto">
            Be part of a community that values authenticity, determination, and positive energy. 
            Tag us in your StayTrue moments.
          </p>
          <Link to="/community">
            <Button className="bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90 h-12 px-8">
              EXPLORE COMMUNITY
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
