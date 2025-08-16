import React, { useEffect } from "react";
import { Carousel } from "bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./HeroCarousel.css";

const HeroCarousel = () => {
  const slides = [
    {
      id: 1,
      subtitle: "CUSTOM SOFTWARE DEVELOPMENT",
      title: (
        <>
          Transform <span className="text-primary">your ideas</span> into{" "}
          <span className="text-danger">powerful software</span>
        </>
      ),
      description:
        "We develop premium, scalable software solutions tailored to your business needs using React, Angular, Node.js, Python, and other modern frameworks.",
    },
  {
      id: 2,
      subtitle: "CUSTOM SOFTWARE DEVELOPMENT",
      title: (
        <>
          Transform <span className="text-primary">your ideas</span> into{" "}
          <span className="text-danger">powerful software</span>
        </>
      ),
      description:
        "We develop premium, scalable software solutions tailored to your business needs using React, Angular, Node.js, Python, and other modern frameworks.",
    },
    {
      id: 3,
      subtitle: "CUSTOM SOFTWARE DEVELOPMENT",
      title: (
        <>
          Transform <span className="text-primary">your ideas</span> into{" "}
          <span className="text-danger">powerful software</span>
        </>
      ),
      description:
        "We develop premium, scalable software solutions tailored to your business needs using React, Angular, Node.js, Python, and other modern frameworks.",
    },
    {
      id: 4,
      subtitle: "CUSTOM SOFTWARE DEVELOPMENT",
      title: (
        <>
          Transform <span className="text-primary">your ideas</span> into{" "}
          <span className="text-danger">powerful software</span>
        </>
      ),
      description:
        "We develop premium, scalable software solutions tailored to your business needs using React, Angular, Node.js, Python, and other modern frameworks.",
    },
  ];

  useEffect(() => {
    const myCarousel = document.querySelector("#heroCarousel");
    if (myCarousel) {
      new Carousel(myCarousel, {
        interval: 5000, 
        ride: "carousel",
        pause: false, 
        wrap: true, 
      });
    }
  }, []);

  return (
    <div
      id="heroCarousel"
      className="carousel slide"
    >
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
          >
            <div className="container col-lg-9 text-center text-lg-start py-5">
              <p className="text-danger fw-semibold mb-2">{slide.subtitle}</p>
                <h1 className="fw-bold mb-3 hero-title">{slide.title}</h1>
              <p className="text-muted mb-4">{slide.description}</p>

              <div className="d-flex flex-wrap gap-3">
                <a href="#services" className="btn-service px-4">
                  Explore Our Services
                </a>
                <a
                  href="tel:+917027944324"
                  className="btn-num  d-flex align-items-center gap-2"
                >
                  <i className="fa-solid fa-phone"></i> +91-7027944324
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to={index}
            className={index === 0 ? "active" : ""}
            aria-current={index === 0 ? "true" : "false"}
            aria-label={`Slide ${index + 1}`}
          >{index + 1}</button>
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
