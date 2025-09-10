'use client'
import Hero from "./_components/Hero";
import Features from "./_components/Features";
import PortfolioHighlights from "./_components/works";
import Testimonials from "./_components/Rate";
import Callus from "./_components/Callus";
import useScrollReveal from "./hooks/useScrollReveal";

export default function LandingPage() {
  const components = [Hero, Features, PortfolioHighlights, Testimonials, Callus];
  const wrapComponents = useScrollReveal(components.length);

  return <div className=" text-gray-800">{wrapComponents(components)}</div>;
}
