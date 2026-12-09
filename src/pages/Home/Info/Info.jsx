import { Link } from "react-router-dom";

const Info = () => {
  return (
    <div className="mx-auto max-w-7xl text-center">
      <h2 id="about-ajca-heading" className="font-cinzel text-2xl font-bold leading-tight text-[#2C1B16] sm:text-3xl lg:text-4xl">
        About All Jharkhand Chess Association
      </h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#d4a853]" aria-hidden="true" />
      <p className="mt-5 text-base leading-relaxed text-[#58362b] sm:text-lg">
        The All Jharkhand Chess Association (AJCA) is a premier organization
        dedicated to the promotion and development of chess in the state of
        Jharkhand. Established with the vision of nurturing talent and
        fostering a love for chess, AJCA has been instrumental in organizing
        numerous chess tournaments, training sessions, and workshops for
        players of all ages and skill levels. Our mission is to create a
        robust chess culture in Jharkhand by providing players with the
        resources, opportunities, and guidance they need to excel. We aim to
        identify and nurture young talent, offering them the platform to
        compete at state, national, and international levels. Our vision is to
        see Jharkhand emerge as a powerhouse in the chess world, producing
        champions who can represent the state with pride.
      </p>
      <div className="mt-6">
        <Link
          to="/about"
          className="inline-flex items-center gap-2 rounded-full bg-[#2C1B16] px-6 py-3 text-sm font-semibold text-[#F8F4E1] transition-colors hover:bg-[#553b30] sm:text-base"
        >
          Read More About AJCA
          <span className="text-[#d4a853]" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
};

export default Info;
