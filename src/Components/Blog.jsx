import React, { useState } from "react";
import { blogData } from "../data";
import { Link } from "react-router-dom";

const Blog = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleBlogs = showAll ? blogData : blogData.slice(0, 3);

  return (
    <>
      <section id="blog" className="bg-gradient-to-br from-blue-50 to-blue-100 py-12 sm:py-16 lg:py-20">
        {/* { Section Title} */}
        <div className="text-center py-10">
          <h1 className="font-bold text-4xl text-blue-950">Blog</h1>
          <div className="w-32 h-1 bg-blue-800 mx-auto mt-4"></div>
          <p className="text-2xl font-semibold mt-2 text-blue-700">
            Welcome to our blog
          </p>
        </div>

        {/* Grid Section */}

        <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-7 px-4 max-w-screen-xl mx-auto">
          {visibleBlogs.map((blog) => (
            <div
              key={blog.id}
              style={{ contentVisibility: "auto" }}
              className="bg-blue-100 text-blue-900 border border-[#885a5c] rounded-lg shadow-lg overflow-hidden transform transition-all duration-500 ease-in-out hover:-translate-y-1 hover:opacity-95 hover:scale-[1.02] hover:shadow-lg "
            >
              <img
                src={blog.image}
                alt={blog.title}
                loading="lazy"
                className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-t-lg shadow-lg"
              />
              <div className="p-4 sm:p-6">
                <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                  <span className="">{blog.author}</span>
                  <span className="">{blog.date}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold mb-2">{blog.title}</h2>
                <p className="mb-4 line-clamp-2 text-sm sm:text-base text-gray-700">
                  {blog.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="text-xs sm:text-sm border-2 px-3 py-1 rounded-full text-center font-semibold bg-blue-200 hover:bg-blue-300 hover:text-white transition duration-300 ease-in-out">
                    {blog.category}
                  </div>

                  <Link to={`/description/${blog.id}`}>
                    <button className="bg-blue-600 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded transition duration-300 ease-in-out">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}

        </div>
        {/* More Posts Button */}
        {blogData.length > 3 && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-blue-700 hover:bg-blue-900 text-white font-semibold px-6 py-3 rounded-md transition duration-300 ease-in-out"
            >
              {showAll ? "Less Posts" : "More Posts"}
            </button>
          </div>
        )}
      </section>
    </>
  );
};

export default Blog;
