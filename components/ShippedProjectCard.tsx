'use client';

// import Link from 'next/link'; // Re-enable with the /work/{slug} branch below.
import { Lock } from 'lucide-react';

interface ShippedProjectCardProps {
  title: string;
  summary: string;
  coverImage: string;
  slug: string;
  link: string | null;
  comingSoon: boolean;
  content: string;
}

export default function ShippedProjectCard({
  title,
  summary,
  coverImage,
  slug,
  link,
  comingSoon,
  content,
}: ShippedProjectCardProps) {
  const cardContent = (
    <article className={`w-full ${comingSoon ? 'opacity-60' : ''}`}>
      <div className="mb-4 overflow-hidden rounded-[0.65rem]">
        {comingSoon ? (
          <div className="w-full h-48 bg-zinc-900 flex items-center justify-center">
            <Lock className="w-8 h-8 text-zinc-600" />
          </div>
        ) : (
          <img
            src={coverImage}
            alt={title}
            className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
          />
        )}
      </div>
      <div className="flex items-center gap-2 mb-1">
        <h2 className="text-base font-medium text-white group-hover:text-zinc-300 transition-colors">
          {title}
        </h2>
        {comingSoon && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-zinc-900/50 text-xs text-zinc-400 font-light uppercase tracking-wider">
            Coming soon
          </span>
        )}
      </div>
      <p className="text-sm text-zinc-400 font-light whitespace-pre-line overflow-hidden" style={{ lineHeight: '1.5', height: '3.9375rem' }}>
        {summary}
      </p>
    </article>
  );

  if (comingSoon) {
    return cardContent;
  }

  // Shipped cards link straight to the live product in a new tab.
  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block cursor-pointer no-underline group"
      >
        {cardContent}
      </a>
    );
  }

  // No link set: show the card without a link.
  return cardContent;

  // Disabled: shipped projects no longer have /work/{slug} sub pages. Cards go
  // straight to the product instead, and getCaseStudyBySlug in lib/get-data.ts
  // no longer looks up shippedProjects. To restore, re-enable that lookup, the
  // Link import above, and this branch.
  // return (
  //   <Link
  //     href={`/work/${slug}`}
  //     prefetch={true}
  //     className="block cursor-pointer no-underline group"
  //   >
  //     {cardContent}
  //   </Link>
  // );
}
