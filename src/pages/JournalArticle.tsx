import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import CallToAction from "../components/CallToAction";
import { journalArticles, site } from "@/data/site";

const JournalArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = journalArticles.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center text-paper">
        <p className="eyebrow text-sage-light">Field notes</p>
        <h1 className="headline mt-5 text-[clamp(2rem,5vw,3.6rem)]">That note is not on file.</h1>
        <Link
          to="/journal"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 text-[14px] font-medium text-ink"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          All field notes
        </Link>
      </div>
    );
  }

  const otherArticles = journalArticles.filter((item) => item.slug !== article.slug);
  const pageUrl = `${site.url}/journal/${article.slug}`;

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>{article.title} | Frauwa Journal</title>
        <meta name="description" content={article.excerpt} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site.url}${article.ogImage}`} />
        <meta property="article:published_time" content={article.dateISO} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.excerpt} />
        <meta name="twitter:image" content={`${site.url}${article.ogImage}`} />
      </Helmet>

      <Navbar />
      <main>
        <PageHeader
          eyebrow={`${article.category} · Field notes`}
          meta={`${article.date} · ${article.readTime} read`}
          title={article.title}
        />

        <article className="bg-paper py-16 md:py-20">
          <div className="container-page">
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-label text-ink/50 transition-colors hover:text-ink"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              All field notes
            </Link>

            <div className="mt-8 overflow-hidden rounded-[4px] bg-frauwa-100">
              <img
                src={article.image}
                alt={article.imageAlt}
                width={900}
                height={600}
                {...{ fetchpriority: "high" }}
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="prose-editorial mx-auto mt-12 max-w-3xl md:mt-16">
              <p className="text-[20px] leading-[1.55] text-ink/85 md:text-[22px]">{article.excerpt}</p>
              {article.body.map((section, index) => (
                <section key={index}>
                  {section.heading && <h2>{section.heading}</h2>}
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>

            <aside className="mx-auto mt-16 max-w-3xl border-t border-ink/15 pt-8">
              <p className="eyebrow text-ink/55">Keep reading</p>
              <ul className="mt-5">
                {otherArticles.map((item) => (
                  <li key={item.slug} className="border-b border-ink/10">
                    <Link
                      to={`/journal/${item.slug}`}
                      className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"
                    >
                      <span className="text-[19px] leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-sage-deep">
                        {item.title}
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-label text-ink/45">
                        {item.date} · {item.readTime}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </article>

        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default JournalArticle;
