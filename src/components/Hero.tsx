import React from "react";
import ActionLink from "./common/ActionLink";

const Hero = () => {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <img
        src="/images/hero-roof.webp"
        alt="Stone-coated roof tiles on a finished residential building in Nigeria"
        width={1408}
        height={768}
        {...{ fetchpriority: "high" }}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/25 md:to-transparent"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/50" />

      <div className="container-page relative flex flex-1 flex-col justify-between pb-10 pt-32 md:pb-14 md:pt-36">
        <div className="mt-14 md:mt-24">
          <p className="eyebrow text-sage-light">Roofing · Interiors · Façades — Nigeria</p>
          <h1 className="headline mt-7 max-w-4xl text-[clamp(2.9rem,7.2vw,6.3rem)] text-paper">
            Roofs, interiors
            <br />
            and façades,
            <br />
            <span className="text-sage-light">built to last.</span>
          </h1>
        </div>

        <div className="mt-16 grid items-end gap-10 md:mt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-md text-[16.5px] leading-relaxed text-paper/75 md:text-[17.5px]">
              Frauwa designs, fabricates and installs roofing, interior finishes and exterior
              cladding for homes and commercial buildings across Nigeria. One crew, from first
              measurement to final handover.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink to="/#services" variant="solid">
                Explore what we do
              </ActionLink>
              <ActionLink to="/projects" variant="outline">
                View projects
              </ActionLink>
            </div>
          </div>

          <div className="hidden md:col-span-4 md:col-start-9 md:block">
            <div className="rounded-[6px] border border-paper/15 bg-ink/65 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-label text-paper/55">
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sage-light" />
                  Material library
                </span>
                <span>In stock</span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-[44px] font-normal leading-none tracking-[-0.04em] text-paper">40+</span>
                <span className="font-mono text-[12px] text-sage-light">finishes</span>
              </div>
              <p className="mt-3 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.1em] text-paper/50">
                UV marble · WPC · sintered stone · aluco · 3D panels
              </p>
              <div className="mt-4 h-px w-full bg-paper/15" />
              <p className="mt-3 text-[13px] leading-relaxed text-paper/65">
                Samples brought to your site before anything is ordered.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-[7%] top-[31%] hidden w-[248px] lg:block">
        <div className="relative rounded-[6px] border border-paper/15 bg-ink/70 p-4 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="absolute -right-[74px] -top-[8px] flex h-4 w-4 items-center justify-center rounded-full border border-sage-light/70"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sage-light" />
          </span>
          <p className="font-mono text-[10.5px] uppercase tracking-label text-sage-light">01 · Roofing</p>
          <p className="mt-2 text-[16px] font-medium leading-snug text-paper">Stone-coated Gerrard roof</p>
          <p className="mt-1 text-[13px] leading-snug text-paper/60">
            Aluminum roofing, cladding and rainwater systems
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
