
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../assets/Myassets/Images/brandlogo2.svg";
import { UserRound, ShoppingCart, Menu, X } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("isActive") || "null");
    } catch {
      return null;
    }
  });

  // Check login status whenever the route changes
  useEffect(() => {
    try {
      const activeUser = JSON.parse(
        localStorage.getItem("isActive") || "null"
      );

      setUser(activeUser);
    } catch {
      setUser(null);
    }

    // Close mobile menu after navigation
    setMenuOpen(false);

  }, [location.pathname]);

  const navStyle = ({ isActive }) =>
    `relative py-2 text-sm lg:text-base text-white
    after:content-['']
    after:absolute
    after:left-1/2
    after:-translate-x-1/2
    after:-bottom-1
    after:h-[4px]
    after:rounded-md
    after:bg-[#8BEA20]
    after:transition-all
    after:duration-300
    ${
      isActive
        ? "after:w-full"
        : "after:w-0 hover:after:w-full"
    }`;

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between border-y-2 border-[#8BEA20] bg-[#080B08] px-3 py-2 text-white md:px-4">

      {/* Logo */}
      <div className="w-36 shrink-0 sm:w-40 md:w-44 lg:w-50">
        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="Potential Logo" className="w-full" />
        </NavLink>
      </div>

      {/* Navigation Links */}
      <div
        className={`
          absolute left-0 top-full w-full flex-col gap-5
          border-b-2 border-[#8BEA20] bg-[#080B08] p-5
          md:static md:flex md:w-auto md:flex-row
          md:items-center md:gap-5 md:border-0 md:bg-transparent
          md:p-0 lg:gap-10
          ${menuOpen ? "flex" : "hidden md:flex"}
        `}
      >

        <NavLink
          to="/"
          className={navStyle}
          onClick={() => setMenuOpen(false)}
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          className={navStyle}
          onClick={() => setMenuOpen(false)}
        >
          Product
        </NavLink>

        <NavLink
          to="/about"
          className={navStyle}
          onClick={() => setMenuOpen(false)}
        >
          About
        </NavLink>

        <NavLink
          to="/support"
          className={navStyle}
          onClick={() => setMenuOpen(false)}
        >
          Support
        </NavLink>

        <NavLink
          to="/contact"
          className={navStyle}
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </NavLink>

      </div>

      {/* User, Cart and Mobile Menu */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5 md:gap-6">

        {/* Dynamic Profile Icon */}
        <NavLink
          to="/profile"
          title={user ? user.UserName : "Profile"}
          className={({ isActive }) =>
            `flex h-9 w-9 items-center justify-center rounded-full transition duration-300 ${
              user
                ? "bg-[#8BEA20] font-black text-[#101510] hover:scale-110"
                : "text-white hover:bg-white/10 hover:text-[#8BEA20]"
            } ${
              isActive && !user ? "text-[#8BEA20]" : ""
            }`
          }
        >
          {user?.UserName ? (
            <span className="text-base uppercase">
              {user.UserName.trim().charAt(0)}
            </span>
          ) : (
            <UserRound size={21} />
          )}
        </NavLink>

        {/* Cart */}
        <NavLink
          to="/cart"
          title="Shopping Cart"
          className="flex items-center text-white transition duration-300 hover:text-[#8BEA20]"
        >
          <ShoppingCart size={21} />
        </NavLink>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center justify-center text-white transition duration-300 hover:text-[#8BEA20] md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </div>
  );
};

export default Navbar;
