import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const AdminLogin = () => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("admin@admin.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email.trim(), password.trim());
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500">
      <form onSubmit={submit} className="w-96 bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl">
        <h2 className="text-xl font-semibold mb-4 text-center">Admin Login</h2>

        <label className="text-sm">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded mb-2"
          type="email"
          required
        />

        <label className="text-sm">Password</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded mb-3"
          type="password"
          required
        />

        {error && <p className="text-red-600 mb-2">{error}</p>}

        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition">
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
