import React from "react";
import { useContactForm } from "@/hooks/useContactForm";
import FormSuccessMessage from "./FormSuccessMessage";
import ContactFormFields from "./ContactFormFields";
import { handleFormSubmit } from "@/utils/formSubmission";
import "./contact-form.css";

const ContactForm = () => {
  const {
    formData,
    isSubmitting,
    isSubmitted,
    setIsSubmitting,
    setIsSubmitted,
    resetForm,
    updateField,
  } = useContactForm();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updateField(name, value);
  };

  const handleSelectChange = (value: string) => {
    updateField("service", value);
  };

  const onSubmit = (e: React.FormEvent) => {
    handleFormSubmit(e, formData, setIsSubmitting, setIsSubmitted, resetForm);
  };

  return (
    <div className="form-container rounded-[6px] bg-paper p-6 text-ink md:p-9">
      <div className="mb-7 flex items-start justify-between gap-6 border-b border-ink/10 pb-5">
        <div>
          <h3 className="text-[22px] font-normal leading-tight text-ink">Request a site visit</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-ink/55">
            Share a few details and we&apos;ll continue the conversation on WhatsApp.
          </p>
        </div>
        <span className="hidden shrink-0 font-mono text-[10.5px] uppercase tracking-label text-ink/40 sm:block">
          Replies in 1 day
        </span>
      </div>
      {isSubmitted ? (
        <FormSuccessMessage />
      ) : (
        <ContactFormFields
          formData={formData}
          isSubmitting={isSubmitting}
          handleChange={handleChange}
          handleSelectChange={handleSelectChange}
          handleSubmit={onSubmit}
        />
      )}
    </div>
  );
};

export default ContactForm;
