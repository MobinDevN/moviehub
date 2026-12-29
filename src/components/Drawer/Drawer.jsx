import { NavLink } from "react-router-dom";

function Drawer({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-99 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={onClose}
      ></div>
      <div
        className={`fixed top-0 left-0 z-100 h-screen p-4 overflow-y-auto transition-transform w-72 bg-[#151925] text-[#F8FAFC] border-e border-gray-800 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-gray-800 pb-4 mb-5 flex items-center">
          <h5
            id="drawer-label"
            className="inline-flex gap-3 items-center text-lg font-medium text-[#F8FAFC]"
          >
            <div className="w-12 h-12 bg-[#8B5CF6] rounded-xl text-[#F8FAFC] text-4xl flex items-center justify-center">
              <i className="fa-brands fa-imdb"></i>
            </div>
            MovieHub
          </h5>
          <button
            type="button"
            className="text-[#F8FAFC] bg-transparent hover:text-heading hover:bg-neutral-tertiary rounded-base w-9 h-9 absolute top-2.5 end-2.5 flex items-center justify-center"
            onClick={onClose}
          >
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18 17.94 6M18 18 6.06 6"
              />
            </svg>
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <div className="">
          <ul className="flex gap-5 text-[#F8FAFC] text-base flex-col">
            <li>
              <NavLink
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                    isActive
                      ? "bg-[#8B5CF6]/20 text-[#22D3EE]"
                      : "text-gray-300 hover:bg-white/5"
                  }`
                }
                to="/"
                end
                onClick={onClose}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                    isActive
                      ? "bg-[#8B5CF6]/20 text-[#22D3EE]"
                      : "text-gray-300 hover:bg-white/5"
                  }`
                }
                to="/movies"
                end
                onClick={onClose}
              >
                Popular Movies
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                    isActive
                      ? "bg-[#8B5CF6]/20 text-[#22D3EE]"
                      : "text-gray-300 hover:bg-white/5"
                  }`
                }
                to="/movies/top-rated"
                end
                onClick={onClose}
              >
                Top Rated Movies
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                    isActive
                      ? "bg-[#8B5CF6]/20 text-[#22D3EE]"
                      : "text-gray-300 hover:bg-white/5"
                  }`
                }
                to="/about"
                end
                onClick={onClose}
              >
                About
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Drawer;
