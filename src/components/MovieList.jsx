export default function MovieList({ movies, onToggleWatched, onDelete }) {
  if (movies.length === 0) {
    return <p className="emptyMessage">No movies found. Add one!</p>;
  }

  return (
    <ul className="movieList">
      {movies.map((movie) => (
        <li key={movie.id} className="movieItem">
          <div className="movieInfo">
            <h3 className="movieTitle">{movie.title}</h3>
            <p className="movieGenre">{movie.genre.join(", ")}</p>
            <span className={`statusBadge ${movie.watched ? "watched" : "unwatched"}`}>
              {movie.watched ? "Watched" : "Unwatched"}
            </span>
          </div>
          <div className="movieActions">
            <button className="actionBtn" onClick={() => onToggleWatched(movie.id)}>
              Toggle Watched
            </button>
            <button className="actionBtn deleteBtn" onClick={() => onDelete(movie.id)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
