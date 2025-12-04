import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import EducationCard from "./EducationCard";

const educationData = [
  {
    icon: "🎓",
    title: "Junior School Certificate (JSC)",
    institute: "Pirganj Municipal High School,Pirganj, Rangpur",
    year: "2018",
    details: "GPA: 4.86 – General Education Board.",
  },
  {
    icon: "⚡",
    title: "Secondary School Certificate (SSC)",
    institute: "Pirganj Municipal High School,Pirganj, Rangpur",
    year: "2021",
    details: "GPA: 5.00 – General Education Board.",
  },
  {
    icon: "💻",
    title: "Diploma in Computer Science & Technology",
    institute: "Dinajpur Polytechnic Institute",
    year: "8th Semester (Passing Year: 2026)",
    details:
      "Currently studying under BTEB. Focus on Full Stack Web Development",
  },
];

const Education = () => {
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      offset: 100, // offset from the element
      easing: "ease-in-out",
      once: true, // whether animation should happen only once
    });
  }, []);

  return (
    <section id="education" className="container px-6 pt-20 mx-auto md:px-0">
      <div className="mb-10 text-center">
        <h2
          data-aos="fade-up"
          data-aos-duration="1000"
          className="text-4xl font-bold text-green-500"
        >
          🎓 Education
        </h2>
        <p
          data-aos="fade-up"
          data-aos-duration="1000"
          className="mt-2 text-neutral"
        >
          My academic background and achievements
        </p>
      </div>

      {/* Grid for cards */}
      <div className="grid gap-6 mx-auto md:grid-cols-2 lg:grid-cols-3">
        {educationData.map((edu, index) => (
          <EducationCard key={index} {...edu} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Education;
