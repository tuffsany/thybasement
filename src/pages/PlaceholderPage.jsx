import Hero from "../components/Hero";
import { site } from "../siteConfig";

export default function PlaceholderPage({ title }) {
  return <Hero title="Under construction..." subtitle={"Come back later."} image={site.hero.image} />;
}