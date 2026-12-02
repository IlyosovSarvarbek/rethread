export const site = {
  name: "RE:THREAD",
  slogan: "Give old things a new story.",
  telegram: process.env.NEXT_PUBLIC_TELEGRAM_USERNAME ?? "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL ?? "",
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL ?? "",
  location: "",
  hours: "",
  currency: "USD",
  notice: "RE:THREAD is a student business concept. Products, prices and availability are illustrative.",
};

export const navigation = [
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/transform", label: "Transform" },
  { href: "/workshops", label: "Workshops" },
  { href: "/about", label: "Our Story" },
  { href: "/my-second-story", label: "#MySecondStory" },
];
