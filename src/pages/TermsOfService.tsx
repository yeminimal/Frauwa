import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import { site } from "@/data/site";

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>Terms of Service | Frauwa Roofs &amp; Interior Decor</title>
        <meta
          name="description"
          content="Frauwa Roofs & Interior Decor terms of service - the conditions that govern your use of our services."
        />
        <link rel="canonical" href={`${site.url}/terms-of-service`} />
        <meta property="og:url" content={`${site.url}/terms-of-service`} />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
      </Helmet>

      <Navbar />
      <main>
        <PageHeader
          eyebrow="Legal"
          meta="Frauwa Roofs & Interior Decor"
          title="Terms of Service"
          description="The conditions that govern your use of our website and services."
        />

        <section className="bg-paper py-16 md:py-24">
          <div className="container-page">
            <div className="prose-editorial mx-auto max-w-3xl">
              <section>
                <h2 className="!mt-0">Introduction</h2>
                <p>
                  Welcome to Frauwa Roofs &amp; Interior Decor. These Terms of Service govern your
                  use of our website and services. By accessing our website or using our services,
                  you agree to comply with and be bound by these terms. If you do not agree with
                  these terms, please do not use our website or services.
                </p>
              </section>

              <section>
                <h2>Services</h2>
                <p>
                  Frauwa Roofs &amp; Interior Decor provides premium roofing and interior decor
                  solutions across West Africa. Our services include aluminum roofing, Gerrard
                  roofing, UV marble sheets, custom interior designs, and more. The specific
                  services to be provided will be agreed upon between you and Frauwa Roofs &amp;
                  Interior Decor during our consultation process.
                </p>
              </section>

              <section>
                <h2>Booking and Scheduling</h2>
                <p>
                  You may request our services through our website, by phone, or email. All bookings
                  are subject to availability and confirmation by Frauwa Roofs &amp; Interior Decor.
                  We will make reasonable efforts to accommodate your requested date and time, but
                  we cannot guarantee availability for all requests. Once your booking is confirmed,
                  you will receive a confirmation email or message with the details of your
                  scheduled service.
                </p>
              </section>

              <section>
                <h2>Pricing and Payment</h2>
                <p>
                  The prices for our services are as indicated on our website or as quoted to you
                  directly. Prices may vary based on the size of the project, the materials
                  required, and other factors. Payment is required to confirm your booking, unless
                  otherwise agreed upon. We accept various payment methods, including bank
                  transfers, mobile payment apps, and cash. All prices are inclusive of applicable
                  taxes.
                </p>
              </section>

              <section>
                <h2>Contact Us</h2>
                <p>
                  Questions about these terms can be sent to{" "}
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

export default TermsOfService;
