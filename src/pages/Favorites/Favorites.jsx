import { useFavorites } from "../../context/FavoritesContext";
import MoviesSection from "../../components/MoviesSection/MoviesSection";
import { Link } from "react-router-dom";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <>
      {favorites.length === 0 ? (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
          <div className="w-20 h-20 rounded-full bg-[#151925] flex items-center justify-center mb-5 text-[#8B5CF6] text-3xl">
            <i className="fa-regular fa-heart"></i>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#F8FAFC]">
            No Favorites Yet
          </h2>

          <p className="text-[#949BAD] mt-2 max-w-md">
            You haven't added any movies to your favorites list yet. Start
            exploring and save the ones you love!
          </p>

          <Link
            to="/movies"
            className="mt-6 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200"
          >
            Explore Movies
          </Link>
        </div>
      ) : (
        <MoviesSection
          movies={favorites}
          title="My Favorites"
          loading={false}
          error={""}
        />
      )}
    </>
  );
}

export default Favorites;
