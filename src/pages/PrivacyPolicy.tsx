import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import { site } from "@/data/site";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>Privacy Policy | Frauwa Roofs &amp; Interior Decor</title>
        <meta
          name="description"
          content="Frauwa Roofs & Interior Decor privacy policy - how we handle your data and protect your privacy."
        />
        <link rel="canonical" href={`${site.url}/privacy-policy`} />
        <meta property="og:url" content={`${site.url}/privacy-policy`} />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
      </Helmet>

      <Navbar />
      <main>
        <PageHeader
          eyebrow="Legal"
          meta="Frauwa Roofs & Interior Decor"
          title="Privacy Policy"
          description="How we collect, use and protect the information you share with us."
        />

        <section className="bg-paper py-16 md:py-24">
          <div className="container-page">
            <div className="prose-editorial mx-auto max-w-3xl">
              <section>
                <h2 className="!mt-0">Introduction</h2>
                <p>
                  At Frauwa Roofs &amp; Interior Decor, we are committed to protecting your privacy
                  and ensuring the security of your personal information. This Privacy Policy
                  explains how we collect, use, disclose, and safeguard your information when you
                  visit our website or use our services. Please read this policy carefully to
                  understand our practices regarding your personal data.
                </p>
              </section>

              <section>
                <h2>Information We Collect</h2>
                <p>
                  We may collect personal information that you voluntarily provide to us when you:
                </p>
                <ul>
                  <li>Contact us through our website</li>
                  <li>Request a quote for our services</li>
                  <li>Engage us for roofing or interior decor services</li>
                  <li>Fill a contact form</li>
                  <li>Subscribe to our newsletter</li>
                </ul>
                <p>
                  This information may include your name, email address, phone number, address,
                  payment information, and any other details you choose to provide.
                </p>
              </section>

              <section>
                <h2>How We Use Your Information</h2>
                <p>We use the information we collect for various purposes, including to:</p>
                <ul>
                  <li>Provide, maintain, and improve our services</li>
                  <li>Process transactions and send related information</li>
                  <li>Respond to your inquiries and fulfill your requests</li>
                  <li>Send administrative information, such as project updates</li>
                  <li>Send marketing communications, if you have opted in to receive them</li>
                  <li>Personalize your experience on our website</li>
                  <li>Monitor and analyze usage patterns and trends</li>
                </ul>
              </section>

              <section>
                <h2>Contact Us</h2>
                <p>
                  If you have questions about this policy or how your data is handled, contact us at{" "}
                  <a href={site.emailHref}>{site.email}</a> or on WhatsApp at{" "}
                  <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">
                    {site.whatsapp}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
