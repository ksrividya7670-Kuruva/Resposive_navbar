import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = ['Home', 'About', 'Services', 'Contact'];

  const MenuIcon = () => (
    <svg xmlns="http://www. কণ্ঠেw3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
    </svg>
  );

  const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );

  return (
    <nav className="bg-white shadow-md relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="font-bold text-xl text-green-600 cursor-pointer">Logo</span>
          </div>

          {/* Desktop Menu (lg and up) */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {navItems.map((item) => (
              <a key={item} href="#" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition">
                {item}
              </a>
            ))}
            <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition">
              Create Account
            </button>
          </div>

          {/* Hamburger Icon (Mobile & Tablet - below lg) */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-green-600 focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Overlay Menu */}
      {isOpen && (
        <div className="absolute top-0 left-0 w-full bg-green-600 text-white flex flex-col min-h-screen md:min-h-0 md:h-auto z-50 transition-all duration-300">
          {/* Top bar for mobile/tablet open state */}
          <div className="flex justify-between items-center px-4 sm:px-6 h-16 border-b border-green-500 md:border-none">
            <div className="font-bold text-xl cursor-pointer">Logo</div>
            <button onClick={toggleMenu} className="focus:outline-none p-2 hover:text-green-200 transition">
              <XIcon />
            </button>
          </div>

          {/* Menu Content */}
          <div className="flex flex-col md:flex-row md:justify-center md:items-center flex-grow md:py-4 px-4 pb-8 space-y-6 md:space-y-0 md:space-x-8 mt-12 md:mt-0 items-center">
             {navItems.map((item) => (
              <a key={item} href="#" className="text-xl md:text-base font-medium hover:text-green-200 transition">
                {item}
              </a>
            ))}
            
            <div className="mt-auto pt-8 md:pt-0 md:mt-0 w-full md:w-auto flex justify-center">
               <button className="bg-white text-green-600 w-full md:w-auto px-6 py-3 md:px-4 md:py-2 rounded-md font-bold md:font-medium hover:bg-green-50 transition">
                 Create Account
               </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
