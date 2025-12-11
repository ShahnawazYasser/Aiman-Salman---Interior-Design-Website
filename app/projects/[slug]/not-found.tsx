import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-beige-50 flex items-center justify-center pt-24">
        <div className="text-center px-6">
          <h1 className="text-4xl md:text-6xl font-serif text-neutral-900 mb-4">
            Project Not Found
          </h1>
          <p className="text-lg text-neutral-600 mb-8">
            The project you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-3 bg-neutral-900 text-beige-50 rounded-sm hover:bg-neutral-800 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}

