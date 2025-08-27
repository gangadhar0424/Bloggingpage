import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/users/userSlice";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { profile } = useSelector((state) => state.users);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login"); // redirect after logout
  };

  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center shadow-md">
      {/* Logo */}
      <Link to="/" className="text-xl font-bold tracking-wide">
        Excel Analytics
      </Link>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {profile ? (
          <>
            <span className="text-gray-300">
              Welcome, <b>{profile.name || "User"}</b>
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
