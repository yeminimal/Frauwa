import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ContactFormData } from "@/hooks/useContactForm";

interface ContactFormFieldsProps {
  formData: ContactFormData;
  isSubmitting: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSelectChange: (value: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
}

const fieldClass =
  "h-11 rounded-lg border-ink/15 bg-white px-3.5 text-[15px] text-ink placeholder:text-ink/35 focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-0";

const labelClass = "mb-2 block text-[12.5px] font-medium text-ink/70";

const ContactFormFields = ({
  formData,
  isSubmitting,
  handleChange,
  handleSelectChange,
  handleSubmit,
}: ContactFormFieldsProps) => {
  useEffect(() => {
    const handleSelectOpen = () => {
      document.body.classList.add("dropdown-open");
    };

    const handleSelectClose = () => {
      document.body.classList.remove("dropdown-open");
    };

    document.addEventListener("selectOpen", handleSelectOpen);
    document.addEventListener("selectClose", handleSelectClose);

    return () => {
      document.removeEventListener("selectOpen", handleSelectOpen);
      document.removeEventListener("selectClose", handleSelectClose);
      document.body.classList.remove("dropdown-open");
    };
  }, []);

  return (
    <form id="contactForm" onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className={labelClass}>
          Full name
        </label>
        <Input
          id="name"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
          className={fieldClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone number
          </label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            required
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className={labelClass}>
          Service interested in
        </label>
        <Select
          value={formData.service}
          onValueChange={handleSelectChange}
          onOpenChange={(open) => {
            document.dispatchEvent(new CustomEvent(open ? "selectOpen" : "selectClose"));
          }}
        >
          <SelectTrigger id="service" className="h-11 w-full rounded-lg border-ink/15 bg-white text-[15px] text-ink">
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent
            className="radix-select-content"
            position="popper"
            sideOffset={5}
            align="start"
            avoidCollisions={false}
          >
            <SelectItem value="aluminum_roofing">Aluminum Roofing</SelectItem>
            <SelectItem value="gerrard_roofing">Gerrard Roofing</SelectItem>
            <SelectItem value="roof_cladding">Roof Cladding</SelectItem>
            <SelectItem value="rainwater_collectors">Rainwater Collectors</SelectItem>
            <SelectItem value="uv_marble">UV Marble Sheets</SelectItem>
            <SelectItem value="wpc_sheets">WPC Sheets</SelectItem>
            <SelectItem value="sintered_stones">Sintered Stones</SelectItem>
            <SelectItem value="aluco_panels">Aluco Panels</SelectItem>
            <SelectItem value="3d_wall_panels">3D Wall Panels</SelectItem>
            <SelectItem value="office_design">Office Space Design &amp; Partitioning</SelectItem>
            <SelectItem value="window_fabrication">Window Fabrication</SelectItem>
            <SelectItem value="window_installation">Window Installation</SelectItem>
            <SelectItem value="wall_cutting">Wall Cutting</SelectItem>
            <SelectItem value="stainless_railings">Stainless Steel Railings</SelectItem>
            <SelectItem value="balcony_design">Balcony Design</SelectItem>
            <SelectItem value="exterior_cladding">Exterior Wall Claddings</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Your message
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your project — the building, the finish, the timeline"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          required
          className="min-h-[120px] rounded-lg border-ink/15 bg-white px-3.5 py-3 text-[15px] text-ink placeholder:text-ink/35 focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-0"
        />
      </div>

      <Button
        type="submit"
        className="h-12 w-full rounded-full bg-ink text-[14px] font-medium text-paper hover:bg-ink-soft"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send message"}
      </Button>
      <p className="text-center text-[12px] text-ink/45">
        We&apos;ll open WhatsApp with your message ready to send.
      </p>
    </form>
  );
};

export default ContactFormFields;
