import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Movies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos?_limit=5")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);

  return (
    <div>
      <h1>Movies Page</h1>

      {movies.map((movie) => (
        <div key={movie.id}>
          <img src={movie.thumbnailUrl} alt="movie" />
          <br />
          <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Movies;