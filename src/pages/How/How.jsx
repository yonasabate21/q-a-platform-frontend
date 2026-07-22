import React from "react";

const How = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>How It Works</h1>

      <div style={styles.card}>
        <h2>1. Ask a Question</h2>
        <p>
          Click on the "Ask Question" button, write a clear title and detailed
          description, then submit your question.
        </p>
      </div>

      <div style={styles.card}>
        <h2>2. Get Answers</h2>
        <p>
          Other users in the community will see your question and provide
          helpful answers.
        </p>
      </div>

      <div style={styles.card}>
        <h2>3. Choose Best Answer</h2>
        <p>
          Review the answers and select the most helpful one (if your system
          supports it).
        </p>
      </div>

      <div style={styles.card}>
        <h2>4. Community Rules</h2>
        <ul>
          <li>Be respectful to others</li>
          <li>Ask clear and meaningful questions</li>
          <li>Avoid spam or unrelated content</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "Arial",
  },
  title: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#333",
  },
  card: {
    backgroundColor: "#f5f5f5",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "10px",
  },
};

export default How;