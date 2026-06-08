"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Users, Heart } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { staggerContainer, fadeUp, slideLeft } from "@/lib/utils";

const CREDENTIALS = [
  { label: "Medically trained", icon: Award },
  { label: "700+ clients", icon: Users },
  { label: "Women's health focus", icon: Heart },
];

export function CoachSection() {
  return (
    <section
      className="bg-off-white py-24 lg:py-32 overflow-hidden"
      aria-label="Meet your FitLunge coach"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Portrait */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative rounded-[1.5rem] overflow-hidden aspect-[4/5] max-h-[560px] glow-magenta">
              <Image
                src="https://images.unsplash.com/photo-1603503363848-6952525df449?w=700&q=85&auto=format"
                alt="FitLunge Coach Ada — fitness and wellness expert"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent"
                aria-hidden
              />
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            className="lg:col-span-7"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.p
              variants={fadeUp}
              className="font-ui text-xs uppercase tracking-widest text-magenta mb-4"
            >
              Your Guide
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-display text-[clamp(32px,4vw,52px)] text-ink-black leading-tight mb-1"
            >
              Coach Ada
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="font-ui font-semibold text-sm text-gold-trust uppercase tracking-wider mb-6"
            >
              Women's Health & Weight-Loss Specialist
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-ink-black/75 leading-relaxed mb-5 text-[1.05rem]"
            >
              After years of watching women struggle with programs built for
              men&apos;s biology, Coach Ada created FitLunge with a single goal:
              a program that works with how women&apos;s bodies actually
              function. Hormones, hunger signals, metabolism — all of it
              factored in from day one.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-ink-black/75 leading-relaxed mb-8 text-[1.05rem]"
            >
              More than 700 women have completed FitLunge under her medical
              guidance. The program isn&apos;t about perfection — it&apos;s
              about building a relationship with your body that lasts.
            </motion.p>

            {/* Credential chips */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              {CREDENTIALS.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 bg-ink-black/8 border border-ink-black/12 text-ink-black rounded-full px-4 py-2 text-sm font-ui font-medium"
                >
                  <Icon size={14} className="text-magenta" aria-hidden />
                  {label}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
