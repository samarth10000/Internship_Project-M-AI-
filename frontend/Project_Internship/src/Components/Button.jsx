import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CreateBlogButton() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/create-blog"); // Change this to your route
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-8 right-8 flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-full shadow-2xl hover:shadow-3xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 z-50 group"
    >
      <Plus className="w-6 h-6 transition-transform group-hover:rotate-90 duration-300" />
      <span className="hidden sm:inline">Create Blog</span>
    </button>
  );
}
