import React from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  meta?: string;
  children?: React.ReactNode;
}

const PageHeader = ({ eyebrow, title, description, meta, children }: PageHeaderProps) => (
  <section className="relative overflow-hidden bg-ink pb-16 pt-36 text-paper md:pb-24 md:pt-44">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.07]"
      style={{
        backgroundImage:
          "linear-gradient(to right, #F4F7F2 1px, transparent 1px), linear-gradient(to bottom, #F4F7F2 1px, transparent 1px)",
        backgroundSize: "88px 88px",
      }}
    />
    <div className="container-page relative">
      <div className="flex items-center justify-between gap-6">
        <p className="eyebrow text-sage-light">{eyebrow}</p>
        {meta && (
          <p className="hidden font-mono text-[11px] uppercase tracking-label text-paper/40 sm:block">{meta}</p>
        )}
      </div>
      <h1 className="headline mt-7 max-w-5xl text-[clamp(2.4rem,6.4vw,5.4rem)] text-paper">{title}</h1>
      {description && (
        <p className="mt-7 max-w-2xl text-[17px] leading-relaxed text-paper/65 md:text-[19px]">{description}</p>
      )}
      {children}
    </div>
  </section>
);

export default PageHeader;
