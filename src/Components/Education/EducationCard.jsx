const EducationCard = ({ title, institute, year, details, index }) => {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 200} // delay for each card
      className="p-6 border-l-4 border-green-500 shadow-md bg-base-100 rounded-xl"
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl text-green-500">🎓</span>
        <h3 className="text-xl font-semibold text-green-500">{title}</h3>
      </div>

      <p className="flex items-center gap-2 text-sm text-black">
        <span className="text-gray-400">🏫</span>
        {institute}
      </p>

      <p className="flex items-center gap-2 mt-1 text-sm text-black">
        <span className="text-gray-400">📅</span>
        {year}
      </p>

      <p className="mt-2 text-sm text-gray-500">{details}</p>
    </div>
  );
};

export default EducationCard;
