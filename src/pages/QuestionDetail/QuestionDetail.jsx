import { useEffect, useState } from "react";
import axios from "../../axios/axiosConfig";
import { useParams } from "react-router-dom";
import AnswerBlock from "../AnswerBlock/AnswerBlock";

const QuestionDetail = () => {
  const { id } = useParams();
  const [question, setQuestion] = useState(null); 
  const [answers, setAnswers] = useState([]);
  const [answer, setAnswer] = useState("");

  // Builds configuration headers with bearer token for secure backend routes
  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return { headers: { Authorization: `Bearer ${token}` } };
  };

  // Extracts current logged-in user's ID from local JWT storage safely
  const getCurrentUserId = () => {
    const token = localStorage.getItem("token");
    if (!token) return null;
    try {
      const payload = JSON.parse(window.atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return payload.id || payload.user_id;
    } catch (e) { return null; }
  };

  // Fetches core question details and associated answers array from backend APIs
  const fetchPageData = async () => {
    try {
      if (!id) return;
      const answersRes = await axios.get(`/answers/${id}`, getAuthHeaders());
      setAnswers(answersRes.data.answers || []);
      
      const questionRes = await axios.get(`/questions/${id}`, getAuthHeaders());
      setQuestion(questionRes.data.question || questionRes.data);
    } catch (error) { 
      console.error("Error fetching data:", error); 
    }
  };
  
  useEffect(() => { 
    if (id) fetchPageData(); 
  }, [id]);

  // Submits a newly composed answer back to the cloud ecosystem database
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/answers", { question_id: id, answer }, getAuthHeaders());
      setAnswer("");
      fetchPageData(); 
    } catch (error) { 
      alert("Failed to post answer"); 
    }
  };

  // Dispatches main question voting analytics (upvote/downvote) to backend
  const handleQuestionVote = async (voteType) => {
    try {
      const res = await axios.put(`/questions/${id}/${voteType}`, {}, getAuthHeaders());
      setQuestion((prev) => ({
        ...prev,
        upvotes_count: res.data.upvotes_count,
        downvotes_count: res.data.downvotes_count,
        upvotes: res.data.upvotes || prev.upvotes,
        downvotes: res.data.downvotes || prev.downvotes,
      }));
    } catch (error) { 
      console.error("Question vote error:", error.message); 
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto", fontFamily: "sans-serif" }}>
      
      {/* 1. MAIN QUESTION HEADER BLOCK */}
      {question && (
        <div style={{ display: "flex", gap: "20px", marginBottom: "30px", paddingBottom: "20px", borderBottom: "2px solid #e5e7eb" }}>
          
          {/* Question Voting Panel */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", backgroundColor: "#f3f4f6", padding: "6px 10px", borderRadius: "6px" }}>
            <button onClick={() => handleQuestionVote("upvote")} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: question.upvotes?.includes(getCurrentUserId()) ? "#4f46e5" : "#9ca3af" }}>▲</button>
            <span style={{ fontWeight: "bold" }}>{(question.upvotes_count || 0) - (question.downvotes_count || 0)}</span>
            <button onClick={() => handleQuestionVote("downvote")} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: question.downvotes?.includes(getCurrentUserId()) ? "#ef4444" : "#9ca3af" }}>▼</button>
          </div>
          
          {/* Question Meta Info */}
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: "28px", margin: "0 0 10px 0" }}>{question.title}</h1>
            <p style={{ lineHeight: "1.6", whiteSpace: "pre-line" }}>{question.description}</p>
            <small style={{ color: "#9ca3af" }}>Asked by: <strong>{question.user_name || "Anonymous"}</strong></small>
          </div>
        </div>
      )}

      <h2>Answers</h2>

      {/* 2. RENDER SEPARATED ANSWER COMPONENTS LIST */}
      <div style={{ marginBottom: "30px" }}>
        {answers.map((a) => (
          <AnswerBlock
            key={a.answer_id}
            answerData={a}
            currentUserId={getCurrentUserId()}
            getAuthHeaders={getAuthHeaders}
            setAnswers={setAnswers}
          />
        ))}
      </div>

      {/* 3. POST NEW ANSWER COMPONENT FORM */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <h3>Your Answer</h3>
        <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} required style={{ padding: "12px", borderRadius: "6px", border: "1px solid #d1d5db", minHeight: "120px" }} />
        <button type="submit" style={{ padding: "10px 20px", backgroundColor: "#4f46e5", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "600", alignSelf: "flex-start" }}>Post Answer</button>
      </form>
    </div>
  );
};

export default QuestionDetail;