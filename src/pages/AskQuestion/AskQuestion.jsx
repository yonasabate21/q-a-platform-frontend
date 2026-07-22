import { useState } from "react";
import axios from "../../axios/axiosConfig";
import { useNavigate } from "react-router-dom";

const AskQuestion = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    tag: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("/questions", form);
      alert("Question posted successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Failed to post question");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Ask a Question</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Question title"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Describe your question"
          onChange={handleChange}
        />

        <input
          type="text"
          name="tag"
          placeholder="Tag (e.g. JavaScript)"
          onChange={handleChange}
        />

        <button type="submit">Post Question</button>
      </form>
    </div>
  );
};

export default AskQuestion;