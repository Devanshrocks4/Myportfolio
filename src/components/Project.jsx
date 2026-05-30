/* eslint-disable react/prop-types */
/* eslint-disable react-refresh/only-export-components */
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { textVariant, fadeIn } from "../utils/motion";

const TAG_COLORS = [
  "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
  "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
];

const ProjectCard = ({ project, isActive, onClick }) => (
  <motion.div
    layout
    onClick={onClick}
    className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 shadow-lg
      ${isActive
        ? "w-full sm:w-[520px] bg-white dark:bg-[#1a1a2e] ring-2 ring-blue-500/40"
        : "w-full sm:w-[160px] bg-gray-100 dark:bg-[#111827] opacity-70 hover:opacity-90"
      }`}
    style={{ minHeight: isActive ? 440 : 280 }}
    whileHover={!isActive ? { scale: 1.02 } : {}}
  >
    {/* Image */}
    <div className={`relative overflow-hidden ${isActive ? "h-52" : "h-full"}`}>
      <img
        src={project.image}
        alt={project.name}
        className={`w-full h-full transition-all duration-500 ${
          isActive ? "object-contain p-4 bg-gray-50 dark:bg-[#0d0d1a]" : "object-cover grayscale"
        }`}
      />
      {/* Overlay for inactive cards */}
      {!isActive && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-3">
          <span className="text-white text-xs font-semibold [writing-mode:vertical-lr] rotate-180 mx-auto">
            {project.name}
          </span>
        </div>
      )}
      {/* Active card overlay header */}
      {isActive && (
        <div className="absolute top-3 right-3 flex gap-2">
          {project.live_demo_link && (
            <a
              href={project.live_demo_link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="bg-blue-600 hover:bg-blue-700 p-2 rounded-full transition-colors shadow-md"
              title="Live Demo"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </a>
          )}
          <a
            href={project.source_code_link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="bg-gray-900 hover:bg-gray-700 p-2 rounded-full transition-colors shadow-md"
            title="GitHub"
          >
            <img src={github} alt="GitHub" className="w-4 h-4 invert" />
          </a>
        </div>
      )}
    </div>

    {/* Content – only shown when active */}
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="p-5"
        >
          <p className="text-xs font-semibold text-blue-500 dark:text-blue-400 uppercase tracking-wider mb-1">
            {project.subtitle}
          </p>
          <h3 className="text-gray-900 dark:text-white text-xl font-bold mb-3">
            {project.name}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <span key={i} className={`px-2.5 py-1 text-xs font-semibold rounded-full ${TAG_COLORS[i % TAG_COLORS.length]}`}>
                {tag.name}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const Project = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex(i => (i + 1) % projects.length);
  const prev = () => setActiveIndex(i => (i - 1 + projects.length) % projects.length);

  return (
    <>
      <motion.div variants={textVariant()}>
        <h2 className={`${styles.sectionHeadText} text-center mb-2 text-gray-900 dark:text-white`}>
          My Projects
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-4 text-base">
          Click a project to explore — {projects.length} projects total
        </p>
      </motion.div>

      {/* Navigation arrows + counter */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <button
          onClick={prev}
          className="w-9 h-9 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm"
          aria-label="Previous project"
        >
          ‹
        </button>
        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
          {activeIndex + 1} / {projects.length}
        </span>
        <button
          onClick={next}
          className="w-9 h-9 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm"
          aria-label="Next project"
        >
          ›
        </button>
      </div>

      {/* Accordion carousel */}
      <motion.div
        variants={fadeIn("up", "spring", 0.2, 0.7)}
        className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch justify-center w-full overflow-x-auto pb-2"
        style={{ minHeight: 280 }}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            isActive={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </motion.div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`rounded-full transition-all duration-300 ${
              i === activeIndex
                ? "w-6 h-2.5 bg-blue-600"
                : "w-2.5 h-2.5 bg-gray-300 dark:bg-gray-600 hover:bg-blue-400"
            }`}
            aria-label={`Go to project ${i + 1}`}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Project, "project");
