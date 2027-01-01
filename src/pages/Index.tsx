import React from "react";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Story from "../components/Story";
import Disciplines from "../components/Disciplines";
import Process from "../components/Process";
import Sectors from "../components/Sectors";
import FeaturedWork from "../components/FeaturedWork";
import JournalTeaser from "../components/JournalTeaser";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { useReveal } from "@/hooks/useReveal";
import { site } from "@/data/site";

const Index = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>Frauwa Roofs & Interior Decor | Roofing, Interiors &amp; Façades in Nigeria</title>
        <meta
          name="description"
          content="Frauwa designs, fabricates and installs roofing, interior finishes and exterior cladding for homes and commercial buildings across Nigeria."
        />
        <link rel="canonical" href={`${site.url}/`} />
        <link rel="preload" as="image" href="/images/hero-roof.webp" type="image/webp" />
        <meta property="og:title" content="Frauwa Roofs & Interior Decor | Roofing, Interiors & Façades" />
        <meta property="og:description" content={site.description} />
        <meta property="og:url" content={`${site.url}/`} />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
      </Helmet>

      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Disciplines />
        <Process />
        <Sectors />
        <FeaturedWork />
        <JournalTeaser />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
