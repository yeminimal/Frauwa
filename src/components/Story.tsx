import React from "react";
import { stats, statsFootnote } from "@/data/site";

const Story = () => {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow text-ink/55">Who we are</p>
          </div>
          <div className="md:col-span-9">
            <p className="animate-reveal max-w-[22ch] text-[clamp(1.9rem,4.1vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.038em] text-ink sm:max-w-[26ch] md:max-w-[24ch]">
              We are the crew behind the roofs and rooms nobody notices — until the rain comes.
              We build them once, properly,{" "}
              <span className="text-ink/25">so they hold for decades.</span>
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink/15 pt-8 md:mt-24 md:grid-cols-4 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="animate-reveal">
              <div className="flex items-baseline gap-2">
                <span className="text-[clamp(2.6rem,5vw,4.4rem)] font-normal leading-none tracking-[-0.045em] text-ink">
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
  );
};

export default Story;
