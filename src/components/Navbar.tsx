import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, site } from "@/data/site";
import Logo from "./Logo";
import ActionLink from "./common/ActionLink";
import { WhatsappIcon } from "./icons";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isMenuOpen]);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isMenuOpen
          ? "border-b border-paper/10 bg-ink"
          : isScrolled
            ? "border-b border-paper/10 bg-ink/90 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-ink/70 via-ink/25 to-transparent"
      )}
    >
      <div className="container-page flex h-[76px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[14px] font-normal text-paper/80 transition-colors hover:text-paper"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ActionLink to="/#contact" variant="solid">
            Talk to an engineer
          </ActionLink>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:bg-paper/10 lg:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

    </header>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[76px] z-40 flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-8 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-paper/10 py-5 text-[32px] font-normal tracking-[-0.03em] text-paper"
              >
                {link.label}
                <span className="font-mono text-[11px] tracking-label text-paper/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <ActionLink to="/#contact" variant="solid" className="w-full justify-between" onClick={() => setIsMenuOpen(false)}>
              Talk to an engineer
            </ActionLink>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-paper/30 text-[14px] font-medium text-paper"
            >
              <WhatsappIcon size={16} />
              WhatsApp {site.whatsapp}
            </a>
          </div>

          <p className="mt-auto pt-10 font-mono text-[11px] uppercase tracking-label text-paper/40">
            {site.area}
          </p>
        </div>
      )}
    </>
  );
};

export default Navbar;
