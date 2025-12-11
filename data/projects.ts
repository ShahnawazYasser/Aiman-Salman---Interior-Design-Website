export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: string;
  location: string;
  year: string;
  area?: string;
  mainImage: string;
  images?: string[];
  overview: string[];
  colorPalette?: Array<{ name: string; hex: string }>;
  materials?: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "minimalist-apartment",
    title: "Minimalist Apartment",
    description:
      "A serene residential space that balances minimalism with warmth through thoughtful material selection and natural light.",
    type: "Residential",
    location: "Karachi, Pakistan",
    year: "2024",
    area: "1,200 sq ft",
    mainImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80",
    ],
    overview: [
      "This project reimagines a compact apartment into a spacious-feeling home through strategic spatial planning and a neutral color palette. The design emphasizes flow and functionality while maintaining an aesthetic of understated elegance.",
      "Natural materials like oak wood and linen textiles create warmth against the clean white walls. Custom-built storage solutions ensure the space remains uncluttered, while carefully placed artwork and plants add life and personality.",
    ],
    colorPalette: [
      { name: "Warm White", hex: "#f5f3f0" },
      { name: "Beige", hex: "#d4cdc2" },
      { name: "Oak", hex: "#9d8f7e" },
      { name: "Charcoal", hex: "#404040" },
    ],
    materials: [
      "Oak hardwood flooring",
      "Linen curtains",
      "Marble countertops",
      "Brass hardware",
      "Cotton upholstery",
    ],
  },
  {
    id: "2",
    slug: "modern-cafe",
    title: "Modern Café",
    description:
      "A contemporary café design that creates an inviting atmosphere for both work and social gatherings.",
    type: "Commercial",
    location: "Lahore, Pakistan",
    year: "2024",
    area: "2,500 sq ft",
    mainImage: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    ],
    overview: [
      "This café design balances functionality with aesthetic appeal, creating distinct zones for different types of customers. The space features a mix of communal tables, intimate seating nooks, and a dedicated workspace area.",
      "Warm lighting and natural materials create a cozy atmosphere, while the open kitchen design allows customers to feel connected to the preparation process. The color scheme uses muted earth tones to create a calming environment.",
    ],
    colorPalette: [
      { name: "Cream", hex: "#faf9f7" },
      { name: "Taupe", hex: "#7a6d5f" },
      { name: "Sage", hex: "#9d8f7e" },
      { name: "Black", hex: "#171717" },
    ],
    materials: [
      "Terrazzo flooring",
      "Reclaimed wood",
      "Concrete countertops",
      "Black metal fixtures",
      "Leather seating",
    ],
  },
  {
    id: "3",
    slug: "luxury-penthouse",
    title: "Luxury Penthouse",
    description:
      "An elegant penthouse that showcases sophisticated design through curated furniture and art pieces.",
    type: "Residential",
    location: "Islamabad, Pakistan",
    year: "2023",
    area: "3,500 sq ft",
    mainImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    ],
    overview: [
      "This penthouse design celebrates luxury through restraint. High-end materials and custom furniture pieces are carefully selected to create a cohesive, sophisticated environment.",
      "The open-plan layout maximizes the stunning city views, while interior spaces are defined through furniture placement and subtle material changes. The design philosophy centers on quality over quantity, with each piece serving both functional and aesthetic purposes.",
    ],
    colorPalette: [
      { name: "Ivory", hex: "#fafafa" },
      { name: "Stone", hex: "#d4d4d4" },
      { name: "Walnut", hex: "#5d5348" },
      { name: "Navy", hex: "#262626" },
    ],
    materials: [
      "Marble flooring",
      "Walnut wood",
      "Brass accents",
      "Silk textiles",
      "Custom millwork",
    ],
  },
  {
    id: "4",
    slug: "cozy-studio",
    title: "Cozy Studio",
    description:
      "A small studio apartment transformed into a multifunctional living space with clever design solutions.",
    type: "Residential",
    location: "Karachi, Pakistan",
    year: "2023",
    area: "600 sq ft",
    mainImage: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    ],
    overview: [
      "This compact studio demonstrates how thoughtful design can maximize both space and comfort. Custom-built furniture serves multiple functions, while a neutral color palette and strategic lighting make the space feel larger than its square footage.",
      "The design prioritizes flexibility, with movable partitions and modular furniture that can adapt to different needs throughout the day. Every element was carefully considered to avoid visual clutter while maintaining functionality.",
    ],
    colorPalette: [
      { name: "Off-White", hex: "#f5f3f0" },
      { name: "Light Beige", hex: "#e8e4dd" },
      { name: "Warm Grey", hex: "#737373" },
    ],
    materials: [
      "Light oak veneer",
      "White painted MDF",
      "Cotton blend fabrics",
      "Minimalist hardware",
    ],
  },
];

