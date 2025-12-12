import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Rent = () => {
  const { user, rentBook, returnBook } = useContext(AuthContext);
  const [books, setBooks] = useState([]);

  useEffect(() => {
    setBooks(JSON.parse(localStorage.getItem("books")) || []);
  }, []);

  const handleRent = (id) => {
    if (!user) return alert("Login to rent");
    rentBook(id, user.id);
    setBooks(JSON.parse(localStorage.getItem("books")) || []);
  };

  const handleReturn = (id) => {
    returnBook(id);
    setBooks(JSON.parse(localStorage.getItem("books")) || []);
  };

  const myRented = books.filter(
    (b) => !b.available && b.rentedBy === (user && user.id)
  );
  const available = books.filter((b) => b.available);

  // Function to calculate due date
  const getDueDate = (rentDate) => {
    const d = new Date(rentDate);
    d.setDate(d.getDate() + 7); // 7-day due
    return d;
  };

  return (
    <div className="min-h-screen p-6 relative overflow-hidden
      bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-gray-100 font-sans">

      {/* Floating glows */}
      <div className="absolute w-48 h-48 bg-indigo-900/40 rounded-full blur-3xl top-10 left-10 animate-float"></div>
      <div className="absolute w-56 h-56 bg-purple-900/30 rounded-full blur-3xl bottom-10 right-16 animate-float-delayed"></div>

      <h2 className="text-4xl font-bold mb-8 text-center text-violet-400 drop-shadow-lg">
        📚 Rent Books
      </h2>

      {/* My Rented Books */}
      <div className="mb-8">
        <h3 className="font-semibold text-lg mb-2 text-violet-300">Your Rented Books</h3>

        {myRented.length === 0 ? (
          <p className="text-gray-400">You have not rented any books.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            {myRented.map((b) => {
              const dueDate = getDueDate(b.rentDate);
              const today = new Date();
              const isOverdue = today > dueDate;

              return (
                <div
                  key={b.id}
                  className={`border p-4 rounded-2xl bg-gray-800 shadow-md transition-all ${
                    isOverdue ? "border-red-600 shadow-red-900" : "border-violet-600"
                  }`}
                >
                  <h4 className="font-bold text-violet-400 text-lg">{b.title}</h4>

                  <p className="text-sm text-green-400">
                    Rented on: {new Date(b.rentDate).toLocaleString()}
                  </p>

                  {/* Due Date */}
                  <p className={`mt-1 text-sm font-semibold ${
                    isOverdue ? "text-red-400" : "text-red-400"
                  }`}>
                    Due Date: {dueDate.toLocaleString()}
                  </p>

                  {/* Alert If Overdue */}
                  {isOverdue && (
                    <p className="text-red-500 font-bold mt-1">
                      ⚠ Book is overdue!
                    </p>
                  )}

                  <button
                    onClick={() => handleReturn(b.id)}
                    className="mt-3 w-full bg-violet-600 hover:bg-violet-700 text-gray-900 px-3 py-2 rounded-xl transition"
                  >
                    Return
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Available Books */}
      <div>
        <h3 className="font-semibold text-lg mb-2 text-violet-300">Available Books</h3>

        {available.length === 0 ? (
          <p className="text-gray-400">No available books.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {available.map((b) => (
              <div
                key={b.id}
                className="border border-violet-500 p-4 rounded-2xl bg-gray-800 shadow-md hover:shadow-yellow-600 transition-all"
              >
                <h4 className="font-bold text-violet-400 text-lg">{b.title}</h4>
                <button
                  onClick={() => handleRent(b.id)}
                  className="mt-3 w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-3 py-2 rounded-xl transition"
                >
                  Rent
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        @keyframes float-delayed {
          0% { transform: translateY(5px); }
          50% { transform: translateY(-5px); }
          100% { transform: translateY(5px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 7s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Rent;
