import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [signup, setSignup] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });

  const [login, setLogin] = useState({
    email: "",
    password: ""
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (user) {
      setIsLoggedIn(true);
      setUsername(user);
    }
  }, []);

  const signupUser = async () => {
    if (
      !signup.firstName ||
      !signup.lastName ||
      !signup.email ||
      !signup.password
    ) {
      alert("Please fill all signup fields");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        signup
      );

      alert(res.data.msg);
    } catch (error) {
      alert("Signup Failed");
    }
  };

  const loginUser = async () => {
    if (!login.email || !login.password) {
      alert("Please fill email and password");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signin",
        login
      );

      alert(res.data.msg);

      if (res.data.msg === "Login Success") {
        localStorage.setItem("user", login.email);
        setUsername(login.email);
        setIsLoggedIn(true);
      }
    } catch (error) {
      alert("Login Failed");
    }
  };

  const logoutUser = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUsername("");
  };

  if (isLoggedIn) {
    return (
      <div className="container">
        <h1>Dashboard</h1>
        <h2>Welcome {username} 🎉</h2>
        <p>You are logged in successfully.</p>
        <button onClick={logoutUser}>Logout</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>MERN Authentication</h1>

      <h2>Signup</h2>

      <input
        placeholder="First Name"
        onChange={(e) =>
          setSignup({ ...signup, firstName: e.target.value })
        }
      />

      <input
        placeholder="Last Name"
        onChange={(e) =>
          setSignup({ ...signup, lastName: e.target.value })
        }
      />

      <input
        placeholder="Email"
        onChange={(e) =>
          setSignup({ ...signup, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setSignup({ ...signup, password: e.target.value })
        }
      />

      <button onClick={signupUser}>Signup</button>

      <hr />

      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) =>
          setLogin({ ...login, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setLogin({ ...login, password: e.target.value })
        }
      />

      <button onClick={loginUser}>Login</button>
    </div>
  );
}

export default App;