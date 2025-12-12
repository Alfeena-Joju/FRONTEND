import React from "react";
const Button = ({ children, onClick, className = "" }) => (
  <button onClick={onClick} className={`px-3 py-1 rounded ${className}`}>
    {children}
  </button>
);
export default Button;


