import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state;

  const [showGif, setShowGif] = useState(false);
  const [isOrdered, setIsOrdered] = useState(false);
  const [address, setAddress] = useState("");
  const [locationAllowed, setLocationAllowed] = useState(false);

  if (!product) {
    return <h3>No Payment Data</h3>;
  }

  // 💰 Calculations
  const gst = product.price * 0.18;
  const delivery = 100;
  const total = product.price + gst + delivery;

  const handleClick = () => {
    if (!isOrdered) {
      // 📍 Try to get current location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;

            const currentLocation = `Lat: ${lat.toFixed(
              4
            )}, Lon: ${lon.toFixed(4)}`;

            setAddress(currentLocation);
            setLocationAllowed(true);

            setShowGif(true);
            setIsOrdered(true);
          },
          () => {
            alert("Location denied! Please enter manually.");
          }
        );
      } else {
        alert("Geolocation not supported!");
      }
    } else {
      // ❗ Ensure address is present
      if (!address) {
        alert("Please enter delivery address");
        return;
      }

      // 🧾 Save Bill
      const newBill = {
        ...product,
        gst,
        delivery,
        total,
        address,
        date: new Date().toLocaleString()
      };

      const oldBills =
        JSON.parse(localStorage.getItem("bills")) || [];

      const updatedBills = [...oldBills, newBill];

      localStorage.setItem("bills", JSON.stringify(updatedBills));

      // 👉 Go Invoice
      navigate("/invoice", {
        state: newBill
      });
    }
  };

  return (
    <div className="payment-wrapper">
      <div className="payment-card">

        <h2>Checkout</h2>

        <div className="product-box">
          <img src={product.image} alt={product.name} />
          <h4>{product.name}</h4>
          <p>Price: ₹{product.price}</p>
          <p>GST: ₹{gst.toFixed(2)}</p>
          <p>Delivery: ₹{delivery}</p>
          <h3>Total: ₹{total.toFixed(2)}</h3>
        </div>

        {/* 📍 Address Input */}
        <input
          type="text"
          placeholder="Enter Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="address-input"
        />

        {/* Show location */}
        {address && <p className="address-text">📍 {address}</p>}

        {/* 🔘 Button */}
        <button className="cod-btn" onClick={handleClick}>
          {isOrdered ? "View Bill" : "Cash on Delivery"}
        </button>

        {/* 🎉 GIF */}
        {showGif && (
          <div className="gif-box">
            <img
              src="https://pacificpackersandmovers.com/images/5.gif"
              alt="success"
            />
            <p>Order Placed Successfully 🎉</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Payment;