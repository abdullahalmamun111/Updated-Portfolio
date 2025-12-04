import SkillCard from "./SkillCard";
import "./Skills.css";

const skills = [
  {
    src: "https://cdn.freebiesupply.com/logos/large/2x/react-1-logo-png-transparent.png",
    alt: "React.js",
    description: "Reusable, component-driven UI development.",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
    alt: "Tailwind CSS",
    description: "Utility-first styling for modern UI.",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
    alt: "JavaScript",
    description: "Dynamic, interactive web functionality.",
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRgfZ2sG6xWL_Ag0kASTIytHshA2F419syVg&",
    alt: "Node.js",
    description: "Backend runtime for scalable servers.",
  },
  {
    src: "https://logowik.com/content/uploads/images/express-js1720895493.logowik.com.webp",
    alt: "Express.js",
    description: "Minimal backend framework for APIs.",
  },
  {
    src: "https://pbs.twimg.com/profile_images/1452637606559326217/GFz_P-5e_400x400.png",
    alt: "MongoDB",
    description: "Flexible NoSQL database system.",
  },
  {
    src: "https://firebase.google.com/static/images/brand-guidelines/logo-logomark.png",
    alt: "Firebase",
    description: "Cloud backend for web & mobile.",
  },
  {
    src: "https://git-scm.com/images/logos/downloads/Git-Icon-1788C.png",
    alt: "Git",
    description: "Version control system for teamwork.",
  },
  {
    src: "https://cdn.pixabay.com/photo/2022/01/30/13/33/github-6980894_640.png",
    alt: "GitHub",
    description: "Collaboration & code hosting.",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="px-4 pt-20">
      {/* Heading */}
      <div
        className="text-center mb-14"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          My Technical Expertise
        </h2>
        <p className="mt-3 text-base text-gray-500">
          A blend of technologies I use to craft high-performance web
          applications.
        </p>
      </div>

      {/* Skill Cards Grid */}
      <div
        className="container grid grid-cols-2 gap-5 mx-auto sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
        data-aos="fade-up"
        data-aos-duration="1200"
        data-aos-delay="300"
      >
        {skills.map((skill, index) => (
          <SkillCard key={index} skill={skill} />
        ))}
      </div>
    </section>
  );
};

export default Skills;
