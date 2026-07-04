import "./App.css";
import { useState } from "react";
import donut from "./assets/donut-1.png";
import navImage from "./assets/nav-image.png";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50 bg-[#73403c] shadow-md">
      <div className="max-w-7xl flex items-center justify-between mx-auto px-12 py-3">

        {/* Logo */}
        <a href="https://flowbite.com/" className="flex items-center  rtl:space-x-reverse">
      {/* <img src={navImage} class="h-12 w-18" alt="Flowbite Logo" /> */}
        <h1 href="#" className="text-3xl font-semibold text-[#fadadd]">
          Choco<span className="text-[#fc9ead]">Luxe</span>
        </h1>
  </a>

        {/* Right buttons */}
        <div className="flex items-center gap-4 md:order-2">
          <button className="hidden md:block px-4 py-2 rounded-full bg-[#73403c] text-[#fc9ead] font-2xl hover:opacity-90 transition btn">
           get order
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#fadadd]"
          >
            ☰
          </button>
        </div>

        {/* Menu */}
        <div className={`${menuOpen ? "block" : "hidden"} md:block`}>
          <ul className="flex flex-col md:flex-row gap-14 mt-4 md:mt-0 text-[#fadadd] text-2xl">
            <li className="hover:text-[#fc9ead] cursor-pointer">Home</li>
            <li className="hover:text-[#fc9ead] cursor-pointer">About Us</li>
            <li className="hover:text-[#fc9ead] cursor-pointer">Menu</li>
            <li className="hover:text-[#fc9ead] cursor-pointer">Team</li>
            <li className="hover:text-[#fc9ead] cursor-pointer">Contact</li>

            {/* Mobile button */}
            <li className="md:hidden">
              <button className="w-full mt-2 px-4 py-2 rounded-full bg-[#fc9ead] text-[#e01709] text-2xl btn">
                get Order
              </button>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
