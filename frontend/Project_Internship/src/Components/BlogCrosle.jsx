import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import axios from "axios";

import "swiper/css";
import "swiper/css/navigation";

const BlogCrosle = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch latest 3 blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/blogs");
        // Take only the latest 3
        setBlogs(res.data.slice(0, 3));
      } catch (err) {
        console.log("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading)
    return <div className="text-center py-10">Loading latest blogs...</div>;

  return (
    <section className="pb-8 sm:pb-12 lg:pb-16 pt-20 sm:pt-24 lg:pt-32 bg-gray-50">
      <div className="main-container px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2
          className="text-center text-[24px] sm:text-[32px] lg:text-[40px] font-medium mx-auto mb-[40px] sm:mb-[70px]"
          style={{ color: "#1A1A1C", lineHeight: "1.2" }}
        >
          Latest articles published by NextSaaS
        </h2>

        <div className="relative w-full">
          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={1}
            spaceBetween={0}
            navigation
            loop
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            className="rounded-lg sm:rounded-xl lg:rounded-2xl overflow-hidden"
          >
            {blogs.map((blog) => (
              <SwiperSlide key={blog.id}>
                <div
                  className="relative w-full cursor-pointer"
                  onClick={() => navigate(`/blog/${blog.slug}`)}
                >
                  <img
                    src={
                      blog.coverImage
                        ? `http://localhost:3000${blog.coverImage}`
                        : "https://via.placeholder.com/800x500"
                    }
                    alt={blog.title}
                    className="w-full h-[220px] sm:h-[300px] md:h-[400px] lg:h-[500px] object-cover"
                  />

                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 right-0 bg-white p-4 sm:p-6 lg:p-8">
                    <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-semibold text-gray-900 mb-2 line-clamp-2">
                      {blog.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-2">
                      {blog.excerpt}
                    </p>

                    <button
                      className="inline-flex items-center text-xs sm:text-sm font-medium text-gray-900 hover:text-indigo-600 border border-gray-300 hover:border-indigo-600 rounded-md px-3 sm:px-4 py-1.5 sm:py-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/blog/${blog.slug}`);
                      }}
                    >
                      Read more
                      <svg
                        className="ml-1.5 w-3 h-3 sm:w-4 sm:h-4"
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
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default BlogCrosle;
