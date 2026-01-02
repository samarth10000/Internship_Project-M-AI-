import React from "react";
import { Check } from "lucide-react";
import workbg from "../assets/work-bg.png";

export default function Working() {
  return (
    <section className="pt-14 md:pt-16 lg:pt-[88px] xl:pt-[100px] pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px] bg-white dark:bg-background-6">
      <div className="w-[95%] 2xl:max-w-[1440px] mx-auto p-5 sm:p-10 2xl:px-[100px] 2xl:py-44 bg-secondary dark:text-ns-yellow rounded-4xl relative overflow-hidden z-0 max-lg:rounded-2xl max-lg:w-[90%] max-lg:py-12 max-lg:px-5">
        <div className="absolute inset-0 w-full h-full -z-10">
          <img
            src={workbg}
            alt="about bg"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col items-center text-center gap-y-4 mb-28 space-y-5 max-lg:space-y-3 max-lg:mb-12">
          <span
            className="badge badge-blur-light"
            style={{
              backgroundColor: "#2e2e2e", // dark grey background
              color: "#FFD700", // yellow text
              padding: "10px 20px",
              borderRadius: "30px",
              opacity: 1,
              filter: "blur(0px)",
              translate: "none",
              rotate: "none",
              scale: "none",
              transform: "translate(0px, 0px)",
            }}
          >
            How It Works
          </span>

          <div className="space-y-3">
            <h2
              className="max-w-[750px] mx-auto"
              style={{
                color: "#FFFFFF", // white text
                fontSize: "52px", // custom font size
                fontWeight: "600",
                opacity: 1,
                filter: "blur(0px)",
                translate: "none",
                rotate: "none",
                scale: "none",
                transform: "translate(0px, 0px)",
              }}
            >
              Simple actions, limitless opportunities
            </h2>

            <p
              className="max-w-[850px]"
              style={{
                color: "#FFFFFF", // white text
                fontSize: "18px",
                opacity: 1,
                filter: "blur(0px)",
                translate: "none",
                rotate: "none",
                scale: "none",
                transform: "translate(0px, 0px)",
              }}
            >
              Armed with concepts, we carefully design and refine every detail
              to align with your vision and goals.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-4 md:gap-8">
          <div
            className="rounded-[20px] bg-white/14 backdrop-blur-[50px] flex flex-col items-center justify-center p-8 md:p-4 lg:p-8 text-center"
            style={{
              opacity: 1,
              filter: "blur(0px)",
              translate: "none",
              rotate: "none",
              scale: "none",
              transform: "translate(0px, 0px)",
            }}
          >
            {/* Number Circle */}
            <h4
              className="px-10 py-1.5 inline-block rounded-[48px] mb-6 max-lg:mb-3"
              style={{
                backgroundColor: "#FFD700", // bright yellow
                color: "#000000", // black text
              }}
            >
              1
            </h4>

            {/* Main Line */}
            <h5
              className="mb-2 max-lg:text-lg"
              style={{
                color: "#ffffff", // white
                fontSize: "18px",
              }}
            >
              Create your complimentary account today
            </h5>

            {/* Subtext */}
            <p
              className="max-lg:text-tagline-2"
              style={{
                color: "rgba(255, 255, 255, 0.6)", // faded grey/white
                fontSize: "14px",
              }}
            >
              Get started quickly by creating a free account with just your
              email address.
            </p>
          </div>

          <div
            className="rounded-[20px] bg-white/14 backdrop-blur-[50px] flex flex-col items-center justify-center p-8 md:p-4 lg:p-8 text-center"
            style={{
              opacity: 1,
              filter: "blur(0px)",
              translate: "none",
              rotate: "none",
              scale: "none",
              transform: "translate(0px, 0px)",
            }}
          >
            {/* Number Circle */}
            <h4
              className="px-10 py-1.5 inline-block rounded-[48px] mb-6 max-lg:mb-3"
              style={{ backgroundColor: "#c6f56f", color: "#000" }}
            >
              2
            </h4>

            {/* Main Line */}
            <h5
              className="mb-2 max-lg:text-lg"
              style={{
                color: "#ffffff",
                fontSize: "18px",
              }}
            >
              Customize and improve your experience
            </h5>

            {/* Subtext */}
            <p
              className="max-lg:text-tagline-2"
              style={{
                color: "rgba(255, 255, 255, 0.6)",
                fontSize: "14px",
              }}
            >
              Discover our user-friendly customization tools. Design and add
              your personal flair.
            </p>
          </div>
          <div
            className="rounded-[20px] bg-white/14 backdrop-blur-[50px] flex flex-col items-center justify-center p-8 md:p-4 lg:p-8 text-center"
            style={{
              opacity: 1,
              filter: "blur(0px)",
              translate: "none",
              rotate: "none",
              scale: "none",
              transform: "translate(0px, 0px)",
            }}
          >
            {/* Step Number */}
            <h4
              className="inline-flex items-center justify-center font-semibold rounded-[48px] mb-6 max-lg:mb-3"
              style={{
                backgroundColor: "#83e7ee", // light cyan color
                padding: "6px 40px", // stretched horizontally like others
                color: "black",
                fontSize: "20px",
              }}
            >
              3
            </h4>

            {/* Main Title */}
            <h5
              style={{
                color: "#FFFFFF",
                fontSize: "19px",
                fontWeight: "500",
                marginBottom: "8px",
              }}
            >
              Accelerate the growth of your business
            </h5>

            {/* Description */}
            <p
              style={{
                color: "rgba(255, 255, 255, 0.6)",
                fontSize: "14px",
                lineHeight: "1.6",
                maxWidth: "250px",
              }}
            >
              Watching your vision come to life as a stunning digital
              masterpiece.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
