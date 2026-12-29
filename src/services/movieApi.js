const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_W500 = "https://image.tmdb.org/t/p/w500";
const token = import.meta.env.VITE_TMDB_TOKEN;

export async function fetchMovies(endpoint) {
  const res = await fetch(`${BASE_URL}${endpoint}?language=en-US&page=1`, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error(`HTTP error! Status: ${res.status}`);
  }

  const data = await res.json();

  return data.results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    year: movie.release_date ? movie.release_date.slice(0, 4) : "N/A",
    rate: Math.round(movie.vote_average * 10) / 10,
    poster: movie.poster_path ? `${IMAGE_W500}${movie.poster_path}` : null,
  }));
}

export async function movieDetail(endpoint) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = new Error(`HTTP error! Status: ${res.status}`);
    error.status = res.status;
    throw error;
  }

  const data = await res.json();
  return data;
}

export async function searchMovie(query) {
  const res = await fetch(`${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1`, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error(`HTTP error! Status: ${res.status}`);
  }

  const data = await res.json();

  return data.results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    year: movie.release_date ? movie.release_date.slice(0, 4) : "N/A",
    rate: Math.round(movie.vote_average * 10) / 10,
    poster: movie.poster_path ? `${IMAGE_W500}${movie.poster_path}` : null,
  }));
}
