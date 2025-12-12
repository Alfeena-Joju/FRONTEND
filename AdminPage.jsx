import React, { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AdminPage = () => {
  const { user } = useContext(AuthContext);
  const nav = useNavigate();

  useEffect(() => {
    if (!user || user.role !== "admin") {
      nav("/admin-login");
    }
  }, [user]);

  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-center
      bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-400 relative overflow-hidden">

      {/* Background Floating Blobs */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-indigo-400/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-16 right-16 w-72 h-72 bg-pink-300/30 rounded-full blur-3xl animate-float-delayed"></div>

      <h2 className="text-4xl font-bold mb-10 text-white drop-shadow-lg animate-pulse">
        ⚡ Admin Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-xl">

        {/* Books Button */}
        <button
          onClick={() => nav("/admin/books")}
          className="bg-white/80 backdrop-blur-lg border border-indigo-300/50
            hover:border-pink-300 shadow-lg p-6 rounded-2xl text-center
            transition-all duration-300 hover:scale-105"
        >
          <h3 className="text-2xl font-semibold text-purple-700">📚 Manage Books</h3>
          <p className="text-gray-600 mt-2">Add, edit, and remove books</p>
        </button>

        {/* Users Button */}
        <button
          onClick={() => nav("/admin/users")}
          className="bg-white/80 backdrop-blur-lg border border-indigo-300/50
            hover:border-pink-300 shadow-lg p-6 rounded-2xl text-center
            transition-all duration-300 hover:scale-105"
        >
          <h3 className="text-2xl font-semibold text-purple-700">👤 Registered Users</h3>
          <p className="text-gray-600 mt-2">View, add, and remove users</p>
        </button>

      </div>

      {/* Floating animation CSS */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        @keyframes float-delayed {
          0% { transform: translateY(10px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(10px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 7s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default AdminPage;
