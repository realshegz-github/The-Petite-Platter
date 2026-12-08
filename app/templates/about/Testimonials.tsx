import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials, type Testimonial } from '~/data/testimonials';

const AUTOPLAY_MS = 5000;

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={14}
          strokeWidth={1.5}
          style={{ color: '#B87956', fill: i < rating ? '#B87956' : 'transparent', opacity: i < rating ? 1 : 0.35 }}
        />
      ))}
    </div>
  );
}

function Card({ t }: { t: Testimonial }) {
  const details = [t.role, t.event, t.date].filter(Boolean).join(' · ');
  return (
    <figure
      className="relative h-full flex flex-col bg-white rounded-xl p-6 border transition-shadow duration-300 hover:shadow-lg"
      style={{ borderColor: '#E8CAB0' }}
    >
      {t.sample && (
        <span
          className="absolute top-3 right-3 text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border"
          style={{ borderColor: '#E8CAB0', color: '#9F5A3B' }}
          title="Sample content shown in development only"
        >
          Sample
        </span>
      )}
      <div className="flex items-center gap-3 mb-3">
        <Quote className="w-5 h-5" style={{ color: '#B87956' }} strokeWidth={1.5} aria-hidden />
        {t.rating && <Stars rating={t.rating} />}
      </div>
      <blockquote className="flex-1">
        <p className="text-sm lg:text-base leading-relaxed text-gray-700 line-clamp-4">“{t.quote}”</p>
      </blockquote>
      <figcaption className="mt-4 pt-3 border-t" style={{ borderColor: '#F0E4D7' }}>
        <p className="text-sm font-medium" style={{ color: '#2C1810' }}>
          {t.name ?? 'Private Client'}
        </p>
        {details && (
          <p className="text-xs mt-0.5" style={{ color: '#9F5A3B' }}>
            {details}
          </p>
        )}
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const cardStep = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.offsetWidth + gap;
  };

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * cardStep(), behavior: 'smooth' });
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      const track = trackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      const atStart = track.scrollLeft <= 4;
      if (dir === 1 && atEnd) return goTo(0);
      if (dir === -1 && atStart) return goTo(testimonials.length - 1);
      track.scrollBy({ left: dir * cardStep(), behavior: 'smooth' });
    },
    [goTo],
  );

  // Track which card is at the left edge, for the dots.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const s = cardStep();
      if (s) setActive(Math.round(track.scrollLeft / s));
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  // Autoplay, paused on hover/focus and for visitors who prefer reduced motion.
  useEffect(() => {
    if (paused || testimonials.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => step(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, step]);

  if (testimonials.length === 0) return null;

  const navButton =
    'w-10 h-10 rounded-full flex items-center justify-center border bg-white transition-all duration-200 hover:shadow-md hover:-translate-y-0.5';

  return (
    <section className="py-14 lg:py-16" style={{ backgroundColor: '#E7E1D5' }} aria-roledescription="carousel" aria-label="Testimonials">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row */}
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="block text-xs uppercase tracking-[0.3em] mb-2" style={{ color: '#9F5A3B' }}>
              Kind Words
            </span>
            <h2 className="text-3xl lg:text-4xl" style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}>
              Testimonials
            </h2>
          </div>
          {testimonials.length > 1 && (
            <div className="flex gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => step(-1)}
                className={navButton}
                style={{ borderColor: '#E8CAB0', color: '#7F371F' }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className={navButton}
                style={{ borderColor: '#E8CAB0', color: '#7F371F' }}
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Track */}
        <ul
          ref={trackRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2"
          style={{ scrollbarWidth: 'none' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          {testimonials.map((t, index) => (
            <li
              key={`${t.name ?? 'client'}-${index}`}
              className="snap-start flex-shrink-0 basis-[85%] sm:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)]"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${testimonials.length}`}
            >
              <Card t={t} />
            </li>
          ))}
        </ul>

        {/* Dots */}
        {testimonials.length > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goTo(index)}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: index === active ? 24 : 8,
                  backgroundColor: index === active ? '#9F5A3B' : '#D9C4AE',
                }}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === active}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
