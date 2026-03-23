import React from "react";
import { useLocation } from "react-router-dom";
import "./Invoice.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Invoice = () => {
  const location = useLocation();
  const product = location.state;

  if (!product) {
    return <h3 className="text-center mt-5">No Invoice Data</h3>;
  }

  const gst = product.price * 0.18;
  const delivery = 100;
  const total = product.price + gst + delivery;
  const date = new Date().toLocaleDateString();
  const invoiceNo = "INV" + Math.floor(Math.random() * 100000);

  // ✅ PDF Download
  const downloadPDF = () => {
    const input = document.getElementById("invoice-content");

    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
      pdf.save("Invoice.pdf");
    });
  };

  return (
    <div className="invoice-wrapper">

      <div className="invoice-card" id="invoice-content">

        <div className="invoice-header">
        <img src="https://img.freepik.com/free-vector/sport-text-banner-poster-design_1308-132612.jpg?semt=ais_hybrid&w=740&q=80" alt="" id="logo"/><br />
          <h2>SAIRAM SPORTS STORE</h2>
          <p>Invoice No: {invoiceNo}</p>
          <p>Date: {date}</p>
        </div>

        <hr />

        <div className="product-section">
          <img src={product.image} alt={product.name} />
          <div>
            <h4>{product.name}</h4>
            <p>{product.description}</p>
            <p>Base Price: ₹{product.price}</p>
          </div>
        </div>

        <div className="bill-section">
          <p>GST (18%): ₹{gst.toFixed(2)}</p>
          <p>Delivery Fee: ₹{delivery}</p>
          <hr />
          <h4>Total Amount: ₹{total.toFixed(2)}</h4>
        </div>

      </div>

      <button className="download-btn" onClick={downloadPDF}>
        Download Invoice PDF
      </button>

    </div>
  );
};

export default Invoice;