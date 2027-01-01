import React from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

const items = [
  { label: "WhatsApp", value: site.whatsapp, href: site.whatsappHref },
  { label: "Call us", value: site.phone, href: site.phoneHref },
  { label: "Email", value: site.email, href: site.emailHref },
  { label: "Service area", value: site.area },
];

const ContactInfo = () => {
  return (
    <ul className="mt-10 border-t border-paper/12">
      {items.map((item) => (
        <li key={item.label} className="border-b border-paper/12 py-4">
          <p className="font-mono text-[10.5px] uppercase tracking-label text-paper/40">{item.label}</p>
          {item.href ? (
            <a
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="mt-1.5 inline-flex items-center gap-2 text-[16.5px] text-paper transition-colors hover:text-sage-light"
            >
              {item.value}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <p className="mt-1.5 text-[16.5px] text-paper/85">{item.value}</p>
          )}
        </li>
      ))}
    </ul>
  );
};

export default ContactInfo;
