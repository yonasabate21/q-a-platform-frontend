import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../axios/axiosConfig";
import "./Register.css";

const Register = () => {
  const [form, setForm] = useState({
    email: "",
    first_name: "",
    last_name: "",
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("/users/register", form);
      navigate("/login");
    } catch (error) {
      console.log(error);
      alert("Registration failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Join the network</h2>

        <p>
          Already have an account? <Link to="/login">Signin</Link>
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <div className="name-row">
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              onChange={handleChange}
            />
            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              onChange={handleChange}
            />
          </div>

          <input
            type="text"
            name="username"
            placeholder="User Name"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button type="submit">Agree and Join</button>
        </form>

        <p className="terms">
          I agree to the <span>privacy policy</span> and{" "}
          <span>terms of service</span>.
        </p>

        <p>
          Already have an account? <Link to="/login">Signin</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;