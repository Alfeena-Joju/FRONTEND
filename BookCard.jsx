import React, { useState } from "react";


const BookCard = ({ book, onClick }) => {
  const [liked, setLiked] = useState(false);


  return (
    <div
      className="border p-4 rounded-lg shadow-md hover:shadow-xl transition cursor-pointer"
      onClick={onClick}
    >
      <img
        src={book.image}
        alt={book.title}
        className="w-full h-48 object-cover rounded-md mb-3"
      />


      <h3 className="text-lg font-bold">{book.title}</h3>
      <p className="text-sm text-gray-600">Author: {book.author}</p>


      <button
        className={`mt-3 w-full py-2 rounded-lg text-white ${
          liked ? "bg-red-500" : "bg-gray-700"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          setLiked(!liked);
        }}
      >
        {liked ? "❤️ Liked" : "🤍 Like"}
      </button>
    </div>
  );
};


export default BookCard;
