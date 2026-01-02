import React from "react";
import avtar1 from "../assets/avatar-1.png";
import avtar3 from "../assets/avatar-3.png";
import avtar4 from "../assets/avatar-4.png";
import avtar5 from "../assets/avatar-5.png";

const Business = () => {
  return (
    <section
      className="relative py-14 max-[426px]:py-10 md:py-16 lg:py-[88px] xl:py-[100px] overflow-hidden"
      style={{
        backgroundColor: "#ffffff",
        opacity: 1,
        filter: "blur(0px)",
        transform: "translate(0px, 0px)",
      }}
    >
      <div className="main-container max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center flex-wrap lg:flex-nowrap gap-8 lg:gap-4 xl:gap-8">
          {/* Left Section */}
          <div className="w-full lg:w-2/5">
            {/* Text */}
            <div className="mb-8 max-[426px]:mb-5 space-y-5 text-center sm:text-left max-[426px]:text-left">
              <span
                className="badge badge-yellow"
                style={{
                  backgroundColor: "#ffeb99",
                  color: "#000000",
                }}
              >
                Feature
              </span>

              <h2
                style={{
                  color: "#000",
                  fontSize: "40px",
                  fontWeight: "600",
                  lineHeight: "1.2",
                }}
              >
                Streamline your
                <br className="hidden lg:block" />
                business operations
              </h2>
            </div>

            {/* List */}
            <ul className="list-none space-y-4 mb-14 max-[426px]:mb-10">
              {[
                "Add a feature section about the product.",
                "Add a feature section about the product.",
                "Single upfront payment.",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-secondary dark:text-accent text-[16px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Button */}
            <div>
              <a
                href="#"
                className="inline-block px-8 py-3 text-base font-medium rounded-full transition-all duration-300 w-full sm:w-auto"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#000000",
                  border: "1px solid #000000",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "#000000";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "#ffffff";
                  e.currentTarget.style.color = "#000000";
                }}
              >
                Get started
              </a>
            </div>
          </div>

          {/* Right Section */}
          <div className="w-full lg:w-3/5 rounded-[20px] bg-background-2 dark:bg-background-5 p-5 md:p-8 xl:p-[50px] max-[426px]:rounded-2xl">
            <div className="flex gap-4 sm:gap-2.5 flex-wrap sm:flex-nowrap">
              {/* Card 1 */}
              <div className="bg-white dark:bg-background-6 p-6 max-[426px]:p-5 rounded-2xl w-full sm:w-3/5">
                <h5 className="mb-4 max-[426px]:text-heading-6">
                  Task
                  <br className="hidden lg:block" />
                  management
                </h5>

                <div className="flex items-center gap-4 mb-7">
                  <figure className="inline-block size-14 max-[426px]:size-10 rounded-full ring-4 ring-white bg-linear-[135deg,#ffffff_0%,#a585ff_100%] overflow-hidden relative">
                    <img src={avtar1} alt="avtar" className="max-w-full" />
                    <img
                      src={avtar1}
                      alt="avtar"
                      className="absolute top-0 left-0 -z-10"
                    />
                  </figure>

                  <div>
                    <h5 className="max-[426px]:text-tagline-1">
                      Curious george
                    </h5>
                    <p className="max-[426px]:text-tagline-2">UI UX designer</p>
                  </div>
                </div>

                <div className="w-full h-px bg-secondary/10 dark:bg-accent/10 mb-7"></div>

                <div className="flex items-center justify-between sm:mb-5">
                  <p className="text-tagline-2 font-medium">1 day Ago</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white dark:bg-background-6 p-6 rounded-2xl w-full sm:w-2/5">
                <h5 className="mb-4 max-[426px]:text-heading-6">
                  Progress Tracking
                </h5>

                <div className="relative w-fit flex items-center justify-center">
                  <figure className="inline-block size-14 max-[426px]:size-10 rounded-full ring-4 ring-white bg-linear-[135deg,#ffffff_0%,#a585ff_100%] overflow-hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <img src={avtar1} alt="avtar1" className="max-w-full" />
                    <img
                      src={avtar3}
                      alt="avtar1"
                      className="absolute top-0 left-0 -z-10"
                    />
                  </figure>
                </div>
              </div>
            </div>

            {/* Bottom Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-start gap-6 p-6 rounded-2xl bg-secondary dark:bg-background-9 max-w-[420px] mt-4 sm:-mt-8 z-10 relative">
              <div className="flex -space-x-3.5">
                <img
                  src={avtar5}
                  alt="avtar"
                  className="inline-block size-14 max-[426px]:size-10 rounded-full ring-4 ring-ns-yellow bg-white"
                />
                <img
                  src={avtar4}
                  alt="avtar"
                  className="inline-block size-14 max-[426px]:size-10 rounded-full ring-4 ring-ns-yellow bg-white"
                />
                <img
                  src={avtar3}
                  alt="avtar"
                  className="inline-block size-14 max-[426px]:size-10 rounded-full ring-4 ring-ns-yellow bg-white"
                />
              </div>

              <div>
                <h5 className="text-accent mb-1 max-[426px]:text-heading-6">
                  Mischievous
                </h5>
                <p className="text-accent/60 max-[426px]:text-tagline-2">
                  UI UX designer
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Business;
