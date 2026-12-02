import LandingMotion from "@/components/animations/landing-motion";
import {
  CampaignPreview, Collection, Community, Forgotten, Hero, Offerings,
  Personalization, Process, Transformation, WorkshopPreview,
} from "@/components/landing/sections";
import "@/components/landing/landing.css";
import "@/components/shop/cards.css";

export default function Home() {
  return (
    <LandingMotion>
      <Hero />
      <Forgotten />
      <Transformation />
      <Offerings />
      <Collection />
      <Personalization />
      <Process />
      <WorkshopPreview />
      <CampaignPreview />
      <Community />
    </LandingMotion>
  );
}
