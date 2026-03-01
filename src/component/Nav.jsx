import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function Nav({ user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      navigate("/Login");
    } catch (error) {
      console.log(error);
    }
  };

  const navLink = (path, name) => (
    <Link
      to={path}
      className={`px-4 py-2 rounded-lg transition-all duration-300 ${
        location.pathname === path
          ? "bg-blue-600 text-white"
          : "text-gray-300 hover:bg-gray-800 hover:text-white"
      }`}
    >
      {name}
    </Link>
  );

  return (
    <nav className="bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide text-white cursor-pointer hover:text-blue-400 transition">
          MyStore
        </h1>

        {/* Links */}
        <div className="flex items-center gap-6">
          {navLink("/", "Home")}
          {navLink("/Product", "Product")}
          {navLink("/AddProduct", "Add Product")}

          {user ? (
            <>
              <span className="text-sm text-gray-300">
                Hi, {user.displayName || "User"}
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/Login"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Nav;