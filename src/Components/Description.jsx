import { useParams } from "react-router-dom";
import { blogData } from "../data"; // Assuming you have a data file with blog data
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { useRef } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Description = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const commentFormRef = useRef(null);

  const post = blogData.find((item) => item.id.toString() === id.toString());

  if (!post) {
    return <div className="text-center text-white py-20">Post not found</div>;
  }

  const [username, setUsername] = useState("");
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editCommentId, setEditCommentId] = useState(null);

  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    if (!id) return; // Ensure id is defined

    const stored = localStorage.getItem(`comments-${id}`);
    if (stored) {
      setComments(JSON.parse(stored));
    }
    setHasLoaded(true);
  }, [id]);

  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem(`comments-${id}`, JSON.stringify(comments));
    }
  }, [comments, id, hasLoaded]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !comment.trim()) {

      toast.error("Try again—looks like something’s blank.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        // theme: "dark",
      })
    
    return
    }
  
  if (editMode) {
    const updatedComments = comments.map((c) =>
      c.id === editCommentId ? { ...c, username, text: comment } : c
    );
    setComments(updatedComments);
    setEditMode(false);
    setEditCommentId(null);
    toast.success("That glow-up was worth it! Changes saved", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "dark",
    });
  } else {
    const newComment = {
      id: Date.now(),
      username,
      text: comment,
      date: new Date().toLocaleString(),

    };
    toast.success("All set! Comment delivered! ✅", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "dark",
    });
    setComments([newComment, ...comments]);
  }
  setUsername("");
  setComment("");

}


const handleEdit = (comment) => {
  setEditMode(true);
  setEditCommentId(comment.id);
  setUsername(comment.username);
  setComment(comment.text);

  commentFormRef.current?.scrollIntoView({ behavior: "smooth" });

};

//For deleting comment
const handleDelete = (id) => {
  const updatedComments = comments.filter((c) => c.id !== id);
  setComments(updatedComments);
  localStorage.setItem(
    `comments-${post.id}`,
    JSON.stringify(updatedComments)
  ); // or use id directly if preferred
  toast.info("Comment deleted successfully.", {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  theme: "dark",
});
  commentFormRef.current?.scrollIntoView({ behavior: "smooth" });

};

return (
  <>
    <div className="w-full h-full bg-[#c9c9b6] text-[#1a2238] flex flex-col items-center justify-center p-20">
      <ToastContainer />
      <div className="w-1/2 h-1/2 mb-10">
        <img src={post.image} alt={post.title} />
      </div>

      <div className="">
        <div className="mb-4 flex justify-between">
          <span className="font-medium">
            By {post.author} on {post.date}
          </span>
          <span className="p-4 border-spacing-7 rounded-lg hover:bg-[#bfa76a] bg-[#8c7d56]">
            {post.category}
          </span>
        </div>

        <div>
          <h1 className="text-4xl font-extrabold font-mono">{post.title}</h1>
          <p className="text-lg mt-4 font-mono font-semibold">
            {post.description}
          </p>
        </div>

        <button
          onClick={() => navigate("/")}
          className="bg-[#bfa76a] text-white px-4 py-2 rounded hover:bg-[#a88d4d] transition duration-300 mt-6"
        >
          Back to Home
        </button>
      </div>

      <hr className="my-10" />

      <h2 className="text-2xl font-bold text-blue-800 mb-4">
        Leave a Comment
      </h2>

      <form
        ref={commentFormRef}
        onSubmit={handleSubmit}
        className="space-y-4 bg-gray-50 p-6 rounded-lg shadow"
      >
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Your name"
          className="w-full border border-gray-300 px-4 py-2 rounded"
        />
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Your comment..."
          className="w-full border border-gray-300 px-4 py-2 rounded min-h-[100px]"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-800 text-white font-semibold px-6 py-2 rounded"
        >
          {editMode ? "Update Comment" : "Post Comment"}

        </button>
      </form>

      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-3 text-blue-700">Comments</h3>
        {comments.length === 0 ? (
          <p className="text-gray-500">No comments yet.</p>
        ) : (
          comments.map((c) => (
            <div key={c.id} className="bg-white shadow rounded p-4 mb-4">
              <div className="flex flex-col justify-between  text-sm mb-2 text-gray-500">
                <span className="font-medium text-blue-600">
                  {c.username}
                </span>
                <span>{c.date}</span>
              </div>

              <div className="flex justify-between">
                <p className="text-gray-800">{c.text}</p>
                <div className="flex">
                  <FiEdit
                    className="ml-2 text-green-600 cursor-pointer hover:text-green-800"
                    onClick={() => handleEdit(c)}
                  />
                  <FiTrash2
                    className=" ml-2 text-red-500 cursor-pointer hover:text-red-700"
                    onClick={() => handleDelete(c.id)}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  </>
);
};

export default Description;
