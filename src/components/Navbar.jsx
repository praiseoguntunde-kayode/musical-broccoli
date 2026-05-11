import { Link } from "react-router-dom";

function Navbar() {

  return (

    <div className="navbar">

      <Link to="/">Home</Link>

      <Link to="/workouts">
        Workouts
      </Link>

      <Link to="/progress">
        Progress
      </Link>

      <Link to="/nutrition">
        Nutrition
      </Link>

      <Link to="/profile">
        Profile
      </Link>

    </div>

  );
}

export default Navbar;