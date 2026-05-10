import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { heroSliders } from '../data/heroSliders';

const bgImages = [
  'https://spanidea.com/wp-content/uploads/2025/12/ai-hero-bg.webp',
  'https://spanidea.com/wp-content/uploads/2025/05/slider-2-2.webp',
  'https://spanidea.com/wp-content/uploads/2025/05/slider-1-3.webp',
  'https://spanidea.com/wp-content/uploads/2025/12/brainchip-hero.webp',
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((index) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
    }, 300);
  }, [animating]);

  const next = useCallback(() => goTo((current + 1) % heroSliders.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + heroSliders.length) % heroSliders.length), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = heroSliders[current];

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: '#050a44' }}
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: 'linear-gradient(135deg, #050a44 0%, #0a22c0 55%, #05a2d2 100%)',
            opacity: 0.95,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${bgImages[current]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.12,
            transition: 'opacity 0.7s ease',
          }}
        />
        {/* Decorative shapes */}
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #05a2d2, transparent)' }} />
        <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #0a22c0, transparent)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="max-w-3xl">
          {/* Slide indicator */}
          <div className="flex gap-2 mb-8">
            {heroSliders.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1 rounded-full transition-all duration-300 ${i === current ? 'w-10 bg-cyan-400' : 'w-4 bg-white/30 hover:bg-white/50'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Content */}
          <div
            className="transition-all duration-500"
            style={{ opacity: animating ? 0 : 1, transform: animating ? 'translateY(10px)' : 'translateY(0)' }}
          >
            <h1 className="text-white font-bold mb-6 leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 4.5vw, 3.5rem)' }}>
              {slide.title}
            </h1>
            <p className="text-blue-100 mb-10 leading-relaxed max-w-2xl"
              style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)' }}>
              {slide.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              {slide.btn1Label && (
                <Link to={slide.btn1Href} className="btn-primary">
                  {slide.btn1Label}
                  <span className="ml-2">→</span>
                </Link>
              )}
              {slide.btn2Label && (
                <Link to={slide.btn2Href} className="btn-outline-white">
                  {slide.btn2Label}
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Prev/Next arrows */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors backdrop-blur-sm"
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors backdrop-blur-sm"
          aria-label="Next slide"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 text-xs">
        <span>Scroll</span>
        <div className="w-px h-8 bg-white/20 animate-pulse" />
      </div>
    </section>
  );
}
