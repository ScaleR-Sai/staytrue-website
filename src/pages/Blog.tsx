import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useEffect, useState } from 'react';
import { sanityFetch, BLOG_POSTS_QUERY, SanityBlogPost, getImageUrl } from '../lib/sanity';

export function Blog() {
  const [blogPosts, setBlogPosts] = useState<SanityBlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await sanityFetch<SanityBlogPost[]>(BLOG_POSTS_QUERY);
        setBlogPosts(data);
      } catch (error) {
        console.error('Error loading blog posts:', error);
      } finally {
        setLoading(false);
      }
    }
    loadPosts();
  }, []);

  const featuredPost = blogPosts.find(p => p.featured) || blogPosts[0];
  const otherPosts = blogPosts.filter(p => p._id !== featuredPost?._id);

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="font-bebas text-5xl md:text-7xl mb-4 tracking-wide">JOURNAL</h1>
          <p className="text-lg text-[#0C0C0C]/70 max-w-2xl mx-auto">
            Stories, culture, and insights from the StayTrue movement
          </p>
        </div>

        {/* Featured Post */}
        {loading ? (
          <div className="h-[500px] bg-[#0C0C0C]/5 animate-pulse rounded mb-16" />
        ) : featuredPost ? (
          <Link to={`/blog/${featuredPost.slug.current}`} className="block mb-16 group">
            <div className="grid lg:grid-cols-2 gap-8 bg-white rounded overflow-hidden">
              <div className="hover-zoom overflow-hidden">
                <ImageWithFallback
                  src={getImageUrl(featuredPost.image)}
                  alt={featuredPost.title}
                  className="w-full h-full min-h-[400px] object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <Badge className="w-fit mb-4 bg-[#E6B325] text-[#0C0C0C]">
                  Featured
                </Badge>
                <h2 className="font-bebas text-3xl md:text-4xl mb-4 tracking-wide group-hover:text-[#E6B325] transition-colors">
                  {featuredPost.title}
                </h2>
                <div className="flex gap-4 text-sm text-[#0C0C0C]/70 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(featuredPost.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {featuredPost.author}
                  </span>
                </div>
                <p className="text-[#0C0C0C]/80 mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <Button variant="link" className="p-0 h-auto w-fit text-[#0C0C0C] group-hover:text-[#E6B325]">
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Link>
        ) : null}

        {/* Other Posts Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-96 bg-[#0C0C0C]/5 animate-pulse rounded" />
            ))}
          </div>
        ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherPosts.map(post => (
            <Link
              key={post._id}
              to={`/blog/${post.slug.current}`}
              className="group bg-white rounded overflow-hidden"
            >
              <div className="hover-zoom overflow-hidden">
                <ImageWithFallback
                  src={getImageUrl(post.image)}
                  alt={post.title}
                  className="w-full aspect-16/10 object-cover"
                />
              </div>
              <div className="p-6">
                <Badge className="mb-3 bg-[#0C0C0C] text-[#F3F3F3]">
                  {post.category}
                </Badge>
                <h3 className="font-bebas text-2xl mb-3 tracking-wide group-hover:text-[#E6B325] transition-colors">
                  {post.title}
                </h3>
                <div className="flex gap-4 text-sm text-[#0C0C0C]/70 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(post.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <p className="text-[#0C0C0C]/70 text-sm">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
        )}
      </div>
    </div>
  );
}

export default Blog;
