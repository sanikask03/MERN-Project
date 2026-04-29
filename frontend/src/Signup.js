import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./App.css";

function Signup() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });

  const signupUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        data
      );

      alert(res.data.msg);

      if (res.data.msg === "Signup Success") {
        navigate("/login");
      }
    } catch (error) {
      alert("Signup Failed");
    }
  };

  return (
    <div className="container">
      <h1>Signup</h1>

      <input
        placeholder="First Name"
        onChange={(e) => setData({ ...data, firstName: e.target.value })}
      />

      <input
        placeholder="Last Name"
        onChange={(e) => setData({ ...data, lastName: e.target.value })}
      />

      <input
        placeholder="Email"
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />

      <button onClick={signupUser}>Signup</button>

      <p>
        Already have account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Signup;