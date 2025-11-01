import { Link } from "react-scroll";
import { useState } from "react";

const Navbar = () => {
  // const [IsScrolled, setIsScrolled] = useState(false);
  const [IsOpen, setIsOpen] = useState(false);
 

  return (

    <nav className="fixed top-0 w-full shadow-md z-50 bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-white text-lg font-bold">Daily Drift</div>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!IsOpen)}
            className="text-white focus:outline-none"
          >
            ☰
          </button>
        </div>

        {/* Navigation Links */}
        <ul
          className={`md:flex md:space-x-8 md:static absolute top-full left-0 w-full bg-gray-800 md:bg-transparent p-4 md:p-0 text-white ${
            IsOpen ? "block" : "hidden"
          }`}
        >
          {["home", "blog", "contact"].map((section) => (
            <li key={section} className="py-2 md:py-0">
              <Link
                to={section}
                smooth={true}
                duration={500}
                className="block cursor-pointer hover:text-blue-500"
                onClick={() => setIsOpen(false)}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
