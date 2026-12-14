import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">
        CareerPilot
      </Link>

      <div className="flex items-center gap-6">
        <span className="text-sm font-medium">
          Welcome to CareerPilot
        </span>

        <Link to="/jobs">
          Jobs
        </Link>

        <Link to="/login">
          Login
        </Link>

        <Link to="/register">
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;