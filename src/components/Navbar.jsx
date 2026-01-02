import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-gray-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-lg font-bold">Suraj</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-sm">
          <li className="hover:text-blue-400 cursor-pointer"><a href="#hero">Home</a></li>
          <li className="hover:text-blue-400 cursor-pointer"><a href="#about">About</a></li>
          <li className="hover:text-blue-400 cursor-pointer"><a href="#skills">Skills</a></li>
          <li className="hover:text-blue-400 cursor-pointer"><a href="#projects">Projects</a></li>
          <li className="hover:text-blue-400 cursor-pointer"><a href="#contact">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden bg-gray-800 text-center text-sm py-4">
          <li className="py-2"><a href="#hero">Home</a></li>
          <li lassName="py-2"><a href="#about">About</a></li>
          <li className="py-2"><a href="#skills">Skills</a></li>
          <li className="py-2"><a href="#projects">Projects</a></li>
          <li className="py-2"><a href="#contact">Contact</a></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
