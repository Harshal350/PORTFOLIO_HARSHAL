import SEOHead from "../components/SEOHead"
import About from "../components/About"

export default function AboutPage() {
  return (
    <div className="mt-24">
      <SEOHead
        title="About Harshal Mahadik | Full Stack Developer & Android Developer | Modern College of Engineering Pune"
        
        description="Learn about Harshal Mahadik — a passionate Full Stack Developer and Android Developer from Pune, India. Skilled in Java, C, C++, Python, HTML, CSS, JavaScript, SQL, Android Studio, Linux Mint, and software development. Passionate about building modern applications, web development, Android apps, and cybersecurity projects."
        
        keywords="About Harshal Mahadik, Harshal Mahadik biography, Harshal Mahadik portfolio, Harshal Mahadik developer, Full Stack Developer, Android Developer, Java Developer, Python Developer, Web Developer, Software Developer Pune, Modern College of Engineering Pune, Android Studio Developer, JavaScript Developer, SQL Developer, Linux Developer, CyberSim Project, Pokemon Battle Game"
        
        canonicalPath="/about"
      />

      <About />
    </div>
  )
}