import React from "react";
import "../Style/Navber.css";

const Navber = () => {
  return (
    <>
     <header className="header-area fixed-top bg-white shadow-sm">
  <nav className="navbar navbar-expand-lg navbar-light bg-white py-3">
    <div className="container">
      <a className="navbar-brand" href="/">
        <img src="logo.jpg" alt="Logo" height="40" />
      </a>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
        aria-controls="mainNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="mainNavbar">
        <ul className="navbar-nav ms-auto align-items-lg-center">
          <li className="nav-item">
            <a className="nav-link" href="#top">Home</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#services">Services</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#about">About</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#portfolio">Portfolio</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#video">Videos</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#contact">Contact Us</a>
          </li>
          <li className="nav-item ms-lg-3">
            <a className="now btn btn-danger px-4 py-2 rounded-pill" href="#contact">
              Contact Us Now
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</header>

    </>
  );
};

export default Navber;
