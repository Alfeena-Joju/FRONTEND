import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register } = useContext(AuthContext); // use 'register' here
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    place: "",
    education: "",
    phone: "",
    email: "",
    password: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.terms) {
      alert("Please agree to Terms & Conditions");
      return;
    }

    try {
      register(form); // save user
      alert("Registered successfully! Please login.");
      navigate("/login"); // redirect to login page
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      <div className="max-w-lg w-full p-6 bg-white/90 backdrop-blur-xl border shadow-2xl rounded-2xl">
        <h2 className="text-3xl font-bold mb-5 text-center text-purple-700">
          🌸 Register 🌸
        </h2>

        <form className="space-y-3" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />
          <input
            name="age"
            placeholder="Age"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />
          <input
            name="place"
            placeholder="Place"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />
          <input
            name="education"
            placeholder="Education"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />
          <input
            name="phone"
            placeholder="Phone Number"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email ID"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />

          <div className="flex items-center gap-2">
            <input type="checkbox" name="terms" onChange={handleChange} />
            <label>I agree to Terms & Conditions</label>
          </div>

          <button className="bg-purple-600 hover:bg-purple-700 text-white w-full py-2 rounded-lg shadow-md">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
