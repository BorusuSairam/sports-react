import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Buy.css";

const Buy = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state;

  // If no product (refresh issue)
  if (!product) {
    return (
      <div className="container text-center">
        <h3>No product selected</h3>
        <button onClick={() => navigate("/")}>
          Go Back
        </button>
      </div>
    );
  }

  // Images fallback
  const images =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  // STATES
  const [mainImage, setMainImage] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(product.price);
  const [stock, setStock] = useState(product.stock);

  // ➕ Increase
  const handleIncrease = () => {
    if (stock > 0) {
      setQuantity(quantity + 1);
      setPrice(price + product.price);
      setStock(stock - 1);
    }
  };

  // ➖ Decrease
  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
      setPrice(price - product.price);
      setStock(stock + 1);
    }
  };

  // Payment Navigation
  const handlePayment = () => {
    navigate("/payment", {
      state: {
        ...product,
        price: price,
        quantity: quantity,
      },
    });
  };

  return (
    <div className="container">
      <div className="product-layout">

        {/* LEFT SIDE */}
        <div>
          <div className="main-image-box">
            <img src={mainImage} alt={product.name} />
          </div>

          <div className="thumbnail-container">
            {images.map((img, index) => (
              <div
                key={index}
                className={`thumbnail ${
                  mainImage === img ? "active-thumb" : ""
                }`}
                onClick={() => setMainImage(img)}
              >
                <img src={img} alt="thumb" />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="product-details">
          <h2>{product.name}</h2>

          {/* PRICE + QUANTITY */}
          <h4 className="price">
            ₹{price}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                marginLeft: "15px",
              }}
            >
              <button
                className="minus-btn"
                onClick={handleDecrease}
                disabled={quantity === 1}
              >
                −
              </button>

              <span style={{ margin: "0 10px", fontWeight: "bold" }}>
                {quantity}
              </span>

              <button
                className="plus-btn"
                onClick={handleIncrease}
                disabled={stock === 0}
              >
                +
              </button>
            </div>
          </h4>

          {/* STOCK */}
          <p className="stock">
            Available Stock: {stock > 0 ? stock : "Out of Stock"}
          </p>

          {/* DESCRIPTION */}
          <p className="description">
            {product.description}
          </p>

          {/* BUTTON */}
          <button
            className="payment-btn"
            onClick={handlePayment}
            disabled={stock === 0 && quantity === 0}
          >
            Proceed to Payment
          </button>
        </div>

      </div>
    </div>
  );
};

export default Buy;