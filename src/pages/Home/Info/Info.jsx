import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const Info = () => {
  return (
    <div className="home-about-copy">
      <p>
        The All Jharkhand Chess Association (AJCA) is a premier organization
        dedicated to the promotion and development of chess in the state of
        Jharkhand. Established with the vision of nurturing talent and
        fostering a love for chess, AJCA has been instrumental in organizing
        numerous chess tournaments, training sessions, and workshops for
        players of all ages and skill levels.
      </p>
      <p>
        Our mission is to create a
        robust chess culture in Jharkhand by providing players with the
        resources, opportunities, and guidance they need to excel. We aim to
        identify and nurture young talent, offering them the platform to
        compete at state, national, and international levels. Our vision is to
        see Jharkhand emerge as a powerhouse in the chess world, producing
        champions who can represent the state with pride.
      </p>
      <Link to="/about" className="home-pill mt-4">
        Read More <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
};

export default Info;

