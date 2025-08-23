import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/MovieDetails.css";

export default function MovieDetails() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const response = await axios.get(`http://4.237.58.241:3000/movies/data/${imdbID}`);
        setMovie(response.data);
      } catch (error) {
        console.error("Could not fetch movie data", error);
        setErrorMessage("Oops! Something went wrong while loading the movie.");
      }
    })();
  }, [imdbID]);

  if (errorMessage) return <div className="error-message">{errorMessage}</div>;
  if (!movie) return <div>Loading...</div>;

  return (
    <div className="movie-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h2>{movie.title} <span style={{ fontWeight: "normal" }}>({movie.year})</span></h2>

      <div className="movie-details-layout">
        <img
          src={movie.poster}
          alt={`${movie.title} poster`}
          style={{
            width: "220px",
            borderRadius: "6px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
          }}
        />

        <div className="movie-info">
          <p><strong>Genres:</strong> {movie.genres?.join(", ") || "Unknown"}</p>
          <p><strong>Runtime:</strong> {movie.runtime} mins</p>
          <p><strong>Country:</strong> {movie.country}</p>
          <p><strong>Box Office:</strong> {movie.boxoffice ? `$${movie.boxoffice.toLocaleString()}` : "N/A"}</p>
          <p><strong>Plot:</strong> {movie.plot || "Plot not available."}</p>
        </div>
      </div>

      {movie.principals && movie.principals.length > 0 && (
        <>
          <h3 style={{ marginTop: "2rem" }}>Main Cast & Crew</h3>
          <table className="movie-principals">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Character(s)</th>
              </tr>
            </thead>
            <tbody>
              {movie.principals?.map((p, index) => (
                <tr key={index}>
                  <td>
                    <Link to={`/people/${p.id}`}>{p.name}</Link>
                  </td>
                  <td>{p.category}</td>
                  <td>{p.characters?.join(", ") || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
