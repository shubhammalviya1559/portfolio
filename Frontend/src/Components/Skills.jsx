import React from 'react';
import './Skills.css';

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <h2 className="skills-title">My Skills</h2>
        <h3 className="skills-subtitle">Technologies I Work With</h3>
        
        <div className="orbit-container">
          {/* Center Text */}
          <div className="orbit-center">
            <span>Tech</span>
          </div>
          
          {/* Rotating Ring */}
          <div className="orbit-ring">
            <div className="orbit-item" style={{'--i': 1}}><div className="item-content">HTML</div></div>
            <div className="orbit-item" style={{'--i': 2}}><div className="item-content">CSS</div></div>
            <div className="orbit-item" style={{'--i': 3}}><div className="item-content">JS</div></div>
            <div className="orbit-item" style={{'--i': 4}}><div className="item-content">React</div></div>
            <div className="orbit-item" style={{'--i': 5}}><div className="item-content">Node</div></div>
            <div className="orbit-item" style={{'--i': 6}}><div className="item-content">Mongo</div></div>
            <div className="orbit-item" style={{'--i': 7}}><div className="item-content">Git</div></div>
            <div className="orbit-item" style={{'--i': 8}}><div className="item-content">Java</div></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;