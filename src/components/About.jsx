import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState, useEffect } from "react";
import sportsProducts from "../data";
import "./About.css";

let About = ({ wishlist, setWishlist }) => {

  /* ---------------- FILTER STATES ---------------- */

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [filteredProducts, setFilteredProducts] =
    useState(sportsProducts);

  /* ---------------- WISHLIST ---------------- */

const addToWishlist = (product) => {
  const exists = wishlist.find((item) => item.id === product.id);

  if (exists) {
    // Remove from wishlist
    setWishlist(wishlist.filter((item) => item.id !== product.id));
  } else {
    // Add to wishlist
    setWishlist([...wishlist, product]);
  }
};
  /* ---------------- FILTER LOGIC ---------------- */

  useEffect(() => {
    const result = sportsProducts.filter((product) => {

      const matchCategory =
        category === "All" ||
        product.category === category;

      const matchSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });

    setFilteredProducts(result);
  }, [search, category]);

  /* ---------------- 3D SLIDESHOW ---------------- */

  useEffect(() => {

    const slideImages = [
      "https://eu.dookan.com/cdn/shop/files/Cricket_Bat_Page.png?format=webp&v=1757319426&width=1420",
      "https://thumbs.dreamstime.com/b/pair-badminton-rackets-next-to-three-shuttlecocks-yellow-background-pair-badminton-rackets-next-to-three-shuttlecocks-151396562.jpg",
      "https://img.freepik.com/premium-vector/tennis-racket-ball-horizontal-banner-green-background-classic-tennis-game-concept_1117706-227.jpg",
      "https://img.freepik.com/premium-photo/black-basketball-against-basketball-backdrop-ring-dark-background-basketball-concept-sports-betting-copy-space-3d-illustration-3d-rendering_99433-9794.jpg",
      "https://media.gettyimages.com/id/1481427371/video/female-player-in-blue-jersey-jumping-high-into-the-air-and-hitting-the-volleyball.jpg?s=640x640&k=20&c=PTsPEUgZuvm_e9E59GBvAcCAoqp3cWmzkM-ePMX42Ts=",
      "https://www.worldsoccershop.com/wcm/connect/059dc1fe-9e78-4e86-aafa-ecb5ffd57593/1/WSS-Jerseys--155.jpg?MOD=AJPERES&CACHEID=ROOTWORKSPACE-059dc1fe-9e78-4e86-aafa-ecb5ffd57593/1-pI9qb6J",
      "https://media.istockphoto.com/id/654106834/photo/badminton-mixed-doubles.jpg?s=612x612&w=0&k=20&c=M2Unv8wit1nfOriRvgSiJQS9UcQYM9K-1773ogNmR8Q="
    ];

  const slideInfo = [

  {
    title: "Cricket Championship",
    text: "Experience the power and precision of professional cricket. From premium bats to match-quality balls, gear up like a champion and dominate the pitch."
  },

  {
    title: "Badminton Power Play",
    text: "Lightweight rackets and high-speed shuttlecocks designed for agility and control. Perfect your smash and rule the court with confidence."
  },

  {
    title: "Tennis Pro Series",
    text: "Step onto the court with top-quality rackets and tournament-grade balls. Built for performance, speed, and precision."
  },

  {
    title: "Basketball Arena",
    text: "Elevate your game with official size basketballs and high-performance gear. Dominate the court with power and skill."
  },

  {
    title: "Volleyball Action",
    text: "Feel the energy of competitive volleyball. Premium balls and professional gear designed for teamwork and precision."
  },

  {
    title: "Football League",
    text: "Play like a pro with high-quality footballs and jerseys. Built for speed, control, and ultimate match performance."
  },

  {
    title: "Badminton Mixed Doubles",
    text: "Experience the thrill of mixed doubles badminton. Fast rallies, smart strategy, and top-class equipment for every match."
  }

];

    const slideshow =
      document.getElementById("slideshow");

    const carousel =
      document.getElementById("carousel");

    const infoTitle =
      document.getElementById("info-title");

    const infoText =
      document.getElementById("info-text");

    if (!slideshow || !carousel) return;

    // 🔥 clear old slides (important)
    carousel.innerHTML = "";

    const size = 70;
    let currentSlide = 0;
    let isAnimating = false;

    const slides = slideImages.map((img) => {
      const div = document.createElement("div");
      div.className = "slide";
      div.style.backgroundImage = `url(${img})`;
      carousel.appendChild(div);
      return div;
    });

    function getSlideTransform(position) {
      const radius = size / 2;
      const angle = position * 47 + 141;
      const scale =
        position === 0 ? 5 :
        (position === -1 || position === 1 ? 3 : 1);

      return `rotate(${angle}deg)
              translateY(${radius}rem)
              rotate(${-angle}deg)
              scale(${scale})`;
    }

    function updateSlides() {
      const positions = [-2, -1, 0, 1, 2];

      slides.forEach((slide, i) => {
        let offset =
          (i - currentSlide + slides.length) %
          slides.length;

        if (offset > slides.length / 2)
          offset -= slides.length;

        if (positions.includes(offset)) {
          slide.style.display = "block";
          slide.style.transform =
            getSlideTransform(offset);
          slide.style.opacity = "1";
        } else {
          slide.style.display = "none";
          slide.style.opacity = "0";
        }
      });

      slideshow.style.backgroundImage =
        `url(${slideImages[currentSlide]})`;

      infoTitle.textContent =
        slideInfo[currentSlide].title;

      infoText.textContent =
        slideInfo[currentSlide].text;
    }

    function moveToSlide(target) {
      if (isAnimating) return;
      isAnimating = true;

      let diff =
        (target - currentSlide + slides.length) %
        slides.length;

      if (diff === 0) {
        isAnimating = false;
        return;
      }

      const step =
        diff > slides.length / 2 ? -1 : 1;

      let current = currentSlide;

      function animate() {
        current =
          (current + step + slides.length) %
          slides.length;

        currentSlide = current;
        updateSlides();

        if (current !== target) {
          setTimeout(animate, 300);
        } else {
          isAnimating = false;
        }
      }

      animate();
    }

    const leftArrow =
      document.querySelector(".arrow.left");

    const rightArrow =
      document.querySelector(".arrow.right");

    leftArrow.onclick = () =>
      moveToSlide(
        (currentSlide - 1 + slides.length) %
        slides.length
      );

    rightArrow.onclick = () =>
      moveToSlide(
        (currentSlide + 1) %
        slides.length
      );

    updateSlides();

    return () => {
      carousel.innerHTML = "";
    };

  }, []);

  /* ---------------- JSX ---------------- */

  return (
    <>
      {/* 3D Slideshow */}
      <div className="slideshow" id="slideshow">
        <div className="info-panel">
          <div className="info-title" id="info-title">
            Initial Title
          </div>
          <div className="info-text" id="info-text">
            Initial Text
          </div>
        </div>

        <div className="carousel-container">
          <div
            className="carousel"
            id="carousel"
          ></div>
        </div>

        <div className="arrow-controls">
          <button className="arrow left">
            &lt;
          </button>
          <button className="arrow right">
            &gt;
          </button>
        </div>
      </div>

      {/* Products Section */}
      <div className="container mt-4">
        <h2 className="text-center mb-4">
          Sports Products
        </h2>

        <div className="row mb-4">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search product..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>

          <div className="col-md-6">
            <select
              className="form-select"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              <option value="All">All</option>
              <option value="Cricket">
                Cricket
              </option>
              <option value="Football">
                Football
              </option>
              <option value="Tennis">
                Tennis
              </option>
            </select>
          </div>
        </div>

        <div className="row">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                className="col-md-4 mb-4"
                key={product.id}
              >
                <div className="card position-relative">

 <span
  onClick={() => addToWishlist(product)}
  className="wishlist-icon"
  style={{
    backgroundColor: wishlist.find(
      (item) => item.id === product.id
    )
      ? "red"
      : "black",
    color: wishlist.find(
      (item) => item.id === product.id
    )
      ? "white"
      : "red"
  }}
>
  ♥
</span>

               <div className="image-wrapper">
                   <img
                    src={product.image}
                    className="card-img-top"
                    alt={product.name}
                  />

               </div>
                  <div className="card-body">
                    <h5>
                      {product.name}
                    </h5>
                    <p>
                      ₹{product.price}
                    </p>
                  </div>

                </div>
              </div>
            ))
          ) : (
            <h4 className="text-center">
              No Products Found
            </h4>
          )}
        </div>
      </div>
    </>
  );
};

export default About;


