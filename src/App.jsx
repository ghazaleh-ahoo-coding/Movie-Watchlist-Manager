import { useState } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import MovieFilter from "./components/MovieFilter";
import SummaryMovie from "./components/SummaryMovie";
import WatchlistContainer from "./components/WatchlistContainer";


function createId() {
  return Date.now() + Math.random().toString(36).substr(2, 9);
}

export default function App() {
  const [movies, setMovies] = useState([
    { id: createId(), title: "Silo", genre: ["Sci-Fi"], watched: false },
    { id: createId(), title: "Train Dreams", genre: ["Drama"], watched: false },
  ]);

  const [filter, setFilter] = useState("All");


  function handleAddMovie(movie) {
    const newMovie = {
      id: createId(),
      title: movie.name, 
      genre: Array.isArray(movie.genre) ? movie.genre : [movie.genre],
      watched: false,
    };
    setMovies(prev => [...prev, newMovie]);
  }

  // Toggle watched/unwatched
  function toggleWatched(id) {
    setMovies(prev =>
      prev.map(movie =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  }

  // Delete movie
  function deleteMovie(id) {
    setMovies(prev => prev.filter(movie => movie.id !== id));
  }

  // Derived state
  const totalMovies = movies.length;
  const watchedCount = movies.filter(m => m.watched).length;
  const unwatchedCount = totalMovies - watchedCount;

  // Filtered movies
  const filteredMovies = movies.filter(movie => {
    if (filter === "All") return true;
    if (filter === "Watched") return movie.watched;
    if (filter === "Unwatched") return !movie.watched;
    return true;
  });

  return (
    <div className="appContainer">
      
      <WatchlistContainer name="Add Your Movie">
        <MovieForm onAddMovie={handleAddMovie} />
      </WatchlistContainer>

      
      <MovieFilter currentFilter={filter} onChangeFilter={setFilter} />

     
      <WatchlistContainer name="Movie List">
        <MovieList 
          movies={filteredMovies} 
          onToggleWatched={toggleWatched} 
          onDelete={deleteMovie} 
        />
      </WatchlistContainer>

    
      <WatchlistContainer name="Summary">
        <SummaryMovie 
          total={totalMovies} 
          watched={watchedCount} 
          unwatched={unwatchedCount} 
        />
      </WatchlistContainer>
    </div>
  );
}
