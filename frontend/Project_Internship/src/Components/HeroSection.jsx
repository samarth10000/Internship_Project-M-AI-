import React from "react";
import videoBg from "../assets/ReactInternship-Backgroundvideo.mp4";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden pt-28 px-6 md:px-10">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src={videoBg} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto py-20 lg:py-28 text-center">
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-yellow-100 text-yellow-800 text-sm font-medium shadow-sm">
            Artificial intelligence solutions
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-semibold leading-tight text-white max-w-[1200px] mx-auto">
          Effortlessly build advanced websites
          <br className="hidden md:block" />
          with AI-driven solutions
        </h1>

        <div className="mt-6 space-y-4 max-w-3xl mx-auto text-white/90">
          <p className="text-base md:text-lg">
            Effortlessly build advanced websites with AI-driven solutions that
            streamline every step of the development process. From intelligent
            design suggestions to automated.
          </p>
        </div>

        <div className="mt-10 flex justify-center gap-6">
          {/* UPDATED GET STARTED BUTTON */}
          <button
            onClick={() => navigate("/Signuppage")}
            className="px-10 py-4 rounded-full bg-white text-black font-medium hover:bg-black hover:text-white transition-colors duration-200"
          >
            Get started
          </button>

          {/* Free Trial Button */}
          <a
            className="px-8 py-3 rounded-full border border-white/40 text-white bg-transparent hover:bg-white/10 transition-colors duration-200"
            href="#trial"
          >
            Free trial
          </a>
        </div>
      </div>
    </section>
  );
}
