import React, { useEffect, useState } from "react";
import BookCard from "../components/BookCard";

const BookList = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const b = JSON.parse(localStorage.getItem("books")) || [];
    setBooks(b);
  }, []);

  return (
    <div className="min-h-screen p-6 relative overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">

      {/* Floating Bubbles */}
      <div className="absolute top-10 left-5 w-36 h-36 bg-blue-400/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-purple-400/20 rounded-full blur-3xl animate-float-delayed"></div>
      <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-pink-400/20 rounded-full blur-3xl animate-float"></div>

      {/* Page Heading */}
      <h2 className="text-3xl font-bold mb-6 text-center drop-shadow-lg">
        📚 All Books
      </h2>

      {/* Book List */}
      {books.length === 0 ? (
        <p className="text-gray-300 font-semibold text-center">
          No books available.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 relative z-10">
          {books.map((b) => (
            <div
              key={b.id}
              className="transform transition duration-500 hover:scale-105 hover:shadow-neon rounded-lg cursor-pointer"
            >
              <BookCard book={b} />
            </div>
          ))}
        </div>
      )}

      {/* Animations & Neon Shadow */}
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
        .hover\\:shadow-neon:hover {
          box-shadow: 0 0 20px #00fff0, 0 0 40px #ff00ff, 0 0 60px #00fff0;
        }
      `}</style>
    </div>
  );
};

export default BookList;
