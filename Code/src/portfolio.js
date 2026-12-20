import bookifiedPreview from './assets/bookified-preview.jpg'
import inventoryPreview from './assets/home-inventory-preview.jpg'

export const experience = [
  {
    company: 'Magicpin',
    role: 'Software Development Engineer I',
    dates: 'Nov 2026 – Present',
    details: [
      'Shipped Go and Redis features for MagicFleet Black rider onboarding, segmentation, and surge incentives. Improved high-demand zone and nearby-order recommendations using geospatial data and live assignments.',
      'Built Exotel IVR and GPT Realtime workflows for rider win-back. Added multilingual intent detection, WhatsApp follow-ups, and call analytics to Vera’s merchant win-back.',
      'Added OCR checks, low-confidence manual review, and brand-specific audit reports for VIP and Skybags bill verification.',
    ],
  },
  {
    company: 'Magicpin',
    role: 'Software Development Engineer Intern',
    dates: 'May 2026 – Nov 2026',
    details: [
      'Cut customer support LLM costs by 75% through conversation-history deduplication, caching read-only tool responses, and limiting repeated status checks. Lowered LLM spend by $60 per day.',
      'Doubled customer satisfaction and increased automatic ticket resolution by 10%.',
      'Built Vera Merchant Knowledge with a 100% write rate and 98% read rate, and integrated a Hugging Face classifier to detect automated replies.',
      'Implemented Go backend changes for Tata Neu’s ONDC integration, including NeuCoins feature flags, checkout distance normalization, and refund calculations.',
    ],
  },
  {
    company: 'AceCloud by RTDS',
    role: 'Software Developer Intern',
    dates: 'Aug 2025 – Feb 2026',
    details: [
      'Migrated the Add Funds page from WHMCS (PHP) to NestJS and Next.js.',
      'Improved development efficiency by 30% with reusable Next.js components that work across browsers and devices.',
    ],
  },
]

export const projects = [
  {
    name: 'Bookified',
    type: 'Voice AI',
    summary: 'A tutorial-based book companion that extracts PDF passages and answers questions in real time using Vapi and ElevenLabs.',
    detail: 'Indexes page-linked passages in MongoDB and uses Clerk authentication with plan-based limits on voice sessions.',
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Vapi'],
    source: 'https://github.com/GarvVirmani/Bookified',
    demo: 'https://bookified-ai-three.vercel.app',
    featured: true,
    preview: { src: bookifiedPreview, alt: 'Bookified library with a PDF upload and voice chat workflow', width: 900, height: 597 },
  },
  {
    name: 'Fake News Predictor',
    type: 'Machine learning',
    summary: 'A Streamlit classifier that combines TF-IDF and logistic regression with a Gemini verdict and search-backed explanation.',
    detail: 'Compares five scikit-learn models on a stratified test split and presents the final verdict for a pasted article.',
    stack: ['Python', 'scikit-learn', 'Streamlit', 'Gemini'],
    source: 'https://github.com/GarvVirmani/Fake-News-Predictor',
  },
  {
    name: 'Home Inventory',
    type: 'Full-stack application',
    summary: 'A MERN app for tracking household items, quantities, purchase dates, and condition.',
    detail: 'Uses owner-scoped item routes, JWT authentication with HTTP-only cookies, and Redux Toolkit for auth and theme state.',
    stack: ['React', 'Express', 'MongoDB', 'Redux Toolkit'],
    source: 'https://github.com/GarvVirmani/Home-Inventory',
    demo: 'https://home-inventory-9zqa.onrender.com',
    preview: { src: inventoryPreview, alt: 'Home Inventory item table', width: 900, height: 597 },
  },
]

export const skills = [
  { group: 'Languages', items: 'Python, Go, TypeScript, JavaScript, Java, C++' },
  { group: 'Backend & data', items: 'Node.js, Express, NestJS, REST APIs, Low-Level Design (LLD), MongoDB, MySQL, Redis' },
  { group: 'AI & voice', items: 'GPT Realtime, Google Gemini, Hugging Face, Vapi, ElevenLabs, OCR, Exotel IVR' },
  { group: 'Frontend', items: 'React, Next.js, Tailwind CSS, Redux Toolkit' },
]
