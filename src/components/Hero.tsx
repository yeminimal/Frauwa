import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { WhatsappIcon } from "./icons";

const Hero = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-[650px] h-[88svh] max-h-[980px] items-end overflow-hidden bg-primary">
      <img
        src="/lovable-uploads/1292275b-3430-4613-80bf-05939fca7ff5.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-primary/60" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-primary/20" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-12 pt-36 md:px-12 md:pb-16 lg:px-16">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/75">Architecture · Materials · Interiors</p>
        <h1 className="max-w-5xl text-balance font-display text-5xl font-medium leading-[1.02] tracking-tightest text-primary-foreground md:text-7xl lg:text-8xl">
          A more considered <em className="font-normal">home.</em>
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/85 md:text-lg">
          Thoughtful roofing and interiors, shaped around the way you live and built to last in the Nigerian climate.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            className="rounded-sm bg-background px-6 py-6 text-primary hover:bg-background/90"
            onClick={() => scrollTo("contact")}
          >
            <WhatsappIcon className="mr-2 h-5 w-5" />
            Talk to our team
          </Button>
          <Button
            variant="outline"
            className="rounded-sm border-primary-foreground/60 bg-transparent px-6 py-6 text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            onClick={() => scrollTo("roofing")}
          >
            Explore our work <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
        <p className="mt-10 text-xs uppercase tracking-[0.14em] text-white/65">Residential and commercial · Across Nigeria</p>
      </div>
    </section>
  );
};

export default Hero;
