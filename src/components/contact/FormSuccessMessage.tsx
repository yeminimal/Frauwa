import React from "react";
import { Check } from "lucide-react";

const FormSuccessMessage = () => {
  return (
    <div className="py-10 text-center">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-frauwa-100">
        <Check className="text-sage-deep" size={26} aria-hidden="true" />
      </div>
      <h3 className="text-[22px] font-normal text-ink">Thank you</h3>
      <p className="mx-auto mt-2 max-w-sm text-[14.5px] leading-relaxed text-ink/60">
        Your message is ready. We&apos;ve opened WhatsApp so you can send it straight to the team.
      </p>
    </div>
  );
};

export default FormSuccessMessage;
