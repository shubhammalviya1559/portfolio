import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectList = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack shopping application with cart functionality, user authentication, and payment integration.",
      image: "https://via.placeholder.com/400x250", 
      github: "#",
      demo: "#"
    },
    {
      title: "Task Management App",
      description: "A productivity tool to organize tasks with drag-and-drop features and real-time updates.",
      image: "https://via.placeholder.com/400x250",
      github: "#",
      demo: "#"
    },
    {
      title: "Portfolio Website",
      description: "A responsive personal portfolio website featuring glassmorphism design and smooth animations.",
      image: "https://via.placeholder.com/400x250",
      github: "#",
      demo: "#"
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <h2 className="projects-title">My Projects</h2>
        <h3 className="projects-subtitle">Recent Works</h3>
        
        <div className="projects-grid">
          {projectList.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-img-wrapper">
                <img src={project.image} alt={project.title} className="project-img" />
              </div>
              <div className="project-content">
                <h4 className="project-name">{project.title}</h4>
                <p className="project-desc">{project.description}</p>
                <div className="project-links">
                  <a href={project.github} className="project-btn"><i className="fab fa-github"></i> Code</a>
                  <a href={project.demo} className="project-btn outline"><i className="fas fa-external-link-alt"></i> Live</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;