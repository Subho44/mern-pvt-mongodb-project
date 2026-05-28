import { useState } from "react";
import { Link } from "react-router-dom";
function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-amber-800 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          <h1 className="text-2xl font-bold text-yellow-400">
            MyLogo
          </h1>

          <ul className="hidden md:flex space-x-8">
            <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400">About</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
            <li><Link to="/service" className="hover:text-yellow-400">Service</Link></li>
            
          </ul>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-3xl"
          >
            ☰
          </button>
        </div>

        {open && (
          <ul className="md:hidden pb-4 space-y-3">
           <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400">About</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
            <li><Link to="/service" className="hover:text-yellow-400">Service</Link></li>
          </ul>
        )}
      </div>
    </nav>
  );
}

export default Navbar;