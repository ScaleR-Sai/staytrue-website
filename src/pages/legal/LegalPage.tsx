import { useState, useEffect } from 'react';
import { sanityFetch, SanityLegalPage } from '../../lib/sanity';
import { RichText } from '../../components/RichText';

const LEGAL_PAGE_QUERY = `*[_type == "legalPage" && pageType == $pageType][0]{
  _id,
  title,
  slug,
  pageType,
  content,
  lastUpdated
}`;

interface LegalPageProps {
  pageType: 'privacy' | 'terms' | 'refund' | 'shipping' | 'cookie';
}

export function LegalPage({ pageType }: LegalPageProps) {
  const [page, setPage] = useState<SanityLegalPage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPage() {
      try {
        const data = await sanityFetch<SanityLegalPage>(LEGAL_PAGE_QUERY, { pageType });
        setPage(data);
      } catch (error) {
        console.error('Error loading legal page:', error);
      } finally {
        setLoading(false);
      }
    }

    loadPage();
  }, [pageType]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="h-96 bg-[#0C0C0C]/5 animate-pulse rounded" />
        </div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="font-bebas text-5xl mb-8 tracking-wide">PAGE NOT FOUND</h1>
          <p className="text-[#0C0C0C]/70">This legal page is not available yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="font-bebas text-5xl mb-8 tracking-wide">{page.title}</h1>
        {page.lastUpdated && (
          <p className="text-sm text-[#0C0C0C]/70 mb-12">
            Last updated: {new Date(page.lastUpdated).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}
          </p>
        )}

        <div className="prose prose-lg max-w-none space-y-8">
          <RichText content={page.content} />
        </div>
      </div>
    </div>
  );
}

export default LegalPage;
