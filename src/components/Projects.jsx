import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TbExternalLink, TbX } from "react-icons/tb"
import { BsGithub } from "react-icons/bs"

const projects = [

  {
    id: 1,

    title: "Enterprise Inventory Management System",

    category: "Full Stack Web Application",

    description:
      "A complete inventory management system developed for a civil construction company to manage inventory, stock records, and business operations.",

    features: [
      "Inventory Tracking",
      "Stock Management",
      "Responsive UI",
      "Database Integration"
    ],

    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "SQL"
    ],

    codeUrl: "https://github.com/Harshal350"
  },

  {
    id: 2,

    title: "Tuition Notes Management App",

    category: "Android Application",

    description:
      "Android application for managing tuition notes with upload, viewing, and organization features using Android Studio.",

    features: [
      "Upload Notes",
      "PDF Viewing",
      "Modern UI",
      "Android Support"
    ],

    tech: [
      "Java",
      "Android Studio",
      "XML",
      "SQLite"
    ],

    codeUrl: "https://github.com/Harshal350"
  },

  {
    id: 3,

    title: "Pokemon Battle Game",

    category: "Game Project",

    description:
      "Interactive Pokemon battle game with attack systems, player interactions, and engaging gameplay mechanics.",

    features: [
      "Battle System",
      "Interactive Gameplay",
      "Player Controls",
      "Dynamic UI"
    ],

    tech: [
      "JavaScript",
      "HTML",
      "CSS"
    ],

    codeUrl: "https://github.com/Harshal350"
  },

  {
    id: 4,

    title: "CyberSim",

    category: "Cybersecurity Simulation",

    description:
      "Cybersecurity simulation project designed to demonstrate security concepts, attack simulations, and cybersecurity awareness.",

    features: [
      "Security Simulation",
      "Cyber Awareness",
      "Interactive Modules",
      "Educational Features"
    ],

    tech: [
      "Python",
      "JavaScript",
      "HTML",
      "CSS"
    ],

    codeUrl: "https://github.com/Harshal350"
  },

  {
    id: 5,

    title: "Spotify Clone",

    category: "Frontend Web Project",

    description:
      "Spotify-inspired music streaming interface with responsive design and media controls.",

    features: [
      "Music UI",
      "Responsive Design",
      "Media Controls",
      "Interactive Interface"
    ],

    tech: [
      "HTML",
      "CSS",
      "JavaScript"
    ],

    codeUrl: "https://github.com/Harshal350"
  },

  {
    id: 6,

    title: "YouTube Clone",

    category: "Frontend Web Project",

    description:
      "YouTube-inspired homepage with embedded videos, responsive layouts, and navigation system.",

    features: [
      "Video Embeds",
      "Responsive Layout",
      "Navigation Bar",
      "Interactive Design"
    ],

    tech: [
      "HTML",
      "CSS",
      "JavaScript"
    ],

    codeUrl: "https://github.com/Harshal350"
  },

  {
    id: 7,

    title: "Employee ID Card Generation System",

    category: "Java Desktop Application",

    description:
      "Desktop application for generating employee ID cards using Java Swing, AWT, and SQL database integration.",

    features: [
      "ID Generation",
      "Database Integration",
      "Desktop Interface",
      "Employee Management"
    ],

    tech: [
      "Java",
      "Swing",
      "AWT",
      "MySQL"
    ],

    codeUrl: "https://github.com/Harshal350"
  },

  {
    id: 8,

    title: "Car Rental System",

    category: "Software Project",

    description:
      "Software system for managing car rentals, bookings, and customer details efficiently.",

    features: [
      "Booking System",
      "Customer Management",
      "Rental Tracking",
      "Responsive UI"
    ],

    tech: [
      "Java",
      "SQL",
      "HTML",
      "CSS"
    ],

    codeUrl: "https://github.com/Harshal350"
  },

  {
    id: 9,

    title: "Desktop Calculator",

    category: "Java Desktop Application",

    description:
      "Desktop calculator application built using Java AWT and Swing with arithmetic operation support.",

    features: [
      "Arithmetic Operations",
      "Desktop UI",
      "Interactive Buttons",
      "Lightweight Design"
    ],

    tech: [
      "Java",
      "AWT",
      "Swing"
    ],

    codeUrl: "https://github.com/Harshal350"
  }

]

