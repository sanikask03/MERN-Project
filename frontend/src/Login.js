import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./App.css";

function Login() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const loginUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signin",
        data
      );

      alert(res.data.msg);

      // Redirect to dashboard after success
      if (
        res.data.msg === "Login Success" ||
        res.data.msg === "Login Successfully"
      ) {
        navigate("/dashboard");
      }

    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <div className="container">
      <h1>Login</h1>

      <input
        placeholder="Email"
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />

      <button onClick={loginUser}>Login</button>

      <p>
        New User? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}

export default Login;