import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


const Navbar = () => {
  const { user, logout } = useContext(AuthContext);


  return (
    <nav className="bg-gray-900 text-white px-4 py-3 flex justify-between items-center">
      <div>
        <Link to="/" className="text-lg font-semibold">LibraryApp</Link>
      </div>


      <div className="flex items-center gap-4">
        {/* Show only public links if not logged in */}
        {!user && (
          <>
            <Link to="/">Role</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}


        {/* When logged in show role-specific links */}
        {user && (
          <>
            <Link to="/home">Home</Link>
            <Link to="/book-list">Books</Link>
            <Link to="/rent">Rent</Link>
            <Link to="/profile">Profile</Link>
            {user.role === "admin" && <Link to="/admin-page">Admin</Link>}
            <button onClick={logout} className="bg-red-600 px-2 py-1 rounded">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};


export default Navbar;


