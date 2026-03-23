import React, { useEffect, useState } from "react";
import "./Bills.css";

const Bills = () => {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    const storedBills =
      JSON.parse(localStorage.getItem("bills")) || [];
    setBills(storedBills);
  }, []);

  return (
    <div className="bills-wrapper">
      <h2>All Orders 🧾</h2>

      {bills.length === 0 ? (
        <p>No Orders Yet</p>
      ) : (
        <div className="cards-container">   {/* ✅ ADD THIS */}
          {bills.map((bill, index) => (
            <div className="bill-card" key={index}>
              <img src={bill.image} alt={bill.name} />
              <h3>{bill.name}</h3>
              <p>Price: ₹{bill.price}</p>
              <p>GST: ₹{bill.gst.toFixed(2)}</p>
              <p>Delivery: ₹{bill.delivery}</p>
              <h4>Total: ₹{bill.total.toFixed(2)}</h4>
              <p>Date: {bill.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bills;