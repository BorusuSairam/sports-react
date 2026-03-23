import React from "react";
import "./Wishlist.css";
import { useNavigate } from "react-router-dom";

let Whishlist = ({ wishlist }) => {
  const navigate = useNavigate();

const handleBuy = (product) => {
  navigate("/buy", { state: product });
};
  return (
   <div className="wishlist-container">
     <div className="container mt-4">
      <h2 className="wishlist-title">My Wishlist ❤️</h2>

      {wishlist.length === 0 ? (
        <h4 className="empty-text">No products in wishlist</h4>
      ) : (
        <div className="row">
          {wishlist.map((product) => (
            <div className="col-md-4 mb-4" key={product.id}>
              <div className="wishlist-card">

                <div className="image-wrapper">
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </div>

                <div className="card-body">
                  <h5>{product.name}</h5>
                  <p>₹{product.price}</p>

                  <button className="buy-btn"  onClick={() => handleBuy(product)}>
                    Buy Now
                  </button>

                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
   </div>
  );
};

export default Whishlist;
