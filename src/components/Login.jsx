import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"
let Login=()=>{
    let[data,setData]=useState({email:"",password:""})
    let[error,setError]=useState("")
    let navigate=useNavigate()
    let change=(e)=>{
              setData({...data,[e.target.name]:e.target.value})
    }
 let loginform = async () => {


  try {
    let result = await axios.get(`http://localhost:4040/users`);
    let users = result.data;

    let lastuser = users[users.length - 1];

    if (
      lastuser.email === data.email &&
      lastuser.password === data.password
    ) {
      setError(""); 
      alert("Login Successful ✅");
      localStorage.setItem("user",JSON.stringify(lastuser))
      navigate("/")
    } else {
      setError("User Not Found ❌");

    }

  } catch (err) {
    console.log(err);
  }
};

    return<div div className="login-container">
    <form action="" onSubmit={loginform}>
        <input type="email" name="email" onChange={change} placeholder="Enter Email"/>
        <input type="password" name="password" onChange={change} placeholder="Enter Password"/>
        <p>{error?error:""}</p>
        <button type="submit">Submit</button>
    </form>
    </div>
}
export default Login