import React, { useState } from "react";
import { Upload, Eye, Save, X, Loader2 } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import RichTextEditor from "../Components/RichTextEditor";

export default function CreateBlogPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    published: true,
  });

  const [coverImage, setCoverImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);

  /* -------------------------------
      INPUT HANDLER + AUTO SLUG
  -------------------------------- */
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (name === "slug") setSlugTouched(true);

    if (name === "title" && !slugTouched) {
      const autoSlug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setFormData((prev) => ({ ...prev, slug: autoSlug }));
    }
  };

  /* -------------------------------
      IMAGE HANDLER
  -------------------------------- */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setCoverImage(file);

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setCoverImage(null);
    setPreview(null);
  };

  /* -------------------------------
      SUBMIT BLOG
  -------------------------------- */
  const handleSubmit = async () => {
    if (
      !formData.title ||
      !formData.slug ||
      !formData.excerpt ||
      !formData.content
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      const blogData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        blogData.append(key, value);
      });

      if (coverImage) {
        blogData.append("coverImage", coverImage);
      }

      await axios.post("http://localhost:3000/api/blogs", blogData, {
        withCredentials: true,
      });

      navigate(`/blog/${formData.slug}`);
    } catch (error) {
      alert(error.response?.data?.message || "Error creating blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pt-20">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Create New Blog Post
          </h1>
          <p className="text-gray-600">
            Write, preview, and publish your article
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-8 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Title *
              </label>
              <input
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border"
                placeholder="Enter blog title"
              />
            </div>

            {/* Slug */}
            <div>
              <label className="block text-sm font-semibold mb-2">Slug *</label>
              <input
                name="slug"
                value={formData.slug}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border"
              />
            </div>

            {/* Cover Image */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Cover Image
              </label>

              {!preview ? (
                <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed rounded-lg cursor-pointer">
                  <Upload className="w-10 h-10 text-gray-400 mb-2" />
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
              ) : (
                <div className="relative">
                  <img
                    src={preview}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <button
                    onClick={removeImage}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Excerpt *
              </label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleInputChange}
                rows={3}
                maxLength={200}
                className="w-full px-4 py-3 rounded-lg border resize-none"
                placeholder="Short summary (max 200 characters)"
              />
              <div className="text-xs text-right text-gray-500">
                {formData.excerpt.length} / 200
              </div>
            </div>

            {/* Content (TipTap) */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Content *
              </label>

              <RichTextEditor
                value={formData.content}
                onChange={(html) =>
                  setFormData((prev) => ({ ...prev, content: html }))
                }
              />
            </div>

            {/* Publish Toggle */}
            <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg">
              <input
                type="checkbox"
                name="published"
                checked={formData.published}
                onChange={handleInputChange}
              />
              <span>Publish immediately</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="bg-gray-50 px-8 py-6 border-t flex justify-between">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center gap-2 px-6 py-3 rounded-lg hover:bg-gray-200"
            >
              <Eye size={18} />
              {showPreview ? "Hide Preview" : "Show Preview"}
            </button>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-lg"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Save />
                  Create Blog
                </>
              )}
            </button>
          </div>
        </div>

        {/* Preview */}
        {showPreview && (
          <div className="bg-white rounded-2xl shadow-lg border p-8 mt-8">
            {preview && (
              <img
                src={preview}
                className="w-full h-64 object-cover rounded-lg"
              />
            )}
            <h2 className="text-3xl font-bold mt-4">{formData.title}</h2>
            <p className="italic text-gray-600">{formData.excerpt}</p>

            <div
              className="prose max-w-none mt-6"
              dangerouslySetInnerHTML={{ __html: formData.content }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
