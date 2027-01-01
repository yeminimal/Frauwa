import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "ink";

interface ActionLinkProps {
  to: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  arrow?: boolean;
}

const styles: Record<Variant, { base: string; arrow: string }> = {
  solid: {
    base: "bg-paper text-ink hover:bg-white",
    arrow: "group-hover:rotate-45",
  },
  outline: {
    base: "border border-paper/35 text-paper hover:border-paper/80 hover:bg-paper/10",
    arrow: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  },
  ink: {
    base: "bg-ink text-paper hover:bg-ink-soft",
    arrow: "group-hover:rotate-45",
  },
};

const ActionLink = ({ to, children, variant = "solid", className, onClick, arrow = true }: ActionLinkProps) => {
  const s = styles[variant];
  const classes = cn(
    "group inline-flex h-12 items-center justify-center gap-2.5 rounded-full pl-6 pr-5 text-[14px] font-medium leading-none transition-colors duration-200",
    s.base,
    className
  );
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={cn("flex items-center justify-center transition-transform duration-300", s.arrow)}>
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </span>
      )}
    </>
  );

  const isExternal = /^(https?:|mailto:|tel:)/.test(to);
  if (isExternal) {
    return (
      <a
        href={to}
        className={classes}
        onClick={onClick}
        target={to.startsWith("http") ? "_blank" : undefined}
        rel={to.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={to} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
};

export default ActionLink;
