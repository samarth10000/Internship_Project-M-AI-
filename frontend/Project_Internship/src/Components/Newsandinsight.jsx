import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const NewsInsightsSection = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch blogs from backend
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/blogs");
        setBlogs(res.data);
      } catch (err) {
        console.log("Error loading blogs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const handleReadMore = (slug) => {
    navigate(`/blog/${slug}`);
  };

  if (loading) return <div className="text-center py-20">Loading blogs...</div>;

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="main-container px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-semibold text-gray-900 mb-3">
            Our recent <span style={{ color: "#864FFE" }}>news & insights</span>
          </h2>
          <p className="text-[14px] text-gray-500 max-w-2xl mx-auto px-4 leading-relaxed mb-3">
            Our recent news and insights highlight the latest developments and
            achievements.
          </p>
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
              onClick={() => handleReadMore(blog.slug)}
            >
              <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden">
                <img
                  src={
                    blog.coverImage
                      ? `http://localhost:3000${blog.coverImage}`
                      : "https://via.placeholder.com/400x300"
                  }
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-4 md:p-5">
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                  <span>{blog.author?.name || "Unknown Author"}</span>
                </div>

                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4 line-clamp-2 leading-relaxed">
                  {blog.excerpt}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReadMore(blog.slug);
                  }}
                  className="inline-flex items-center text-xs font-medium text-gray-900 hover:text-indigo-600 transition-colors border border-gray-300 hover:border-indigo-600 rounded-md px-3 py-1.5"
                >
                  Read more
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsInsightsSection;
