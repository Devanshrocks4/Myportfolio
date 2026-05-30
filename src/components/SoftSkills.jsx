import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const softSkills = [
  {
    name: "Communication",
    level: 92,
    description: "Excellent verbal and written communication — from technical docs to team presentations, client demos, and public speaking at Fluent Voices events.",
    emoji: "💬",
    gradient: "from-blue-500 to-blue-700",
    ring: "ring-blue-400/40",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-700/40",
  },
  {
    name: "Critical Thinking",
    level: 88,
    description: "Strong analytical mindset — breaking complex engineering problems into clean, testable, and maintainable solutions.",
    emoji: "🧠",
    gradient: "from-purple-500 to-purple-700",
    ring: "ring-purple-400/40",
    bg: "bg-purple-50 dark:bg-purple-950/30",
    border: "border-purple-200 dark:border-purple-700/40",
  },
  {
    name: "Emotional Intelligence",
    level: 85,
    description: "High empathy and self-awareness — building strong team dynamics, de-escalating conflicts, and creating collaborative environments.",
    emoji: "🤝",
    gradient: "from-pink-500 to-rose-600",
    ring: "ring-pink-400/40",
    bg: "bg-pink-50 dark:bg-pink-950/30",
    border: "border-pink-200 dark:border-pink-700/40",
  },
  {
    name: "Adaptability",
    level: 94,
    description: "Fast learner who thrives in dynamic environments — quickly mastering new stacks, tools, and domains from AI training to full-stack development.",
    emoji: "⚡",
    gradient: "from-amber-500 to-orange-500",
    ring: "ring-amber-400/40",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200 dark:border-amber-700/40",
  },
  {
    name: "Time Management",
    level: 87,
    description: "Efficient multi-project prioritization — consistently delivering IT infrastructure, client projects, and academic work on schedule.",
    emoji: "🎯",
    gradient: "from-teal-500 to-emerald-600",
    ring: "ring-teal-400/40",
    bg: "bg-teal-50 dark:bg-teal-950/30",
    border: "border-teal-200 dark:border-teal-700/40",
  },
  {
    name: "Leadership",
    level: 85,
    description: "Led the IT department of The Fluent Voices Club — driving digital transformation, coordinating cross-functional teams, and delivering measurable results.",
    emoji: "🚀",
    gradient: "from-indigo-500 to-blue-600",
    ring: "ring-indigo-400/40",
    bg: "bg-indigo-50 dark:bg-indigo-950/30",
    border: "border-indigo-200 dark:border-indigo-700/40",
  },
];

const SkillBar = ({ level, gradient, shouldAnimate }) => (
  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2 overflow-hidden">
    <motion.div
      className={`h-1.5 rounded-full bg-gradient-to-r ${gradient}`}
      initial={{ width: 0 }}
      animate={{ width: shouldAnimate ? `${level}%` : 0 }}
      transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
    />
  </div>
);

const SkillCard = ({ skill, index }) => {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  // Animate bar on scroll into view (once)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      variants={fadeIn("up", "spring", index * 0.1, 0.6)}
      className={`rounded-2xl p-5 border ${skill.bg} ${skill.border} transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">{skill.emoji}</span>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-gray-900 dark:text-white font-bold text-base">{skill.name}</h3>
            <span className={`text-sm font-bold bg-gradient-to-r ${skill.gradient} bg-clip-text text-transparent`}>
              {skill.level}%
            </span>
          </div>
          <SkillBar level={skill.level} gradient={skill.gradient} shouldAnimate={animated} />
        </div>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
        {skill.description}
      </p>
    </motion.div>
  );
};

const SoftSkills = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} text-center text-gray-600 dark:text-gray-400`}>
        Personal Attributes
      </p>
      <h2 className={`${styles.sectionHeadText} text-center text-gray-900 dark:text-white`}>
        Soft Skills
      </h2>
      <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-2 mb-10">
        Skill bars animate as you scroll into view
      </p>
    </motion.div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {softSkills.map((skill, i) => (
        <SkillCard key={skill.name} skill={skill} index={i} />
      ))}
    </div>
  </>
);

export default SectionWrapper(SoftSkills, "softskills");
