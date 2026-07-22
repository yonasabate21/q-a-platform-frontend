import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const QuestionList = () => {
  const [questions, setQuestions] = useState([]);

  const fetchQuestions = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/questions");
      setQuestions(res.data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  return (
    <div>
      <h2>All Questions</h2>

      {questions.length === 0 ? (
        <p>No questions yet</p>
      ) : (
        questions.map((q) => (
          <div key={q._id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
            <Link to={`/question/${q._id}`}>
              <h3>{q.title}</h3>
            </Link>
            <p>{q.description?.slice(0, 80)}...</p>
          </div>
        ))
      )}
    </div>
  );
};

export default QuestionList;