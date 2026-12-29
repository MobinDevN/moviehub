import { Link } from "react-router-dom";

function About() {
  const features = [
    {
      icon: "fa-solid fa-fire",
      title: "Popular & Top Rated",
      desc: "Browse trending and highest-rated movies updated directly from TMDB.",
    },
    {
      icon: "fa-solid fa-magnifying-glass",
      title: "Instant Search",
      desc: "Find any movie quickly with debounced real-time search.",
    },
    {
      icon: "fa-solid fa-heart",
      title: "Personal Favorites",
      desc: "Save your favorite movies locally and access them anytime.",
    },
    {
      icon: "fa-solid fa-film",
      title: "Rich Movie Details",
      desc: "Explore cast, trailers, ratings, budget, and production info.",
    },
  ];

  const techStack = [
    "React",
    "React Router",
    "Tailwind CSS",
    "TMDB API",
    "Vite",
  ];

  return (
    <div className="container mx-auto px-4 md:px-8 py-12 text-[#F8FAFC]">
      <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-12">
        <img
          src="/images/movies/Dune.webp"
          alt="MovieHub Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D14] via-[#0B0D14]/70 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="bg-[#282144] text-[#B983DD] text-xs font-semibold px-3 py-1 rounded-full">
            ABOUT MOVIEHUB
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4">
            Discover Movies Worth Remembering
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
        {features.map((item) => (
          <div
            key={item.title}
            className="bg-[#151925] border border-gray-800 rounded-2xl p-6 hover:border-[#8B5CF6]/60 transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-[#282144] text-[#22D3EE] flex items-center justify-center text-lg mb-4">
              <i className={item.icon}></i>
            </div>
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="text-[#949BAD] text-sm mt-2 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Tech Stack + CTA */}
      <div className="mt-12 bg-[#151925] border border-gray-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold">Built With</h2>
          <div className="flex flex-wrap gap-2 mt-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="bg-[#0B0D14] border border-gray-800 text-[#22D3EE] text-sm px-3 py-1 rounded-lg"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="text-xs text-[#949BAD] mt-4">
            Movie data and images are provided by{" "}
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22D3EE] hover:underline"
            >
              TMDB
            </a>
            .
          </p>
        </div>

        <Link
          to="/movies"
          className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 whitespace-nowrap"
        >
          Explore Movies
        </Link>
      </div>
    </div>
  );
}

export default About;
