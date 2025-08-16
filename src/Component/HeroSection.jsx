import React from "react";
import "./HeroSection.css"; // custom styling for colors & spacing
import HeroCarousel from "./HeroCarousel";

const HeroSection = () => {
  return (
    <section className="hero-section py-5 ">
      <div className="container">
        <HeroCarousel/>
      </div>
      <div className="col-lg-6 col-md-6 d-none d-md-block tem-image">
            <img
              src="https://techmintlab.com/assets/images/banner-right-image.png"
              alt="Team working"
              className="img-fluid w-100"
            />
          </div>
    </section>
  );
};

export default HeroSection;
