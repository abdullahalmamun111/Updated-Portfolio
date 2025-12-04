import emailjs from "@emailjs/browser";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useRef } from "react";
import { BiLogoMessenger, BiLogoWhatsappSquare, BiPhone } from "react-icons/bi";
import { FaPaperPlane } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Swal from "sweetalert2";

const Contact = () => {
  const form = useRef();

  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      offset: 100, // offset from element
      easing: "ease-in-out",
      once: true, // animation happens only once
    });
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_45pebx4",
        "template_94ncuff",
        form.current,
        "EO0xLcYxtpls1zmPi"
      )
      .then(
        (result) => {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Message sent successfully!",
            showConfirmButton: false,
            timer: 1500,
          });
          form.current.reset();
        },
        (error) => {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Failed to send message. Please try again.",
          });
        }
      );
  };

  return (
    <section id="contact" className=" pt-20 text-black ">
      <div className="text-center" data-aos="fade-down">
        <h2 className="mb-4 text-2xl font-bold md:text-4xl">Contact Me</h2>
        <p className="mb-10 text-base">
          Feel free to contact me through email, phone, or WhatsApp. I would
          love to hear from you!
        </p>
      </div>

      <div
        className="container grid items-center justify-between grid-cols-1 gap-10 px-3 py-3 mx-auto border rounded-md lg:px-10 md:grid-cols-2"
        data-aos="fade-up"
      >
        {/* Contact Information */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-gray-800">Contact Info</h3>
          <p className="text-gray-500">
            Here are my details for easy communication.
          </p>

          <div className="grid gap-4 mt-4">
            {/* Email Card */}
            <a
              href="mailto:almamun602767@gmail.com"
              className="flex items-center gap-4 p-4 transition-shadow duration-300 bg-white rounded-lg shadow-md hover:shadow-xl"
            >
              <div className="p-3 text-green-600 bg-green-100 rounded-full">
                <MdEmail />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Email</h4>
                <p className="text-gray-500">Going to Gmail</p>
              </div>
            </a>

            {/* Phone Card */}
            <a
              href="tel:+8801835371391"
              className="flex items-center gap-4 p-4 transition-shadow duration-300 bg-white rounded-lg shadow-md hover:shadow-xl"
            >
              <div className="p-3 text-green-600 bg-green-100 rounded-full">
                <BiPhone />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Phone</h4>
                <p className="text-gray-500">01835371391</p>
              </div>
            </a>

            {/* Messenger Card */}
            <a
              href="https://www.messenger.com/t/5535347179877025/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 transition-shadow duration-300 bg-white rounded-lg shadow-md hover:shadow-xl"
            >
              <div className="p-3 text-green-600 bg-green-100 rounded-full">
                <BiLogoMessenger />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Messenger</h4>
                <p className="text-gray-500">Send a Message</p>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href="https://wa.me/8801835371391"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 transition-shadow duration-300 bg-white rounded-lg shadow-md hover:shadow-xl"
            >
              <div className="p-3 text-green-600 bg-green-100 rounded-full">
                <BiLogoWhatsappSquare />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">WhatsApp</h4>
                <p className="text-gray-500">Send a Message</p>
              </div>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div data-aos="fade-left" data-aos-delay="200">
          <h3 className="mb-4 text-xl font-semibold">Send Me a Message</h3>
          <form ref={form} onSubmit={sendEmail} className="space-y-4">
            <div>
              <label htmlFor="name" className="block mb-1">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-1">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>
            <div>
              <label htmlFor="message" className="block mb-1">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
              ></textarea>
            </div>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2 text-white transition duration-200 bg-green-500 rounded-md hover:bg-green-600"
            >
              <FaPaperPlane />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
