/* eslint-disable react/prop-types */
/* eslint-disable react-refresh/only-export-components */
import React from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { sakshu } from "../assets";

// ── Better card icons using emoji + gradient backgrounds ─────────────────────
const SERVICE_VISUALS = {
  "Full Stack Developer": {
    emoji: "🖥️",
    grad: "from-blue-500 via-violet-500 to-purple-600",
    bg:   "from-blue-50 to-violet-50 dark:from-blue-950/40 dark:to-violet-950/40",
    desc: "React · Node.js · MongoDB · REST APIs",
  },
  "UI/UX Designer": {
    emoji: "🎨",
    grad: "from-pink-500 via-rose-500 to-orange-400",
    bg:   "from-pink-50 to-rose-50 dark:from-pink-950/40 dark:to-rose-950/40",
    desc: "Figma · Tailwind CSS · Radix UI",
  },
  "AI Training Specialist": {
    emoji: "🤖",
    grad: "from-emerald-500 via-teal-500 to-cyan-500",
    bg:   "from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40",
    desc: "LLMs · Data Pipelines · ML Workflows",
  },
  "Acting / Singing": {
    emoji: "🎭",
    grad: "from-amber-500 via-orange-400 to-yellow-400",
    bg:   "from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40",
    desc: "Stage · Voice Modulation · Performance",
  },
};

const ServiceCard = ({ index, title, icon }) => {
  const vis = SERVICE_VISUALS[title] || {
    emoji: "⚡",
    grad: "from-blue-500 to-violet-500",
    bg: "from-blue-50 to-violet-50 dark:from-blue-950/40 dark:to-violet-950/40",
    desc: "",
  };

  return (
    <Tilt
      className="xs:w-[230px] w-full"
      options={{ max: 20, scale: 1.04, speed: 400 }}
    >
      <motion.div
        variants={fadeIn("up", "spring", index * 0.2, 0.75)}
        className={`
          relative overflow-hidden rounded-2xl
          p-[1.5px]
          bg-gradient-to-br ${vis.grad}
          shadow-lg hover:shadow-xl transition-shadow duration-300
        `}
      >
        {/* Inner card */}
        <div className={`
          bg-gradient-to-br ${vis.bg}
          dark:bg-gradient-to-br
          rounded-[14px] p-6 flex flex-col items-center gap-4
          min-h-[220px]
        `}>
          {/* Big emoji icon */}
          <div className={`
            w-16 h-16 rounded-2xl flex items-center justify-center
            bg-gradient-to-br ${vis.grad} shadow-md
          `}>
            <span className="text-3xl filter drop-shadow-sm">{vis.emoji}</span>
          </div>

          {/* Also show the original icon image if it loads */}
          {icon && (
            <img
              src={icon}
              alt={title}
              className="w-8 h-8 object-contain opacity-70 absolute top-4 right-4"
              onError={e => e.currentTarget.style.display = "none"}
            />
          )}

          {/* Title */}
          <h3 className={`
            font-bold text-center text-base leading-snug
            bg-gradient-to-r ${vis.grad} bg-clip-text text-transparent
          `}>
            {title}
          </h3>

          {/* Description */}
          <p className="text-gray-500 dark:text-gray-400 text-xs text-center leading-relaxed">
            {vis.desc}
          </p>
        </div>
      </motion.div>
    </Tilt>
  );
};

// ── Bio stats ────────────────────────────────────────────────────────────────
const STATS = [
  { value: "3+",   label: "Years Coding"       },
  { value: "500+", label: "Users Served"        },
  { value: "10K+", label: "AI Records Processed"},
  { value: "31+",  label: "Certifications"      },
];

const About = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} dark:text-gray-400 text-gray-600`}>Introduction</p>
      <h2 className={`${styles.sectionHeadText} dark:text-white text-gray-900`}>Overview</h2>
    </motion.div>

    {/* Bio + photo row */}
    <div className="mt-10 flex flex-col md:flex-row items-start justify-between gap-10 md:gap-16">

      {/* Bio text */}
      <motion.div
        variants={fadeIn("right", "spring", 0.1, 0.8)}
        className="flex-1 max-w-xl"
      >
        <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-8">
          I'm a{" "}
          <span className="font-bold text-violet-600 dark:text-violet-400">Full Stack Developer</span>
          {" "}and final-year{" "}
          <span className="font-semibold text-gray-900 dark:text-white">Computer Science Engineering</span>
          {" "}student at Lovely Professional University — turning ideas into{" "}
          <span className="font-bold text-blue-600 dark:text-blue-400">scalable, production-grade web apps</span>
          {" "}using React.js, Node.js, MongoDB, Firebase, and modern JS.
        </p>

        <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-8 mt-4">
          Currently leading IT at{" "}
          <span className="font-semibold text-pink-600 dark:text-pink-400">The Fluent Voices Club</span>
          {" "}— built a platform for 500+ users, boosted SEO by 20%, and cut downtime 25%.
          Previously trained AI models at{" "}
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">Outlier</span>
          {" "}processing 10,000+ data records.
        </p>

        <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-8 mt-4">
          I thrive at the intersection of{" "}
          <span className="font-bold text-amber-600 dark:text-amber-400">design, engineering, and AI</span>
          {" "}— building digital experiences that are fast, accessible, and impactful.
        </p>

        {/* Stats row */}
        <motion.div
          variants={fadeIn("up", "spring", 0.4, 0.7)}
          className="flex flex-wrap gap-6 mt-8"
        >
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-black text-violet-600 dark:text-violet-400">{value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Profile photo */}
      <motion.div
        variants={fadeIn("left", "spring", 0.3, 0.9)}
        className="flex-shrink-0 mx-auto md:mx-0"
      >
        <div className="relative w-56 h-56 sm:w-64 sm:h-64">
          {/* Gradient ring */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-pink-500 animate-pulse opacity-40 blur-md" />
          <div className="relative w-full h-full p-[3px] rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-pink-500 shadow-2xl">
            <div className="w-full h-full rounded-[14px] overflow-hidden bg-white dark:bg-gray-900">
              <img
                src={sakshu}
                alt="Devansh Gupta"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-3 -right-3 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-3 py-2 shadow-lg text-xs font-bold text-gray-700 dark:text-gray-200 flex items-center gap-1.5">
            <span className="text-green-500">●</span> Open to work
          </div>
        </div>
      </motion.div>
    </div>

    {/* Service cards */}
    <div className="mt-20 flex flex-wrap gap-6 justify-center sm:justify-start">
      {services.map((service, index) => (
        <ServiceCard key={service.title} index={index} {...service} />
      ))}
    </div>
  </>
);

export default SectionWrapper(About, "about");
