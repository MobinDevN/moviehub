# MovieHub

A modern movie discovery web application built with **React**, **Tailwind CSS**, and the **TMDB API**. Browse popular and top-rated movies, search titles in real time, explore cast and trailers, and save your favorites locally.

**Live Demo:** [https://moviehubtm.netlify.app/](https://moviehubtm.netlify.app/)

## Features

- **Home Showcase:** Featured hero banner along with Popular and Top Rated movie sections.
- **Popular & Top Rated Pages:** Dedicated pages to browse curated movie lists.
- **Real-Time Search:** Debounced movie search powered by TMDB's `/search/movie` endpoint.
- **Movie Details:** View movie overview, genres, ratings, budget, revenue, cast members, and embedded YouTube trailers.
- **Personal Favorites:** Add or remove favorite movies from any card and persist them in `localStorage` via React Context.
- **Responsive Navigation:** Desktop navbar and mobile bottom navigation with a slide-out drawer menu.
- **404 Handling:** Custom Not Found page for unknown routes or missing movie IDs.

## Tech Stack

- **React 19** & **React Router DOM 7**
- **Vite 8**
- **Tailwind CSS 4**
- **TMDB REST API**
- **Font Awesome**

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/MobinDevN/moviehub.git
cd moviehub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add your TMDB API Read Access Token:

```env
VITE_TMDB_TOKEN=your_tmdb_read_access_token_here
```

### 4. Run the development server

```bash
npm run dev
```

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the project

## Attribution

Movie data and images are provided by [TMDB](https://www.themoviedb.org/).
