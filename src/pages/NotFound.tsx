import React from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ActionLink from "../components/common/ActionLink";

const NotFound = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-ink text-paper">
      <Navbar />
      <main className="flex flex-1 items-center pb-16 pt-36">
        <div className="container-page">
          <p className="eyebrow text-sage-light">Error 404</p>
          <p className="mt-8 font-mono text-[12px] uppercase tracking-label text-paper/40">
            {location.pathname}
          </p>
          <h1 className="headline mt-4 max-w-3xl text-[clamp(2.6rem,7vw,5.6rem)] text-paper">
            This page isn&apos;t on the plans.
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-paper/65">
            The page you were looking for has moved or never existed. Head back to the home page or
            take a look at our projects.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ActionLink to="/" variant="solid">
              Back to home
            </ActionLink>
            <ActionLink to="/projects" variant="outline">
              View projects
            </ActionLink>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
