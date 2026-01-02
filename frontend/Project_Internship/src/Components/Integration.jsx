import React from "react";
import integrationbg from "../assets/integration-bg.png";

const icons = {
  zapier: "https://cdn.simpleicons.org/zapier/FF4A00",
  snapchat: "https://cdn.simpleicons.org/snapchat/FFFC00",
  shopify: "https://cdn.simpleicons.org/shopify/7ACD66",
  figma: "https://cdn.simpleicons.org/figma/F24E1E",
  slack: "https://cdn.simpleicons.org/slack/4A154B",
  tiktok: "https://cdn.simpleicons.org/tiktok/000000",
};

const tools = [
  { name: "Zapier", desc: "Communication", icon: icons.zapier },
  { name: "Snapchat", desc: "Messaging App", icon: icons.snapchat },
  { name: "Shopify", desc: "e-commerce", icon: icons.shopify },
  { name: "Figma", desc: "Design Tool", icon: icons.figma },
  { name: "Slack", desc: "Communication", icon: icons.slack },
  { name: "Tiktok", desc: "Video Tool", icon: icons.tiktok },
];

export default function IntegrationTools() {
  return (
    <section className="relative flex items-center justify-center px-4 sm:px-8 md:px-12 lg:px-16 overflow-hidden py-16 sm:py-12">
      {/* Background Image inside content (not full screen) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${integrationbg})`,
          backgroundSize: "contain", // ✅ only covers content width
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          // ✅ soft visibility to avoid overpowering
        }}
      ></div>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Main Content */}
      <div className="relative w-full max-w-6xl mx-auto text-center flex flex-col items-center justify-center">
        {/* Top Heading */}
        <span className="px-4 py-1 mb-4 bg-gray-900 text-yellow-200 rounded-full font-medium text-sm sm:text-base">
          Integration
        </span>

        <h1 className="text-3xl sm:text-5xl font-semibold text-white mb-4 leading-snug">
          Link up with your favorite tools.
        </h1>

        <p className="text-white/80 text-base sm:text-lg mb-12 max-w-2xl mx-auto">
          We assist startups in standing out with exceptional messaging that
          effectively engages their audience.
        </p>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full place-items-center mb-12">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="flex items-center justify-between w-full max-w-sm bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-lg transition"
            >
              <div className="flex items-center">
                <img
                  src={tool.icon}
                  alt={tool.name}
                  className="w-12 h-12 rounded-lg bg-white p-2 mr-4"
                />
                <div className="text-left">
                  <div className="text-gray-900 text-base sm:text-lg font-semibold">
                    {tool.name}
                  </div>
                  <div className="text-gray-500 text-sm">{tool.desc}</div>
                </div>
              </div>

              <button className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-yellow-300/70 flex items-center justify-center shadow hover:bg-yellow-300 transition">
                <span className="text-black text-xl font-bold">→</span>
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Button */}
        <button className="bg-white rounded-full px-6 sm:px-8 py-3 sm:py-4 text-black text-base sm:text-lg font-medium shadow hover:bg-gray-100 transition">
          See in action
        </button>
      </div>
    </section>
  );
}
