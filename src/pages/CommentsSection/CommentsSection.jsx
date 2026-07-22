import { useState } from "react";
import axios from "../../axios/axiosConfig";
import { IoMdSend } from "react-icons/io"; // 👈 Beautiful clean send icon

const CommentsSection = ({ answerId, initialComments, getAuthHeaders, setAnswers }) => {
  const [commentText, setCommentText] = useState("");

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const res = await axios.post(
        `/answer/${answerId}/comment`,
        { comment_text: commentText },
        getAuthHeaders()
      );

      if (res.data.success) {
        setCommentText(""); 
        setAnswers((prevAnswers) =>
          prevAnswers.map((item) =>
            item.answer_id === answerId ? { ...item, comments: res.data.comments } : item
          )
        );
      }
    } catch (error) {
      console.error("Error adding comment:", error);
      alert("Failed to post comment");
    }
  };

  return (
    <div style={{ paddingLeft: "60px", marginTop: "15px", width: "100%", boxSizing: "border-box" }}>
      
      {/* 1. List of comments */}
      {initialComments && initialComments.map((c) => (
        <div key={c._id} style={{ 
          padding: "8px 0", 
          borderTop: "1px dashed #f3f4f6", 
          fontSize: "13px", 
          color: "#4b5563" 
        }}>
          <strong style={{ color: "#374151" }}>{c.username}: </strong>
          <span>{c.comment_text}</span>
        </div>
      ))}

      {/* 2. Compact clean submission form */}
      <form onSubmit={handleCommentSubmit} style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Write a comment clarification..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          required
          style={{ 
            flex: 1, 
            padding: "8px 12px", 
            fontSize: "13px", 
            borderRadius: "6px", 
            border: "1px solid #d1d5db",
            outline: "none"
          }}
        />
        <button type="submit" style={{ 
          padding: "8px 14px", 
          backgroundColor: "#4f46e5", 
          color: "white", 
          border: "none", 
          borderRadius: "6px", 
          cursor: "pointer", 
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <IoMdSend size={16} /> {/* 👈 Send icon */}
        </button>
      </form>
    </div>
  );
};

export default CommentsSection;