import { motion } from "framer-motion";

const fadeIn = (direction = "up", delay = 0) => ({
  initial: {
    opacity: 0,
    x: direction === "left" ? -30 : direction === "right" ? 30 : 0,
    y: direction === "up" ? 25 : direction === "down" ? -25 : 0,
  },
  whileInView: { opacity: 1, x: 0, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay },
  viewport: { once: true, margin: "-60px" },
});

export default function About() {
  return (
    <section
      className="px-5 lg:px-28 py-10 lg:py-16 flex justify-between gap-8 flex-col lg:flex-row"
      id="about"
      aria-label="About me"
    >

      <motion.div className="lg:w-1/2" {...fadeIn("left")}>

        <img
          src="/assets/about-me.svg"
          alt="About Harshal Mahadik - Full Stack Developer and Android Developer illustration"
          loading="lazy"
        />

      </motion.div>

      <motion.div className="lg:w-1/2" {...fadeIn("right", 0.15)}>

        <h2 className="lg:text-3xl text-2xl mt-4 lg:mt-0 font-light">
          About <span className="font-medium">Me</span>
        </h2>

        <motion.p
          {...fadeIn("up", 0.2)}
          className="text-[#71717A] text-sm/6 lg:text-base mt-5 lg:mt-6 font-light leading-relaxed"
        >
          I am Harshal Mahadik, a passionate Full Stack Developer and Android
          Developer from Pune, India. I enjoy building modern applications,
          creating interactive user experiences, and exploring innovative
          technologies in software development and cybersecurity.
        </motion.p>

        <motion.p
          {...fadeIn("up", 0.3)}
          className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-4 font-light leading-relaxed"
        >
          My technical expertise includes Java, C, C++, Python, HTML, CSS,
          JavaScript, SQL, Android Studio, Linux Mint, AWT, and Swing. I love
          developing responsive websites, Android applications, and software
          systems that solve real-world problems.
        </motion.p>

        <motion.p
          {...fadeIn("up", 0.4)}
          className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-4 font-light leading-relaxed"
        >
          I have worked on multiple projects including an Enterprise Inventory
          Management System, Tuition Notes Management App, Spotify Clone,
          YouTube Clone, Pokemon Battle Game, CyberSim Cybersecurity Project,
          Employee ID Card Generation System, Car Rental System, and Desktop
          Calculator using AWT & Swing.
        </motion.p>

        <motion.p
          {...fadeIn("up", 0.5)}
          className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-4 font-light leading-relaxed"
        >
          My journey in technology started with curiosity for programming and
          software systems, and over time it evolved into a strong passion for
          full stack development, Android development, cybersecurity, Linux,
          and building creative digital experiences. I continuously learn new
          technologies and improve my skills to create impactful and modern
          software solutions.
        </motion.p>

      </motion.div>

    </section>
  );
}