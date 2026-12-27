export interface Testimonial {
  id: string;
  /** Short verbatim excerpt shown immediately for fast scanning */
  quote: string;
  /** Complete unedited client review paragraphs */
  fullReview: string[];
  author: string;
  role: string;
  company: string;
  initials: string;
  projectUrl: string;
  projectDomain: string;
  highlights: string[];
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "chahana-jewel-co",
    quote:
      "When we approached him, our e-commerce website was left incomplete and poorly executed by another agency. Within just four days, he revived and rebuilt our website, ensuring we met our launch deadline without compromising on quality.",
    fullReview: [
      "I would like to express my sincere appreciation to Mr. Bhaskar for the exceptional work he has done on our website, Chahana Jewel Co.",
      "When we approached him, our e-commerce website was left incomplete and poorly executed by another agency. What seemed like a challenging situation turned into a seamless experience once Bhaskar stepped in. He not only understood our requirements with precision but transformed the entire platform into a fully functional, sales driven website.",
      "His attention to detail, technical expertise, and understanding of e-commerce dynamics truly stand out. From backend coding and integrations to ensuring the frontend is visually appealing and user friendly, every element was handled with care and clarity.",
      "What impressed me the most was his dedication and commitment. Despite the tight timeline, he worked tirelessly day and night to bring the project to completion. Within just four days, he revived and rebuilt our website, ensuring we met our launch deadline without compromising on quality.",
      "Bhaskar is highly disciplined, professional, and accountable. His ability to take ownership and deliver beyond expectations makes him someone you can genuinely rely on.",
      "I'm extremely grateful for his contribution and look forward to working with him on many more projects ahead. Thank you, Bhaskar, for being such a valuable part of this journey.",
    ],
    author: "Shweta Shetty",
    role: "Founder",
    company: "Chahana Jewel Co.",
    initials: "SS",
    projectUrl: "https://chahanajewelco.com/",
    projectDomain: "chahanajewelco.com",
    highlights: [
      "4-Day Launch Rescue",
      "Backend & Frontend Rebuild",
      "Shopify E-Commerce",
    ],
  },
  // To add more reviews later, duplicate the object above right here.
  // Once 2+ reviews exist, the mobile scroll-snap slider activates automatically.
];