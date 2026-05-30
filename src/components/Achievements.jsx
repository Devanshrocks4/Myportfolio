import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { fadeIn, textVariant } from '../utils/motion';

const achievements = [
  {
    emoji: "💼",
    title: "Head of IT Department",
    date: "Apr 2025 – Present",
    description: "Leading digital transformation at The Fluent Voices Club — improved platform performance by 30%, SEO by 20%, and scaled to 500+ active users.",
    accent: "from-[#4B6CB7] to-[#8E2DE2]",
  },
  {
    emoji: "🤖",
    title: "AI Trainee at Outlier",
    date: "Dec 2024 – Mar 2025",
    description: "Processed 10,000+ records for AI training pipelines and improved model performance through advanced data validation workflows.",
    accent: "from-[#11998e] to-[#38ef7d]",
  },
  {
    emoji: "🥈",
    title: "2nd Prize – CPE Competition",
    date: "Nov 27, 2024",
    description: "Secured 2nd place in the Centre of Professional Enhancement Competition at LPU, demonstrating excellence in professional skills.",
    accent: "from-[#f7971e] to-[#ffd200]",
  },
  {
    emoji: "🚀",
    title: "Smart India Hackathon",
    date: "Sep 2024",
    description: "Participated as a team member in SIH, contributing innovative full-stack solutions for real-world government challenges.",
    accent: "from-[#f953c6] to-[#b91d73]",
  },
];

const AchievementCard = ({ index, emoji, title, date, description, accent }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.15, 0.7)}
    className="flex-1 min-w-[200px] max-w-[280px] group"
  >
    <div className={`h-full p-[1.5px] rounded-2xl bg-gradient-to-br ${accent}`}>
      <div className="h-full bg-white dark:bg-[#1a1a2e] rounded-[14px] p-6 flex flex-col gap-3 transition-transform duration-300 group-hover:-translate-y-1">
        <div className="text-4xl">{emoji}</div>
        <div>
          <h3 className="text-gray-900 dark:text-white font-bold text-base leading-snug">
            {title}
          </h3>
          <p className={`text-sm font-semibold mt-1 bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
            {date}
          </p>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  </motion.div>
);

const Achievements = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} text-center text-gray-600 dark:text-gray-400`}>
        My Accomplishments
      </p>
      <h2 className={`${styles.sectionHeadText} text-center text-gray-900 dark:text-white`}>
        Achievements
      </h2>
    </motion.div>

    {/* 4 cards in a single responsive row */}
    <div className="mt-16 flex flex-wrap justify-center gap-6">
      {achievements.map((a, i) => (
        <AchievementCard key={a.title} index={i} {...a} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Achievements, "achievements");
