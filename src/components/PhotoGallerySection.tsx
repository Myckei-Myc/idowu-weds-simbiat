import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GALLERY_PHOTOS } from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

export function PhotoGallerySection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const totalPhotos = GALLERY_PHOTOS.length;

  // Scroll smoothly to a specific slide index
  const scrollToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(totalPhotos - 1, index));
    const targetSlide = slideRefs.current[clamped];
    if (targetSlide) {
      targetSlide.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
    setActiveIndex(clamped);
  }, [totalPhotos]);

  // Dynamically track active slide while swiping or scrolling horizontally
  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    if (container.scrollLeft <= 12) {
      setActiveIndex(0);
      return;
    }

    if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 12) {
      setActiveIndex(totalPhotos - 1);
      return;
    }

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(containerCenter - slideCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = idx;
      }
    });

    setActiveIndex(closestIndex);
  }, [totalPhotos]);

  // Keyboard navigation when fullscreen lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % totalPhotos
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + totalPhotos) % totalPhotos
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, totalPhotos]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-20 sm:py-28 bg-[#FAF8F5]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 text-center">
        <p className="text-xs sm:text-sm font-medium tracking-[0.16em] text-[#8F6F32]">
          Captured Moments · Lookbook
        </p>
        <h2
          id="gallery-heading"
          className="mt-3 font-editorial text-4xl sm:text-5xl font-medium text-[#2B2520] tracking-tight"
        >
          Photo Gallery
        </h2>
        <OrnamentalDivider className="mt-6" />
        <p className="mt-4 text-sm text-[#6E655D]">
          Swipe or use the controls to explore all eight moments from our journey.
        </p>
      </div>

      {/* Horizontal Swipeable Gallery Stage */}
      <div className="relative mt-10 sm:mt-12 max-w-6xl mx-auto">
        {/* Desktop Prev / Next Controls */}
        <button
          type="button"
          onClick={() => scrollToSlide(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous wedding photo"
          className="hidden md:inline-flex items-center justify-center absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-white/95 border border-[#C5A059]/45 text-[#8F6F32] shadow-sm transition-colors duration-150 hover:bg-[#C5A059] hover:text-white disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => scrollToSlide(activeIndex + 1)}
          disabled={activeIndex === totalPhotos - 1}
          aria-label="Next wedding photo"
          className="hidden md:inline-flex items-center justify-center absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-white/95 border border-[#C5A059]/45 text-[#8F6F32] shadow-sm transition-colors duration-150 hover:bg-[#C5A059] hover:text-white disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Scroll-Snap Track:
            - Mobile (<768px): w-[82vw] shrink-0 aspect-[4/5] cards with gap-4 & px-4 so the next card peeks into view
            - Tablet & Desktop (>=768px): centered uniform md:w-[420px] lg:w-[460px] shrink-0 aspect-[4/5] cards */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label="Idowu and Simbiat wedding gallery"
          className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-0 px-4 md:px-0 scroll-smooth"
        >
          {GALLERY_PHOTOS.map((photo, index) => {
            const isFailed = failedImages[photo.id];
            return (
              <figure
                key={photo.id}
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                className="w-[82vw] md:w-full shrink-0 snap-center flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Inspect photo ${index + 1}: ${photo.caption}`}
                  className="group relative block w-[82vw] md:w-[420px] lg:w-[460px] shrink-0 aspect-[4/5] overflow-hidden rounded-2xl border border-[#C5A059]/30 bg-white shadow-[0_12px_36px_-18px_rgba(43,37,32,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  {!isFailed ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(photo.id)}
                      className="w-full h-full object-cover object-[center_15%]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#FFF6F6] via-[#FAF8F5] to-[#FADADD]/45 text-center">
                      <span className="font-editorial text-4xl text-[#C5A059]">
                        I &amp; S
                      </span>
                      <span className="mt-3 font-editorial text-xl text-[#2B2520]">
                        {photo.caption}
                      </span>
                      <span className="mt-1 text-xs text-[#6E655D]">
                        December 19th, 2026
                      </span>
                    </div>
                  )}

                  {/* Subtle Expand Hint on Hover */}
                  <span
                    className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center justify-center h-9 w-9 rounded-full bg-black/45 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                    aria-hidden="true"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="mt-4 flex items-center justify-center gap-2.5 text-center px-2">
                  <span className="text-xs font-medium text-[#8F6F32] tabular-nums">
                    {photo.chapter}
                  </span>
                  <span className="text-[#C5A059]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-editorial text-lg sm:text-xl text-[#352E28]">
                    {photo.caption}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* 8 Interactive Glowing Gold Pagination Dots Centered Directly Beneath Gallery */}
        <div
          className="mt-7 flex items-center justify-center gap-3"
          role="tablist"
          aria-label="Gallery slide navigation"
        >
          {GALLERY_PHOTOS.map((photo, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View photo ${index + 1} of ${totalPhotos}: ${photo.caption}`}
                onClick={() => scrollToSlide(index)}
                className="p-2 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-full"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isActive
                      ? 'h-3 w-3 bg-[#D4AF37] gold-dot-glow scale-110'
                      : 'h-2.5 w-2.5 bg-[#C5A059]/30 hover:bg-[#C5A059]/65'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Unobstructed High-Contrast Fullscreen Lightbox */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded wedding photograph"
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center justify-center h-11 w-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + totalPhotos) % totalPhotos);
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-11 w-11 rounded-full bg-white/10 text-white hover:bg-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <div
            className="max-w-4xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_PHOTOS[lightboxIndex].src}
              alt={GALLERY_PHOTOS[lightboxIndex].alt}
              referrerPolicy="no-referrer"
              className="max-h-[76vh] w-auto max-w-full object-contain rounded-sm border border-[#D4AF37]/35"
            />
            <p className="mt-4 font-editorial text-xl text-white text-center">
              {GALLERY_PHOTOS[lightboxIndex].caption}
              <span className="ml-3 text-sm font-sans text-[#D4AF37] tabular-nums">
                {GALLERY_PHOTOS[lightboxIndex].chapter}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % totalPhotos);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-11 w-11 rounded-full bg-white/10 text-white hover:bg-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
