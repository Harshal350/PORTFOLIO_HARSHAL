import { Helmet } from "react-helmet-async"

// ─────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────

const BASE_URL = import.meta.env.VITE_SITE_URL || "https://yourdomain.com"

const PROFILE_IMAGE = `${BASE_URL}/assets/harshalmahadik.jpg`

const SITE_NAME =
  "Harshal Mahadik - Full Stack Developer & Android Developer"

const PERSON_ID = `${BASE_URL}/#person`
const WEBSITE_ID = `${BASE_URL}/#website`

const PERSON_NAME = "Harshal Mahadik"

const PERSON_EMAIL = "harshalmahadik100@gmail.com"

const PERSON_PHONE = "+91-7498943440"

const TWITTER_HANDLE = "@yourusername"

const LAST_MODIFIED = "2026-05-12"

// ─────────────────────────────────────────────────────────────
// ALL IMAGES
// ─────────────────────────────────────────────────────────────

const ALL_IMAGES = [
  {
    url: `${BASE_URL}/assets/harshalmahadik.jpg`,
    name: "Harshal Mahadik Official Profile Photo",
    caption:
      "Official profile photo of Harshal Mahadik - Full Stack Developer and Android Developer",
    representativeOfPage: true,
  },

  {
    url: `${BASE_URL}/assets/profiles/harshal-web-developer.jpg`,
    name: "Harshal Mahadik Web Developer",
    caption:
      "Harshal Mahadik as a Web Developer and Full Stack Developer",
  },

  {
    url: `${BASE_URL}/assets/profiles/harshal-android-developer.jpg`,
    name: "Harshal Mahadik Android Developer",
    caption:
      "Harshal Mahadik Android Application Developer using Android Studio",
  },

  {
    url: `${BASE_URL}/assets/profiles/harshal-java-developer.jpg`,
    name: "Harshal Mahadik Java Developer",
    caption:
      "Harshal Mahadik working as a Java and Software Developer",
  },

  {
    url: `${BASE_URL}/assets/profiles/harshal-programmer.jpg`,
    name: "Harshal Mahadik Programmer",
    caption:
      "Harshal Mahadik programming in JavaScript, Java, Python, and C++",
  },
]

// ─────────────────────────────────────────────────────────────
// SOCIAL LINKS
// ─────────────────────────────────────────────────────────────

const SAME_AS = [
  "https://github.com/Harshal350",
  "https://www.linkedin.com/in/harshal-mahadik-5a14103a4",
  "https://instagram.com/harshal.mahadik.352",
  "https://leetcode.com/yourleetcode",
  "https://www.hackerrank.com/yourhackerrank",
  "https://www.codechef.com/users/yourcodechef",
  BASE_URL,
]

// ─────────────────────────────────────────────────────────────
// IMAGE OBJECT
// ─────────────────────────────────────────────────────────────

const buildImageObject = (
  { url, name, caption, representativeOfPage = false },
  index
) => ({
  "@type": "ImageObject",
  "@id": `${BASE_URL}/#image-${index}`,
  url,
  contentUrl: url,
  name,
  caption,
  description: caption,
  author: {
    "@id": PERSON_ID,
    name: PERSON_NAME,
  },
  creator: {
    "@type": "Person",
    name: PERSON_NAME,
  },
  ...(representativeOfPage
    ? { representativeOfPage: true }
    : {}),
})

// ─────────────────────────────────────────────────────────────
// PERSON SCHEMA
// ─────────────────────────────────────────────────────────────

const buildPersonSchema = () => ({
  "@context": "https://schema.org",

  "@type": "Person",

  "@id": PERSON_ID,

  name: PERSON_NAME,

  alternateName: [
    "Harshal Mahadik",
    "Harshal",
    "Harshal Mahadik Developer",
    "Harshal Mahadik Portfolio",
  ],

  givenName: "Harshal",

  familyName: "Mahadik",

  gender: "Male",

  nationality: {
    "@type": "Country",
    name: "India",
  },

  description:
    "Harshal Mahadik is a Full Stack Developer and Android Developer skilled in Java, JavaScript, Python, C, C++, HTML, CSS, MySQL, Android Studio, and Linux.",

  url: BASE_URL,

  email: PERSON_EMAIL,

  telephone: PERSON_PHONE,

  image: ALL_IMAGES.map(buildImageObject),

  sameAs: SAME_AS,

  jobTitle: [
    "Full Stack Developer",
    "Web Developer",
    "Android Developer",
    "Java Developer",
    "Software Developer",
  ],

  alumniOf: {
    "@type": "CollegeOrUniversity",

    name:
      "Progressive Education Society's Modern College of Engineering",

    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },

  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },

  knowsAbout: [
    "Java",
    "C",
    "C++",
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "MySQL",
    "Android Development",
    "Web Development",
    "Linux Mint",
    "SQL",
    "GitHub",
    "Android Studio",
    "Full Stack Development",
  ],

  knowsLanguage: [
    {
      "@type": "Language",
      name: "English",
    },

    {
      "@type": "Language",
      name: "Hindi",
    },

    {
      "@type": "Language",
      name: "Marathi",
    },
  ],
})

// ─────────────────────────────────────────────────────────────
// WEBSITE SCHEMA
// ─────────────────────────────────────────────────────────────

const buildWebsiteSchema = () => ({
  "@context": "https://schema.org",

  "@type": "WebSite",

  "@id": WEBSITE_ID,

  name: SITE_NAME,

  url: BASE_URL,

  description:
    "Official portfolio of Harshal Mahadik - Full Stack Developer and Android Developer.",

  author: {
    "@id": PERSON_ID,
  },

  publisher: {
    "@id": PERSON_ID,
  },

  image: buildImageObject(ALL_IMAGES[0], 0),
})

// ─────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────

export default function SEOHead({
  title = "Harshal Mahadik | Full Stack Developer",

  description =
    "Harshal Mahadik is a Full Stack Developer skilled in Java, JavaScript, Python, Android Development, MySQL, HTML, CSS, and Web Development.",

  keywords =
    "Harshal Mahadik, Harshal Mahadik Portfolio, Full Stack Developer, Java Developer, Android Developer, Web Developer, JavaScript Developer, Python Developer, Pune Developer",

  canonicalPath = "/",

  image = PROFILE_IMAGE,
}) {
  const canonicalUrl =
    `${BASE_URL}${canonicalPath === "/" ? "" : canonicalPath}`

  return (
    <Helmet>

      {/* TITLE */}

      <title>{title}</title>

      {/* META */}

      <meta
        name="description"
        content={description}
      />

      <meta
        name="keywords"
        content={keywords}
      />

      <meta
        name="author"
        content={PERSON_NAME}
      />

      {/* ROBOTS */}

      <meta
        name="robots"
        content="index, follow"
      />

      {/* CANONICAL */}

      <link
        rel="canonical"
        href={canonicalUrl}
      />

      {/* OPEN GRAPH */}

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:url"
        content={canonicalUrl}
      />

      <meta
        property="og:title"
        content={title}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:image"
        content={image}
      />

      {/* TWITTER */}

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={title}
      />

      <meta
        name="twitter:description"
        content={description}
      />

      <meta
        name="twitter:image"
        content={image}
      />

      {/* GEO */}

      <meta
        name="geo.region"
        content="IN-MH"
      />

      <meta
        name="geo.placename"
        content="Pune, Maharashtra, India"
      />

      {/* JSON LD */}

      <script type="application/ld+json">
        {JSON.stringify(buildPersonSchema())}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(buildWebsiteSchema())}
      </script>

    </Helmet>
  )
}