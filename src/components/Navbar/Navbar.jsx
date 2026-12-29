import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <header className="bg-[#151925] py-4 px-6 flex justify-between items-center sticky top-0 z-[99]">
        {/* Brand and Navigation Bar */}
        <div className="flex gap-15 items-center">
          <Link to="/">
            <div className="flex gap-3 items-center">
              <div className="w-12 h-12 bg-[#8B5CF6] rounded-xl text-[#F8FAFC] text-4xl flex items-center justify-center">
                <i className="fa-brands fa-imdb"></i>
              </div>
              <h1 className="text-[#F8FAFC] text-2xl font-bold">MovieHub</h1>
            </div>
          </Link>

          <div className="hidden md:block">
            <ul className="flex gap-5 text-[#F8FAFC] text-base">
              <li>
                <Link
                  className="hover:text-[#22D3EE] transition-all duration-200 hover:underline"
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#22D3EE] transition-all duration-200 hover:underline"
                  to="/movies"
                >
                  Popular Movies
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#22D3EE] transition-all duration-200 hover:underline"
                  to="/movies/top-rated"
                >
                  Top Rated Movies
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-[#22D3EE] transition-all duration-200 hover:underline"
                  to="/about"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="hidden md:flex">
          <Link
            to="/favorites"
            className="p-2 text-[#F8FAFC] text-lg cursor-pointer"
          >
            <i className="fa-regular fa-heart"></i>
          </Link>

          <Link to="/search" className="p-2 text-[#F8FAFC] text-lg cursor-pointer mr-2">
            <i className="fa-solid fa-magnifying-glass"></i>
          </Link>
        </div>
      </header>
    </>
  );
}

export default Navbar;
