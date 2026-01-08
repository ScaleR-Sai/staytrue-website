import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { ProductCard } from '../components/product/ProductCard';
import { Heart, ShoppingBag, Truck, RotateCcw, Shield, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import { sanityFetch, PRODUCT_BY_SLUG_QUERY, RELATED_PRODUCTS_QUERY, SanityProduct, getImageUrl } from '../lib/sanity';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<SanityProduct | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<SanityProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    async function loadProduct() {
      if (!id) return;
      try {
        const [productData, related] = await Promise.all([
          sanityFetch<SanityProduct>(PRODUCT_BY_SLUG_QUERY, { slug: id }),
          sanityFetch<SanityProduct[]>(RELATED_PRODUCTS_QUERY, { category: '', slug: id })
        ]);
        setProduct(productData);
        if (productData?.category) {
          const relatedData = await sanityFetch<SanityProduct[]>(RELATED_PRODUCTS_QUERY, { 
            category: productData.category, 
            slug: id 
          });
          setRelatedProducts(relatedData);
        }
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="h-[600px] bg-[#0C0C0C]/5 animate-pulse rounded" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-bebas text-4xl mb-4">PRODUCT NOT FOUND</h1>
          <Link to="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product?._id || '');
  const images = product?.images ? product.images.map(img => getImageUrl(img)) : [];
  const relatedProductsData = relatedProducts.slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    if (!selectedColor) {
      toast.error('Please select a color');
      return;
    }
    // Transform Sanity product to match StoreContext interface
    const transformedProduct = {
      id: product._id,
      name: product.name,
      price: product.price,
      image: images[0] || '',
      category: product.category,
      collection: product.collection?.name || '',
      description: product.description,
      sizes: product.sizes,
      colors: product.colors,
      featured: product.featured || false,
      drop: product.drop,
      images: images,
    };
    addToCart(transformedProduct as any, selectedSize, selectedColor, quantity);
    toast.success('Added to bag!');
  };

  const handleWishlistToggle = () => {
    const transformedProduct = {
      id: product._id,
      name: product.name,
      price: product.price,
      image: images[0] || '',
      category: product.category,
      collection: product.collection?.name || '',
      description: product.description,
      sizes: product.sizes,
      colors: product.colors,
      featured: product.featured || false,
      drop: product.drop,
      images: images,
    };
    
    if (inWishlist) {
      removeFromWishlist(product._id);
      toast.success('Removed from wishlist');
    } else {
      addToWishlist(transformedProduct as any);
      toast.success('Added to wishlist');
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link to="/shop" className="flex items-center text-[#0C0C0C]/70 hover:text-[#0C0C0C] transition-colors">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Shop
          </Link>
        </div>

        {/* Product Details */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="bg-white rounded overflow-hidden">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full aspect-square object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`bg-white rounded overflow-hidden ${
                      selectedImage === idx ? 'ring-2 ring-[#0C0C0C]' : ''
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full aspect-square object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4 flex gap-2">
              {product.drop && (
                <Badge className="bg-[#0C0C0C] text-[#F3F3F3]">{product.drop}</Badge>
              )}
              {product.featured && (
                <Badge className="bg-[#E6B325] text-[#0C0C0C]">FEATURED</Badge>
              )}
            </div>

            <h1 className="font-bebas text-4xl md:text-5xl mb-2 tracking-wide">
              {product.name}
            </h1>
            <p className="text-[#0C0C0C]/70 mb-6">{product.category}</p>
            <p className="font-bebas text-3xl mb-8">${product.price}</p>

            <p className="text-[#0C0C0C] leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <label className="font-bebas text-lg tracking-wide">SIZE</label>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="link" className="text-sm p-0 h-auto">
                      Size Guide
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="font-bebas text-2xl">SIZE GUIDE</DialogTitle>
                      <DialogDescription>
                        <div className="space-y-4 mt-4">
                          <p>All measurements are in inches.</p>
                          <div className="grid grid-cols-3 gap-2 text-sm">
                            <div className="font-medium">Size</div>
                            <div className="font-medium">Chest</div>
                            <div className="font-medium">Length</div>
                            <div>S</div><div>36-38</div><div>28</div>
                            <div>M</div><div>38-40</div><div>29</div>
                            <div>L</div><div>40-42</div><div>30</div>
                            <div>XL</div><div>42-44</div><div>31</div>
                            <div>XXL</div><div>44-46</div><div>32</div>
                          </div>
                        </div>
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map(size => (
                  <Button
                    key={size}
                    variant="outline"
                    className={`${
                      selectedSize === size
                        ? 'bg-[#0C0C0C] text-[#F3F3F3] border-[#0C0C0C]'
                        : 'hover:border-[#0C0C0C]'
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-8">
              <label className="font-bebas text-lg tracking-wide block mb-3">
                COLOR: {selectedColor && <span className="text-[#0C0C0C]/70">{selectedColor}</span>}
              </label>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor === color
                        ? 'border-[#0C0C0C] scale-110'
                        : 'border-[#0C0C0C]/20 hover:border-[#0C0C0C]/50'
                    }`}
                    style={{
                      backgroundColor: color === 'Black' ? '#0C0C0C' :
                                     color === 'Off White' ? '#F3F3F3' :
                                     color === 'Ash Grey' ? '#D9D9D9' :
                                     color === 'Gold' ? '#E6B325' :
                                     color === 'Burnt Orange' ? '#F05A28' :
                                     color === 'Olive' ? '#556B2F' :
                                     color === 'Tan' ? '#D2B48C' :
                                     color === 'Navy' ? '#000080' :
                                     color === 'White' ? '#FFFFFF' :
                                     color === 'Grey' ? '#808080' :
                                     '#000000'
                    }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 mb-8">
              <Button
                onClick={handleAddToCart}
                className="w-full bg-[#0C0C0C] text-[#F3F3F3] hover:bg-[#0C0C0C]/90 h-14"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                ADD TO BAG
              </Button>
              <Button
                onClick={handleWishlistToggle}
                variant="outline"
                className="w-full h-14"
              >
                <Heart className={`mr-2 h-5 w-5 ${inWishlist ? 'fill-current' : ''}`} />
                {inWishlist ? 'REMOVE FROM WISHLIST' : 'ADD TO WISHLIST'}
              </Button>
            </div>

            <Separator className="my-8" />

            {/* Features */}
            <div className="space-y-4">
              <div className="flex gap-3">
                <Truck className="h-5 w-5 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bebas tracking-wide">FREE SHIPPING</h4>
                  <p className="text-sm text-[#0C0C0C]/70">On orders over $100</p>
                </div>
              </div>
              <div className="flex gap-3">
                <RotateCcw className="h-5 w-5 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bebas tracking-wide">30-DAY RETURNS</h4>
                  <p className="text-sm text-[#0C0C0C]/70">Easy returns and exchanges</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Shield className="h-5 w-5 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bebas tracking-wide">QUALITY GUARANTEE</h4>
                  <p className="text-sm text-[#0C0C0C]/70">Built to last</p>
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Care Instructions */}
            <div>
              <h3 className="font-bebas text-xl mb-3 tracking-wide">CARE INSTRUCTIONS</h3>
              <ul className="text-sm text-[#0C0C0C]/70 space-y-2">
                <li>• Machine wash cold with like colors</li>
                <li>• Tumble dry low or hang dry</li>
                <li>• Do not bleach</li>
                <li>• Iron on low if needed</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProductsData.length > 0 && (
          <div>
            <h2 className="font-bebas text-3xl mb-8 tracking-wide">YOU MIGHT ALSO LIKE</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProductsData.map(prod => (
                <ProductCard key={prod._id} product={{
                  id: prod._id,
                  name: prod.name,
                  price: prod.price,
                  image: getImageUrl(prod.images[0]),
                  category: prod.category,
                  collection: prod.collection?.name || '',
                  description: prod.description,
                  sizes: prod.sizes,
                  colors: prod.colors,
                  featured: prod.featured || false,
                  drop: prod.drop,
                  images: prod.images.map(img => getImageUrl(img)),
                }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;
