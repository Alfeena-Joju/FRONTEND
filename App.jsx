import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";

import RoleSelect from "./pages/RoleSelect";
import AdminLogin from "./pages/AdminLogin";
import AdminPage from "./pages/AdminPage";

import Home from "./pages/Home";
import BookDetails from "./pages/BookDetails";
import BookList from "./pages/BookList";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Profile from "./pages/Profile";
import Rent from "./pages/Rent";
import Logout from "./pages/Logout";

// NEW PAGES
import BooksPage from "./pages/BooksPage";
import UsersPage from "./pages/UsersPage";

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-100">
          <Navbar />

          <Routes>
            {/* Role Select Page */}
            <Route path="/" element={<RoleSelect />} />

            {/* Admin */}
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-page" element={<AdminPage />} />
            <Route path="/admin/books" element={<BooksPage />} />
            <Route path="/admin/users" element={<UsersPage />} />

            {/* Users */}
            <Route path="/home" element={<Home />} />
            <Route path="/book-details/:id" element={<BookDetails />} />
            <Route path="/book-list" element={<BookList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/rent" element={<Rent />} />

            {/* Logout */}
            <Route path="/logout" element={<Logout />} />

            {/* Fallback */}
            <Route path="*" element={<RoleSelect />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
