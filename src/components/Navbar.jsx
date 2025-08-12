import logo from "../assets/logo.png";
import { LINKS } from "../constants";
import { FaBarsStaggered } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { useState } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed top-4 w-full flex flex-col items-center z-50">
      {/* 1. parent */}
      <div className="flex w-full justify-between items-center backdrop-blur-lg shadow-sm lg:w-[50rem] lg:m-2 lg:rounded-full lg:shadow-md px-6 py-4">
        {/* 2. image */}
        <div>
          <img src={logo} width={80} alt="logo" />
        </div>
        {/* 3. menu */}
        <div className="flex space-x-6 ">
          {LINKS.map((link, index) => {
            return (
              <a className="hidden lg:flex lg:text-sm" key={index} href="#">
                {link.text}
              </a>
            );
          })}
        </div>

        {/* 4. button  */}
        <button onClick={handleToggleMenu} className="lg:hidden">
          {isOpen ? <FaTimes /> : <FaBarsStaggered />}
        </button>
      </div>

      {/* small device  */}
      {/* 3. menu */}
      {isOpen && (
        <div className="backdrop-blur-lg w-full">
          {LINKS.map((link, index) => {
            return (
              <a className="uppercase block p-4 lg:hidden" key={index} href="#">
                {link.text}
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
};
