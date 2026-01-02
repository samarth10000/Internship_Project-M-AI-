import React from "react";
import bgImage from "../assets/about-bg-features.png";
import avtar1 from "../assets/avatar-1.png";
import avtar2 from "../assets/avatar-2.png";
import avtar3 from "../assets/avatar-3.png";
import avtar4 from "../assets/avatar-4.png";
import avtar5 from "../assets/avatar-5.png";

const Features = () => {
  return (
    <section className="relative pt-25 lg:pt-40 xl:lg:pt-40 pb-14 md:pb-16 lg:pb-22 bg-position-[100px] bg-background-3 dark:bg-dark-background-6 max-sm:pt-10 max-sm:pb-10 overflow-hidden font-sans">
      <div className="main-container max-w-7xl mx-auto px-6 md:px-10 flex flex-col gap-[70px]">
        {/* ---------- Heading Section ---------- */}
        <div className="flex flex-col items-center text-center gap-y-4">
          <h2
            className="max-w-full lg:max-w-[90%] mx-auto max-sm:max-w-[320px] text-[40px] lg:text-7xl leading-snug font-medium"
            style={{
              opacity: 1,
              filter: "blur(0px)",
              translate: "none",
              scale: "none",
              transform: "translate(0px, 0px)",
            }}
          >
            Create a flawless website down to the last pixel
          </h2>

          <p className="max-w-[850px] mx-auto max-sm:max-w-[300px] text-[16px] text-[oklch(25%_0.02_270)] leading-relaxed">
            Creating a flawless website down to the last pixel means crafting a
            digital experience with exceptional attention to detail.
          </p>
        </div>

        {/* ---------- Feature Card ---------- */}
        <div className="w-full">
          <div
            className="relative z-10"
            style={{
              opacity: 1,
              filter: "blur(0px)",
              translate: "none",
              rotate: "none",
              scale: "none",
              transform: "translate(0px, 0px)",
            }}
          >
            {/* Background Image */}
            <div className="absolute inset-0 -z-10 rounded-[20px] overflow-hidden">
              <img
                src={bgImage}
                alt="Background Feature"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content Layout */}
            <div className="max-sm:py-8 py-14 px-6 max-sm:px-5 md:px-11 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-10 items-center">
              {/* Left Content */}
              <div className="max-w-[480px] about-content">
                <h5 className="text-white mb-8 text-[26px] font-semibold leading-snug max-sm:text-[18px]">
                  Develop a fully functional website that includes engaging
                  content and visuals.
                </h5>

                {/* 🔥 FIXED BUTTON CODE — Added missing <a> */}
                <a
                  href="#"
                  className="inline-block bg-white text-black font-semibold px-6 py-3 rounded-full shadow-md hover:bg-gray-200 transition-all duration-200"
                >
                  <span>Get started</span>
                </a>
              </div>

              {/* Right List Section */}
              <div className="md:pl-8 lg:pl-12">
                <ul className="space-y-3">
                  {[
                    "Build and launch effortlessly, no coding skills needed.",
                    "Dive right into action and elevate your sites.",
                    "Accelerate growth with cutting-edge digital solutions.",
                    "We grasp the unique requirements of your business.",
                  ].map((text, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white/25">
                        <svg
                          className="w-3.5 h-3.5 text-white"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-white text-[15px] leading-relaxed">
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Custom 2 Cards Section ---------- */}

        <div className="grid max-md:grid-cols-1 grid-cols-2 gap-6 max-w-7xl mx-auto px-6">
          {/* Left Card */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg flex flex-col">
            {/* Dark Top Section - 50% */}
            <div className="bg-black p-8 relative flex-1 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                {/* Avatars Stack */}
                <div className="flex -space-x-3">
                  {[avtar1, avtar2, avtar3, avtar4, avtar5, avtar4].map(
                    (src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`avatar${i + 1}`}
                        className="w-10 h-10 rounded-full ring-2 ring-black"
                        style={{ zIndex: 10 - i }}
                      />
                    )
                  )}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-purple-400 text-white font-bold text-xs flex justify-center items-center ring-2 ring-black">
                    20+
                  </div>
                </div>

                {/* Percentage Circle with Badge */}
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-purple-400 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center">
                      <span className="text-white font-bold text-lg">95%</span>
                    </div>
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-lime-400 text-black px-4 py-1 rounded-full text-xs font-semibold whitespace-nowrap shadow-lg">
                    Active User
                  </div>
                </div>
              </div>

              <p className="text-white font-semibold text-xl">
                Gather worldwide user
                <br />
                data for the current
              </p>
            </div>

            {/* White Bottom Section - 50% */}
            <div className="p-8 flex-1">
              <h3 className="font-bold text-xl text-gray-900 mb-3">
                An intuitive website creation tool.
              </h3>
              <p className="text-gray-600 leading-relaxed">
                An intuitive website creation tool is designed to simplify the
                process of building a website, making it accessible even for
                users
              </p>
            </div>
          </div>

          {/* Right Card */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg flex flex-col">
            {/* Dark Top Section - 50% */}
            <div className="bg-black p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={avtar1}
                    alt="Curious george"
                    className="w-14 h-14 rounded-full ring-2 ring-gray-700"
                  />
                  <div>
                    <p className="text-white font-semibold text-lg">
                      Curious george
                    </p>
                    <p className="text-gray-400 text-sm">UI UX designer</p>
                  </div>
                </div>

                <div className="flex gap-6 text-sm">
                  <div className="flex items-center gap-2 text-gray-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>40 Task</span>
                  </div>

                  <div className="flex items-center gap-2 text-lime-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    <span>4.7 (750 Reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* White Bottom Section - 50% */}
            <div className="p-8 flex-1">
              <h3 className="font-bold text-xl text-gray-900 mb-3">
                Content creation powered by AI.
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Content creation powered by artificial intelligence (AI) is
                revolutionizing the way digital content is produced, curated,
                and deliverd.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
