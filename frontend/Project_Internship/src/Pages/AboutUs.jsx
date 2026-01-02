import React from "react";

import bgImage from "../assets/about-bg-features.png";
import avtar1 from "../assets/avatar-1.png";
import avtar3 from "../assets/avatar-3.png";
import avtar4 from "../assets/avatar-4.png";
import avtar5 from "../assets/avatar-5.png";
import Header from "../Components/Header";

const AboutUs = () => {
  const stats = [
    { number: "500+", label: "Projects Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "50+", label: "Team Members" },
    { number: "15+", label: "Years Experience" },
  ];

  const values = [
    {
      title: "Innovation",
      description:
        "We embrace cutting-edge technologies and methodologies to deliver solutions that drive business growth and digital transformation.",
      icon: "💡",
    },
    {
      title: "Excellence",
      description:
        "Quality is at the core of everything we do. We maintain the highest standards in code, design, and customer service.",
      icon: "⭐",
    },
    {
      title: "Collaboration",
      description:
        "We believe in transparent communication and working closely with our clients to achieve shared success.",
      icon: "🤝",
    },
    {
      title: "Integrity",
      description:
        "We conduct business with honesty, accountability, and respect for our clients, partners, and team members.",
      icon: "🛡️",
    },
  ];

  const team = [
    { name: "Sarah Johnson", role: "Chief Executive Officer", img: avtar1 },
    { name: "Michael Chen", role: "Chief Technology Officer", img: avtar3 },
    { name: "Emily Rodriguez", role: "Head of Design", img: avtar4 },
    { name: "David Kumar", role: "Lead Developer", img: avtar5 },
  ];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-white">
        {/* HERO SECTION WITH BACKGROUND IMAGE */}
        <section
          className="relative pt-32 pb-32 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bgImage})`,
          }}
        >
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px]"></div>

          <div className="relative max-w-6xl mx-auto px-6 z-10 text-center">
            <div className="inline-block mb-6">
              <span className="text-sm font-semibold tracking-wider text-gray-700 uppercase border border-gray-300 px-4 py-2 rounded-full bg-white/80 backdrop-blur">
                About NextSaaS
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight bg-linear-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent">
              Crafting Digital Excellence
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-light max-w-3xl mx-auto">
              A collective of innovators, designers, and engineers transforming
              visions into exceptional digital experiences.
            </p>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="py-20 border-y border-gray-100">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <p className="text-5xl md:text-6xl font-bold bg-linear-to-br from-gray-900 to-gray-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </p>
                  <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STORY SECTION */}
        <section className="py-32 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-5 gap-16 items-center">
              <div className="md:col-span-3">
                <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                  Our Journey
                </span>

                <h2 className="text-5xl font-bold text-gray-900 mb-8 leading-tight">
                  Built on passion, driven by results
                </h2>

                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                  <p>
                    Since 2010, NextSaaS has been at the forefront of digital
                    innovation.
                  </p>
                  <p>
                    We've collaborated with startups and enterprises, delivering
                    web platforms, cloud architecture, AI tools, and more.
                  </p>
                  <p>
                    Today, we stand as trusted partners to global leaders,
                    delivering technology and value that accelerates growth.
                  </p>
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="relative">
                  <div className="aspect-square bg-linear-to-br from-gray-100 to-gray-50 rounded-3xl overflow-hidden shadow-2xl border border-gray-200 transform hover:scale-105 transition-transform duration-500">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center p-8">
                        <div className="w-24 h-24 mx-auto mb-6 bg-linear-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center shadow-xl">
                          <svg
                            className="w-12 h-12 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                          </svg>
                        </div>

                        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                          Innovation Since 2010
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VALUES SECTION */}
        <section className="py-32 bg-linear-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-20">
              <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                Core Values
              </span>
              <h2 className="text-5xl font-bold text-gray-900 mt-4 mb-6">
                What defines us
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The principles that guide every decision and every partnership.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="group bg-white p-10 rounded-2xl border border-gray-200 hover:shadow-2xl transition-all relative"
                >
                  <div className="text-4xl mb-6">{value.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM SECTION WITH REAL AVATARS */}
        <section className="py-32 bg-white">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
              Leadership
            </span>

            <h2 className="text-5xl font-bold text-gray-900 mt-4 mb-6">
              Meet our visionaries
            </h2>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-16">
              Decades of combined expertise in technology, design, engineering
              and strategy.
            </p>

            <div className="grid md:grid-cols-4 gap-12">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="mb-6">
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-40 h-40 mx-auto rounded-2xl object-cover shadow-xl border border-gray-200 hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900">
                    {member.name}
                  </h3>

                  <p className="text-sm text-gray-500 font-medium">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <footer />
    </>
  );
};

export default AboutUs;
