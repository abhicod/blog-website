import React, { useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { selectBlogById, deleteBlog } from "../store/blogSlice";
import { LikesContext } from "../context/like-context";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { HiArrowLeft, HiTrash, HiPencil } from "react-icons/hi";

const BlogDetails = () => {
  const { id } = useParams();
  const blogUnit = useSelector((state) => selectBlogById(state, id));
  const { likes, toggleLike } = useContext(LikesContext);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleDelete = (id) => {
    dispatch(deleteBlog(id));
    navigate("/");
  };

  const handleLikeClick = () => {
    toggleLike(id);
  };

  if (!blogUnit) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl text-white">Blog not found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-gray-400 hover:text-amber-400 mb-8 transition-colors hover:gap-3"
      >
        <HiArrowLeft className="text-xl" />
        <span>Back to Stories</span>
      </button>

      {/* Article */}
      <article className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="p-8 pb-0">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 px-4 py-2 rounded-full mb-6">
            {blogUnit.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-white font-serif leading-tight">
            {blogUnit.title}
          </h1>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 p-8 border-b border-gray-800">
          <button
            onClick={() => navigate(`/edit-blog/${blogUnit.id}`)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-700 text-gray-300 hover:border-amber-500 hover:text-amber-400 hover:bg-amber-500/5 transition-all text-sm font-medium"
          >
            <HiPencil className="text-lg" />
            <span className="hidden sm:inline">Edit</span>
          </button>

          <button
            onClick={() => handleDelete(blogUnit.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-700 text-gray-300 hover:border-red-500 hover:text-red-400 hover:bg-red-500/5 transition-all text-sm font-medium"
          >
            <HiTrash className="text-lg" />
            <span className="hidden sm:inline">Delete</span>
          </button>

          <button
            onClick={handleLikeClick}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all ${
              likes[id]
                ? "border-red-500 bg-red-500 text-white"
                : "border-red-500/50 text-red-400 hover:bg-red-500 hover:text-white"
            }`}
          >
            {likes[id] ? <FaHeart /> : <FaRegHeart />}
            <span className="hidden sm:inline">{likes[id] ? "Liked" : "Like"}</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-wrap first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-amber-400 first-letter:float-left first-letter:mr-3 first-letter:mt-1">
            {blogUnit.description}
          </p>
        </div>
      </article>
    </div>
  );
};

export default BlogDetails;
