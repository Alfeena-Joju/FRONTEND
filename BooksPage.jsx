import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import AddBookForm from "../components/AddBookForm";

const BooksPage = () => {
  const { getAllBooks, addBook, removeBook, updateBook } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null); // <-- for edit mode

  useEffect(() => {
    setBooks(getAllBooks());
  }, []);

  const saveAndReload = () => setBooks(getAllBooks());

  const handleAdd = (b) => {
    addBook(b);
    saveAndReload();
  };

  const handleRemove = (id) => {
    if (!confirm("Remove this book?")) return;
    removeBook(id);
    saveAndReload();
  };

  const handleEditSave = () => {
    updateBook(editingBook.id, editingBook);
    setEditingBook(null);
    saveAndReload();
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-400">
      <h2 className="text-4xl font-bold text-white mb-6 text-center">📚 Manage Books</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Add book */}
        <div className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-lg border">
          <h3 className="text-xl font-semibold mb-4 text-purple-700">Add Book</h3>
          <AddBookForm onSave={handleAdd} />
        </div>

        {/* Book list */}
        <div className="md:col-span-2 bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-lg border">
          <h3 className="text-xl font-semibold mb-4 text-purple-700">Books List</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {books.length === 0 && <p>No books added yet.</p>}

            {books.map((b) => (
              <div
                key={b.id}
                className="p-4 bg-white/90 rounded-xl border shadow hover:shadow-pink-300 transition"
              >
                {/* If this book is being edited */}
                {editingBook?.id === b.id ? (
                  <div>
                    <input
                      className="w-full p-2 border rounded mb-2"
                      value={editingBook.title}
                      onChange={(e) =>
                        setEditingBook({ ...editingBook, title: e.target.value })
                      }
                    />
                    <input
                      className="w-full p-2 border rounded mb-2"
                      value={editingBook.author}
                      onChange={(e) =>
                        setEditingBook({ ...editingBook, author: e.target.value })
                      }
                    />

                    <button
                      onClick={handleEditSave}
                      className="bg-green-600 text-white px-3 py-1 rounded mr-2 hover:bg-green-700"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingBook(null)}
                      className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Normal view */}
                    <h4 className="text-lg font-semibold text-indigo-700">{b.title}</h4>
                    <p className="text-gray-600 text-sm">{b.author}</p>

                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => setEditingBook(b)}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleRemove(b.id)}
                        className="bg-pink-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default BooksPage;
