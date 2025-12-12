import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BookCard from "../components/BookCard";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const b = JSON.parse(localStorage.getItem("books")) || [];
    setBooks(b);
  }, []);

  // Filter & sort books so newly added comes first
  const filteredBooks = books
    .filter(
      (bk) =>
        bk.title.toLowerCase().includes(search.toLowerCase()) ||
        bk.author.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.id - a.id); // newest book first

  return (
    <div className="min-h-screen p-6 relative bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">

      {/* Neon floating lights */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-16 right-16 w-60 h-60 bg-pink-400/20 rounded-full blur-3xl animate-float-delayed"></div>
      <div className="absolute top-1/3 right-1/4 w-52 h-52 bg-purple-400/20 rounded-full blur-3xl animate-float"></div>

      {/* Title */}
      <h2 className="text-4xl font-bold mb-6 text-center drop-shadow-lg">
        🚀 Digital Library
      </h2>

      {/* 🔍 SEARCH BAR */}
      <div className="max-w-xl mx-auto mb-10">
        <div className="relative">
          <input
            type="text"
            placeholder="🔍 Search books by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full px-5 py-3 rounded-full text-black text-lg
              border-2 border-transparent focus:border-pink-400
              shadow-lg outline-none transition
              bg-gradient-to-r from-white/90 to-gray-100
              backdrop-blur-xl
            "
          />

          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-full opacity-30 blur-xl bg-gradient-to-r from-pink-500 to-cyan-400 pointer-events-none"></div>
        </div>
      </div>

      {/* No Books */}
      {filteredBooks.length === 0 ? (
        <p className="text-gray-300 font-semibold text-center">
          No matching books found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredBooks.map((bk) => (
            <div
              key={bk.id}
              className="transform transition duration-500 hover:scale-105 hover:shadow-neon rounded-lg cursor-pointer"
              onClick={() => navigate(`/book-details/${bk.id}`)}
            >
              <BookCard book={bk} />
            </div>
          ))}
        </div>
      )}

      {/* Animation CSS */}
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
        .hover\\:shadow-neon:hover {
          box-shadow: 0 0 20px #00fff0, 0 0 40px #ff00ff, 0 0 60px #00fff0;
        }
      `}</style>
    </div>
  );
};

export default Home;
