import React from 'react'
import { FaGift, FaRocket, FaChartLine } from "react-icons/fa";

const AboutSection = () => {
  return (
    <>
     <section className="py-5" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6 text-center">
            <div
              style={{
              
                position: "relative",
                display: "inline-block",
                borderRadius: "50% 40% / 40% 50%",
                overflow: "hidden",
                border: "4px solid #ff6b6b",
                boxShadow: "0 0 20px rgba(255, 107, 107, 0.5)",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt="Team working"
                className="img-fluid"
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <h1 className="fw-bold mb-3" style={{ fontSize: "2.2rem" }}>
              <span style={{ background: "linear-gradient(90deg, #d63384, #0d6efd)", WebkitBackgroundClip: "text", color: "transparent" }}>
                Transform Your Business
              </span>{" "}
              With Our{" "}
              <span style={{ background: "linear-gradient(90deg, #0d6efd, #6610f2)", WebkitBackgroundClip: "text", color: "transparent" }}>
                Tech Solutions
              </span>{" "}
              &{" "}
              <span className="text-danger">
                Digital Expertise
              </span>
            </h1>

            <p className="text-muted mb-4">
              TechMintLab is a premier IT development company specializing in creating cutting-edge mobile apps, websites, and desktop software solutions tailored to your business needs.
            </p>

            <div className="row text-center g-4">
              <div className="col-12 col-sm-4">
                <FaGift size={32} className="text-danger mb-2" />
                <h3 className="fw-bold">30+</h3>
                <p className="text-danger mb-1">Mobile Apps</p>
                <small className="text-muted">
                  Built with Flutter, React Native, and native technologies
                </small>
              </div>

              <div className="col-12 col-sm-4">
                <FaRocket size={32} className="text-danger mb-2" />
                <h3 className="fw-bold">120+</h3>
                <p className="text-danger mb-1">Web Projects</p>
                <small className="text-muted">
                  Developed using modern frameworks like React and Angular
                </small>
              </div>

              <div className="col-12 col-sm-4">
                <FaChartLine size={32} className="text-danger mb-2" />
                <h3 className="fw-bold">95%</h3>
                <p className="text-danger mb-1">Client Retention</p>
                <small className="text-muted">
                  Our commitment to quality keeps clients coming back
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default AboutSection