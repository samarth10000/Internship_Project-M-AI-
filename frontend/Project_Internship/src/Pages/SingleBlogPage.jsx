import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const BlogPage = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/blogs/${slug}`);
        const data = await res.json();
        setBlog(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading blog...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Blog not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Cover Image */}
      {blog.coverImage && (
        <div className="w-full h-[500px] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/10 z-10" />
          <img
            src={`http://localhost:3000${blog.coverImage}`}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content Container */}
      <article className="max-w-4xl mx-auto px-6 -mt-32 relative z-20">
        {/* Card Container */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header Section */}
          <div className="px-8 md:px-12 pt-10 pb-8 border-b border-gray-100">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
              {blog.title}
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {blog.excerpt}
            </p>

            {/* Meta Information */}
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {(blog.author?.name || "U").charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    {blog.author?.name || "Unknown Author"}
                  </p>
                  <p className="text-gray-500">
                    {new Date(blog.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Content */}
          <div className="px-8 md:px-12 py-12">
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
              {blog.content}
            </div>
          </div>
        </div>

        {/* Bottom Spacing */}
        <div className="h-20" />
      </article>
    </div>
  );
};

export default BlogPage;
