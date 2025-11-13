import { useState, useEffect } from "react";
import { FaBitcoin } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [rotation, setRotation] = useState(0);

  // Auto-rotate logo
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 10) % 360);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-black text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center space-x-2 cursor-pointer hover:scale-105 transition-transform duration-300">
          <FaBitcoin
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: "transform 0.2s linear",
            }}
            className="text-yellow-400 text-3xl w-10 h-10"
          />
          <Link
            to="/"
            className="text-3xl font-bold hover:text-yellow-400 transition-colors duration-300"
          >
            CoinbaseX
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          <Link to="/" className="hover:text-yellow-400 transition">
            Home
          </Link>
          <Link to="/products" className="hover:text-yellow-400 transition">
            Products
          </Link>
          <Link to="/services" className="hover:text-yellow-400 transition">
            Services
          </Link>
          <Link to="/blog" className="hover:text-yellow-400 transition">
            Blog
          </Link>
          <Link to="/contact" className="hover:text-yellow-400 transition">
            Contact
          </Link>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex space-x-4">
          <button className="px-4 py-2 border border-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black transition-colors duration-300">
            Login
          </button>
          <button className="px-4 py-2 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-500 transition-colors duration-300">
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-[500px] opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-gray-900 rounded-lg p-5 flex flex-col items-center space-y-4 text-lg font-medium">
          <Link
            to="/"
            className="hover:text-yellow-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/products"
            className="hover:text-yellow-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </Link>
          <Link
            to="/services"
            className="hover:text-yellow-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            to="/blog"
            className="hover:text-yellow-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            Blog
          </Link>
          <Link
            to="/contact"
            className="hover:text-yellow-400 transition"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>

        {/* Desktop & Tablet Buttons */}
<div className="hidden sm:flex items-center gap-3 flex-wrap">
  <button className="px-4 py-2 border border-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black transition duration-300 whitespace-nowrap">
    Login
  </button>
  
  <button className="px-4 py-2 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-500 transition duration-300 whitespace-nowrap">
    Sign Up
  </button>
</div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
