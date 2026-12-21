import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Leaf, Sparkles } from 'lucide-react';
import { Link } from '@tanstack/react-router';
interface Slide {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  desc: string;
  cta: string;
  fill: string;
}
const slides: Slide[] = [
  {
    icon: <Sparkles className="h-6 w-6" aria-hidden="true" />,
    eyebrow: 'Fresh pick of the day',
    title: 'Picked at dawn, at your door by noon',
    desc: 'Same-day delivery on everything fresh — vegetables, fruits and dairy harvested this morning.',
    cta: 'Shop the harvest',
    fill: 'bg-[#E8F6E9]',
  },
  {
    icon: <Leaf className="h-6 w-6" aria-hidden="true" />,
    eyebrow: 'Certified organic',
    title: 'Good for the earth, great on the plate',
    desc: 'Certified-organic produce grown without shortcuts, straight from farms that prove it.',
    cta: 'Browse organic',
    fill: 'bg-[#F3F4F5]',
  },
  {
    icon: <ArrowRight className="h-6 w-6" aria-hidden="true" />,
    eyebrow: 'Wholesale & subscriptions',
    title: 'Stock up for the week, save more',
    desc: 'Weekly boxes and bulk lots for resellers — volume pricing from 100 kg.',
    cta: 'See plans',
    fill: 'bg-[#E8F6E9]',
  },
];
const AUTO_TIME = 6000;
const PromoCarousel: React.FC = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const next = () => setActive((a) => (a + 1) % slides.length);
  const prev = () => setActive((a) => (a - 1 + slides.length) % slides.length);
  useEffect(() => {
    if (paused) return undefined;
    timer.current = setInterval(next, AUTO_TIME);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [paused]);
  const offset = useMemo(() => -active * 100, [active]);
  return (
    <section aria-label="Promotions" className="relative overflow-hidden px-4 py-8 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <div
          className="flex h-full snap-x snap-mandatory overflow-hidden transition-transform duration-500 ease-out rounded-xl border border-[#E4E7EB] bg-white shadow-sm"
          style={{ transform: `translateX(${offset}%)` }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {slides.map((slide: Slide) => (
            <div key={slide.title} className="flex-[0_0_100%] snap-center px-6 py-10 sm:px-12">
              <div className={`flex h-full flex-col items-start justify-center gap-5 rounded-lg ${slide.fill} border border-[#E4E7EB] px-6 py-8 sm:px-10`}>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-green ${slide.fill === 'bg-[#F3F4F5]' ? 'bg-[#F3F4F5]' : 'bg-white'}`}>
                  {slide.icon}
                </span>
                <div className="max-w-xl">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-green">{slide.eyebrow}</p>
                  <h2 className="mt-2 text-2xl font-black tracking-tight text-[#31353B] sm:text-3xl">{slide.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">{slide.desc}</p>
                  <Link to="/cat" search={{ q: '' }} className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-green px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-green/90 transition-colors">
                    {slide.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          {slides.map((_: unknown, index: number) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-2.5 w-8 rounded-full transition-colors ${index === active ? 'bg-green' : 'bg-[#E4E7EB]'}`}
            />
          ))}
        </div>
        <button type="button" onClick={prev} aria-label="Previous promotion" className="absolute left-2 top-1/2 -translate-y-1/2 -translate-x-4 rounded-full border border-[#E4E7EB] bg-white p-2 text-[#6B7280] shadow-sm hover:text-green sm:-translate-x-12">
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={next} aria-label="Next promotion" className="absolute right-2 top-1/2 -translate-y-1/2 translate-x-4 rounded-full border border-[#E4E7EB] bg-white p-2 text-[#6B7280] shadow-sm hover:text-green sm:translate-x-12">
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
export default PromoCarousel;
