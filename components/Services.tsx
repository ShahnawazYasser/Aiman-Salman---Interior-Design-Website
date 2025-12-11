"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Palette, Home, Building2, Sparkles, Sofa, FileText } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Transforming homes into personalized sanctuaries that reflect your lifestyle and aesthetic preferences.",
  },
  {
    icon: Building2,
    title: "Commercial Design",
    description:
      "Creating functional, inspiring workspaces and commercial environments that enhance productivity and brand identity.",
  },
  {
    icon: Sparkles,
    title: "Space Styling",
    description:
      "Curating furniture, accessories, and decorative elements to complete and elevate your interior spaces.",
  },
  {
    icon: Sofa,
    title: "Furniture Selection",
    description:
      "Sourcing and selecting furniture pieces that combine quality, comfort, and timeless design.",
  },
  {
    icon: Palette,
    title: "Moodboard Consultation",
    description:
      "Developing visual concepts and color palettes that guide your design journey from concept to completion.",
  },
  {
    icon: FileText,
    title: "Design Documentation",
    description:
      "Providing detailed drawings, specifications, and project documentation for seamless execution.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-beige-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <SectionHeader title="Services" subtitle="How I Can Help" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mt-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="p-8 bg-neutral-50 rounded-sm border border-neutral-200 hover:border-neutral-300 transition-colors h-full">
                  <div className="mb-6">
                    <Icon className="w-8 h-8 text-neutral-700 group-hover:text-neutral-900 transition-colors" />
                  </div>
                  <h3 className="text-xl font-serif text-neutral-900 mb-3">{service.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

