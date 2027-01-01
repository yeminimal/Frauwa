import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import CallToAction from "../components/CallToAction";
import ActionLink from "../components/common/ActionLink";
import { useReveal } from "@/hooks/useReveal";
import { site, stats, statsFootnote, values } from "@/data/site";

const principles = [
  {
    title: "Measurement first",
    description:
      "Nothing is ordered until a site visit has confirmed sizes, levels and fixing points. Fabrication follows the tape, not a guess.",
  },
  {
    title: "Samples on site",
    description:
      "We bring real marble, stone, WPC and roofing samples to you, so the finish is chosen in your light — not a showroom lamp.",
  },
  {
    title: "Aftercare in writing",
    description:
      "Every handover includes care notes and a direct line to the crew that did the work, long after the final invoice.",
  },
];

const About = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>About Us | Frauwa Roofs &amp; Interior Decor</title>
        <meta
          name="description"
          content="Learn more about Frauwa Roofs & Interior Decor — our story, values and commitment to premium roofing, interiors and façades across Nigeria."
        />
        <link rel="canonical" href={`${site.url}/about`} />
        <meta property="og:title" content="About Frauwa Roofs & Interior Decor" />
        <meta
          property="og:description"
          content="A Nigerian roofing and finishes contractor built on craftsmanship, premium materials and clear communication."
        />
        <meta property="og:url" content={`${site.url}/about`} />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
      </Helmet>

      <Navbar />
      <main>
        <PageHeader
          eyebrow="About Frauwa"
          meta="Roofing · Interiors · Façades"
          title={
            <>
              We build the parts people touch — and the weather hits.
            </>
          }
          description="Frauwa Roofs & Interior Decor is a Nigerian roofing and finishes contractor serving homeowners, developers and businesses nationwide."
        />

        <section className="bg-paper py-24 md:py-32">
          <div className="container-page">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-3">
                <p className="eyebrow text-ink/55">Our story</p>
              </div>
              <div className="md:col-span-9">
                <p className="animate-reveal max-w-[26ch] text-[clamp(1.8rem,3.8vw,3.3rem)] font-normal leading-[1.08] tracking-[-0.038em] text-ink">
                  Frauwa started with a simple frustration: finishes that look good on day one and
                  fail by the first rainy season.
                </p>
                <div className="mt-10 grid max-w-3xl gap-5 text-[16.5px] leading-relaxed text-ink/65">
                  <p>
                    From a single feature wall to a full exterior rebuild, we plan, fabricate and
                    install aluminum and Gerrard stone-coated roofing, wall finishes, windows,
                    railings, cladding and partition systems — one crew accountable from first
                    measurement to final handover.
                  </p>
                  <p>
                    Much of our work happens on occupied homes, offices and live commercial sites.
                    So we plan in phases, protect what is already finished, and hand back clean
                    spaces each day. You see and touch the materials before anything is ordered, and
                    the scope, timeline and cost are agreed in writing before work starts.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14.5px]">
                  <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-sage decoration-2 underline-offset-4">
                    WhatsApp {site.whatsapp}
                  </a>
                  <a href={site.emailHref} className="text-ink underline decoration-sage decoration-2 underline-offset-4">
                    {site.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-2">
              <figure className="animate-reveal">
                <div className="overflow-hidden rounded-[4px] bg-frauwa-100">
                  <img
                    src="/images/about-interior.webp"
                    alt="Living room with a sculpted 3D feature wall finished by Frauwa"
                    width={1000}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex justify-between font-mono text-[10.5px] uppercase tracking-label text-ink/45">
                  <span>Interior finishes</span>
                  <span>01 / 02</span>
                </figcaption>
              </figure>
              <figure className="animate-reveal" style={{ transitionDelay: "120ms" }}>
                <div className="overflow-hidden rounded-[4px] bg-frauwa-100">
                  <img
                    src="/images/about-site.webp"
                    alt="Stone-coated roof and new gutter on a house under renovation"
                    width={1000}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex justify-between font-mono text-[10.5px] uppercase tracking-label text-ink/45">
                  <span>Roofing &amp; renovation</span>
                  <span>02 / 02</span>
                </figcaption>
              </figure>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink/15 pt-8 md:mt-20 md:grid-cols-4 md:gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[clamp(2.4rem,4.6vw,4rem)] font-normal leading-none tracking-[-0.045em] text-ink">
                      {stat.value}
                    </span>
                    {stat.unit && <span className="font-mono text-[12px] text-sage-deep">{stat.unit}</span>}
                  </div>
                  <p className="mt-3 max-w-[20ch] text-[13.5px] leading-snug text-ink/55">{stat.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 font-mono text-[10.5px] uppercase tracking-label text-ink/40">{statsFootnote}</p>
          </div>
        </section>

        <section className="bg-ink py-24 text-paper md:py-32">
          <div className="container-page">
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <p className="eyebrow text-sage-light md:col-span-3">What defines us</p>
              <h2 className="headline text-[clamp(2.2rem,4.6vw,4rem)] text-paper md:col-span-9">
                {"Four things we won't compromise."}
              </h2>
            </div>

            <ol className="mt-14 grid gap-x-14 md:grid-cols-2">
              {values.map((value) => (
                <li key={value.number} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-paper/15 py-7">
                  <span className="pt-1.5 font-mono text-[11px] tracking-label text-sage-light">{value.number}</span>
                  <div>
                    <h3 className="text-[24px] font-normal text-paper">{value.title}</h3>
                    <p className="mt-2.5 max-w-[46ch] text-[15px] leading-relaxed text-paper/60">
                      {value.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-cream py-24 md:py-32">
          <div className="container-page grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow text-ink/55">How we work</p>
              <h2 className="headline mt-6 text-[clamp(2.1rem,4.2vw,3.6rem)] text-ink">
                One crew, one accountable point of contact.
              </h2>
              <p className="mt-6 max-w-md text-[16.5px] leading-relaxed text-ink/60">
                From the first site visit to the last snag, you deal with the people doing the work.
                That is how finishes stay consistent and timelines stay honest.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ActionLink to="/#services" variant="ink">
                  What we do
                </ActionLink>
                <Link
                  to="/projects"
                  className="inline-flex h-12 items-center rounded-full border border-ink/20 px-6 text-[14px] font-medium text-ink transition-colors hover:border-ink/60"
                >
                  View projects
                </Link>
              </div>
            </div>
            <ul className="md:col-span-7">
              {principles.map((principle, index) => (
                <li
                  key={principle.title}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-ink/15 py-6 last:border-b last:border-ink/15"
                >
                  <span className="pt-1.5 font-mono text-[11px] tracking-label text-sage-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[22px] font-normal text-ink">{principle.title}</h3>
                    <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ink/60">
                      {principle.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default About;
