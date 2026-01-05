import React, { useState } from 'react';
import './About.css';
import aboutImage from '../assets/profile4.png';
import Tilt from 'react-parallax-tilt';

const About = () => {
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <section className="about-section" id="about-me">
      <div className="about-container">
        <div className="about-row">
          
          {/* About Image */}
          <div className="about-col-img">
            <Tilt perspective={1000} glareEnable={true} glareMaxOpacity={0.45} scale={1.05} transitionSpeed={1000} tiltMaxAngleX={15} tiltMaxAngleY={15}>
              <img 
                src={aboutImage} 
                alt="About Shubham" 
                className="about-img" 
              />
            </Tilt>
          </div>

          {/* About Content */}
          <div className="about-col-content">
            <h2 className="about-title">About Me</h2>
            <h3 className="about-subtitle">Full Stack Developer</h3>
            <p className="about-description">
              I am a passionate Full Stack Developer with a knack for building efficient and scalable web applications. 
              With experience in modern JavaScript frameworks and backend technologies, I love solving complex problems 
              and delivering high-quality software solutions.
            </p>
            
            <div className="tab-titles">
              <p className={`tab-links ${activeTab === 'skills' ? 'active-link' : ''}`} onClick={() => setActiveTab('skills')}>Skills</p>
              <p className={`tab-links ${activeTab === 'experience' ? 'active-link' : ''}`} onClick={() => setActiveTab('experience')}>Experience</p>
              <p className={`tab-links ${activeTab === 'education' ? 'active-link' : ''}`} onClick={() => setActiveTab('education')}>Education</p>
            </div>

            <div className={`tab-contents ${activeTab === 'skills' ? 'active-tab' : ''}`}>
              <ul>
                <li><span>UI/UX</span><br/>Designing Web/App interfaces</li>
                <li><span>Web Development</span><br/>Web app Development</li>
                <li><span>App Development</span><br/>Building Android/iOS apps</li>
              </ul>
            </div>

            <div className={`tab-contents ${activeTab === 'experience' ? 'active-tab' : ''}`}>
              <ul>
                <li><span>2023 - Current</span><br/>Full Stack Developer at Tech Solutions</li>
                <li><span>2021 - 2023</span><br/>Frontend Developer at Creative Agency</li>
                <li><span>2020 - 2021</span><br/>Intern at Startup Inc.</li>
              </ul>
            </div>

            <div className={`tab-contents ${activeTab === 'education' ? 'active-tab' : ''}`}>
              <ul>
                <li><span>2021 - 2025</span><br/>B.Tech in Computer Science</li>
                <li><span>2020</span><br/>Higher Secondary Education</li>
                <li><span>2018</span><br/>High School Education</li>
              </ul>
            </div>

            <div className="about-buttons">
              <a href="#contact" className="btn-primary">Contact Me</a>
              <div className="social-links">
                <a href="#" className="glass-icon">IN</a>
                <a href="#" className="glass-icon">GH</a>
                <a href="#" className="glass-icon">TW</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;