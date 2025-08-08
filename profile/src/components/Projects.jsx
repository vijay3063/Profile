import React from "react";
import { Github } from "lucide-react";

import ocr from "../assets/ocr.jpg";
import mern from "../assets/mern.png";
import foodOrder from "../assets/foodOrder.png"
import DocAI from "../assets/DocAI.jpg";
import calculator from "../assets/calculator.png";
import AMT from "../assets/AtmJava.jpg"

const projects = [
    {
    title: "Job Portal Website",
    image: mern,
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind"],
    github: "https://github.com/vijay3063/Job-Portal-Website", 
  },
  {
    title: "Doc AI - Document Analysis",
    image: DocAI, 
    tech: ["Java", "Spring Boot", "Cohere API", "React", "Tailwind"],
    github: "https://github.com/vijay3063/Doc-AI",
  },
  {
    title: "OCR-Based Model",
    image: ocr,
    tech: ["Python", "OCR", "CNN", "TensorFlow"],
    github: "https://colab.research.google.com/drive/1hOWcc8Wg00uGa9AyouWXniChaI313u1h", 
  },
  {
    title: "Foor Order - Responsive Website",
    image: foodOrder,
    tech: ["React", "JavaScript", "CSS", "HTML"],
    github: "https://github.com/vijay3063/Responsive-Food-Order-Website", 
  },
  {
    title: "Calculator Project",
    image: calculator,
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/vijay3063/Calculator-Project", 
  },
  {
    title: "ATM using Java",
    image: AMT,
    tech: ["Java"],
    github: "https://github.com/vijay3063/Vijay-s-ATM",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative w-full min-h-screen bg-gradient-to-br from-[#0b0b1c] via-[#131528] to-[#1e1e3c] px-6 py-20 overflow-hidden"
    >
      {/* Dotted Background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle,rgba(255,255,255,0.06)_1.5px,transparent_1.5px)] [background-size:36px_36px]" />

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-outline uppercase tracking-wide">
          Projects
        </h2>
        <div className="w-20 h-1 bg-sky-500 mt-2 mx-auto rounded" />
      </div>

      {/* Projects Grid */}
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_40px_rgba(0,255,255,0.2)] transition-all duration-500 hover:scale-105"
          >
            {/* Image */}
            <div className="h-48 w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col items-center">
              <h3 className="text-xl font-bold text-white mb-4 text-center">
                {project.title}
              </h3>

              {/* Tech Stack */}
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-full border border-white/20 text-white bg-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* GitHub Link */}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center gap-2 text-sm text-teal-300 hover:text-white transition"
                >
                  <Github className="w-4 h-4" />
                  View Code
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
