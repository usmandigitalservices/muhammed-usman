"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const projects = [
  {
    title: "Typing Test PK",
    description: "Online typing speed test platform for Pakistani users.",
    url: "https://typingtestpk.com/",
    color: "#5D2CA8",
  },
  {
    title: "Quran Wisdom Academy",
    description: "Online Quran learning and wisdom academy.",
    url: "https://quranwisdomacademy.online/",
    color: "#2CA85D",
  },
  {
    title: "Webify",
    description: "Modern web solutions and digital services platform.",
    url: "https://webifyorg.netlify.app/",
    color: "#A82C5D",
  },
  {
    title: "Visual Pay",
    description: "Visual payment solutions and checkout experience.",
    url: "https://visualpay.netlify.app/",
    color: "#2C8AA8",
  },
  {
    title: "Nexiler",
    description: "Tech solutions and digital innovation platform.",
    url: "https://nexiler.tech/",
    color: "#A87A2C",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-20">
        <Link
          href="/"
          className="inline-flex items-center text-white/50 hover:text-white transition mb-10 text-sm"
        >
          &larr; Back to Home
        </Link>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-4">
          My Work
        </h1>
        <p className="text-xl text-white/60 max-w-lg mb-16">
          A collection of projects I&apos;ve built and contributed to.
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.a
              key={project.title}
              variants={item}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-[#111] border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all duration-300 flex flex-col min-h-[220px]"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${project.color}15, transparent 40%)`,
                }}
              />
              <div className="relative z-10 flex flex-col h-full">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm mb-4"
                  style={{ backgroundColor: project.color }}
                >
                  {project.title.charAt(0)}
                </div>
                <h2 className="text-xl font-bold mb-2 group-hover:text-white/90">
                  {project.title}
                </h2>
                <p className="text-white/50 text-sm flex-1">
                  {project.description}
                </p>
                <div className="mt-4 flex items-center text-sm text-white/40 group-hover:text-white/70 transition">
                  Visit Project
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    &rarr;
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
