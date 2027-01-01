import React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

const Logo = ({ className, showTagline = true }: LogoProps) => (
  <Link
    to="/"
    aria-label="Frauwa Roofs & Interior Decor — home"
    className={cn("inline-flex items-center gap-3", className)}
  >
    <img
      src="/images/logo-mark.png"
      alt=""
      width={34}
      height={34}
      className="h-[34px] w-[34px] rounded-[7px]"
    />
    <span className="flex flex-col leading-none">
      <span className="font-display text-[16px] font-semibold uppercase leading-none tracking-[0.24em] text-paper">
        Frauwa
      </span>
      {showTagline && (
        <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.16em] text-paper/55 sm:block">
          Roofs &amp; Interior Decor
        </span>
      )}
    </span>
  </Link>
);

export default Logo;
