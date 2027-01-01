import React from "react";
import { marqueeItems } from "@/data/site";

const Marquee = () => {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section aria-label="What we install" className="marquee overflow-hidden border-b border-ink/10 bg-paper py-5">
      <div className="marquee-track">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            aria-hidden={index >= marqueeItems.length ? "true" : undefined}
            className="flex shrink-0 items-center text-[18px] font-normal tracking-[-0.02em] text-ink/85 md:text-[22px]"
          >
            {item}
            <span aria-hidden="true" className="mx-6 inline-block h-1.5 w-1.5 rounded-full bg-sage md:mx-8" />
          </span>
        ))}
      </div>
    </section>
  );
};

export default Marquee;
