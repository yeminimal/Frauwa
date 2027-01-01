import React from "react";
import { processReadout, processStages } from "@/data/site";

const Process = () => {
  return (
    <section id="process" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-paper md:py-32">
      <img
        src="/images/process-bg.webp"
        alt=""
        width={1280}
        height={823}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink via-ink/75 to-ink" />

      <div className="container-page relative">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <p className="eyebrow text-sage-light md:col-span-3">How we work</p>
          <h2 className="headline text-[clamp(2.2rem,4.6vw,4rem)] text-paper md:col-span-9">
            From first site visit to handover in five stages.
          </h2>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-y border-paper/15 py-5">
          {processReadout.map((item) => (
            <div key={item.label} className="flex items-baseline gap-3">
              <span className="font-mono text-[10.5px] uppercase tracking-label text-paper/45">{item.label}</span>
              <span className="text-[22px] leading-none tracking-[-0.03em] text-paper">
                {item.value}
                {item.unit && <span className="ml-1.5 font-mono text-[11px] text-sage-light">{item.unit}</span>}
              </span>
              <span className="text-[12.5px] text-paper/45">{item.note}</span>
            </div>
          ))}
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {processStages.map((stage, index) => (
            <li
              key={stage.number}
              className="animate-reveal border-t border-paper/20 pt-5"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <span className="font-mono text-[11px] tracking-label text-sage-light">{stage.number}</span>
              <h3 className="mt-4 text-[20px] font-normal leading-tight text-paper">{stage.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-paper/60">{stage.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
