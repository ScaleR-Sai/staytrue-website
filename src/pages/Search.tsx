import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { sanityFetch, getImageUrl, SanityProduct } from '../lib/sanity';
import { ProductCard } from '../components/product/ProductCard';
import { Input } from '../components/ui/input';
import { Search as SearchIcon } from 'lucide-react';

// GROQ query for searching products
const SEARCH_PRODUCTS_QUERY = `*[_type == "product" && (
  name match $searchTerm || 
  description match $searchTerm || 
  category match $searchTerm ||
  collection->name match $searchTerm
)]{
  _id,
  name,
  slug,
  price,
  images,
  description,
  category,
  collection->{name, slug},
  sizes,
  colors,
  inStock,
  featured
}`;

export function Search() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [products, setProducts] = useState<SanityProduct[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function searchProducts() {
      if (!query.trim()) {
        setProducts([]);
        return;
      }

      try {
        setLoading(true);
        // Create a search term pattern for Sanity
        const searchTerm = `*${query}*`;
        const results = await sanityFetch<SanityProduct[]>(SEARCH_PRODUCTS_QUERY, { searchTerm });
        setProducts(results);
      } catch (error) {
        console.error('Error searching products:', error);
      } finally {
        setLoading(false);
      }
    }

    // Debounce search
    const timeoutId = setTimeout(() => {
      searchProducts();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  const filteredProducts = products;

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto mb-12">
          <h1 className="font-bebas text-4xl md:text-5xl mb-6 tracking-wide text-center">
            SEARCH
          </h1>
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#0C0C0C]/50" />
            <Input
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-12 h-14 text-lg bg-white"
            />
          </div>
        </div>

        {query && (
          <div className="mb-8">
            {loading ? (
              <p className="text-[#0C0C0C]/70">Searching...</p>
            ) : (
              <p className="text-[#0C0C0C]/70">
                {filteredProducts.length} results for "{query}"
              </p>
            )}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-96 bg-[#0C0C0C]/5 animate-pulse rounded" />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => {
              // Transform Sanity product to match ProductCard expectations
              const transformedProduct = {
                id: product._id,
                name: product.name,
                price: product.price,
                image: product.images?.[0] ? getImageUrl(product.images[0], 600) : '',
                images: product.images?.map(img => getImageUrl(img, 600)) || [],
                category: product.category,
                collection: product.collection?.name || '',
                slug: product.slug.current,
                description: product.description || '',
                sizes: product.sizes || [],
                colors: product.colors || [],
                inStock: product.inStock ?? true,
                featured: product.featured ?? false
              };
              
              return (
                <ProductCard key={product._id} product={transformedProduct} />
              );
            })}
          </div>
        ) : query ? (
          <div className="text-center py-16">
            <p className="text-lg text-[#0C0C0C]/70 mb-4">
              No results found for "{query}"
            </p>
            <p className="text-sm text-[#0C0C0C]/50">
              Try searching with different keywords
            </p>
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-lg text-[#0C0C0C]/70">
              Start typing to search for products
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
