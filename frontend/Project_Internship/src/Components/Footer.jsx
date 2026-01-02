import React from "react";
import gradient from "../assets/gradient-1.png";
import gradient2 from "../assets/gradient-2.png";
import tick from "../assets/tick.svg";
import darklogo from "../assets/dark-logo.svg";
import Facebook from "../assets/Facebook.svg";
import instagram from "../assets/instagram.svg";

const Footer = () => {
  return (
    <footer className="footer footer-two relative overflow-hidden bg-black">
      {/* Top Right Gradient */}
      <figure
        className="pointer-events-none select-none absolute h-[618px] w-[617px] top-[-15%] md:top-[-21%] xl:top-[-24%] max-[376px]:right-[-68%] right-[-71%] md:right-[-33%] lg:right-[-19%] xl:right-[-9%] bg-no-repeat bg-top-right z-0 rotate-[-30deg]"
        style={{
          opacity: 1,
          filter: "blur(0px)",
          transform: "rotate(-29.9999deg)",
          translate: "none",
          rotate: "none",
          scale: "none",
        }}
      >
        <img
          src={gradient}
          alt="gradient"
          className="size-full object-cover object-top"
        />
      </figure>

      {/* Bottom Left Gradient */}
      <figure
        className="pointer-events-none select-none absolute size-[570px] md:size-[870px] -bottom-[8%] md:-bottom-[20%] xl:-bottom-[26%] min-[2559px]:!bottom-[-14%] -left-[65%] md:-left-[59%] lg:-left-[38%] xl:-left-[21%] min-[2559px]:!left-[-16%] z-0"
        style={{
          opacity: 1,
          filter: "blur(0px)",
          translate: "none",
          rotate: "none",
          scale: "none",
          transform: "translate(0px, 0px)",
        }}
      >
        <img src={gradient2} alt="gradient" className="size-full" />
      </figure>

      {/* Content */}
      <div className="main-container max-w-7xl mx-auto px-6 md:px-10 xl:py-[88px] py-14 relative z-10 max-[400px]:py-14">
        <div className="flex items-center flex-col lg:flex-row justify-between">
          {/* LEFT SECTION */}
          <div className="xl:max-w-[650px] lg:max-w-[476px] w-full space-y-5 text-center lg:text-left max-[400px]:max-w-[270px]">
            <div className="space-y-3">
              <h2
                className="text-white font-semibold"
                style={{
                  fontSize: "32px",
                  lineHeight: "1.2",
                  opacity: 1,
                  filter: "blur(0px)",
                  translate: "none",
                  rotate: "none",
                  scale: "none",
                  transform: "translate(0px, 0px)",
                }}
              >
                Build a complete website using the assistance
              </h2>

              <p
                className="text-white/60 max-[400px]:text-tagline-2"
                style={{
                  opacity: 1,
                  filter: "blur(0px)",
                  translate: "none",
                  rotate: "none",
                  scale: "none",
                  transform: "translate(0px, 0px)",
                }}
              >
                Start your free trial today and see your ideas come to life
                easily and creatively.
              </p>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="lg:basis-[466px] space-y-6 md:ml-0 xl:ml-[100px] pt-[40px] lg:pt-[67px] w-full">
            {/* FORM */}
            <form
              action="#"
              method="post"
              className="flex items-center flex-col gap-5 md:flex-row justify-start lg:gap-3 lg:max-w-full max-w-[505px] mx-auto lg:mx-0"
              style={{
                opacity: 1,
                filter: "blur(0px)",
                translate: "none",
                rotate: "none",
                scale: "none",
                transform: "translate(0px, 0px)",
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="px-[18px] shadow-1 h-12 py-3 placeholder:text-white/50 font-normal rounded-full border border-white/20 lg:max-w-[340px] md:w-[71%] w-[85%] bg-white/10 text-white focus:outline-none focus:border-white/40"
              />
              <button
                type="submit"
                className="h-12 w-[85%] md:w-auto rounded-full bg-white text-black text-[14px] font-medium shadow-md hover:bg-gray-100 transition-all duration-300 flex items-center justify-center px-6 md:px-5 lg:px-6"
              >
                <span>Get started</span>
              </button>
            </form>

            {/* LIST ITEMS */}
            <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-x-[42px] gap-y-3 max-[640px]:flex-col max-[640px]:gap-4">
              <li
                className="flex items-center gap-2 text-white"
                style={{
                  opacity: 1,
                  filter: "blur(0px)",
                  translate: "none",
                  rotate: "none",
                  scale: "none",
                  transform: "translate(0px, 0px)",
                }}
              >
                <img
                  src={tick}
                  alt="tick icon"
                  className="w-[10px] h-[7px] object-contain inline-block align-middle"
                />
                <span className="text-white font-normal text-tagline-2">
                  No credit card required
                </span>
              </li>

              <li
                className="flex items-center gap-2 text-white"
                style={{
                  opacity: 1,
                  filter: "blur(0px)",
                  translate: "none",
                  rotate: "none",
                  scale: "none",
                  transform: "translate(0px, 0px)",
                }}
              >
                <img
                  src={tick}
                  alt="tick icon"
                  className="w-[10px] h-[7px] object-contain inline-block align-middle"
                />
                <span className="text-white font-normal text-tagline-2">
                  14-Day free trial
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* LOWER FOOTER */}
      <div className="main-container max-w-7xl mx-auto relative z-10 px-6 md:px-10 border-t border-t-stroke-6 dark:border-t-accent/10">
        <div className="grid grid-cols-12 xl:pt-[90px] gap-x-0 gap-y-16 pt-16 pb-12 justify-between">
          <div className="col-span-12 xl:col-span-4">
            <div
              className="xl:max-w-[306px]"
              style={{
                opacity: 1,
                filter: "blur(0px)",
                translate: "none",
                rotate: "none",
                scale: "none",
                transform: "translate(0px, 0px)",
              }}
            >
              <figure>
                <img src={darklogo} alt="NextSass Logo" />
              </figure>
              <p
                className="text-accent/60 font-normal text-tagline-1 mt-4 mb-7 whitespace-nowrap xl:whitespace-nowrap"
                style={{
                  opacity: 1,
                  filter: "blur(0px)",
                  translate: "none",
                  rotate: "none",
                  scale: "none",
                  transform: "translate(0px, 0px)",
                }}
              >
                Turpis tortor nunc sed amet et faucibus vitae morbi congue sed
                id mauris.
              </p>
              <div className="flex items-center gap-3">
                <a href="#" className="footer-social-link">
                  <span className="sr-only">Facebook</span>
                  <img src={Facebook} alt="" className="size-6" />
                </a>
                <div className="h-6 w-px bg-stroke-1/20"></div>

                <a href="#" className="footer-social-link">
                  <span className="sr-only">Instagram</span>
                  <img src={instagram} alt="" className="size-6" />
                </a>
                <div className="h-6 w-px bg-stroke-1/20"></div>

                <a href="#" className="footer-social-link">
                  <span className="sr-only">Instagram</span>
                  <img src={instagram} alt="" className="size-6" />
                </a>
                <div className="h-6 w-px bg-stroke-1/20"></div>

                <a href="#" className="footer-social-link">
                  <span className="sr-only">Instagram</span>
                  <img src={instagram} alt="" className="size-6" />
                </a>
                <div className="h-6 w-px bg-stroke-1/20"></div>

                <a href="#" className="footer-social-link">
                  <span className="sr-only">Instagram</span>
                  <img src={instagram} alt="" className="size-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="col-span-12 xl:col-span-8 grid grid-cols-12">
            <div className="col-span-12 md:col-span-4">
              <div
                className="space-y-8"
                style={{
                  opacity: 1,
                  filter: "blur(0px)",
                  translate: "none",
                  rotate: "none",
                  scale: "none",
                  transform: "translate(0px, 0px)",
                }}
              >
                <p className="sm:text-heading-6 text-tagline-1 font-normal text-primary-50">
                  Company
                </p>
                <ul className="space-y-5 max-[400px]:space-y-3 text-white">
                  <li>
                    <a href="#" className="footer-link text-white">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link text-white">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link text-white">
                      Career
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link text-white">
                      Case Studies
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link text-white">
                      Contact Us
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-span-12 md:col-span-4">
              <div
                className="space-y-8"
                style={{
                  opacity: 1,
                  filter: "blur(0px)",
                  translate: "none",
                  rotate: "none",
                  scale: "none",
                  transform: "translate(0px, 0px)",
                }}
              >
                <p className="sm:text-heading-6 text-tagline-1 font-normal text-primary-50">
                  Support
                </p>
                <ul className="space-y-5 text-white">
                  <li>
                    <a href="#" className="footer-link text-white">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link text-white">
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link text-white">
                      Tutorial
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link text-white">
                      Support
                    </a>
                  </li>
                  <li>
                    <a href="#" className="footer-link text-white">
                      Supreme
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-span-12 md:col-span-4">
              <div className=""></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
