import { motion } from "framer-motion";
import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";

const ROLES = ["Full Stack Developer", "AI Enthusiast", "UI/UX Engineer", "Problem Solver"];

const Hero = () => {
  return (
    <section className="hero-section relative w-full h-auto min-h-screen mx-auto bg-hero-light dark:bg-hero-dark">

      <div className={`${styles.paddingX} max-w-7xl mx-auto relative z-10 pt-[70px]`}>
        <div className="flex flex-row items-start gap-5">
          {/* Accent line */}
          <div className="flex flex-col justify-center items-center mt-5">
            <div className="w-5 h-5 rounded-full bg-[#915EFF] dark:bg-[#B8B8C0]" />
            <div className="w-1 sm:h-40 h-20 blue-violet-gradient dark:bg-gradient-to-b dark:from-[#FFD700] dark:to-transparent" />
          </div>

          <div>
            <h1 className={`${styles.heroHeadText} text-[#2A2118] dark:text-[#FAFAF0]`}>
              Hello, I'm{" "}
              <span className="text-[#915EFF] dark:text-[#c084fc]">Devansh</span>
            </h1>

            {/* Improved subtitle */}
            <p className={`${styles.heroSubText} mt-3 text-[#4A3B2C] dark:text-[#B8B8C0] max-w-2xl`}>
              A passionate{" "}
              <span className="text-[#915EFF] dark:text-[#c084fc] font-bold">Full Stack Developer</span>
              {" "}crafting scalable web apps &amp; AI-powered experiences with{" "}
              <span className="font-semibold text-[#2A2118] dark:text-white">
                React, Node.js, MongoDB
              </span>
              {" "}and a drive to build things that{" "}
              <span className="italic font-semibold text-[#915EFF] dark:text-[#c084fc]">actually matter</span>.
            </p>

            {/* Role pills */}
            <div className="flex flex-wrap gap-2 mt-5">
              {ROLES.map((role, i) => (
                <span
                  key={role}
                  className="px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-white/60 dark:bg-white/10 backdrop-blur-sm border border-[#915EFF]/30 dark:border-[#c084fc]/30 text-[#915EFF] dark:text-[#c084fc]"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {role}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex gap-4 mt-7">
              <a
                href="#contact"
                className="px-6 py-3 bg-[#915EFF] hover:bg-[#7c3aed] text-white font-semibold rounded-xl shadow-lg shadow-[#915EFF]/30 text-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Hire Me →
              </a>
              <a
                href="#project"
                className="px-6 py-3 bg-white/80 dark:bg-white/10 text-[#915EFF] dark:text-[#c084fc] font-semibold rounded-xl border border-[#915EFF]/30 text-sm transition-all duration-200 hover:-translate-y-0.5 backdrop-blur-sm"
              >
                View Work
              </a>
            </div>
          </div>
        </div>

        {/* 3D Model */}
        <div className="relative w-full h-auto mt-10 overflow-hidden">
          <div className="w-full max-w-[1200px] mx-auto">
            <ComputersCanvas />
          </div>
        </div>
      </div>

      {/* Section Transition */}
      <div className="section-transition" />
    </section>
  );
};

export default Hero;
