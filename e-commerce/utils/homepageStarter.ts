import { HOME_SECTIONS, type HomeContent, type HomeSlide } from "@/types/homepageContent";

const collectionDefaults = [
  {
    id: "phones", category: "Phone", eyebrow: "SMARTPHONES",
    title: ["Flagship phones", "for every", "day"],
    description: ["Fast cameras, crisp displays, and all-day battery", "Unlocked and ready to ship"],
    cta: "Explore phones", caption: "",
    main: { src: "/home/banner-samsung-galaxy-a55-black.png", alt: "Samsung Galaxy A55 smartphone" },
    companion: { src: "/home/banner-iphone14-white.png", alt: "White iPhone 14 smartphone" },
    surface: "#f6f0f2", glow: "#ece0e5", ring: "#d9b3c3", halo: "#e9c8d333",
  },
  {
    id: "laptops", category: "Laptop", eyebrow: "LAPTOPS",
    title: ["Thin and light", "built for", "work"],
    description: ["MacBook Air, Vivobook, and everyday ultrabooks", "Compare specs and find your match"],
    cta: "Explore laptops", caption: "",
    main: { src: "/home/banner-macbook-air-silver.png", alt: "Silver MacBook Air laptop" },
    companion: { src: "/home/banner-asus-vivobook15-silver.png", alt: "Silver ASUS Vivobook laptop" },
    surface: "#f0f4fa", glow: "#dfe8f6", ring: "#b0bfdc", halo: "#cbd7ee33",
  },
  {
    id: "audio", category: "Headphone", eyebrow: "AUDIO",
    title: ["Clear sound", "without", "distractions"],
    description: ["Active noise cancelling headphones from Sony and Bose", "Comfortable for travel and desk work"],
    cta: "Explore headphones", caption: "",
    main: { src: "/products/sony-wh1000xm5-black.webp", alt: "Sony WH-1000XM5 wireless headphones" },
    companion: { src: "/home/banner-bose-quietcomfort-black.png", alt: "Bose QuietComfort wireless headphones" },
    surface: "#f3f1f8", glow: "#e7e0f3", ring: "#c7b4db", halo: "#d9c7eb33",
  },
  {
    id: "watches", category: "Watch", eyebrow: "WEARABLES",
    title: ["Smartwatches", "for fitness", "and daily life"],
    description: ["Track workouts, notifications, and sleep at a glance", "Compatible with iOS and Android"],
    cta: "Explore watches", caption: "",
    main: { src: "/home/banner-samsung-watch6-silver.png", alt: "Silver Samsung Galaxy Watch6" },
    companion: { src: "/home/banner-apple-watch-se-black.png", alt: "Black Apple Watch SE" },
    surface: "#f7f4ee", glow: "#efe6d6", ring: "#d5c29c", halo: "#e8d8b833",
  },
  {
    id: "workspace", category: "Desktop", eyebrow: "DESKTOPS",
    title: ["Clean power", "for your", "desk setup"],
    description: ["All-in-one desktops and precision wireless accessories", "Everything you need for a focused workspace"],
    cta: "Explore desktops", caption: "",
    main: { src: "/home/banner-imac24-silver.png", alt: "Silver Apple iMac desktop computer" },
    companion: { src: "/home/accessories-mouse.png", alt: "Graphite wireless computer mouse" },
    surface: "#eff5f4", glow: "#dcedea", ring: "#a8cec3", halo: "#beded333",
  },
] as const;

export function starterHomeContent(): HomeContent {
  const intro: HomeSlide = {
    id: "intro", enabled: true, startsAt: null, endsAt: null, art: "intro",
    eyebrow: "FEATURED COLLECTION", title: ["Upgrade your", "daily", "setup"],
    description: ["Phones, laptops, and accessories", "ready to ship today"],
    cta: "Explore products", caption: "", target: { kind: "CATALOG", value: "" },
    main: { src: "/home/banner-macbook-air-silver.png", alt: "Silver MacBook Air" },
    companion: { src: "/home/banner-iphone14-white.png", alt: "White iPhone 14" },
    surface: "#f1f7f6", glow: "#dfefec", ring: "#aacfc7", halo: "#cde7df33",
  };
  return {
    slides: [intro, ...collectionDefaults.map(({ category, ...row }) => ({
      ...row, title: [...row.title] as HomeSlide["title"], description: [...row.description] as HomeSlide["description"],
      enabled: true, startsAt: null, endsAt: null, art: row.id,
      target: { kind: "CATEGORY" as const, value: category },
    }))],
    heroTiles: [
      { id: "audio-tile", enabled: true, eyebrow: "HEADPHONES", title: "Wireless\nAudio", cta: "Shop audio", image: { src: "/products/sony-wh1000xm5-black.webp", alt: "Sony wireless over-ear headphones" }, target: { kind: "CATEGORY", value: "Headphone" }, tone: "audio" },
      { id: "laptop-tile", enabled: true, eyebrow: "LAPTOPS", title: "Work &\nStudy", cta: "Shop laptops", image: { src: "/products/asus-vivobook15-silver.webp", alt: "ASUS everyday laptop" }, target: { kind: "CATEGORY", value: "Laptop" }, tone: "laptop" },
    ],
    collections: [
      { id: "laptop-collection", enabled: true, eyebrow: "LAPTOPS", title: "Slim everyday\nlaptops", cta: "Find your laptop", image: { src: "/products/macbook-air-silver.webp", alt: "MacBook Air laptop collection" }, target: { kind: "CATEGORY", value: "Laptop" }, tone: "audio" },
      { id: "accessories-collection", enabled: true, eyebrow: "ACCESSORIES", title: "Complete your\ndesk setup", cta: "Explore accessories", image: { src: "/home/accessories-mouse.png", alt: "Wireless mouse for your desk setup" }, target: { kind: "CATEGORY", value: "Accessories" }, tone: "neutral" },
    ],
    featuredProductIds: [], sections: HOME_SECTIONS.map(id => ({ id, enabled: true })), categoryMedia: [], brandMedia: [],
  };
}
