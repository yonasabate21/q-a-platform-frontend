import React, { useEffect, useState } from "react";
import axios from "axios"; 
import { Link } from "react-router-dom";

function HomePage (){
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Decodes the logged-in user's ID from the JWT token stored in localStorage
  const getCurrentUserId = () => {
    const token = localStorage.getItem("token");
    if (!token) return null;
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(window.atob(base64));
      return payload.id || payload.user_id;
    } catch (e) {
      console.error("Error decoding token:", e);
      return null;
    }
  };

  // Fetch all questions from the database
  const fetchQuestions = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:3000/api/questions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(res.data);

      setQuestions(res.data.questions || res.data || []);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching questions:", error.response?.data);
      setQuestions([]);
      setLoading(false);
    }
  };

  // Handles updating the upvote or downvote arrays in the backend database
  const handleVote = async (e, databaseId, voteType) => {
    e.preventDefault(); // Prevents the Link component from navigating to details view on click
    try {
      const token = localStorage.getItem("token");
      
      const res = await axios.put(
        `http://localhost:3000/api/questions/${databaseId}/${voteType}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Maps through previous states and applies the updated voting arrays/counts returned by the backend
      setQuestions((prevQuestions) =>
        prevQuestions.map((q) =>
          q.id === databaseId || q._id === databaseId
            ? {
                ...q,
                upvotes_count: res.data.upvotes_count,
                downvotes_count: res.data.downvotes_count,
                upvotes: res.data.upvotes || q.upvotes,
                downvotes: res.data.downvotes || q.downvotes,
              }
            : q
        )
      );
    } catch (error) {
      console.log(`Error processing ${voteType}:`, error.response?.data);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  return (
    <div style={styles.container}>
      
      {/* HEADER */}
      <div style={styles.header}>
        <h1>Welcome to Q&A Platform 🚀</h1>
        <p>Ask questions and get answers from the community</p>

        <Link to="/ask-question">
          <button style={styles.button}>Ask Question</button>
        </Link>
      </div>

      {/* CONTENT */}
      <div style={styles.section}>
        <h2>Latest Questions</h2>

        {loading ? (
          <p>Loading questions...</p>
        ) : questions.length === 0 ? (
          <p>No questions yet. Be the first to ask!</p>
        ) : (
          questions.map((q) => {
            const currentUserId = getCurrentUserId();
            const totalVotes = (q.upvotes_count || 0) - (q.downvotes_count || 0);
            const targetId = q.id || q._id;

            // Conditional states checking if current logged in user has voted on this question
            const hasUpvotedQuestion = q.upvotes?.includes(currentUserId);
            const hasDownvotedQuestion = q.downvotes?.includes(currentUserId);

            return (
              <Link
                key={targetId}
                to={`/question/${targetId}`}
                style={styles.questionCard}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                  
                  {/* LEFT: COLOR DYNAMIC VOTING PANEL */}
                  <div 
                    key={`vote-${targetId}`} 
                    style={{ 
                      display: "flex", 
                      flexDirection: "column", 
                      alignItems: "center", 
                      backgroundColor: "#f3f4f6", 
                      padding: "6px 10px", 
                      borderRadius: "6px", 
                      minWidth: "40px" 
                    }}
                  >
                    <button 
                      onClick={(e) => handleVote(e, targetId, "upvote")}
                      style={{ 
                        background: "none", 
                        border: "none", 
                        fontSize: "20px", 
                        cursor: "pointer", 
                        // Switches color to Indigo if active, otherwise displays standard Grey
                        color: hasUpvotedQuestion ? "#4f46e5" : "#9ca3af",
                        transform: hasUpvotedQuestion ? "scale(1.15)" : "scale(1)",
                        transition: "transform 0.2s ease, color 0.2s ease"
                      }}
                    >
                      ▲
                    </button>
                    <span style={{ fontWeight: "bold", fontSize: "14px", margin: "2px 0", color: "#374151" }}>
                      {totalVotes}
                    </span>
                    <button 
                      onClick={(e) => handleVote(e, targetId, "downvote")}
                      style={{ 
                        background: "none", 
                        border: "none", 
                        fontSize: "20px", 
                        cursor: "pointer", 
                        // Switches color to Crimson Red if active, otherwise displays standard Grey
                        color: hasDownvotedQuestion ? "#ef4444" : "#9ca3af",
                        transform: hasDownvotedQuestion ? "scale(1.15)" : "scale(1)",
                        transition: "transform 0.2s ease, color 0.2s ease"
                      }}
                    >
                      ▼
                    </button>
                  </div>

                  {/* RIGHT: TEXT PREVIEW */}
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: "0 0 5px 0", color: "#111827" }}>{q.title}</h3>
                    <p style={{ margin: "0", color: "#4b5563" }}>{q.description?.slice(0, 100)}...</p>
                  </div>

                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
};

export default HomePage;

const styles = {
  container: {
    padding: "20px",
    maxWidth: "900px",
    margin: "auto",
    fontFamily: "sans-serif"
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
    fontWeight: "600"
  },
  section: {
    marginTop: "20px",
  },
  questionCard: {
    display: "block",
    padding: "15px",
    marginBottom: "10px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    textDecoration: "none",
    color: "black",
    backgroundColor: "#ffffff",
    transition: "border-color 0.2s ease"
  },
};