import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import CallToAction from "../components/CallToAction";
import { useReveal } from "@/hooks/useReveal";
import { journalArticles, site } from "@/data/site";

const Journal = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>Journal | Frauwa Roofs &amp; Interior Decor</title>
        <meta
          name="description"
          content="Field notes from Frauwa on roofing, interior finishes and renovations in Nigeria — what to check, what to choose and how good finishes are built to last."
        />
        <link rel="canonical" href={`${site.url}/journal`} />
        <meta property="og:title" content="Journal | Frauwa Roofs & Interior Decor" />
        <meta
          property="og:description"
          content="Practical notes from the roof and the workshop."
        />
        <meta property="og:url" content={`${site.url}/journal`} />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
      </Helmet>

      <Navbar />
      <main>
        <PageHeader
          eyebrow="Field notes"
          meta={`${journalArticles.length} notes`}
          title="The Frauwa journal."
          description="Practical notes from the roof and the workshop — what to check, what to choose and how good finishes are built to last."
        />

        <section className="bg-paper py-16 md:py-24">
          <div className="container-page">
            <div className="border-t border-ink/15">
              {journalArticles.map((article) => (
                <article
                  key={article.slug}
                  className="animate-reveal grid gap-6 border-b border-ink/15 py-10 md:grid-cols-12 md:gap-10 md:py-12"
                >
                  <Link
                    to={`/journal/${article.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="block overflow-hidden rounded-[4px] bg-frauwa-100 md:col-span-4"
                  >
                    <img
                      src={article.image}
                      alt=""
                      width={900}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-col md:col-span-8 md:justify-center">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] uppercase tracking-label text-ink/45">
                      <span className="text-sage-deep">{article.category}</span>
                      <span>{article.date}</span>
                      <span>{article.readTime} read</span>
                    </div>
                    <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.5rem)] font-normal leading-[1.08] tracking-[-0.035em] text-ink">
                      <Link to={`/journal/${article.slug}`} className="transition-colors hover:text-sage-deep">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink/60">{article.excerpt}</p>
                    <Link
                      to={`/journal/${article.slug}`}
                      className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink"
                    >
                      Read note
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default Journal;
