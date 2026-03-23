import React, { useEffect, useState } from "react";
import "./Header.css";
import { NavLink } from "react-router-dom";
let Header=({ wishlistCount })=>{
  let[data,setData]=useState(null)
  useEffect(()=>{
    setData(JSON.parse(localStorage.getItem("user")))
  },[])
  let handlelogout=()=>{
    localStorage.removeItem("user")
    setData(null)
  }
    return<>
      <div id="header">
        <img src="https://img.freepik.com/free-vector/sport-text-banner-poster-design_1308-132612.jpg?semt=ais_hybrid&w=740&q=80" alt="" id="logo"/>
        <NavLink to=""><button>About</button></NavLink>
          <NavLink to="/wishlist"><button>Whishlist ({wishlistCount})</button></NavLink>
         <NavLink to="/bills"><button>Bills</button></NavLink>
       <div id="authentication_field">
          {data?<><NavLink to="/profile"><button>Profile</button></NavLink>
    <button onClick={handlelogout}>Logout</button></>:
    <>
     <NavLink to="/login"><button>Login</button></NavLink>
        <NavLink to="/register"><button>Register</button></NavLink></>

  }
       </div>
      </div>
    </>
}
export default Header
