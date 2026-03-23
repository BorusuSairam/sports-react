import axios from "axios";
import React, { useState } from "react";
import "./Register.css"
let Register = () => {

  let [data, setdata] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: ""
  });

  let [error, setError] = useState("");

  let change = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value });
  };

  let registerForm = async (e) => {
    e.preventDefault();

    let password = data.password;
    let confirmPassword = data.confirm_password;

    // Password validation
    if (password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError("Password must contain one uppercase letter");
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError("Password must contain one lowercase letter");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError("Password must contain one number");
      return;
    }

    if (!/[!@#$%^&*]/.test(password)) {
      setError("Password must contain one special character");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      let result= await axios.get(`http://localhost:4040/users`)
      let users=result.data
      let existingusers=users.find(u=>u.email==data.email)
      
    if (existingusers) {
      setError("Email already registered ❌");
      return;
    }
      await axios.post(`http://localhost:4040/users`, data);
      setError("")
      alert("Registration successful");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div id="body">
      <form onSubmit={registerForm}>
        <h1>Registration Form</h1>

        <input
          type="text"
          placeholder="Enter Name"
          name="name"
          onChange={change}
        />

        <input
          type="email"
          placeholder="Enter Mail ID"
          name="email"
          onChange={change}
        />

        <input
          type="password"
          placeholder="Enter Password"
          name="password"
          onChange={change}
        />

        <input
          type="password"
          placeholder="Enter Confirmation Password"
          name="confirm_password"
          onChange={change}
        />

        {/* ✅ Ternary Operator */}
        <p style={{ color: "red" }}>
          {error ? error : ""}
        </p>

        <button type="submit">Register</button>
      </form>
    </div>
  );
};
export default Register;

