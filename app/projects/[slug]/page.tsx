import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-beige-50 pt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-neutral-600 hover:text-neutral-900 transition-colors mb-12 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Portfolio
          </Link>

          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-neutral-900 mb-4">
              {project.title}
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 max-w-3xl">
              {project.description}
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
              <Image
                src={project.mainImage}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Project Details Grid */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-serif text-neutral-900 mb-6">Overview</h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed">
                {project.overview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-serif text-neutral-900 mb-6">Details</h2>
              <dl className="space-y-4">
                <div>
                  <dt className="font-medium text-neutral-900 mb-1">Type</dt>
                  <dd className="text-neutral-600">{project.type}</dd>
                </div>
                <div>
                  <dt className="font-medium text-neutral-900 mb-1">Location</dt>
                  <dd className="text-neutral-600">{project.location}</dd>
                </div>
                <div>
                  <dt className="font-medium text-neutral-900 mb-1">Year</dt>
                  <dd className="text-neutral-600">{project.year}</dd>
                </div>
                {project.area && (
                  <div>
                    <dt className="font-medium text-neutral-900 mb-1">Area</dt>
                    <dd className="text-neutral-600">{project.area}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          {/* Color Palette */}
          {project.colorPalette && (
            <div className="mb-16">
              <h2 className="text-2xl font-serif text-neutral-900 mb-6">Color Palette</h2>
              <div className="flex gap-4 flex-wrap">
                {project.colorPalette.map((color, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className="w-16 h-16 rounded-sm border border-neutral-200"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div>
                      <div className="font-medium text-neutral-900">{color.name}</div>
                      <div className="text-sm text-neutral-500">{color.hex}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Additional Images */}
          {project.images && project.images.length > 0 && (
            <div className="mb-16">
              <h2 className="text-2xl font-serif text-neutral-900 mb-8">Gallery</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {project.images.map((image, idx) => (
                  <div key={idx} className="relative aspect-[4/3] overflow-hidden rounded-sm">
                    <Image
                      src={image}
                      alt={`${project.title} - Image ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Materials */}
          {project.materials && project.materials.length > 0 && (
            <div className="mb-16">
              <h2 className="text-2xl font-serif text-neutral-900 mb-6">Materials</h2>
              <ul className="grid md:grid-cols-2 gap-3">
                {project.materials.map((material, idx) => (
                  <li key={idx} className="text-neutral-600">
                    • {material}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

