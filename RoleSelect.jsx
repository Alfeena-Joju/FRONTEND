import React from "react";
import { useNavigate } from "react-router-dom";

const RoleSelect = () => {
  const nav = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-300 
      animate-pulse-slow relative overflow-hidden">

      {/* Soft glowing anime orbs */}
      <div className="absolute w-60 h-60 bg-pink-400/40 rounded-full blur-3xl top-10 left-10 animate-float"></div>
      <div className="absolute w-72 h-72 bg-purple-500/30 rounded-full blur-3xl bottom-10 right-14 animate-float-delayed"></div>

      <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl w-80 text-center border border-white/50">
        <h2 className="text-xl font-bold mb-4 text-purple-700">Select Role</h2>

        <button 
          onClick={()=>nav("/admin-login")} 
          className="w-full bg-purple-600 text-white py-2 rounded-lg mb-3 hover:bg-purple-700 transition">
          Admin
        </button>

        <button 
          onClick={()=>nav("/login")} 
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          User
        </button>

        <p className="text-xs text-gray-600 mt-4">
          Admin: admin@admin.com / admin123
        </p>
      </div>
    </div>
  );
};

export default RoleSelect;
