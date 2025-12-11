"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import SectionHeader from "./SectionHeader";
import { projects } from "@/data/projects";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 md:py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <SectionHeader title="Portfolio" subtitle="Selected Projects" />

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-12 mt-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={`/projects/${project.slug}`}>
                <div className="group cursor-pointer">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-6">
                    <Image
                      src={project.mainImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/10 transition-colors duration-300" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl md:text-3xl font-serif text-neutral-900 group-hover:text-neutral-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-neutral-600">{project.description}</p>
                    <div className="flex items-center gap-4 text-sm text-neutral-500 pt-2">
                      <span>{project.type}</span>
                      <span>•</span>
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

