import React from "react";
import { Briefcase } from "lucide-react";
import Lottie from "lottie-react";
import experienceAnimation from "../assets/experience-animation.json";

const experiences = [
  {
    role: "JAVA DEVELOPER",
    company: "NELUMBUS TECHNOLOGIES",
    duration: "June 2025 – July 2025",
    description:
      "Built scalable Java-based applications using Spring Boot, handled REST APIs, and practiced clean backend development.",
  },
{
  role: "WEB DEVELOPMENT INTERN",
  company: "NULLCLASS",
  duration: "Aug 2024 – Nov 2024",
  description:
    "Developed a MERN Stack responsive web applications, optimized performance and enhanced UI/UX design.",
},
{
  role: "CYBER SECURITY INTERN",
  company: "C-DAC",
  duration: "May 2023 – July 2023",
  description:
    "Conducted vulnerability assessments, improved network/application security, applied encryption, and promoted secure coding practices.",
},
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative w-full min-h-screen bg-gradient-to-br from-[#090e1a] via-[#0d1224] to-[#1a1e36] px-6 py-20 overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle,rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:32px_32px]" />

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-outline uppercase tracking-wide">
          Experience
        </h2>
        <div className="w-20 h-1 bg-sky-500 mt-2 mx-auto rounded" />
      </div>

      {/* Layout */}
      <div className="relative max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-10 z-10 items-center justify-between">
        {/* Experience Cards */}
        <div className="flex-1 w-full space-y-10">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative bg-white/5 border border-white/10 rounded-2xl px-6 py-6 sm:p-8 backdrop-blur-md shadow-[0_0_20px_rgba(0,255,255,0.05)] hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] hover:scale-[1.03] transition-all duration-300 ease-in-out group"
            >
              <div className="absolute top-4 right-6 text-xs sm:text-sm text-teal-400 font-mono">
                ({exp.duration})
              </div>

              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-full shadow-md border border-white/20">
                  <Briefcase className="text-white w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-gray-300">{exp.company}</p>
                </div>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed">
                {exp.description}
              </p>
            </div>
          ))}
        </div>

        {/* Lottie Animation */}
        <div className="flex-1 w-full max-w-md lg:max-w-lg xl:max-w-xl">
          <Lottie
            animationData={experienceAnimation}
            loop={true}
            autoplay={true}
            className="w-full h-full"
          />
        </div>
      </div>
    </section>
  );
};

export default Experience;