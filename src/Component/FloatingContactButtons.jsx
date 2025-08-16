import React from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import "./FloatingContactButtons.css";

const FloatingContactButtons = () => {
  return (
    <div className="floating-buttons">
      <a
        href="https://wa.me/917027944324"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp"
      >
        <FaWhatsapp size={22} />
      </a>

      <a href="tel:+917027944324" className="btn-call">
        <FaPhoneAlt size={20} />
      </a>
    </div>
  );
};

export default FloatingContactButtons;
