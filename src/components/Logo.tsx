import { motion } from "motion/react";

export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const isLarge = size === "lg";
  const isSmall = size === "sm";

  return (
    <div className={`flex items-center gap-3 select-none font-sans`}>
      <motion.div
        className={`relative flex items-center justify-center rounded-2xl bg-zinc-950 border border-cyan-500/40 shadow-2xl shadow-cyan-500/10 overflow-hidden
          ${isLarge ? "w-16 h-16" : isSmall ? "w-10 h-10" : "w-12 h-12"}`}
        whileHover={{ scale: 1.05, rotate: 15 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        {/* Exact Vector Recreation of the Uploaded Paw Print but rendered in Neon Cyan and Holographic Blue */}
        <svg
          viewBox="0 0 100 100"
          className="w-[85%] h-[85%]"
        >
          <g transform="translate(0, -1)">
            {/* 1. Outer cyan glow outline */}
            <path 
              d="M 32,64 C 32,77 40,84 50,84 C 60,84 68,77 68,64 C 68,56 58,51 50,56 C 42,51 32,56 32,64 Z" 
              fill="none" 
              stroke="#06b6d4" 
              strokeWidth="8" 
              strokeLinejoin="round" 
              strokeLinecap="round"
              className="animate-pulse"
            />
            <ellipse cx="23" cy="51" rx="8" ry="11" transform="rotate(-25 23 51)" fill="none" stroke="#2563eb" strokeWidth="6" />
            <ellipse cx="38" cy="37" rx="10" ry="14" transform="rotate(-11 38 37)" fill="none" stroke="#06b6d4" strokeWidth="6" />
            <ellipse cx="62" cy="37" rx="10" ry="14" transform="rotate(11 62 37)" fill="none" stroke="#06b6d4" strokeWidth="6" />
            <ellipse cx="77" cy="51" rx="8" ry="11" transform="rotate(25 77 51)" fill="none" stroke="#2563eb" strokeWidth="6" />

            {/* 2. Cybernetic core bright filled points */}
            <circle cx="50" cy="68" r="10" fill="#ffffff" className="opacity-90" />
            <circle cx="23" cy="51" r="3" fill="#06b6d4" />
            <circle cx="38" cy="37" r="4" fill="#06b6d4" />
            <circle cx="62" cy="37" r="4" fill="#06b6d4" />
            <circle cx="77" cy="51" r="3" fill="#06b6d4" />
          </g>
        </svg>

        {/* Laser radar scanning sweet sweep in the background */}
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 via-transparent to-transparent pointer-events-none animate-pulse" />
      </motion.div>

      <div>
        <div className="flex items-baseline gap-1">
          <span className={`font-display font-medium tracking-wider text-zinc-100 ${isLarge ? "text-3xl" : isSmall ? "text-lg" : "text-2xl"}`}>
            GUARDIAN
          </span>
          <span className={`font-display font-black tracking-widest text-[#06b6d4] uppercase cyber-glow-cyan ${isLarge ? "text-3xl" : isSmall ? "text-lg" : "text-2xl"}`}>
            TECH
          </span>
        </div>
        <p className={`font-mono text-cyan-500/60 tracking-widest uppercase font-bold ${isLarge ? "text-[10px]" : isSmall ? "text-[7px]" : "text-[8px]"}`}>
          // SATELLITE NETWORK v4.0
        </p>
      </div>
    </div>
  );
}
