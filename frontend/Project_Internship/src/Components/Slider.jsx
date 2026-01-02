import React, { useState } from "react";

// Sample review data with realistic fake profiles
const reviews = [
  {
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Discover the ultimate solution designed specifically for agencies and freelancers. The intuitive interface made onboarding a breeze.",
    name: "John Smith",
    title: "CEO at Digital Ventures",
    bg: "bg-gray-50",
    textColor: "text-gray-900",
    jobColor: "text-gray-400",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "The platform exceeded our expectations. Highly recommended for any business looking to scale efficiently and sustainably.",
    name: "Sarah Johnson",
    title: "Co-Founder at Tech Solutions",
    bg: "bg-zinc-900",
    textColor: "text-white",
    jobColor: "text-gray-300",
    hasGradient: true,
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    text: "Incredible performance and user experience. Game changer for our workflow! Our team productivity increased by 40%.",
    name: "Mike Davis",
    title: "Creative Director at Pixel Agency",
    bg: "bg-gray-50",
    textColor: "text-gray-900",
    jobColor: "text-gray-400",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "Outstanding service and support. The team went above and beyond our expectations. Best investment we made this year.",
    name: "Emma Wilson",
    title: "Founder at Creative Studio",
    bg: "bg-gray-50",
    textColor: "text-gray-900",
    jobColor: "text-gray-400",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/86.jpg",
    text: "Revolutionary platform that transformed how we work. Absolutely worth it! The ROI was evident within the first month.",
    name: "David Chen",
    title: "Head of Innovation at TechLabs",
    bg: "bg-gray-50",
    textColor: "text-gray-900",
    jobColor: "text-gray-400",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    text: "Simply amazing! The features are exactly what we needed. Customer support is responsive and genuinely helpful.",
    name: "Lisa Anderson",
    title: "Marketing Lead at Growth Co",
    bg: "bg-gray-50",
    textColor: "text-gray-900",
    jobColor: "text-gray-400",
  },
];

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSlidesPerView(3);
      } else if (window.innerWidth >= 768) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-play functionality
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIdx = Math.max(0, reviews.length - slidesPerView);
        // Loop back to start when reaching the end
        return prev >= maxIdx ? 0 : prev + 1;
      });
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [slidesPerView]);

  const maxIndex = Math.max(0, reviews.length - slidesPerView);

  const goToNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const goToSlide = (index) => {
    setCurrentIndex(Math.min(index, maxIndex));
  };

  return (
    <section className="relative pt-14 md:pt-16 lg:pt-20 xl:pt-24 pb-24 md:pb-36 lg:pb-44 xl:pb-48 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-20 px-4">
        <div className="flex flex-col items-center text-center">
          <span className="mb-5 px-5 py-2 rounded-xl bg-yellow-100 text-yellow-800 font-semibold text-base inline-block">
            Customer success
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold mb-4 max-w-2xl leading-tight">
            Real apps. Real results.
          </h2>
          <p className="text-lg text-gray-500 max-w-lg">
            "Real apps. Real results. Nextsaas delivered our entire platform
            ahead of schedule—flawless execution and real partnership."
          </p>
        </div>

        <div className="w-full flex flex-col items-center justify-center">
          <div className="w-full max-w-6xl mx-auto relative">
            {/* Navigation Buttons */}
            {currentIndex > 0 && (
              <button
                onClick={goToPrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors"
                aria-label="Previous slide"
              >
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            )}

            {currentIndex < maxIndex && (
              <button
                onClick={goToNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors"
                aria-label="Next slide"
              >
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}

            {/* Slider Container */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${
                    (currentIndex * 100) / slidesPerView
                  }%)`,
                }}
              >
                {reviews.map((review, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 px-2"
                    style={{
                      width: `${100 / slidesPerView}%`,
                    }}
                  >
                    <div
                      className={`rounded-2xl ${review.bg} shadow-lg p-8 flex flex-col items-start gap-6 h-full relative overflow-hidden`}
                    >
                      {/* Gradient overlay for dark card */}
                      {review.hasGradient && (
                        <div className="absolute -top-32 -left-32 w-80 h-80 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-transparent rounded-full blur-3xl pointer-events-none" />
                      )}

                      <img
                        src={review.avatar}
                        alt={`${review.name} avatar`}
                        className="w-14 h-14 rounded-full z-10"
                      />

                      <p
                        className={`font-normal z-10 text-base ${
                          review.bg === "bg-zinc-900"
                            ? "text-white"
                            : "text-gray-600"
                        }`}
                      >
                        {review.text}
                      </p>

                      <div className="z-10 mt-auto">
                        <p
                          className={`font-medium text-lg ${review.textColor}`}
                        >
                          {review.name}
                        </p>
                        <p className={`text-base ${review.jobColor}`}>
                          {review.title}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentIndex
                      ? "bg-gray-800 w-8"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="w-full flex justify-center mt-8">
          <a
            href="#"
            className="bg-black text-white px-7 py-3 rounded-full font-semibold shadow hover:bg-gray-800 transition w-full sm:w-auto text-center inline-block"
          >
            View all reviews
          </a>
        </div>
      </div>
    </section>
  );
};

export default Slider;
