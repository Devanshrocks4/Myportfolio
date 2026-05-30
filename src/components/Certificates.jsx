import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { certificates } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant, fadeIn } from "../utils/motion";
import { Download, ExternalLink, Award, Search } from "lucide-react";

// ── Issuer → badge color map ──────────────────────────────────────────────────
const ISSUER_META = {
  "Google":               { color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",     dot: "bg-blue-500"   },
  "IBM":                  { color: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300", dot: "bg-indigo-500" },
  "Meta":                 { color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",     dot: "bg-blue-600"   },
  "MongoDB":              { color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300", dot: "bg-green-500"  },
  "DeepLearning.AI":      { color: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300", dot: "bg-orange-500"},
  "Johns Hopkins":        { color: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",         dot: "bg-sky-500"    },
  "GeeksforGeeks":        { color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300", dot: "bg-green-600"  },
  "Coursera":             { color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",     dot: "bg-blue-400"   },
  "Udemy":                { color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300", dot: "bg-purple-500"},
  "Neo Colab":            { color: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",     dot: "bg-teal-500"   },
};

function getIssuerMeta(issuer) {
  if (!issuer) return { color: "bg-gray-100 text-gray-600 dark:bg-gray-700/30 dark:text-gray-300", dot: "bg-gray-400" };
  for (const key of Object.keys(ISSUER_META)) {
    if (issuer.includes(key)) return ISSUER_META[key];
  }
  return { color: "bg-gray-100 text-gray-600 dark:bg-gray-700/30 dark:text-gray-300", dot: "bg-gray-400" };
}

// ── Single Certificate Card ───────────────────────────────────────────────────
const CertCard = ({ name, date, issuer, download_link, index }) => {
  const meta = getIssuerMeta(issuer);
  const hasFile = Boolean(download_link);

  const handleDownload = (e) => {
    if (!hasFile) {
      e.preventDefault();
      return;
    }
  };

  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.04, 0.5)}
      className="group relative bg-white dark:bg-[#1e1e30] border border-gray-100 dark:border-gray-700/30 rounded-2xl p-5 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 min-h-[160px]"
    >
      {/* Top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl ${meta.dot} opacity-60 group-hover:opacity-100 transition-opacity`} />

      <div>
        {/* Header row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="p-1.5 rounded-lg bg-gray-50 dark:bg-gray-800/60 flex-shrink-0">
            <Award className="w-4 h-4 text-blue-500 dark:text-blue-400" />
          </div>
          {issuer && (
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex-shrink-0 ${meta.color}`}>
              {issuer.length > 18 ? issuer.slice(0, 18) + "…" : issuer}
            </span>
          )}
        </div>

        {/* Certificate name */}
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white leading-snug mt-2 mb-1 line-clamp-2">
          {name}
        </h3>
        <p className="text-xs text-gray-400 dark:text-gray-500">{date}</p>
      </div>

      {/* Action */}
      <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700/30">
        {hasFile ? (
          <a
            href={download_link}
            download={`${name}.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors group/btn"
          >
            <Download className="w-3.5 h-3.5 group-hover/btn:animate-bounce" />
            Download Certificate
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
            <ExternalLink className="w-3 h-3" />
            Online Certificate
          </span>
        )}
      </div>
    </motion.div>
  );
};

// ── Filter pills ──────────────────────────────────────────────────────────────
const FILTERS = ["All", "Google", "DeepLearning.AI", "Coursera", "IBM", "Meta", "MongoDB", "Udemy", "Neo Colab", "GeeksforGeeks", "Johns Hopkins"];

const ITEMS_PER_LOAD = 9;

// ── Main Component ────────────────────────────────────────────────────────────
const Certificate = () => {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);

  const filtered = useMemo(() => {
    let list = filter === "All"
      ? certificates
      : certificates.filter(c => c.issuer && c.issuer.includes(filter));

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(c => c.name.toLowerCase().includes(q) || (c.issuer || "").toLowerCase().includes(q));
    }
    return list;
  }, [filter, search]);

  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visibleCount;

  // Stats
  const withFile = certificates.filter(c => c.download_link).length;

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center text-gray-600 dark:text-gray-400`}>
          My Learning Journey
        </p>
        <h2 className={`${styles.sectionHeadText} text-center text-gray-900 dark:text-white`}>
          Certificates
        </h2>
      </motion.div>

      {/* Stats row */}
      <motion.div
        variants={fadeIn("up", "spring", 0.05, 0.5)}
        className="flex flex-wrap justify-center gap-6 mt-6 mb-8"
      >
        {[
          { label: "Total",       value: certificates.length, icon: "🏆" },
          { label: "Downloadable",value: withFile,             icon: "📥" },
          { label: "Online",      value: certificates.length - withFile, icon: "🌐" },
        ].map(stat => (
          <div key={stat.label} className="text-center">
            <span className="text-2xl">{stat.icon}</span>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Search */}
      <motion.div
        variants={fadeIn("up", "spring", 0.1, 0.5)}
        className="relative max-w-sm mx-auto mb-6"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={e => { setSearch(e.target.value); setVisibleCount(ITEMS_PER_LOAD); }}
          placeholder="Search certificates…"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </motion.div>

      {/* Filter tabs */}
      <motion.div
        variants={fadeIn("up", "spring", 0.15, 0.5)}
        className="flex flex-wrap justify-center gap-2 mb-8"
      >
        {FILTERS.map(f => {
          const count = f === "All"
            ? certificates.length
            : certificates.filter(c => c.issuer && c.issuer.includes(f)).length;
          if (count === 0 && f !== "All") return null;
          return (
            <button
              key={f}
              onClick={() => { setFilter(f); setVisibleCount(ITEMS_PER_LOAD); }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                filter === f
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-blue-400"
              }`}
            >
              {f}
              <span className={`ml-1 text-[10px] ${filter === f ? "opacity-80" : "opacity-60"}`}>
                ({count})
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((cert, i) => (
            <CertCard key={`cert-${i}`} {...cert} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400 dark:text-gray-500">
          <Award className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No certificates found for "{search}"</p>
          <button
            onClick={() => { setSearch(""); setFilter("All"); }}
            className="mt-3 text-blue-500 text-sm hover:underline"
          >
            Clear search
          </button>
        </div>
      )}

      {/* Load more / less */}
      {filtered.length > ITEMS_PER_LOAD && (
        <div className="flex justify-center gap-3 mt-8">
          {remaining > 0 && (
            <button
              onClick={() => setVisibleCount(v => v + ITEMS_PER_LOAD)}
              className="px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition shadow-md shadow-blue-500/20"
            >
              Load {Math.min(remaining, ITEMS_PER_LOAD)} More
            </button>
          )}
          {visibleCount > ITEMS_PER_LOAD && (
            <button
              onClick={() => setVisibleCount(ITEMS_PER_LOAD)}
              className="px-6 py-2.5 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm font-semibold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              Show Less
            </button>
          )}
        </div>
      )}
    </>
  );
};

export default SectionWrapper(Certificate, "certificate");
