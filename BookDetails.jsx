import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const BookDetails = () => {
  const { id } = useParams();
  const { user, rentBook, returnBook } = useContext(AuthContext);
  const [book, setBook] = useState(null);

  useEffect(() => {
    const books = JSON.parse(localStorage.getItem("books")) || [];
    setBook(books.find((b) => String(b.id) === String(id)) || null);
  }, [id]);

  const handleRent = () => {
    if (!user) return alert("Please login to rent");
    rentBook(book.id, user.id);
    const books = JSON.parse(localStorage.getItem("books")) || [];
    setBook(books.find((b) => b.id === book.id));
    alert("Rented successfully");
  };

  const handleReturn = () => {
    returnBook(book.id);
    const books = JSON.parse(localStorage.getItem("books")) || [];
    setBook(books.find((b) => b.id === book.id));
    alert("Returned successfully");
  };

  if (!book) return <div className="p-4">Book not found.</div>;

  const isRentedByCurrentUser =
    !book.available && user && book.rentedBy === user.id;

  return (
    <div className="min-h-screen p-6 relative overflow-hidden wave-bg">
      {/* Content Card */}
      <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-xl max-w-3xl mx-auto relative z-10">
        <h2 className="text-2xl font-bold">{book.title}</h2>
        {book.author && <p className="text-sm text-gray-600">{book.author}</p>}
        <p className="mt-3">{book.description || "No description."}</p>
        <p className="mt-3">
          <strong>Status:</strong>{" "}
          {book.available ? "Available" : `Rented`}
        </p>

        <div className="mt-4 flex gap-3">
          {book.available && (
            <button
              onClick={handleRent}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Rent
            </button>
          )}

          {!book.available && isRentedByCurrentUser && (
            <button
              onClick={handleReturn}
              className="bg-blue-600 text-white px-3 py-1 rounded"
            >
              Return
            </button>
          )}

          {!book.available && !isRentedByCurrentUser && (
            <span className="text-gray-700 font-medium">
              Book is currently rented.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
