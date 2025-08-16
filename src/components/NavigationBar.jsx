import React from "react";
import { NavLink } from "react-router-dom";
// import { resolveConfig } from "vite";
// import AppRoutes from "../AppRoutes/AppRoutes.jsx";

const NavBar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-blue-600 text-white">
      {/* Logo */}
      <NavLink to="/" className="text-xl font-bold">
        🛒 MyStore
      </NavLink>

      {/* Menu Links */}
      <div className="flex gap-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "border-b-2 border-white pb-1"
              : "hover:border-b hover:border-white pb-1"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "border-b-2 border-white pb-1"
              : "hover:border-b hover:border-white pb-1"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive
              ? "border-b-2 border-white pb-1"
              : "hover:border-b hover:border-white pb-1"
          }
        >
          Cart
        </NavLink>
      </div>
    </nav>
  );
};

export default NavBar;
