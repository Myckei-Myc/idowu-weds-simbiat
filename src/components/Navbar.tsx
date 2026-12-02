import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { label: 'Our Story', href: '#story' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Gifting', href: '#gifting' },
  { label: 'RSVP', href: '#rsvp' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#C5A059]/20 text-[#2B2520]'
          : 'bg-gradient-to-b from-black/45 to-transparent text-white'
      }`}
    >
      <div className="max-w-6xl mx-auto h-14 md:h-16 px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="font-editorial text-xl sm:text-2xl font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
        >
          Idowu <span className="text-[#D4AF37]">&amp;</span> Simbiat
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium tracking-wide"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C5A059] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm ${
                scrolled
                  ? 'text-[#5C534B] hover:text-[#2B2520]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <a
            href="#rsvp"
            className={`inline-flex items-center justify-center px-5 py-2 text-xs sm:text-sm font-medium tracking-wider whitespace-nowrap shrink-0 rounded-sm border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              scrolled
                ? 'bg-[#C5A059] border-[#C5A059] text-white hover:bg-[#AE8A44]'
                : 'bg-white/10 border-[#D4AF37]/80 text-white hover:bg-[#C5A059] hover:border-[#C5A059]'
            }`}
          >
            RSVP
          </a>
        </div>
      </div>
    </header>
  );
}
