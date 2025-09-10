

import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { BsCart2 } from "react-icons/bs";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { useSelector } from "react-redux";

const Main_Navbar = () => {
  const cart = useSelector((state) => state.cart);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="w-11/12 mx-auto flex justify-between items-center py-3">
        {/* Logo */}
        <div>
          <NavLink to="/" className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </NavLink>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
          {["Home", "Mens", "Womens", "Kids"].map((item, index) => (
            <NavLink
              key={index}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className={({ isActive }) =>
                `relative px-2 py-1 transition-all duration-300 
                ${
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "hover:text-blue-500"
                }`
              }
            >
              {item}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 hover:w-full"></span>
            </NavLink>
          ))}
        </div>

        {/* Cart + Mobile Menu Icon */}
        <div className="flex items-center gap-4">
          {/* Cart Icon */}
          <div className="relative">
            <NavLink to="/cart">
              <BsCart2 className="text-[26px] text-gray-700 hover:text-blue-500 transition-colors duration-300" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md">
                {cart.length ? cart.length : 0}
              </span>
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="flex flex-col items-center gap-4 py-4 text-gray-700 font-medium">
            {["Home", "Mens", "Womens", "Kids"].map((item, index) => (
              <NavLink
                key={index}
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className={({ isActive }) =>
                  `transition-all duration-300 ${
                    isActive ? "text-blue-600 font-semibold" : "hover:text-blue-500"
                  }`
                }
                onClick={() => setMenuOpen(false)} // close menu on link click
              >
                {item}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Main_Navbar;
