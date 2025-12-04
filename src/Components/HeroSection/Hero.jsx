import {
  faFacebook,
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Typewriter } from "react-simple-typewriter";
import image from "../../assets/Abdullah.jpeg";

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  return (
    <section id="home" className="pt-20 text-black">
      <div className="flex mt-[64px] container mx-auto py-3 gap-12 md:gap-2 flex-col-reverse md:flex-row items-center justify-between px-6">
        {/* Left Side Content */}
        <div className="space-y-3 text-center md:text-left" data-aos="fade-up">
          <p
            className="text-2xl font-semibold"
            data-aos="fade-up"
            data-aos-duration="3000"
          >
            Hi I'm
          </p>
          <h1
            className="text-4xl font-bold uppercase"
            data-aos="fade-up"
            data-aos-duration="3000"
            data-aos-delay="100"
          >
            ABDULLAH ALMAMUN
          </h1>
          <h1
            className="mt-4 text-xl font-bold md:text-4xl"
            data-aos="fade-up"
            data-aos-duration="3000"
            data-aos-delay="200"
          >
            <span className="text-green-400">
              <Typewriter
                words={["Front-end Developer", "MERN Stack Developer"]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </h1>
          <p
            className="mt-6 text-gray-400 md:mr-20"
            data-aos="fade-up"
            data-aos-duration="3000"
            data-aos-delay="300"
          >
            `I build beautiful, dynamic, and user-friendly web applications with
            a focus <br /> on seamless user experience and modern design.
            Proficient in React.js, Node.js, Express.js, MongoDB `
          </p>

          {/* Social Links */}
          <div
            className="flex justify-center gap-6 pt-3 md:justify-start"
            data-aos="fade-up"
            data-aos-duration="3000"
            data-aos-delay="400"
          >
            <a
              href="https://github.com/abdullahalmamun111"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 text-2xl text-black transition-all duration-300 bg-white border rounded-full shadow-lg hover:scale-110"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>
            <a
              href="https://www.linkedin.com/in/abdullah-al-mamun-185b12317/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 text-2xl text-black transition-all duration-300 bg-white border rounded-full shadow-lg hover:scale-110"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>

            <a
              href="https://web.facebook.com/md.abdullah.almamun.778256"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 text-2xl px-3 py-2 text-blue-600 transition-all duration-300 bg-white border rounded-full shadow-lg hover:scale-110"
            >
              <FontAwesomeIcon icon={faFacebook} />
            </a>
          </div>

          {/* Buttons */}
          <div
            className="flex justify-center gap-4 py-6 md:justify-start"
            data-aos="fade-up"
            data-aos-duration="3000"
            data-aos-delay="500"
          >
            <button
              data-aos="fade-left"
              data-aos-duration="3000"
              className="px-5 py-2 text-green-500 transition duration-200 bg-white border border-green-500 rounded-md hover:bg-green-100"
            >
              <a
                href="https://drive.google.com/file/d/10nqz0pVkVvNFMYTl2bGG_AGLJ31R5xFQ/view?usp=sharing"
                target="blank"
              >
                Resume
              </a>
            </button>
            <button
              data-aos="fade-right"
              data-aos-duration="3000"
              className="px-5 py-2 text-white transition duration-200 bg-green-500 rounded-md hover:bg-green-600"
            >
              <a href="#contact">Contact</a>
            </button>
          </div>
        </div>

        {/* Right Side Image */}
        <div
          className="flex justify-center md:w-1/2"
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          <div className="relative group">
            <div className="absolute inset-0 transition-all duration-500 rounded-full bg-gradient-to-r from-green-500 via-pink-200 to-green-500 blur-md group-hover:blur-xl"></div>
            <img
              src={image}
              alt="Hero"
              className="relative border rounded-full w-96 h-90"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