const Card = ({ project, onSelect }) => (

  <motion.div
    className="flex-shrink-0 w-[300px] sm:w-[350px] lg:w-[380px] cursor-pointer group"
    onClick={() => onSelect(project)}
    whileHover={{ y: -5 }}
    transition={{
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1]
    }}
  >

    <div className="h-full rounded-2xl border border-black/10 p-5 sm:p-6 relative transition-all duration-400 hover:shadow-xl hover:border-black/15">

      <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-[100px] font-light text-black/[0.03] select-none">
        {String(project.id).padStart(2, "0")}
      </div>

      <div className="relative">

        <div className="flex justify-between">

          <span className="text-[10px] font-normal tracking-widest uppercase text-black/40">
            {project.category}
          </span>

          <span className="text-xs font-mono text-black/20">
            {String(project.id).padStart(2, "0")}
          </span>

        </div>

        <h3 className="text-lg sm:text-xl font-medium mt-3">
          {project.title}
        </h3>

        <p className="text-black/50 text-sm mt-3 line-clamp-3 font-light leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4">

          {project.tech.map(t => (

            <span
              key={t}
              className="px-2.5 py-1 text-[11px] font-light bg-black/[0.04] rounded-md text-black/60"
            >

              {t}

            </span>

          ))}

        </div>

        <div className="mt-6 pt-4 border-t border-black/5 flex justify-between items-center">

          <span className="text-black/40 group-hover:text-black text-sm font-light transition-colors duration-300">
            View Details →
          </span>

          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">

            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="p-2 rounded-full border border-black/20 hover:bg-black hover:text-white hover:border-black transition-all duration-300"
              aria-label={`Source code of ${project.title}`}
            >

              <BsGithub size={14} />

            </a>

          </div>

        </div>

      </div>

    </div>

  </motion.div>

)

const Modal = ({ project, onClose }) => project && (

  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1]
    }}

    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
    onClick={onClose}
  >

    <motion.div
      initial={{ scale: 0.92, opacity: 0, y: 24 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.92, opacity: 0, y: 24 }}

      transition={{
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1]
      }}

      className="w-full max-w-lg glassmorphism rounded-2xl shadow-2xl p-6 relative border border-white/50"

      onClick={e => e.stopPropagation()}
    >

      <motion.button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full bg-black/5 hover:bg-black hover:text-white transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >

        <TbX size={16} />

      </motion.button>

      <span className="text-[10px] font-normal tracking-widest uppercase text-black/40">
        {project.category}
      </span>

      <h2 className="text-xl font-medium mt-2 mb-3">
        {project.title}
      </h2>

      <p className="text-black/60 text-sm mb-6 font-light leading-relaxed">
        {project.description}
      </p>

    </motion.div>

  </motion.div>

)

export default function Projects() {

  const [selected, setSelected] = useState(null)

  useEffect(() => {

    document.body.style.overflow = selected ? "hidden" : ""

  }, [selected])

  return (
    <>
      <section
        className="py-16 lg:py-24"
        id="projects"
        aria-label="Projects showcase"
      >

        <div className="px-5 lg:px-28 mb-8">

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">

            <div>

              <span className="text-[10px] font-normal tracking-widest uppercase text-black/40 block mb-2">
                Selected Work
              </span>

              <h2 className="text-2xl lg:text-4xl font-medium">
                Projects
              </h2>

            </div>

            <p className="text-black/40 text-sm max-w-xs font-light">
              Swipe to explore my work.
            </p>

          </div>

        </div>

        <div className="px-5 lg:px-28">

          <div className="overflow-x-auto scrollbar-hide">

            <div className="flex gap-5 lg:gap-6 pb-4 pr-5">

              {projects.map(p => (

                <Card
                  key={p.id}
                  project={p}
                  onSelect={setSelected}
                />

              ))}

              <motion.a
                href="https://github.com/Harshal350"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 w-[150px] flex flex-col items-center justify-center gap-3 text-black/30 hover:text-black group transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
              >

                <div className="w-14 h-14 rounded-full border-2 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">

                  <BsGithub size={24} />

                </div>

                <span className="text-xs text-center">
                  More on
                  <br />
                  GitHub
                </span>

              </motion.a>

            </div>

          </div>

        </div>

      </section>

      <AnimatePresence>

        {selected && (

          <Modal
            project={selected}
            onClose={() => setSelected(null)}
          />

        )}

      </AnimatePresence>

    </>
  )
}