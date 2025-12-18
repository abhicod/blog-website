import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import { TbPencilExclamation } from "react-icons/tb";

const Home = () => {
  const blogs = useSelector((state) => state.blogs.blogs);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-serif">
          Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">Stories</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-md mx-auto">
          Explore thoughts, ideas, and stories from writers on any topic
        </p>
      </header>

      {/* Blog Grid */}
      {blogs.length === 0 ? (
        <div className="text-center py-20">
          <TbPencilExclamation className="text-6xl text-gray-600 mx-auto mb-6" />
          <h2 className="text-2xl text-white mb-3 font-serif">No stories yet</h2>
          <p className="text-gray-400 mb-6">Be the first to share your thoughts</p>
          <Link to="/add-blog" className="inline-block bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-amber-500/20 transition-all">
            Create Your First Post
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, index) => (
            <article
              key={blog.id}
              className="group bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300 hover:-translate-y-2 flex flex-col"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-6 pb-0 flex items-center justify-between">
                <div className="w-9 h-9 bg-amber-500/10 border border-amber-500/50 rounded-lg flex items-center justify-center font-bold text-amber-400 text-sm">
                  {index + 1}
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-full">
                  {blog.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-lg font-semibold text-white mb-3 font-serif line-clamp-2 group-hover:text-amber-400 transition-colors">
                  {blog.title}
                </h2>
                <p className="text-gray-400 text-sm line-clamp-3 flex-1">
                  {blog.description}
                </p>
              </div>

              <div className="px-6 py-4 border-t border-gray-800">
                <Link
                  to={`/blog-details/${blog.id}`}
                  className="flex items-center gap-2 text-amber-400 font-semibold text-sm hover:gap-3 transition-all"
                >
                  Read More <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
