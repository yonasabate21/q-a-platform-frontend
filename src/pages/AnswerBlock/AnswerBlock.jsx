import { useState } from "react";
import axios from "../../axios/axiosConfig";
import CommentsSection from "../CommentsSection/CommentsSection";
import { FaCommentMedical } from "react-icons/fa"; // 👈 Icon for triggering comments

const AnswerBlock = ({ answerData, currentUserId, getAuthHeaders, setAnswers }) => {
  const a = answerData;
  
  // 👁️ State to toggle the visibility of the entire comments layout
  const [showComments, setShowComments] = useState(false);

  const totalScore = (a.upvotes_count || 0) - (a.downvotes_count || 0);
  const hasUpvoted = a.upvotes?.includes(currentUserId);
  const hasDownvoted = a.downvotes?.includes(currentUserId);

  const handleAnswerVote = async (voteType) => {
    try {
      const res = await axios.put(
        `/answers/${a.answer_id}/${voteType}`,
        {},
        getAuthHeaders()
      );

      setAnswers((prevAnswers) =>
        prevAnswers.map((item) =>
          item.answer_id === a.answer_id
            ? {
                ...item,
                upvotes_count: res.data.upvotes_count,
                downvotes_count: res.data.downvotes_count,
                upvotes: res.data.upvotes || item.upvotes,
                downvotes: res.data.downvotes || item.downvotes,
                user_reputation: res.data.user_reputation !== undefined ? res.data.user_reputation : item.user_reputation,
              }
            : item
        )
      );
    } catch (error) {
      console.error(`Error updating vote (${voteType}):`, error.message);
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      padding: "15px",
      marginBottom: "15px",
      border: "1px solid #e5e7eb",
      borderRadius: "10px",
      backgroundColor: "#ffffff",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "20px", width: "100%" }}>
        
        {/* ▲ / ▼ VOTING PANEL */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "#f3f4f6",
          padding: "6px 10px",
          borderRadius: "6px",
          minWidth: "40px",
        }}>
          <button onClick={() => handleAnswerVote("upvote")} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: hasUpvoted ? "#4f46e5" : "#9ca3af" }}>▲</button>
          <span style={{ fontWeight: "bold", fontSize: "14px", margin: "2px 0", color: "#374151" }}>{totalScore}</span>
          <button onClick={() => handleAnswerVote("downvote")} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: hasDownvoted ? "#ef4444" : "#9ca3af" }}>▼</button>
        </div>

        {/* ANSWER TEXT AND USER INFO */}
        <div style={{ flex: 1 }}>
          <p style={{ margin: "0 0 8px 0", color: "#1f2937", lineHeight: "1.5" }}>{a.answer}</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "between", width: "100%" }}>
            <div style={{ flex: 1 }}>
              <small style={{ color: "#6b7280", fontSize: "12px" }}>
                Answered by: <strong style={{ color: "#4b5563" }}>{a.user_name}</strong>
              </small>
              <span style={{ marginLeft: "6px", backgroundColor: "#eff6ff", color: "#2563eb", padding: "1px 5px", borderRadius: "4px", fontSize: "11px", fontWeight: "600" }}>
                ★ {a.user_reputation ?? 0}
              </span>
            </div>

            {/* ✉️ MESSAGE BUTTON TO TOGGLE COMMENTS */}
            <button 
              onClick={() => setShowComments(!showComments)} 
              style={{
                background: "none",
                border: "none",
                color: showComments ? "#4f46e5" : "#6b7280",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "14px",
                fontWeight: "500"
              }}
            >
              <FaCommentMedical size={18} />
              <span>{a.comments?.length || 0} Comments</span>
            </button>
          </div>
        </div>
      </div>

      {/* CONDITIONAL RENDER: Only loads when showComments is true */}
      {showComments && (
        <CommentsSection 
          answerId={a.answer_id}
          initialComments={a.comments}
          getAuthHeaders={getAuthHeaders}
          setAnswers={setAnswers}
        />
      )}
    </div>
  );
};

export default AnswerBlock;