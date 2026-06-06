import SEOHead from "../components/SEOHead"
import Skills from "../components/Skills"

export default function SkillsPage() {
  return (
    <div className="mt-24">

      <SEOHead
        title="Skills of Harshal Mahadik | Full Stack Development, Android & Cybersecurity"

        description="Explore the technical skills of Harshal Mahadik including Java, C, C++, Python, JavaScript, HTML, CSS, SQL, Android Studio, Linux Mint, web development, Android development, and cybersecurity."

        keywords="Harshal Mahadik skills, Harshal Mahadik tech stack, Full Stack Developer, Android Developer, Java Developer, Python Developer, JavaScript Developer, HTML CSS Developer, SQL Developer, Linux Developer, Android Studio Developer, Cybersecurity Skills, Web Development Skills, Software Development Skills, C Developer, C++ Developer"

        canonicalPath="/skills"
      />

      <Skills />

    </div>
  )
}