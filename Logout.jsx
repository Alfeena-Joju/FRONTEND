import React, { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";

const Logout = () => {
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    logout();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-[#CCFFE8] via-[#D9FFF1] to-[#B3FFE0]">

      <div className="bg-white/70 backdrop-blur-md px-8 py-6 rounded-2xl shadow-lg">
        <h1 className="text-xl font-semibold text-gray-700">
          Logging out...
        </h1>
      </div>
    </div>
  );
};

export default Logout;
