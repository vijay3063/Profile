import React from "react";
import Lottie from "lottie-react";
import aboutMeAnimation from "../assets/about_me.json";

const About = () => {
  return (
    <section id="about" className="relative w-full bg-gradient-to-br from-black via-[#0a0a23] to-[#160C43] flex items-center justify-center px-4 py-6 sm:py-12 overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:32px_32px]" />

      {/* Glow Dots */}
      <div className="absolute left-10 bottom-10 w-4 h-4 bg-white/20 rounded-full blur-sm"></div>
      <div className="absolute right-10 top-10 w-4 h-4 bg-white/20 rounded-full blur-sm"></div>

      {/* Glass Card */}
      <div className="relative z-10 w-full max-w-6xl bg-white/10 backdrop-blur-md rounded-2xl border-2 border-white/20 shadow-lg p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          
          {/* Lottie Animation with fixed size */}
          <div className="flex-shrink-0 w-[200px] h-[250px] sm:w-[280px] sm:h-[380px]">
            <Lottie
              animationData={aboutMeAnimation}
              autoplay
              loop
              className="w-full h-full"
            />
          </div>

          {/* Text Section */}
          <div className="space-y-8 flex-1">
            <div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-outline uppercase tracking-wide">
                About Me
              </h2>
              <div className="w-20 h-1 bg-sky-500 mt-2" />
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed text-justify">
              With a strong foundation in backend development and a passion for
              intelligent systems, I transform ideas into impactful software.
              From building OCR models that interpret human-like handwriting to
              developing full-stack platforms and APIs with real-world
              scalability, I approach every project with curiosity and clarity.
            </p>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed text-justify">
              I’m currently pursuing a B.Tech in Electronics & Communication
              Engineering with a Minor in AI & ML at NIT Mizoram, where I've
              worked on projects ranging from deep learning pipelines to web
              apps and backend automation. My experience spans across Java,
              Spring Boot, React, and modern testing methodologies — blending
              development with quality assurance.
            </p>

            <blockquote className="text-sky-400 italic text-base border-l-4 border-sky-500 pl-4">
              "Engineer by logic, creator by passion. I don’t just build
              systems, I craft experiences that matter."
            </blockquote>

            {/* Skills */}
            <div className="w-full max-w-3xl mx-auto">
              <h3 className="text-white text-2xl font-semibold mt-6 mb-4 text-left sm:text-left">
                Skill & Interest
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "AI & ML",
                  "REST API Development",
                  "React",
                  "OCR & Deep Learning",
                  "Java",
                  "Web Development",
                  "UI/UX",
                  "Software Testing",
                  "Node.js",
                  "System Design",
                  "Tailwind",
                  "Data Structures",
                  "MongoDB",
                  "Automated Testing",
                  "Spring Boot",
                  "Manual Testing",
                  "Problem Solving",
                ].map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-2 rounded-full text-sm text-white font-medium bg-white/5 border border-white/10 backdrop-blur-sm shadow-[0_0_8px_rgba(255,255,255,0.05)] hover:shadow-[0_0_12px_rgba(255,255,255,0.2)] hover:bg-white/10 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
