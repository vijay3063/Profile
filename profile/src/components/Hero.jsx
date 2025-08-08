import React from "react";

const Hero = () => {
  return (
    <section
  id="hero"
  className="relative w-full min-h-screen text-white overflow-hidden bg-gradient-to-br from-black via-[#0a0a23] to-[#160C43] flex items-center"
>

      {/* Glitter Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff1a_2px,transparent_2px)] [background-size:24px_24px] pointer-events-none z-0" />

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-60 h-60 bg-purple-500 opacity-30 blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2 z-0" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-500 opacity-30 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2 z-0" />
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0a23] to-[#160C43] opacity-60 z-0" />

      {/* Bottom Shadow */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-20"></div>

      {/* Main Content */}
      <div className="relative z-30 flex flex-col-reverse lg:flex-row items-center justify-between max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-16 lg:py-0 gap-12">
        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 text-center lg:text-left flex flex-col justify-center">
          <p className="text-sky-400 text-base sm:text-lg font-semibold mb-2">
            Hello !!!
          </p>

          <h1 className="font-extrabold leading-tight">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              I’m <span className="text-white ">Vijay</span>
            </span>
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mt-1">
              Vardhan Masirapa
            </span>
          </h1>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-6">
            {[
              {
                label: "SDE",
                href: "https://www.geeksforgeeks.org/software-engineering/sde-full-form-what-is-sde/",
              },
              {
                label: "AI & ML",
                href: "https://www.geeksforgeeks.org/artificial-intelligence/machine-learning-versus-artificial-intelligence/",
              },
              {
                label: "WEB DEVELOPER",
                href: "https://www.geeksforgeeks.org/web-tech/web-development/",
              },
            ].map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="relative group"
              >
                <span className="inline-block px-6 py-2 rounded-full bg-[#0F0F1A] text-white font-semibold text-sm sm:text-base shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),_0_0_0_1px_rgba(255,255,255,0.05)] border border-white/10 backdrop-blur-md group-hover:scale-105 transition-transform duration-300 ease-in-out">
                  {item.label}
                </span>
                <span className="absolute inset-0 rounded-full bg-white/5 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </a>
            ))}
          </div>

          <p className="mt-6 text-gray-300 leading-relaxed text-sm sm:text-base max-w-xl text-justify mx-auto lg:mx-0">
            Passionate about crafting scalable software, exploring artificial
            intelligence, and building interactive web applications. I bring a
            balance of creativity, logic, and strong engineering fundamentals to
            every project.
          </p>
        </div>

        {/* RIGHT SIDE - PORTFOLIO Text */}
        <div className="w-full lg:w-1/2 flex justify-center items-center relative overflow-hidden min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
          <div className="text-center relative">
            {/* Creative floating text */}
            <h2 className="absolute top-4 left-4 text-yellow-400 text-[6vw] sm:text-2xl md:text-3xl font-semibold italic font-cursive -rotate-12 z-10 ">
              Creative
            </h2>

            {/* PORT */}
            <div>
              <span
                className="uppercase block leading-none tracking-wider text-[3rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[7rem] xl:text-[8rem] font-extrabold text-transparent"
                style={{ WebkitTextStroke: "2px white" }}
              >
                PORT
              </span>
            </div>

            {/* FOLIO */}
            <div>
              <span
                className="uppercase block leading-none tracking-wider text-[3rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[7rem] xl:text-[8rem] font-extrabold text-transparent"
                style={{ WebkitTextStroke: "2px white" }}
              >
                FOLIO
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
