import Hero from "../components/Hero";
import { site } from "../siteConfig";

export default function Home() {
  return <Hero {...site.hero} />;
}