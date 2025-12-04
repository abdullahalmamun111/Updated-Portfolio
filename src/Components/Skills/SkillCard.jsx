import { useRef, useState } from "react";

const SkillCard = ({ skill }) => {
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
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative flex flex-col items-center justify-center p-5 overflow-hidden text-center transition-all duration-500 ease-out transform bg-white border border-gray-100 shadow-sm cursor-pointer rounded-2xl hover:shadow-sm hover:-translate-y-2 hover:scale-[1.03] group"
      data-aos="zoom-in"
      data-aos-duration="800"
      data-aos-delay="100"
    >
      {/* Soft Gradient Light Effect */}
      {isHovering && (
        <div
          className="absolute inset-0 z-0 transition-transform duration-500 ease-out rounded-2xl"
          style={{
            background: `radial-gradient(circle 120px at ${mousePosition.x}px ${mousePosition.y}px, rgba(34,197,94,0.15), transparent 80%)`,
          }}
        />
      )}

      {/* Skill Logo */}
      <div className="relative z-10 flex items-center justify-center w-16 h-16 mb-4 transition-transform duration-500 bg-white rounded-full shadow-inner group-hover:scale-110">
        <img
          src={skill.src}
          alt={skill.alt}
          className="object-contain w-10 h-10 select-none"
          loading="lazy"
        />
      </div>

      {/* Skill Info */}
      <h3 className="z-10 text-sm font-semibold text-gray-800 transition-colors duration-300 group-hover:text-green-600">
        {skill.alt}
      </h3>
      <p className="z-10 mt-1 text-xs text-gray-500 max-w-[150px]">
        {skill.description}
      </p>

      {/* Subtle Border Glow */}
      <div className="absolute inset-0 transition-all duration-500 border border-transparent rounded-2xl group-hover:border-green-200"></div>
    </div>
  );
};

export default SkillCard;
