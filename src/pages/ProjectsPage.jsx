import SEOHead from "../components/SEOHead"
import Projects from "../components/Projects"

export default function ProjectsPage() {
  return (
    <div className="mt-24">

      <SEOHead
        title="Projects by Harshal Mahadik | Full Stack, Android & Cybersecurity Projects"

        description="Explore projects by Harshal Mahadik including Enterprise Inventory Management System, Tuition Notes Management App, Pokemon Battle Game, CyberSim Cybersecurity Project, Spotify Clone, YouTube Clone, Employee ID Card Generation System, Car Rental System, and Desktop Calculator using AWT & Swing."

        keywords="Harshal Mahadik projects, Harshal Mahadik GitHub projects, Pokemon Battle Game, CyberSim Project, Enterprise Inventory Management System, Tuition Notes Management App, Spotify Clone, YouTube Clone, Employee ID Card Generation System, Car Rental System, Desktop Calculator, Android Projects, Java Projects, Python Projects, JavaScript Projects, Full Stack Projects, Cybersecurity Projects, Web Development Projects"

        canonicalPath="/projects"
      />

      <Projects />

    </div>
  )
}