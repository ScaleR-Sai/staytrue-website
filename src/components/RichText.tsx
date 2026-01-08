import { PortableText, PortableTextComponents } from '@portabletext/react'
import { urlFor } from '../lib/sanity'

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="font-bebas text-3xl md:text-4xl mb-6 tracking-wide">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-bebas text-2xl md:text-3xl mb-4 tracking-wide">{children}</h3>
    ),
    normal: ({ children }) => <p className="mb-6 leading-relaxed">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-[#E6B325] pl-6 italic my-6">{children}</blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="bg-[#0C0C0C]/10 px-2 py-1 rounded text-sm">{children}</code>
    ),
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#E6B325] hover:text-[#F05A28] underline"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => (
      <img
        src={urlFor(value).width(800).url()}
        alt={value.alt || ''}
        className="w-full rounded my-8"
      />
    ),
  },
}

interface RichTextProps {
  content: any[]
  className?: string
}

export function RichText({ content, className = '' }: RichTextProps) {
  return (
    <div className={`rich-text ${className}`}>
      <PortableText value={content} components={components} />
    </div>
  )
}
