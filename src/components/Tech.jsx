import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { textVariant, fadeIn } from "../utils/motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

// ── Category config ───────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Frontend", "Backend", "Programming Languages", "Tools & Libraries"];
const CATEGORY_META = {
  "All":                   { emoji: "🌐", desc: "Everything I work with",   grad: "from-blue-500 to-violet-600"   },
  "Frontend":              { emoji: "🎨", desc: "UI & client-side tech",    grad: "from-pink-500 to-rose-500"     },
  "Backend":               { emoji: "⚙️",  desc: "Server & databases",      grad: "from-emerald-500 to-teal-600"  },
  "Programming Languages": { emoji: "💻", desc: "Languages I code in",      grad: "from-amber-500 to-orange-500"  },
  "Tools & Libraries":     { emoji: "🛠️",  desc: "Dev tools & utilities",   grad: "from-indigo-500 to-blue-600"   },
};

// Category → accent colour for each card border glow
const CAT_ACCENT = {
  "Frontend":               "hover:shadow-pink-500/30   border-pink-200   dark:border-pink-900/40",
  "Backend":                "hover:shadow-emerald-500/30 border-emerald-200 dark:border-emerald-900/40",
  "Programming Languages":  "hover:shadow-amber-500/30  border-amber-200   dark:border-amber-900/40",
  "Tools & Libraries":      "hover:shadow-indigo-500/30 border-indigo-200  dark:border-indigo-900/40",
};

const TechCard = ({ tech, index }) => {
  const [imgErr, setImgErr] = useState(false);
  const accent = CAT_ACCENT[tech.category] || "hover:shadow-blue-500/30 border-gray-200 dark:border-gray-700/40";

  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.04, 0.5)}
      className={`
        group relative flex flex-col items-center justify-center gap-2
        w-[88px] sm:w-[100px] p-3 rounded-2xl
        bg-white dark:bg-[#1a1a2e]
        border ${accent}
        shadow-sm hover:shadow-lg hover:-translate-y-1
        transition-all duration-300 cursor-default
      `}
    >
      {/* Icon */}
      <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
        {imgErr ? (
          /* text fallback if image fails completely */
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400 text-center leading-tight">
            {tech.name.slice(0, 4)}
          </span>
        ) : (
          <img
            src={tech.icon}
            alt={tech.name}
            className="w-full h-full object-contain"
            loading="lazy"
            onError={() => setImgErr(true)}
          />
        )}
      </div>

      {/* Name */}
      <span className="text-[10px] sm:text-xs font-semibold text-gray-700 dark:text-gray-300 text-center leading-tight max-w-full truncate px-1">
        {tech.name}
      </span>

      {/* Category dot */}
      <span
        className={`absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${CATEGORY_META[tech.category]?.grad || "from-blue-500 to-violet-500"} opacity-70`}
      />
    </motion.div>
  );
};

const Tech = () => {
  const [selected, setSelected] = useState("All");

  const filtered = selected === "All"
    ? technologies
    : technologies.filter(t => t.category === selected);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center text-gray-600 dark:text-gray-400`}>
          Technologies I work with
        </p>
        <h2 className={`${styles.sectionHeadText} text-center text-gray-900 dark:text-white`}>
          Tech Stack
        </h2>
      </motion.div>

      {/* Filter tabs */}
      <motion.div
        variants={fadeIn("up", "spring", 0.1, 0.6)}
        className="flex flex-wrap justify-center gap-2 mt-8 mb-4"
      >
        {CATEGORIES.map(cat => {
          const meta = CATEGORY_META[cat];
          const count = cat === "All" ? technologies.length : technologies.filter(t => t.category === cat).length;
          const isActive = selected === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 ${
                isActive
                  ? `bg-gradient-to-r ${meta.grad} text-white border-transparent shadow-md`
                  : "bg-white dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              <span>{meta.emoji}</span>
              <span className="hidden sm:inline">{cat}</span>
              <span className="sm:hidden">{cat.split(" ")[0]}</span>
              <span className={`text-[10px] rounded-full px-1.5 py-0.5 ${
                isActive ? "bg-white/25 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-500"
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* Description line */}
      <AnimatePresence mode="wait">
        <motion.p
          key={selected}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="text-center text-gray-400 dark:text-gray-500 text-sm mb-10"
        >
          {CATEGORY_META[selected].emoji} {CATEGORY_META[selected].desc} · <strong className="text-gray-600 dark:text-gray-300">{filtered.length}</strong> technologies
        </motion.p>
      </AnimatePresence>

      {/* Icon grid – guaranteed visible, no WebGL */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-5 px-2"
        >
          {filtered.map((tech, i) => (
            <TechCard key={tech.name} tech={tech} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
