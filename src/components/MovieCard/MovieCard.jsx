import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";

function MovieCard({ id, title, poster, year, rate }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <div className="w-full relative">
      <button
        className="absolute top-2 right-2 bg-red-200 p-2 rounded-full z-10 w-10 h-10 flex justify-center items-center"
        onClick={() => toggleFavorite({ id, title, poster, year, rate })}
      >
        <i
          className={`${isFavorite(id) ? "fa-solid" : "fa-regular"} fa-heart text-red-600 text-xl`}
        ></i>
      </button>

      <Link to={`/movie/${id}`}>
        <div className="aspect-2/3 overflow-hidden rounded-lg">
          <img
            src={poster ? poster : "/images/movies/movieposter.jpg"}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-all duration-300"
          />
        </div>

        {title && (
          <h2 className="text-[#F8FAFC] text-md lg:text-lg  mt-2 font-semibold">
            {" "}
            {title}{" "}
          </h2>
        )}

        <div className="text-[#949BAD]">
          <div className="text-[#949BAD]">
            {year} ·{" "}
            <span className="text-[#22D3EE]">
              {rate} <i className="fa-solid fa-star"></i>
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default MovieCard;
