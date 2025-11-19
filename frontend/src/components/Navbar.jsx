import { useState } from "react";
import {Link} from 'react-router-dom';
import { FiMenu, FiX, FiHome, FiUser, FiLogOut, FiShoppingCart, FiBox } from "react-icons/fi";
import { MdProductionQuantityLimits } from "react-icons/md";
import logo from "../assets/logos/HungerBitesLogo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="w-full bg-black text-white px-6 py-4 flex items-center justify-between shadow-lg fixed top-0 z-50">
        
        {/* LEFT — LOGO */}
        <div className="flex items-center gap-2">
          <img 
            src={logo} 
            alt="Hunger Bites" 
            className="w-12 h-12 object-contain"
          />
          <h1 className="text-xl font-bold tracking-widest">
            HUNGER BITES
          </h1>
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-10 text-lg font-semibold">
          <Link to="/">
          <li className="hover:text-yellow-400 duration-300 cursor-pointer">Home</li>
          </Link>
          <Link to="/products">
          <li className="hover:text-yellow-400 duration-300 cursor-pointer">Products</li>
          </Link>
          <li className="hover:text-yellow-400 duration-300 cursor-pointer">Orders</li>
          <li className="hover:text-yellow-400 duration-300 cursor-pointer">Cart</li>

          {/* User & Profile */}
          <div className="flex items-center gap-4 ml-4">
            <FiUser className="text-2xl cursor-pointer hover:text-yellow-400 duration-300" />
          </div>
        </ul>

        {/* MOBILE MENU ICON */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(true)}
        >
          <FiMenu />
        </button>
      </nav>

      {/* SIDEBAR (MOBILE) */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-black text-white shadow-xl transform 
        ${open ? "translate-x-0" : "-translate-x-full"} 
        transition-transform duration-300 z-50`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h1 className="text-xl font-bold tracking-widest">Hunger Bites</h1>
          <FiX
            className="text-3xl cursor-pointer"
            onClick={() => setOpen(false)}
          />
        </div>

        {/* MENU ITEMS */}
        <ul className="flex flex-col gap-6 px-6 mt-6 text-lg font-semibold">
          <li className="flex items-center gap-4 cursor-pointer hover:text-yellow-400 duration-300">
            <FiHome className="text-2xl" /> Home
          </li>

          <li className="flex items-center gap-4 cursor-pointer hover:text-yellow-400 duration-300">
            <MdProductionQuantityLimits className="text-2xl" /> Products
          </li>

          <li className="flex items-center gap-4 cursor-pointer hover:text-yellow-400 duration-300">
            <FiBox className="text-2xl" /> Orders
          </li>

          <li className="flex items-center gap-4 cursor-pointer hover:text-yellow-400 duration-300">
            <FiShoppingCart className="text-2xl" /> Cart
          </li>

          <li className="flex items-center gap-4 cursor-pointer hover:text-yellow-400 duration-300">
            <FiUser className="text-2xl" /> Profile
          </li>

          <li className="flex items-center gap-4 cursor-pointer text-red-400 hover:text-red-500 duration-300">
            <FiLogOut className="text-2xl" /> Logout
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
