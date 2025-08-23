import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Movies.css";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [titleFilter, setTitleFilter] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [maxPages, setMaxPages] = useState(null);

  const navigate = useNavigate();

  // Fetch movie data based on filters
  const loadMovies = async () => {
    try {
      const query = {
        page: currentPage,
        title: titleFilter.trim(),
        year: selectedYear,
      };

      // Clean up empty params
      Object.keys(query).forEach((key) => {
        if (!query[key]) delete query[key];
      });

      const response = await axios.get("http://4.237.58.241:3000/movies/search", {
        params: query,
      });

      setMovies(response.data.data);
      setMaxPages(response.data.pagination?.lastPage || 1);
    } catch (error) {
      console.error("Couldn't load movies:", error.message || error);
    }
  };

  useEffect(() => {
    loadMovies();
  }, [currentPage]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    loadMovies();
  };

  const openMovieDetails = (imdbID) => {
    navigate(`/movies/${imdbID}`);
  };

  const handleYearOptions = () => {
    const years = [];
    for (let y = 1990; y <= 2023; y++) {
      years.push(y);
    }
    return years;
  };

  return (
    <div className="movies-page">
      <h2 className="movies-heading">Find a Movie</h2>

      <form onSubmit={handleSearch} className="movie-search-form">
        <input
          type="text"
          placeholder="e.g. The Matrix"
          value={titleFilter}
          onChange={(e) => setTitleFilter(e.target.value)}
        />

        <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
          <option value="">All Years</option>
          {handleYearOptions().map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>

        <button type="submit">Search</button>
      </form>

      <div className="movie-grid">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="movie-card"
              onClick={() => openMovieDetails(movie.imdbID)}
            >
              <h3>{movie.title}</h3>
              <p>Year: {movie.year}</p>
              <p>IMDb: {movie.imdbRating}</p>
              <p>Rotten Tomatoes: {movie.rottenTomatoesRating}</p>
              <p>Metacritic: {movie.metacriticRating ?? "N/A"}</p>
              <p>Rating: {movie.classification}</p>
            </div>
          ))
        ) : (
          <p className="no-results-search">No results found. Try a different search.</p>
        )}
      </div>

      <div className="pagination-controls">
        <button 
        className="search-page-button"
        onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage <= 1}>
          &lt; Prev
        </button>
        <span className="search-pages">
          Page {currentPage}{maxPages ? ` of ${maxPages}` : ""}
        </span>
        <button
          className="search-page-button"
          onClick={() => setCurrentPage((p) => p + 1)}
          disabled={maxPages && currentPage >= maxPages}
        >
          Next &gt;
        </button>
      </div>
    </div>
  );
}
