
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 flex justify-between items-center mix-blend-difference text-white">
      <div className="text-xl font-semibold tracking-tighter uppercase">
        Vance.
      </div>
      <div className="hidden md:flex space-x-12 text-sm font-medium tracking-widest uppercase">
        <a href="#about" className="hover:opacity-50 transition-opacity">About</a>
        <a href="#work" className="hover:opacity-50 transition-opacity">Work</a>
        <a href="#contact" className="hover:opacity-50 transition-opacity">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
