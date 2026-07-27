import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiBars3BottomRight,
  HiPhone,
  HiSparkles,
} from "react-icons/hi2";
import SearchBar from "./SearchBar";
import CartDrawer from "../Layout/CartDrawer";
import { IoMdClose } from "react-icons/io";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { cart } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const [drawerOpen, setdrawerOpen] = useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);

  const cartItemCount =
    cart?.products?.reduce((total, product) => total + product.quantity, 0) ||
    0;

  const toggleNavDrawer = () => {
    setNavDrawerOpen(!navDrawerOpen);
  };
  const toggleCartDrawer = () => {
    setdrawerOpen(!drawerOpen);
  };

  const navLinks = [
    { name: "Chandeliers & Jhomar", path: "/collections/all?category=Chandeliers %26 Jhomar" },
    { name: "Fancy Tables", path: "/collections/all?category=Fancy Tables" },
    { name: "Luxury Lamps", path: "/collections/all?category=Luxury Lamps %26 Lighting" },
    { name: "Wall Decor", path: "/collections/all?category=Wall Decor %26 Mirrors" },
    { name: "Accents & Vases", path: "/collections/all?category=Decorative Vases %26 Accents" },
  ];

  return (
    <>
      {/* Top Luxury Announcement Bar - Minimalist Dark & Gold Theme */}
      <div className="bg-[#0f141d] text-[#e2d5bd] text-xs py-2 px-4 border-b border-gold-500/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-[11px] sm:text-xs tracking-widest font-sans uppercase">
          <div className="flex items-center gap-2 text-gold-400 font-medium">
            <HiSparkles className="w-3.5 h-3.5 text-gold-500" />
            <span>Pakistan's Premier Home & Interior Decor</span>
          </div>

          <a 
            href="tel:03313705825" 
            className="inline-flex items-center gap-1.5 text-white hover:text-gold-300 font-bold tracking-wider transition-colors bg-gold-500/20 hover:bg-gold-500/30 px-3.5 py-1 rounded-full border border-gold-500/40"
          >
            <HiPhone className="w-3.5 h-3.5 text-gold-400" />
            <span>Orders & WhatsApp: 03313705825</span>
          </a>
        </div>
      </div>

      <nav className="bg-[#faf8f5]/95 backdrop-blur-md sticky top-0 z-40 border-b border-gold-500/15 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8">
          
          {/* Left Block: Brand Logo */}
          <Link to="/" className="flex flex-col group flex-shrink-0 mr-4 md:mr-6 lg:mr-8">
            <span className="font-serif text-2xl md:text-3xl font-bold tracking-widest text-slate-900 group-hover:text-gold-600 transition-colors">
              HADI<span className="text-gold-500 font-light ml-1">DECOR</span>
            </span>
            <span className="text-[10px] tracking-[0.25em] text-gold-700 uppercase -mt-0.5 font-semibold">
              Luxury Home & Lighting
            </span>
          </Link>

          {/* Center Block: Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-5 xl:space-x-7 justify-center flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-slate-700 hover:text-gold-600 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 whitespace-nowrap relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-500 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Action Icons Block */}
          <div className="flex items-center space-x-3 sm:space-x-4 flex-shrink-0">
            {user && user.role === "admin" && (
              <Link
                to="/admin"
                className="hidden xl:inline-flex items-center bg-[#0f141d] hover:bg-gold-600 text-gold-300 hover:text-white px-3 py-1.5 rounded-full text-xs font-medium border border-gold-500/30 transition-all duration-300 shadow-sm"
              >
                Admin Panel
              </Link>
            )}

            <SearchBar />

            <Link
              to="/profile"
              className="text-slate-700 hover:text-gold-600 p-2 rounded-full hover:bg-gold-500/10 transition-colors duration-200"
              title="Account Profile"
            >
              <HiOutlineUser className="w-6 h-6" />
            </Link>

            {/* Shopping Cart Button */}
            <button
              onClick={toggleCartDrawer}
              className="relative text-slate-900 hover:text-gold-600 p-2.5 bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 rounded-full transition-all duration-200 shadow-xs flex items-center justify-center"
              title="Shopping Cart"
              aria-label="Shopping Cart"
            >
              <HiOutlineShoppingBag className="w-6 h-6 text-slate-900" />
              {cartItemCount > 0 ? (
                <span className="absolute -top-1.5 -right-1.5 bg-gold-500 text-slate-950 font-bold text-[11px] rounded-full w-5 h-5 flex items-center justify-center shadow-md border border-white">
                  {cartItemCount}
                </span>
              ) : (
                <span className="absolute -top-1 -right-1 bg-slate-900 text-gold-300 font-bold text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  0
                </span>
              )}
            </button>

            <button
              onClick={toggleNavDrawer}
              className="lg:hidden text-slate-800 hover:text-gold-600 p-1.5"
              aria-label="Toggle mobile menu"
            >
              <HiBars3BottomRight className="w-7 h-7" />
            </button>
          </div>
        </div>
      </nav>

      <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed top-0 left-0 w-4/5 sm:w-2/3 md:w-1/3 h-full bg-[#0f141d] text-white shadow-2xl transform transition-all duration-300 ease-in-out z-50 flex flex-col ${
          navDrawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-gold-500/20">
          <div>
            <span className="font-serif text-xl font-bold tracking-wider text-gold-300">
              HADI DECOR
            </span>
            <p className="text-[10px] text-gray-400 tracking-widest uppercase">
              Navigation Menu
            </p>
          </div>
          <button
            onClick={toggleNavDrawer}
            className="text-gray-400 hover:text-gold-400 p-1"
          >
            <IoMdClose className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          <div className="mb-6">
            <SearchBar />
          </div>

          {user && user.role === "admin" && (
            <Link
              to="/admin"
              onClick={toggleNavDrawer}
              className="block w-full bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold text-center px-4 py-2.5 rounded-lg text-xs tracking-wider uppercase mb-6 shadow-md"
            >
              Admin Dashboard
            </Link>
          )}

          <nav className="space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={toggleNavDrawer}
                className="block px-4 py-3 text-slate-300 hover:text-gold-300 hover:bg-gold-500/10 rounded-lg transition-colors text-sm font-medium border-b border-white/5"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-6 border-t border-gold-500/20 text-center text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Hadi Decor Pakistan</p>
          <p className="text-[10px] mt-1 text-gold-400">Call / WhatsApp: 03313705825</p>
        </div>
      </div>

      {/* Overlay when mobile nav is open */}
      {navDrawerOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40"
          onClick={toggleNavDrawer}
        />
      )}
    </>
  );
};

export default Navbar;