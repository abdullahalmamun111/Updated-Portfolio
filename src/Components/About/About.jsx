import { useRef, useState } from "react";
import { FaNodeJs, FaReact } from "react-icons/fa";
import {
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiMongoose,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import image from "../../assets/Abdullah-ai.png";

const AboutMe = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <section id="about" className="px-2 pt-20 text-black md:px-6">
      {/* Heading */}
      <div className="text-center" data-aos="fade-up" data-aos-duration="1000">
        <h1 className="mb-5 text-3xl font-bold md:text-4xl">About Me</h1>
        <span
          className="mt-4 text-base font-normal text-gray-400"
          data-aos="fade-up"
          data-aos-duration="1200"
          data-aos-delay="200"
        >
          Creating engaging user experiences with clean, efficient, and modern
          code
        </span>
      </div>

      <div className="container flex items-center justify-center py-3 mx-auto mt-10">
        <div className="flex flex-col items-stretch gap-5 lg:flex-row md:justify-center md:gap-10">
          {/* Image Section */}
          <div
            className="w-full min-h-full rounded-sm lg:w-2/5"
            data-aos="fade-right"
            data-aos-duration="1200"
          >
            <img
              src={image}
              className="object-contain w-full h-full rounded-md"
              alt="Sabbir Hasan"
            />
          </div>

          {/* Animated Text Card Section */}
          <div
            className="w-full lg:w-3/5"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            ref={cardRef}
            data-aos="fade-left"
            data-aos-duration="1200"
          >
            <div className="relative flex flex-col justify-center h-full p-6 overflow-hidden border rounded-lg cursor-pointer">
              <p className="py-1 text-black">
                Hi, I'm{" "}
                <span className="font-bold text-green-400 lg:text-lg">
                  Abdullah Al-mamun
                </span>
                . I'm from Rangpur, Bangladesh, and a passionate MERN Stack
                Developer with 1.5 year of experience in building dynamic and
                scalable web applications.
                <br />
                <br />
                Currently, I'm pursuing a Diploma in Engineering in Computer
                Science and Technology at Dinajpur Polytechnic Institute (8th
                semester). My expertise includes React, Node.js, Express, and
                MongoDB.
                <br />
                <br />
                My coding journey began when I joined my diploma program, and
                since then, it has become a passion. As a self-taught developer,
                I’m always eager to learn new technologies and refine my skills.
                I love turning ideas into reality by combining creativity with
                cutting-edge technology to build seamless and engaging user
                experiences.
              </p>

              {/* Skills Icons Section */}
              <div
                className="flex flex-wrap gap-4 mt-4"
                data-aos="fade-up"
                data-aos-duration="1200"
                data-aos-delay="200"
              >
                <FaReact className="text-4xl text-blue-500" title="React" />
                <SiMongodb
                  className="text-4xl text-green-600"
                  title="MongoDB"
                />
                <SiExpress
                  className="text-4xl text-gray-800"
                  title="Express.js"
                />
                <FaNodeJs className="text-4xl text-green-400" title="Node.js" />
                <SiFirebase
                  className="text-4xl text-yellow-500"
                  title="Firebase"
                />
                <SiTailwindcss
                  className="text-4xl text-teal-400"
                  title="Tailwind CSS"
                />
                <SiJavascript
                  className="text-4xl text-yellow-300"
                  title="JavaScript"
                />
                <SiTypescript
                  className="text-4xl text-blue-300"
                  title="TypeScript"
                />
                <SiMongoose
                  className="text-4xl text-red-300"
                  title="Mongoose"
                />
              </div>

              {/* Radial Hover Effect */}
              {isHovering && (
                <div
                  className="absolute inset-0 pointer-events-none blur-[50px]"
                  style={{
                    background: `radial-gradient(circle 50px at ${mousePosition.x}px ${mousePosition.y}px, #DB06F9, transparent)`,
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
