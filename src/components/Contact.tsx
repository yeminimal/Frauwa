import React from "react";
import ContactInfo from "./contact/ContactInfo";
import ContactForm from "./contact/ContactForm";

const Contact = () => {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-paper md:py-32">
      <img
        src="/images/contact-bg.webp"
        alt=""
        width={1024}
        height={720}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/93 to-ink/75" />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-sage-light">Get in touch</p>
            <h2 className="headline mt-6 text-[clamp(2.2rem,4.6vw,4rem)] text-paper">
              {"Tell us what you're building."}
            </h2>
            <p className="mt-6 max-w-md text-[16.5px] leading-relaxed text-paper/65">
              Tell us the building, the finish and when it needs to be ready. An engineer will
              reply within one working day.
            </p>
            <ContactInfo />
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
