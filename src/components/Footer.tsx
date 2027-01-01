import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, Instagram, Facebook, Twitter, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import Logo from "./Logo";
import { WhatsappIcon } from "./icons";

const serviceLinks = [
  { label: "Roofing systems", to: "/#services" },
  { label: "Wall finishes", to: "/#services" },
  { label: "Windows & fabrication", to: "/#services" },
  { label: "Railings & balconies", to: "/#services" },
  { label: "Exterior cladding", to: "/#services" },
];

const companyLinks = [
  { label: "Projects", to: "/projects" },
  { label: "Journal", to: "/journal" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/#contact" },
];

const socials = [
  { label: "Instagram", href: "#", Icon: Instagram },
  { label: "Facebook", href: "#", Icon: Facebook },
  { label: "Twitter", href: "#", Icon: Twitter },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="container-page pb-8 pt-16 md:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-paper/60">
              Premium roofing, interior and exterior décor services for residential and commercial
              buildings across Nigeria. Elevating spaces with exceptional craftsmanship.
            </p>
            <div className="mt-7 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-paper/50 hover:text-paper"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-label text-paper/40">Services</h2>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-[14px] text-paper/70 transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-label text-paper/40">Company</h2>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-[14px] text-paper/70 transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-label text-paper/40">Contact</h2>
            <ul className="mt-5 space-y-3 text-[14px] text-paper/70">
              <li>{site.area}</li>
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-paper"
                >
                  <WhatsappIcon size={15} className="shrink-0 text-sage-light" />
                  {site.whatsapp} (WhatsApp)
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2.5 transition-colors hover:text-paper">
                  <Phone size={15} className="shrink-0 text-sage-light" aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="inline-flex items-center gap-2.5 transition-colors hover:text-paper">
                  <Mail size={15} className="shrink-0 text-sage-light" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            </ul>
            <Link
              to="/#contact"
              className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-sage-light transition-colors hover:text-paper"
            >
              Request a site visit
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-6 md:flex-row md:items-center">
          <p className="text-[12px] text-paper/45">
            © {currentYear} Frauwa Roofs &amp; Interior Decor. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-paper/45">
            <Link to="/privacy-policy" className="transition-colors hover:text-paper">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="transition-colors hover:text-paper">
              Terms of Service
            </Link>
            <span>
              designed and developed by{" "}
              <a
                href="https://willomarty.net.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-paper"
              >
                Willomarty
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
