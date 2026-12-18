// ============================================================
// SINGLE SOURCE OF CONTENT — every text, link, number, image path and the order of
// sections lives in this file. Components receive it through the `c` prop
// (see src/lib/content.js), so a dashboard can be added later by only changing
// getContent() to read from a database. No dashboard is built now.
// Images: put them in /public/images (see the paths below).
// ============================================================

export const SITE = {
  url: "https://emantarek.vercel.app",
  name: "Eman Tarek",
  role: "Content Creator & Advertising Model",
  title: "Eman Tarek | Content Creator & Advertising Model — Honest Reviews & Promo Videos",
  description: "Eman Tarek is a content creator and advertising model creating professional content and genuine reviews that help people discover products, services and places. Product reviews, promo videos, store promotions and real estate marketing.",
  keywords: ["Eman Tarek", "content creator Egypt", "advertising model", "product reviews", "promo videos", "UGC creator", "real estate marketing", "brand partnerships"],
  themeColor: "#f5f0e8",
  ogImage: "/og.jpg",
  lang: "en",
  dir: "ltr",
  locale: "en_US",
  copyright: "© Eman Tarek",
};

export const CONTACT = {
  email: "hello@example.com", // not used by the button anymore, kept for later
  // International format, no "+" and no leading zero. Example: 010 1234 5678 -> 201012345678
  whatsapp: "https://wa.me/201227265467", // TODO: replace with Eman's real number
  whatsappText: "Hi Eman, I'd like to talk about a collaboration.", // optional prefilled message
};

// icon: facebook | instagram | tiktok | youtube | x | linkedin | snapchat | link
export const SOCIALS = [
  { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/emant209?hvrq=MXNyeXBka2Rudnl3" }, // TODO
  { icon: "facebook", label: "Facebook", url: "https://www.facebook.com/share/1HRJnJJMd2/" }, // TODO
  { icon: "facebook", label: "Facebook2", url: "https://www.facebook.com/share/1GDn2ZyoKW/" }, // TODO
];

// page order · on = show/hide
export const SECTIONS = [
  { id: "hero", on: true },
  { id: "clients", on: true },
  { id: "about", on: true },
  { id: "services", on: true },
  { id: "work", on: true },
  { id: "process", on: true },
  { id: "approach", on: true },
  { id: "contact", on: true },
];

export const NAV = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  image: "/images/hero.png", // transparent cut-out (PNG/WebP with transparency)
  alt: "Eman Tarek, content creator and advertising model, in a beige blazer",
  cta: { label: "Let's Collaborate", href: "#contact" },
  // desktop
  hello: "Hey, I'm Eman, a",
  title: ["CONTENT", "CREATOR"],
  sub: "& Advertising Model",
  tagline: ["Real Reviews.", "Creative Content.", "Trusted Promotion."],
  text: "Helping audiences discover products, services and places through honest, professional content.",
  highlights: [
    { n: "#01", label: "Product & Brand Reviews" },
    { n: "#02", label: "Advertising & Promo Videos" },
    { n: "#03", label: "Business & Store Promotions" },
    { n: "#04", label: "Real Estate Marketing" },
    { n: "#05", label: "Brand Partnerships" },
  ],
  scroll: "Scroll Down",
  // mobile
  badge: "CONTENT CREATOR · ADVERTISING MODEL",
  mTitle: ["I turn products into content", "people", "trust."], // [line 1, line 2, highlighted word]
  mText: "Eman Tarek | Content Creator & Advertising Model",
  mPrimary: { label: "View My Work", href: "#work" },
  mSecondary: { label: "Contact Me", href: "#contact" },
  mMeta: "★★★★★ Reviews · Ads · Stores · Real Estate",
};

// icon: globe | camera | triangle | spark | rings   (logo = optional image, replaces the icon)
export const CLIENTS = {
  label: "TRUSTED CLIENTS",
  items: [
    { name: "", icon: "", logo: "/images/brands/1.webp" },
    { name: "", icon: "", logo: "/images/brands/2.webp" },
    { name: "", icon: "", logo: "/images/brands/3.webp" },
    { name: "", icon: "", logo: "/images/brands/4.webp" },
    { name: "", icon: "", logo: "/images/brands/5.webp" },
  ],
};

