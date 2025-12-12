import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  const [form, setForm] = useState({ ...user });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateProfile(form);
    alert("Profile updated successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden
      bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">

      {/* Neon glowing rectangles as background elements */}
      <div className="absolute w-96 h-96 bg-purple-600/20 rounded-full blur-3xl top-10 left-10 animate-float"></div>
      <div className="absolute w-80 h-80 bg-pink-500/20 rounded-full blur-3xl bottom-20 right-16 animate-float-delayed"></div>
      <div className="absolute w-60 h-60 bg-cyan-400/30 rounded-full blur-3xl top-1/3 right-1/4 animate-float"></div>

      <div className="max-w-lg w-full mx-auto p-6 bg-gray-900/90 backdrop-blur-md border border-purple-600 rounded-2xl shadow-xl">

        <h2 className="text-2xl font-bold mb-6 text-center text-cyan-400 drop-shadow-lg">
          Edit Profile
        </h2>

        {/* Name */}
        <label className="block font-semibold text-purple-300">Name</label>
        <input
          name="name"
          className="w-full border border-purple-500 bg-gray-800/70 p-2 rounded mb-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={form.name}
          onChange={handleChange}
        />

        {/* Age */}
        <label className="block font-semibold text-purple-300">Age</label>
        <input
          name="age"
          className="w-full border border-purple-500 bg-gray-800/70 p-2 rounded mb-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={form.age}
          onChange={handleChange}
        />

        {/* Email */}
        <label className="block font-semibold text-purple-300">Email</label>
        <input
          name="email"
          className="w-full border border-purple-500 bg-gray-800/70 p-2 rounded mb-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={form.email}
          onChange={handleChange}
        />

        {/* Contact */}
        <label className="block font-semibold text-purple-300">Contact Number</label>
        <input
          name="phone"
          className="w-full border border-purple-500 bg-gray-800/70 p-2 rounded mb-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={form.phone}
          onChange={handleChange}
        />

        {/* Education */}
        <label className="block font-semibold text-purple-300">Education</label>
        <input
          name="education"
          className="w-full border border-purple-500 bg-gray-800/70 p-2 rounded mb-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={form.education}
          onChange={handleChange}
        />

        <button
          className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 text-black rounded-lg mt-2 transition shadow-lg"
          onClick={handleSave}
        >
          Save Changes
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
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Profile;
