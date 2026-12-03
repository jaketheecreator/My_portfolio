'use client';

import { useEffect, useState } from 'react';

const THRESHOLD = 80;

/**
 * A fixed fade along the bottom edge that hints there is more content below.
 * Hides itself near the bottom of the page so it doesn't cover the footer.
 */
export default function BottomFade() {
  const [nearBottom, setNearBottom] = useState(false);

  useEffect(() => {
    const check = () => {
      const { scrollHeight } = document.documentElement;
      setNearBottom(window.innerHeight + window.scrollY >= scrollHeight - THRESHOLD);
    };

    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  return (
    <div
      aria-hidden="true"
      data-bottom-fade
      className="fixed bottom-0 inset-x-0 h-20 pointer-events-none z-20 transition-opacity duration-200"
      style={{
        background: 'linear-gradient(to bottom, transparent, #0a0a0a)',
        opacity: nearBottom ? 0 : 1,
      }}
    />
  );
}
