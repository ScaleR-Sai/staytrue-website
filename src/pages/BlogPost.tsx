import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { sanityFetch, getImageUrl, SanityBlogPost } from '../lib/sanity';
import { RichText } from '../components/RichText';
import { Calendar, User, ChevronLeft, ArrowRight } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';

const BLOG_POST_BY_SLUG_QUERY = `*[_type == "blogPost" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  excerpt,
  content,
  image,
  category,
  date,
  author,
  featured
}`;

const RELATED_POSTS_QUERY = `*[_type == "blogPost" && slug.current != $slug][0...3]{
  _id,
  title,
  slug,
  excerpt,
  image,
  category,
  date,
  featured
}`;

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<SanityBlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<SanityBlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPost() {
      try {
        setLoading(true);
        const [postData, relatedData] = await Promise.all([
          sanityFetch<SanityBlogPost>(BLOG_POST_BY_SLUG_QUERY, { slug }),
          sanityFetch<SanityBlogPost[]>(RELATED_POSTS_QUERY, { slug })
        ]);
        setPost(postData);
        setRelatedPosts(relatedData);
      } catch (error) {
        console.error('Error loading blog post:', error);
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      loadPost();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="h-96 bg-[#0C0C0C]/5 animate-pulse rounded" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-bebas text-4xl mb-4">POST NOT FOUND</h1>
          <Link to="/blog" className="text-[#0C0C0C]/70 hover:text-[#0C0C0C]">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center text-[#0C0C0C]/70 hover:text-[#0C0C0C] mb-8 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Journal
        </Link>

        {/* Post Header */}
        <div className="mb-8">
          <Badge className="mb-4 bg-[#E6B325] text-[#0C0C0C]">{post.category}</Badge>
          <h1 className="font-bebas text-4xl md:text-5xl mb-4 tracking-wide">{post.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-[#0C0C0C]/70">
            <span className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-12 rounded overflow-hidden">
          {post.image && (
            <img
              src={getImageUrl(post.image, 1200)}
              alt={post.title}
              className="w-full aspect-16/9 object-cover"
            />
          )}
        </div>

        {/* Post Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <RichText content={post.content} />
        </div>

        <Separator className="my-12" />

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div>
            <h2 className="font-bebas text-3xl mb-8 tracking-wide">MORE FROM THE JOURNAL</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map(relatedPost => (
                <Link
                  key={relatedPost._id}
                  to={`/blog/${relatedPost.slug.current}`}
                  className="group"
                >
                  <div className="hover-zoom rounded overflow-hidden mb-4">
                    {relatedPost.image && (
                      <img
                        src={getImageUrl(relatedPost.image, 600)}
                        alt={relatedPost.title}
                        className="w-full aspect-16/10 object-cover"
                      />
                    )}
                  </div>
                  <h3 className="font-bebas text-xl mb-2 tracking-wide group-hover:text-[#E6B325] transition-colors">
                    {relatedPost.title}
                  </h3>
                  <p className="text-sm text-[#0C0C0C]/70 flex items-center">
                    Read More <ArrowRight className="ml-1 h-3 w-3" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BlogPost;
