"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const TESTIMONIALS = [
  {
    quote:
      "I finally stopped seeing food as something to earn. Down 9kg and I actually feel free.",
    name: "Aisha O.",
    tag: "Core Program · 12 weeks",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507152927179-bc4ebfef7103?w=100&q=80&auto=format",
  },
  {
    quote:
      "The group is everything. On the days I wanted to quit, they showed up for me. I've never had that in a fitness program before.",
    name: "Ngozi A.",
    tag: "Plus Program · 8 weeks",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1569925444984-9e2e5fc3d1fb?w=100&q=80&auto=format",
  },
  {
    quote:
      "Medically guided made all the difference — it felt safe, not extreme. I lost 7kg without starving myself once.",
    name: "Funke B.",
    tag: "VIP Program · 10 weeks",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1550259979-ed79b48d2a30?w=100&q=80&auto=format",
  },
  {
    quote:
      "The meal plans are actually delicious. I didn't feel like I was dieting at all, just eating better.",
    name: "Adaeze K.",
    tag: "Core Program · 10 weeks",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1603503363848-6952525df449?w=100&q=80&auto=format",
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section
      className="bg-charcoal py-24 lg:py-32 relative overflow-hidden"
      aria-label="Customer testimonials"
    >
      <div className="absolute inset-0 halftone opacity-40 pointer-events-none" aria-hidden />

      <div className="relative max-w-[1200px] mx-auto px-6">
        <div className="mb-14">
          <SectionHeader
            eyebrow="What They Say"
            title="700+ women.<br/>One community."
          />
        </div>

        {/* Desktop: 3-up */}
        <div className="hidden lg:grid grid-cols-3 gap-5">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>

        {/* Mobile/tablet: single */}
        <div
          className="lg:hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <TestimonialCard testimonial={TESTIMONIALS[current]} index={0} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div
            className="flex justify-center gap-2 mt-6"
            role="tablist"
            aria-label="Testimonial navigation"
          >
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? "w-6 h-2 bg-magenta" : "w-2 h-2 bg-white/20"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof TESTIMONIALS)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-ink-black border border-white/8 rounded-[1.5rem_1.5rem_1.5rem_0.25rem] p-7 flex flex-col gap-5"
    >
      {/* Stars */}
      <div className="flex items-center gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={15}
            className={
              i < testimonial.rating
                ? "text-gold-trust fill-gold-trust"
                : "text-white/20"
            }
            aria-hidden
          />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-pure-white/90 leading-relaxed text-[0.95rem] flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/8">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-charcoal shrink-0 relative">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <p className="font-ui font-semibold text-sm text-pure-white">
            {testimonial.name}
          </p>
          <p className="text-xs text-mist/70">{testimonial.tag}</p>
        </div>
      </div>
    </motion.div>
  );
}
