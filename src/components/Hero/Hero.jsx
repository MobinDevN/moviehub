import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="relative w-full h-150 rounded-2xl overflow-hidden">
      {/* Poster */}
      <img
        src="https://image.tmdb.org/t/p/original/r08LxMJCbf1SiJIWeyH9aJmdqwC.jpg"
        alt="Interstellar Poster"
        className="w-full h-full object-cover hidden md:block"
      />

      <img
        src="https://image.tmdb.org/t/p/w500/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg"
        alt="Interstellar Poster"
        className="w-full h-full object-cover md:hidden"
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-[#151925] via-[#151925]/60 to-transparent" />

      <div className="absolute left-5 bottom-15 md:left-10 md:bottom-30">
        <div className="bg-[#282144] text-[#B983DD] py-1 px-2 rounded-2xl w-fit text-[12px]">
          YOUR NEXT FAVORITE
        </div>
        <h1 className="text-3xl text-[#F8FAFC] mt-2">
          Stories beyond imagination.
        </h1>
        <p className="text-md text-[#949BAD] mt-2">
          Discover movies worth remembering.
        </p>

        {/* Btns */}
        <div className="mt-3 flex gap-2">
          <Link
            to="/movies"
            className="bg-[#8B5CF6] hover:bg-[#7438ff] py-3 px-5 rounded-2xl text-white cursor-pointer transition-all duration-400"
          >
            Explore Movies
          </Link>

          <Link
            to="/favorites"
            className="bg-transparent border-[#949BAD] border py-3 px-5 rounded-2xl text-white cursor-pointer hover:bg-white hover:text-black transition-all duration-400"
          >
            View Favorites
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;
