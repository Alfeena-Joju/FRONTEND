import React, { useState } from "react";


const AddBookForm = ({ initial = {}, onSave, saveLabel = "Save" }) => {
  const [form, setForm] = useState({
    title: initial.title || "",
    author: initial.author || "",
    description: initial.description || "",
    image: initial.image || "",
  });


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };


  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border p-6 rounded-lg shadow-md"
    >
      <div>
        <label className="font-semibold">Book Title</label>
        <input
          name="title"
          className="w-full border p-2 rounded mt-1"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>


      <div>
        <label className="font-semibold">Author</label>
        <input
          name="author"
          className="w-full border p-2 rounded mt-1"
          value={form.author}
          onChange={handleChange}
          required
        />
      </div>


      <div>
        <label className="font-semibold">Description</label>
        <textarea
          name="description"
          className="w-full border p-2 rounded mt-1"
          value={form.description}
          onChange={handleChange}
        />
      </div>


      {/* New Image URL field */}
      <div>
        <label className="font-semibold">Image URL</label>
        <input
          name="image"
          className="w-full border p-2 rounded mt-1"
          value={form.image}
          onChange={handleChange}
          placeholder="https://example.com/book.jpg"
          required
        />
      </div>


      <button className="bg-blue-600 text-white w-full py-2 rounded-lg">
        {saveLabel}
      </button>
    </form>
  );
};


export default AddBookForm;




