import React from "react";
import { FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import logo from "../assets/Logo.svg";

const Footer = () => {
  return (
    <div className="footer-section-wrapper">
      <div className="footer-section-one">
        <div className="footer-logo">
          <img src={logo} alt="" />
        </div>
        <div className="footer-icons">
          <FaYoutube />
          <FaTwitter />
          <FaLinkedin />
          <FaFacebook />
        </div>
      </div>
      <div className="footer-section-two">
        <div className="footer-section-col">
          <span>Quality</span>
          <span>Help</span>
          <span>Share</span>
          <span>Carrers</span>
          <span>Testimonials</span>
          <span>Work</span>
        </div>
        <div className="footer-section-col">
          <span>244-5333-9030</span>
          <span>hello@food.com</span>
          <span>hello@food.com</span>
          <span>hello@food.com</span>
        </div>
        <div className="footer-section-col">
          <span>Terms & Conditions</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
