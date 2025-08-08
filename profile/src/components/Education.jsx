import React, { useRef, useEffect } from "react";
import { MoveDown } from "lucide-react";

const timelineData = [
  {
    year: "2020",
    title: "10ᵗʰ High School",
    place: "Andhra Pradesh",
    grade: "78.6%",
    align: "left",
    color: "bg-rose-400",
  },
  {
    year: "2022",
    title: "12ᵗʰ High School",
    place: "Andhra Pradesh",
    grade: "90.9%",
    align: "right",
    color: "bg-cyan-300",
  },
  {
    year: "2022–Present",
    title: "ECE (B.Tech)",
    place: "NIT Mizoram",
    grade: "7.41 (till 6ᵗʰ Sem)",
    align: "left",
    color: "bg-rose-200",
  },
  {
    year: "2024–Present",
    title: "AI & ML (Minor)",
    place: "NIT Mizoram",
    grade: "",
    align: "right",
    color: "bg-cyan-200",
  },
];

const Education = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const container = document.getElementById("timeline-container");
      const section = document.getElementById("education"); // ✅ matched id

      if (!container || !section || !glowRef.current) return;

      const sectionRect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + sectionRect.top;
      const sectionHeight = section.offsetHeight;

      // Vertical center of viewport
      const visibleCenter = window.scrollY + window.innerHeight / 2;

      // Scroll progress 0 → 1
      const progress = Math.min(
        Math.max((visibleCenter - sectionTop) / sectionHeight, 0),
        1
      );

      // Keep ball within container
      const ballHeight = glowRef.current.offsetHeight;
      const maxMove = container.offsetHeight - ballHeight;

      const newTop = progress * maxMove;

      glowRef.current.style.transform = `translate(-50%, ${newTop}px)`;
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial run

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="education"
      className="relative w-full min-h-screen bg-gradient-to-br from-black via-[#0a0a23] to-[#160C43] px-4 py-16 flex justify-center items-center overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:32px_32px]" />

      {/* Decorative Glow Dots */}
      <div className="absolute left-10 bottom-10 w-3 h-3 bg-white/20 rounded-full blur-sm" />
      <div className="absolute right-10 top-10 w-3 h-3 bg-white/20 rounded-full blur-sm" />

      <div className="relative max-w-5xl w-full z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-outline uppercase tracking-wide">
            Education
          </h2>
          <div className="w-20 h-1 bg-sky-500 mt-2 mx-auto rounded" />
        </div>

        {/* Timeline Container */}
        <div id="timeline-container" className="relative">
          {/* Vertical Line */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-white/20 z-0" />

          {/* Glow Ball */}
          <div
            ref={glowRef}
            className="absolute left-1/2 z-30 transition-transform duration-200 ease-out"
            style={{ top: 0 }}
          >
            <div className="w-5 h-5 bg-gradient-to-br from-sky-400 via-white to-sky-200 rounded-full shadow-[0_0_15px_4px_rgba(56,189,248,0.5)] border-2 border-white/30" />
          </div>

          {/* Timeline Items */}
          <div className="space-y-20">
            {timelineData.map((item, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col ${
                  item.align === "left" ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-center gap-6`}
              >
                {/* Connector Line */}
                <div
                  className={`hidden lg:block absolute top-1/2 h-px bg-white/20 ${
                    item.align === "left"
                      ? "left-[50%] w-[calc(50%-96px)] origin-left"
                      : "right-[50%] w-[calc(50%-96px)] origin-right"
                  }`}
                />

                {/* Year Bubble */}
                <div
                  className={`w-24 h-24 rounded-full relative flex items-center justify-center z-10 animate-shake`}
                >
                  <div
                    className={`absolute inset-0 rounded-full ${item.color} blur-[6px] opacity-40`}
                  />
                  <div className="w-full h-full rounded-full bg-white/10 backdrop-blur-md border border-white/30 shadow-[inset_0_0_8px_rgba(255,255,255,0.1),0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center text-sm font-semibold text-white">
                    {item.year}
                  </div>
                  <div className="absolute inset-0 rounded-full border-2 border-white/10 ring-1 ring-white/20 animate-pulse" />
                </div>

                {/* Description */}
                <div className="max-w-sm text-white text-center lg:text-left">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-gray-300">{item.place}</p>
                  {item.grade && (
                    <p className="text-sm text-gray-400">{item.grade}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Arrow */}
        <div className="flex justify-center mt-20">
          <MoveDown className="w-8 h-8 text-white animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Education;
