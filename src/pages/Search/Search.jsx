import { useEffect, useState } from "react";
import { searchMovie } from "../../services/movieApi";
import MoviesSection from "../../components/MoviesSection/MoviesSection";

function Search() {
  const [query, setQuery] = useState("");
  const [searchedMovies, setSearchedMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      setError("");

      searchMovie(trimmed)
        .then(setSearchedMovies)
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="container p-4 md:p-8 mx-auto">
      <input
        type="text"
        className="w-full p-2 md:p-3 text-lg bg-[#151925] text-white placeholder:text-gray-500 rounded-xl"
        placeholder="Search Movie ..."
        value={query}
        onChange={(e) => {
          const value = e.target.value;
          setQuery(value);
          if (!value.trim()) {
            setSearchedMovies([]);
          }
        }}
      />

      {!query.trim() ? (
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4">
          <div className="w-20 h-20 rounded-full bg-[#151925] flex items-center justify-center mb-5 text-[#8B5CF6] text-3xl">
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#F8FAFC]">
            Search for a Movie
          </h2>
          <p className="text-[#949BAD] mt-2 max-w-md">
            Type a movie title above to discover details, ratings, and trailers.
          </p>
        </div>
      ) : !loading && !error && searchedMovies.length === 0 ? (
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4">
          <div className="w-20 h-20 rounded-full bg-[#151925] flex items-center justify-center mb-5 text-[#22D3EE] text-3xl">
            <i className="fa-solid fa-film"></i>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#F8FAFC]">
            No Movies Found
          </h2>
          <p className="text-[#949BAD] mt-2 max-w-md">
            We couldn't find any movies matching "{query}". Try searching with a
            different title.
          </p>
        </div>
      ) : (
        <MoviesSection
          movies={searchedMovies}
          title="Search Results"
          loading={loading}
          error={error}
        />
      )}
    </div>
  );
}

export default Search;