export const ABOUT = {
  badge: "ABOUT",
  title: "Welcome to My Space",
  image: "/images/about.jpeg",
  alt: "Portrait of Eman Tarek",
  text: "I'm Eman Tarek, a content creator and advertising model. I create professional content and genuine reviews that help people discover products, services and places.",
  button: { label: "Explore Selected Work", href: "#work" },
  stats: [
    { value: "40+", label: "Brands Partnered" },
    { value: "4+", label: "Core Niches" },
    { value: "50+", label: "Produced Videos" },
    { value: "7M+", label: "Community Reach" },
  ],
};

// icon: check | video | store | building | handshake
export const SERVICES = {
  badge: "SERVICES",
  title: "What I Do",
  text: "Focused, story-driven video and visual campaigns tailored to your product, space, or brand.",
  items: [
    { icon: "check", title: "Product & Brand Reviews", text: "Honest reviews that show the real experience." },
    { icon: "video", title: "Advertising & Promo Videos", text: "Engaging videos that put your message in focus." },
    { icon: "store", title: "Business & Store Promotions", text: "Content that introduces your business to new customers." },
    { icon: "building", title: "Real Estate Marketing", text: "Clear, attractive presentations of properties and projects." },
    { icon: "handshake", title: "Brand Partnerships", text: "Collaborations that add real value to your brand." },
  ],
};

// video: mp4 in /public/videos (or a full https URL) · cover: image · cat = filter id · title is optional
export const WORK = {
  badge: "PORTFOLIO",
  title: "Selected Work",
  allLabel: "All",
  initial: 4, // shown before "Show more" (each click shows the same number again)
  more: "Show More",
  less: "Show Less",
  filters: [
    { id: "reviews", label: "Reviews" },
    { id: "ads", label: "Ads" },
    { id: "stores", label: "Stores" },
    { id: "realestate", label: "Real Estate" },
  ],
  items: [
    { id: "w1", cat: "reviews", title: "", cover: "/videos/1.webp", video: "/videos/1.mp4" },
    { id: "w2", cat: "ads", title: "", cover: "/videos/2.webp", video: "/videos/2.mp4" },
    { id: "w3", cat: "stores", title: "", cover: "/videos/3.webp", video: "/videos/3.mp4" },
    { id: "w4", cat: "realestate", title: "", cover: "/videos/4.webp", video: "/videos/4.mp4" },
    { id: "w5", cat: "reviews", title: "", cover: "/videos/5.webp", video: "/videos/5.mp4" },
    { id: "w6", cat: "ads", title: "", cover: "/videos/6.webp", video: "/videos/6.mp4" },
    { id: "w7", cat: "stores", title: "", cover: "/videos/7.webp", video: "/videos/7.mp4" },
    { id: "w8", cat: "realestate", title: "", cover: "/videos/8.webp", video: "/videos/8.mp4" },
    { id: "w9", cat: "realestate", title: "", cover: "/videos/9.webp", video: "/videos/9.mp4" },
  ],
};

export const PROCESS = {
  badge: "PROCESS",
  title: "How We Work",
  steps: [
    { title: "Send Your Brief", text: "Share your product, location, or campaign goals." },
    { title: "Plan the Idea", text: "Align on the angle, talking points, and visual framing." },
    { title: "Shoot the Content", text: "Capture crisp, authentic video with polished lighting." },
    { title: "Publish & Promote", text: "Deliver ready-to-share content built for audience reach." },
  ],
};

export const APPROACH = {
  badge: "APPROACH",
  title: "Why Work With Me",
  items: [
    { title: "Real Reviews", text: "Honest, relatable impressions that help audiences feel confident before they buy or visit." },
    { title: "Creative Content", text: "Clean framing, natural delivery, and thoughtful storytelling tailored to your brand." },
    { title: "Trusted Promotion", text: "Consistent professionalism from initial brief to final published campaign." },
  ],
};

export const CTA = {
  badge: "CONTACT",
  title: ["Let's Create", "Something Together"],
  text: "For collaborations, advertising and business inquiries, send me a message.",
  button: "Chat on WhatsApp",
};

export const FOOTER = {};

export const DEFAULTS = { SITE, CONTACT, SOCIALS, SECTIONS, NAV, HERO, CLIENTS, ABOUT, SERVICES, WORK, PROCESS, APPROACH, CTA, FOOTER };