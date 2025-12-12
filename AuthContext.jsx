import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);


  // Ensure default admin exists and load session
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const adminExists = storedUsers.some((u) => u.email === "admin@admin.com");
    if (!adminExists) {
      const defaultAdmin = {
        id: Date.now() + "-admin",
        name: "Admin",
        place: "Head Office",
        age: 30,
        email: "admin@admin.com",
        education: "Admin",
        contact: "N/A",
        phone: "0000000000",
        password: "admin123",
        role: "admin",
      };
      localStorage.setItem("users", JSON.stringify([...storedUsers, defaultAdmin]));
    }
    // load session
    const sess = JSON.parse(sessionStorage.getItem("user"));
    if (sess) setUser(sess);
    // ensure books key exists
    const books = JSON.parse(localStorage.getItem("books")) || [];
    localStorage.setItem("books", JSON.stringify(books));
  }, []);


  // Helper to persist session
  const setSessionUser = (u) => {
    setUser(u);
    if (u) sessionStorage.setItem("user", JSON.stringify(u));
    else sessionStorage.removeItem("user");
  };


  // Register new user (role: user)
  const register = (payload) => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    if (storedUsers.some((u) => u.email === payload.email)) {
      throw new Error("Email already registered");
    }
    const newUser = {
      ...payload,
      id: Date.now(),
      role: "user",
    };
    localStorage.setItem("users", JSON.stringify([...storedUsers, newUser]));
    return newUser;
  };


  // Login by email + password
  const login = (email, password) => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const found = storedUsers.find((u) => u.email === email && u.password === password);
    if (!found) throw new Error("Invalid email or password");
    setSessionUser(found);
    // redirect depending on role
    if (found.role === "admin") navigate("/admin-page");
    else navigate("/home");
  };


  const logout = () => {
    setSessionUser(null);
    navigate("/login");
  };


  const updateProfile = (updates) => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const next = storedUsers.map((u) => (u.id === user.id ? { ...u, ...updates } : u));
    localStorage.setItem("users", JSON.stringify(next));
    const updated = next.find((u) => u.id === user.id);
    setSessionUser(updated);
  };


  // User list (admin)
  const getAllUsers = () => JSON.parse(localStorage.getItem("users")) || [];


  // Books operations
  const getAllBooks = () => JSON.parse(localStorage.getItem("books")) || [];


  const addBook = (book) => {
    const books = getAllBooks();
    const newBook = { ...book, id: Date.now(), available: true, rentedBy: null, rentDate: null };
    localStorage.setItem("books", JSON.stringify([...books, newBook]));
    return newBook;
  };


  const removeBook = (id) => {
    const books = getAllBooks();
    const next = books.filter((b) => b.id !== id);
    localStorage.setItem("books", JSON.stringify(next));
    return next;
  };


  const rentBook = (bookId, userId) => {
    const books = getAllBooks();
    const next = books.map((b) =>
      b.id === bookId ? { ...b, available: false, rentedBy: userId, rentDate: new Date().toISOString() } : b
    );
    localStorage.setItem("books", JSON.stringify(next));
    return next.find((b) => b.id === bookId);
  };


  const returnBook = (bookId) => {
    const books = getAllBooks();
    const next = books.map((b) =>
      b.id === bookId ? { ...b, available: true, rentedBy: null, rentDate: null } : b
    );
    localStorage.setItem("books", JSON.stringify(next));
    return next.find((b) => b.id === bookId);
  };


  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
        updateProfile,
        getAllUsers,
        getAllBooks,
        addBook,
        removeBook,
        rentBook,
        returnBook,
        setUser: setSessionUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
