import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import About from "./components/About";
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";
import Whishlist from "./components/Whishlist";
import Buy from "./components/Buy";  // ✅ Import added
import Payment from "./Payment";
import Invoice from "./components/Invoice";
import Bills from "./components/Bills";


let App = () => {

  const [wishlist, setWishlist] = useState([]);

  return (
    <BrowserRouter>
      <Header wishlistCount={wishlist.length} />

      <Routes>

        <Route
          path="/"
          element={
            <About
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />

        <Route path="/login" element={<Login />} />

        <Route
          path="/wishlist"
          element={<Whishlist wishlist={wishlist} />}
        />

        <Route path="/buy" element={<Buy />} />   {/* ✅ Buy Route */}

<Route path="/payment" element={<Payment />} />
<Route path="/invoice" element={<Invoice />} />
<Route path="/bills" element={<Bills/>} />

        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />



      </Routes>
    </BrowserRouter>
  );
};

export default App;

