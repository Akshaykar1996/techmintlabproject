// Footer.jsx
import React from "react";
import { FaFacebookF, FaLinkedinIn, FaGithub, FaInstagram, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white pt-5 border-top">
      <div className="container">
        <div className="row g-4">
          {/* Logo & Contact */}
          <div className="col-12 col-md-4 text-center text-md-start">
            <img src="logo.jpg" alt="TechMint Logo" height="50" />
            <p className="mt-2 mb-1">info@techmintlab.com</p>
            <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-2">
              <a href="#"><FaFacebookF size={20} /></a>
              <a href="#"><FaLinkedinIn size={20} /></a>
              <a href="#"><FaGithub size={20} /></a>
              <a href="#"><FaInstagram size={20} /></a>
            </div>
          </div>

          {/* Services */}
          <div className="col-6 col-md-3">
            <h6 className="fw-bold">Our Services</h6>
            <ul className="list-unstyled mt-3">
              <li>Mobile App Development</li>
              <li>Web Application Development</li>
              <li>Custom Software Solutions</li>
              <li>UI/UX Design Services</li>
              <li>Cloud & DevOps</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-3">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled mt-3">
              <li>Case Studies</li>
              <li>Our Technologies</li>
              <li>Development Process</li>
              <li>Careers</li>
              <li>Blog</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-12 col-md-2">
            <h6 className="fw-bold">Get Tech Insights</h6>
            <p className="text-muted">
              Subscribe to our newsletter for tech trends and updates
            </p>
            <form className="d-flex flex-wrap">
              <input
                type="email"
                className="form-control mb-2 flex-grow-1"
                placeholder="Your Email"
              />
              <button type="submit" className="btn btn-primary ms-md-2 w-100 w-md-auto">
                &#10148;
              </button>
            </form>
            <div className="mt-3 small">
              <p className="mb-1"><FaPhoneAlt /> +91-7027944324</p>
              <p><FaMapMarkerAlt /> Karnal, Haryana, India</p>
            </div>
          </div>
        </div>

        <hr className="my-4" />

        {/* Bottom Section */}
        <div className="row">
          <div className="col text-center small">
            <p className="mb-1">
              Copyright © 2023 <strong>TechMintLab</strong>. All Rights Reserved.
            </p>
            <p>
              <a href="#" className="text-danger">Privacy Policy</a> |{" "}
              <a href="#" className="text-danger">Terms of Service</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
