"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-beige-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <SectionHeader title="About" subtitle="Design Philosophy" />

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mt-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[3/4] overflow-hidden rounded-sm"
          >
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80"
              alt="Interior Designer"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl md:text-4xl font-serif text-neutral-900">
              Creating Intentional Spaces
            </h3>
            <div className="space-y-4 text-neutral-600 leading-relaxed">
              <p>
                As a recent graduate from Indus Valley School of Art & Architecture, I bring a
                fresh perspective to interior design, grounded in both academic excellence and
                practical creativity. My work is characterized by a soft, elegant approach that
                prioritizes intentionality in every design decision.
              </p>
              <p>
                I believe that great design is not about following trends, but about creating
                spaces that truly serve the people who inhabit them. Each project is an opportunity
                to tell a story through materials, light, and form—crafting environments that feel
                both timeless and deeply personal.
              </p>
              <p>
                My aesthetic philosophy centers on balance: between minimalism and warmth, between
                function and beauty, between the bold and the subtle. I work closely with clients to
                understand their needs, lifestyle, and aspirations, translating these into spaces
                that inspire and comfort.
              </p>
            </div>
            <div className="pt-4">
              <p className="text-sm text-neutral-500 italic">
                &quot;Design is not just what it looks like and feels like. Design is how it
                works.&quot;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

