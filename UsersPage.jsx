import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const UsersPage = () => {
  const { getAllUsers, removeUser } = useContext(AuthContext);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(getAllUsers());
  }, []);

  const handleRemove = (id) => {
    if (!confirm("Remove this user?")) return;
    removeUser(id);
    setUsers(getAllUsers());
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-purple-500 via-indigo-400 to-pink-400">
      <h2 className="text-4xl font-bold text-white text-center mb-6">👤 Registered Users</h2>

      <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-lg border">

        <h3 className="text-xl font-semibold text-purple-700 mb-4">Users List</h3>

        {users.length === 0 && <p>No users registered.</p>}

        {users.map((u) => (
          <div
            key={u.id}
            className="border-b py-3 flex justify-between items-center hover:bg-purple-50 px-3 rounded transition"
          >
            <div>
              <p className="font-semibold text-indigo-700">
                {u.name}{" "}
                <span className="text-xs text-gray-500">({u.role})</span>
              </p>
              <p className="text-xs text-gray-600">{u.email} • {u.phone}</p>
            </div>

            {u.role !== "admin" && (
              <button
                onClick={() => handleRemove(u.id)}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersPage;
