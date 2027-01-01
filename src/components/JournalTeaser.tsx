import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { journalArticles } from "@/data/site";
import ActionLink from "./common/ActionLink";

interface JournalTeaserProps {
  heading?: string;
}

const JournalTeaser = ({ heading = "Notes from the roof and the workshop." }: JournalTeaserProps) => {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-ink/55">Field notes</p>
            <h2 className="headline mt-5 max-w-3xl text-[clamp(2rem,4.2vw,3.6rem)] text-ink">{heading}</h2>
          </div>
          <div className="hidden md:block">
            <ActionLink to="/journal" variant="ink">
              Read the journal
            </ActionLink>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
          {journalArticles.map((article) => (
            <article key={article.slug} className="group flex flex-col border-t border-ink/15 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-label text-ink/45">
                <span>{article.category}</span>
                <span>
                  {article.date} · {article.readTime}
                </span>
              </div>
              <Link
                to={`/journal/${article.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className="mt-5 block overflow-hidden rounded-[4px] bg-frauwa-100"
              >
                <img
                  src={article.image}
                  alt=""
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </Link>
              <h3 className="mt-5 text-[21px] font-normal leading-tight text-ink">
                <Link to={`/journal/${article.slug}`} className="transition-colors hover:text-sage-deep">
                  {article.title}
                </Link>
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink/60">{article.excerpt}</p>
              <Link
                to={`/journal/${article.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink"
              >
                Read note
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 md:hidden">
          <ActionLink to="/journal" variant="ink">
            Read the journal
          </ActionLink>
        </div>
      </div>
    </section>
  );
};

export default JournalTeaser;
