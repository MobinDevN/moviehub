import { Link } from "react-router-dom";
import Drawer from "../Drawer/Drawer";
import { useState } from "react";

function Footer() {
  const [statusDrawer, setStatusDrawer] = useState(false);
  const openDrawer = () => setStatusDrawer(true);
  const closeDrawer = () => setStatusDrawer(false);

  return (
    <>
      <Drawer isOpen={statusDrawer} onClose={closeDrawer} />
      {/* Mobile Footer */}
      <div className="grid grid-cols-4 fixed bottom-0 inset-x-0 bg-[#151925] p-2 rounded-t-xl md:hidden z-50 border-t border-gray-800">
        <Link to="/">
          <div className="flex flex-col justify-center items-center text-sm text-[#F8FAFC]">
            <i className="fa-regular fa-house text-xl"></i>
            Home
          </div>
        </Link>

        <Link to="/search">
          <div className="flex flex-col justify-center items-center text-sm text-[#F8FAFC]">
            <i className="fa-solid fa-magnifying-glass text-xl"></i>
            Search
          </div>
        </Link>

        <Link to="/favorites">
          <div className="flex flex-col justify-center items-center text-sm text-[#F8FAFC]">
            <i className="fa-regular fa-heart text-xl"></i>
            Favorites
          </div>
        </Link>

        <div
          className="flex flex-col justify-center items-center text-sm text-[#F8FAFC]"
          onClick={openDrawer}
        >
          <i className="fa-solid fa-bars text-xl"></i>
          Menu
        </div>
      </div>

      {/* Desktop Footer */}
      <footer className="hidden md:block bg-[#151925] border-t border-gray-800 mt-12">
        <div className="container mx-auto px-8 py-8 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#8B5CF6] rounded-xl text-[#F8FAFC] text-2xl flex items-center justify-center">
              <i className="fa-brands fa-imdb"></i>
            </div>
            <div>
              <h2 className="text-[#F8FAFC] text-lg font-bold">MovieHub</h2>
              <p className="text-xs text-[#949BAD]">
                Discover movies worth remembering.
              </p>
            </div>
          </Link>

          <ul className="flex gap-6 text-sm text-[#949BAD]">
            <li>
              <Link to="/" className="hover:text-[#22D3EE] transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/movies" className="hover:text-[#22D3EE] transition">
                Popular
              </Link>
            </li>
            <li>
              <Link
                to="/movies/top-rated"
                className="hover:text-[#22D3EE] transition"
              >
                Top Rated
              </Link>
            </li>
            <li>
              <Link to="/favorites" className="hover:text-[#22D3EE] transition">
                Favorites
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#22D3EE] transition">
                About
              </Link>
            </li>
          </ul>

          <p className="text-xs text-[#949BAD]">
            Data provided by{" "}
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22D3EE] hover:underline"
            >
              TMDB
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
