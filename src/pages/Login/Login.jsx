import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../axios/axiosConfig";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/users/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (error) {
  console.log("LOGIN ERROR:", error.response?.data);
}
  };

  return (
    <div className="login-container">
      
      {/* LEFT SIDE (FORM) */}
      <div className="login-form">
        <h2>Login to your account</h2>

        <p>
          Dont have an account?{" "}
          <Link to="/register">Create a new account</Link>
        </p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Your Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Your Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">submit</button>
        </form>

        <p>
          <Link to="/register">Create an account?</Link>
        </p>
      </div>

      {/* RIGHT SIDE (INFO) */}
      <div className="login-info">
        <h1>Programing Networks Q&A</h1>

        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          Quidem voluptate officiis beatae nobis pariatur omnis facere.
        </p>

        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          Quidem voluptate officiis beatae nobis pariatur omnis facere.
        </p>

        <button>HOW IT WORKS</button>
      </div>
    </div>
  );
};

export default Login;