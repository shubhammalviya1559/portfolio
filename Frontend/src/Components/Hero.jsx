import React, { useState } from "react";
import "./Hero.css";
import profilePic from "../assets/profile5.png";
import "@fortawesome/fontawesome-free/css/all.min.css";


const Hero = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0, scale: 1 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    
    // Calculate rotation (max 20 degrees)
    const tiltX = (0.5 - y) * 20; 
    const tiltY = (x - 0.5) * 20;

    setTilt({ x: tiltX, y: tiltY, scale: 1.05 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, scale: 1 });
  };

  return (
    <section className="hero-container" id="about">
      <div className="hero-wrapper">

        {/* LEFT CONTENT */}
        <div className="hero-content">
          <h2 className="name-text">Hi, I'am <span className="text-gradient">Shubham</span></h2>
          <h1 className="role-text">Full Stack Developer</h1>

          {/* SOCIAL ICONS */}
               <div className="hero-socials">
            <a href="#" className="social-circle instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://linkedin.com" className="social-circle linkedin">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://github.com" className="social-circle github">
              <i className="fab fa-github"></i>
            </a>
            <a href="#" className="social-circle whatsapp">
              <i className="fab fa-whatsapp"></i>
            </a>
            <a href="#" className="social-circle telegram">
              <i className="fab fa-telegram-plane"></i>
            </a>
          </div>

          {/* BUTTONS */}
          <div className="hero-buttons">
            <a href="#contact" className="btn-primary">Hire Me</a>
            <a href="#cv" className="btn-outline">Download CV</a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image-section">
          <div className="circle-bg"></div>
          <img 
            src={profilePic} 
            alt="Profile" 
            className="hero-img"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${tilt.scale}, ${tilt.scale}, ${tilt.scale})`,
              transition: tilt.scale > 1 ? 'transform 0.1s ease' : 'transform 0.5s ease'
            }}
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
