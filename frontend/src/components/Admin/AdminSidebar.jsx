import React from "react";
import { FaBoxOpen, FaClipboardList, FaSignOutAlt, FaStore, FaUser } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice";
import { clearCart } from "../../redux/slices/cartSlice";

const AdminSidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate("/");
  };

  const sidebarWrapper = "p-6 bg-[#0f141d] text-white h-full border-r border-gold-500/20";
  const navLinkActive = "bg-gold-500 text-slate-950 font-bold py-3 px-4 rounded-xl flex items-center space-x-3 shadow-md";
  const navLinkInactive = "text-gray-300 hover:bg-gold-500/10 hover:text-gold-300 py-3 px-4 rounded-xl flex items-center space-x-3 transition-colors duration-200";
  const logoutButton = "w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all duration-200 text-xs tracking-wider uppercase";

  return (
    <div className={sidebarWrapper}>
      <div className="mb-6">
        <Link to="/admin" className="flex flex-col">
          <span className="font-serif text-2xl font-bold tracking-widest text-white">
            HADI<span className="text-gold-500 font-light ml-1">DECOR</span>
          </span>
          <span className="text-[9px] tracking-[0.2em] text-gold-400 uppercase font-semibold">
            Admin Management
          </span>
        </Link>
      </div>

      <nav className="flex flex-col space-y-2 mt-6">
        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            isActive ? navLinkActive : navLinkInactive
          }
        >
          <FaUser className="w-4 h-4" />
          <span className="text-xs uppercase tracking-wider">Users</span>
        </NavLink>

        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            isActive ? navLinkActive : navLinkInactive
          }
        >
          <FaBoxOpen className="w-4 h-4" />
          <span className="text-xs uppercase tracking-wider">Products</span>
        </NavLink>

        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            isActive ? navLinkActive : navLinkInactive
          }
        >
          <FaClipboardList className="w-4 h-4" />
          <span className="text-xs uppercase tracking-wider">Orders</span>
        </NavLink>

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? navLinkActive : navLinkInactive
          }
        >
          <FaStore className="w-4 h-4" />
          <span className="text-xs uppercase tracking-wider">View Storefront</span>
        </NavLink>
      </nav>

      <div className="mt-12">
        <button
          onClick={handleLogout}
          className={logoutButton}
        >
          <FaSignOutAlt className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;