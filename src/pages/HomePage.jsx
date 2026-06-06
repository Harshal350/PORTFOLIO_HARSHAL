import SEOHead from "../components/SEOHead"
import Home from "../components/Home"
import Skills from "../components/Skills"
import About from "../components/About"
import Projects from "../components/Projects"
import Contact from "../components/Contact"
import DinoGame from "../components/DinoGame"

export default function HomePage() {
  return (
    <>

      <SEOHead
        title="Harshal Mahadik | Full Stack Developer & Android Developer | Portfolio 2026"

        description="Official portfolio of Harshal Mahadik — Full Stack Developer and Android Developer from Pune, India. Explore projects in Java, Python, JavaScript, Android Studio, cybersecurity, Linux, and web development. Available for internships, freelance work, collaborations, and full-time opportunities."

        keywords="Harshal Mahadik, Harshal Mahadik portfolio, Harshal Mahadik developer, Harshal Mahadik GitHub, Harshal Mahadik LinkedIn, Full Stack Developer, Android Developer, Java Developer, Python Developer, JavaScript Developer, Web Developer India, Software Developer Pune, Android Studio Developer, Linux Developer, Cybersecurity Developer, CyberSim Project, Pokemon Battle Game, Enterprise Inventory Management System, Tuition Notes Management App, Spotify Clone, YouTube Clone, Employee ID Card Generation System, Car Rental System"

        canonicalPath="/"

        ogType="profile"
      />

      <Home />

      <Skills />

      <About />

      <Projects />

      <Contact />

      <DinoGame />

    </>
  )
}