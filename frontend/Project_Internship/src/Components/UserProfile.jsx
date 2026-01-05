import React, { useEffect, useState } from "react";

export default function UserProfile() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    bio: "No bio available",
    avatar: "",
    joinedDate: "",
  });

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Fetch user profile
        const userRes = await fetch("http://localhost:3000/api/user/profile", {
          credentials: "include",
        });
        const userData = await userRes.json();

        // Fetch user blogs
        const blogsRes = await fetch("http://localhost:3000/api/user/blogs", {
          credentials: "include",
        });
        const blogsData = await blogsRes.json();

        // Map backend user → frontend shape (NO UI CHANGE)
        setUser({
          name: userData.name,
          email: userData.email,
          bio: "No bio available", // backend not ready yet
          avatar: userData.name?.charAt(0) || "U",
          joinedDate: new Date(userData.createdAt).toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          }),
        });

        // Map backend blogs → frontend shape (NO UI CHANGE)
        setBlogs(
          blogsData.map((blog) => ({
            id: blog.id,
            title: blog.title,
            description: blog.excerpt,
            image: blog.coverImage
              ? `http://localhost:3000${blog.coverImage}`
              : "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&h=300&fit=crop",
            date: new Date(blog.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }),
            views: blog.views || 0,
            status: blog.published ? "Published" : "Draft",
          }))
        );
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const stats = [
    { label: "Published Blogs", value: blogs.length, icon: "📝" },
    {
      label: "Total Views",
      value: blogs.reduce((acc, blog) => acc + blog.views, 0).toLocaleString(),
      icon: "👁️",
    },
    { label: "Followers", value: "0", icon: "👥" },
    { label: "Likes", value: "0", icon: "❤️" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8 py-12">
        {/* Profile Header */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-28 h-28 rounded-full bg-linear-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl">
              {user.avatar}
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {user.name}
              </h1>
              <p className="text-gray-600 mb-1">{user.email}</p>
              <p className="text-sm text-gray-500 mb-3">
                Joined {user.joinedDate}
              </p>
              <p className="text-gray-700 leading-relaxed">{user.bio}</p>
              <div className="flex gap-3 mt-4">
                <button className="bg-linear-to-br from-purple-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all">
                  Edit Profile
                </button>
                <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                  Settings
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-shadow"
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold bg-linear-to-br from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Blogs Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900">
              My{" "}
              <span className="bg-linear-to-br from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Blogs
              </span>
            </h2>
            <button className="bg-linear-to-brfrom-purple-600 to-indigo-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all flex items-center gap-2">
              <span className="text-xl">+</span> Create Blog
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {blog.status}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                    <span>{user.name}</span>
                    <span>•</span>
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.views} views</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {blog.description}
                  </p>
                  <div className="flex gap-2">
                    <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">
                      Read more
                    </button>
                    <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
