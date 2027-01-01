import React from "react";
import { site } from "@/data/site";
import ActionLink from "./common/ActionLink";

const CallToAction = () => {
  return (
    <section className="border-t border-paper/10 bg-ink py-20 text-paper md:py-24">
      <div className="container-page grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="eyebrow text-sage-light">Start a project</p>
          <h2 className="headline mt-6 text-[clamp(2.2rem,4.6vw,3.8rem)] text-paper">
            {"Let's get your building weather-ready."}
          </h2>
        </div>
        <div className="md:col-span-5">
          <p className="text-[16px] leading-relaxed text-paper/65">
            Tell us the building, the finish and when it needs to be ready. We&apos;ll reply within
            one working day.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ActionLink to="/#contact" variant="solid">
              Talk to an engineer
            </ActionLink>
            <ActionLink to={site.whatsappHref} variant="outline">
              WhatsApp us
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
