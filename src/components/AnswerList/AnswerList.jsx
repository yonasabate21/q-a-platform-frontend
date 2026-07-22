import React, { useEffect, useState } from "react";
// import axios from "axios";
import axios from "../../axios/axiosConfig";

const AnswerList = ({ questionId }) => {
  const [answers, setAnswers] = useState([]);

  const fetchAnswers = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/answers/${questionId}`
      );
      setAnswers(res.data);
    } catch (error) {
      console.log("Get Answers Error:", error);
    }
  };

  useEffect(() => {
    if (questionId) {
      fetchAnswers();
    }
  }, [questionId]);

  return (
    <div>
      <h3>Answers</h3>

      {answers.length === 0 ? (
        <p>No answers yet</p>
      ) : (
        answers.map((ans) => (
          <div key={ans.answer_id} style={{ border: "1px solid #ddd", margin: "10px", padding: "10px" }}>
            <p>{ans.answer}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default AnswerList;