import { useState, useEffect } from 'react';
import { sanityFetch, SanityFAQ } from '../lib/sanity';
import { RichText } from '../components/RichText';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

const FAQS_QUERY = `*[_type == "faq"] | order(category asc, order asc){
  _id,
  question,
  answer,
  category,
  order
}`;

export function FAQ() {
  const [allFaqs, setAllFaqs] = useState<SanityFAQ[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFaqs() {
      try {
        const data = await sanityFetch<SanityFAQ[]>(FAQS_QUERY);
        setAllFaqs(data);
      } catch (error) {
        console.error('Error loading FAQs:', error);
      } finally {
        setLoading(false);
      }
    }

    loadFaqs();
  }, []);

  // Group FAQs by category
  const faqs: Record<string, Array<{ q: string; a: any; id: string }>> = {};
  
  allFaqs.forEach(faq => {
    const category = faq.category || 'general';
    if (!faqs[category]) {
      faqs[category] = [];
    }
    faqs[category].push({
      q: faq.question,
      a: faq.answer,
      id: faq._id
    });
  });

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="font-bebas text-5xl md:text-7xl mb-4 tracking-wide">FAQ</h1>
          <p className="text-lg text-[#0C0C0C]/70">Got questions? We've got answers.</p>
        </div>

        {loading ? (
          <div className="space-y-12">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-48 bg-white/50 animate-pulse rounded" />
            ))}
          </div>
        ) : Object.keys(faqs).length === 0 ? (
          <div className="text-center text-[#0C0C0C]/70 py-12">
            <p>No FAQs available yet.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(faqs).map(([category, questions]) => (
              <section key={category}>
                <h2 className="font-bebas text-3xl mb-6 tracking-wide uppercase">{category}</h2>
                <Accordion type="single" collapsible className="bg-white rounded">
                  {questions.map((faq, idx) => (
                    <AccordionItem key={faq.id} value={`${category}-${idx}`}>
                      <AccordionTrigger className="px-6">{faq.q}</AccordionTrigger>
                      <AccordionContent className="px-6">
                        <RichText content={faq.a} />
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FAQ;
