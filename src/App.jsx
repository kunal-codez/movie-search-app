import { useState } from "react";
import Moviecard from "./MovieCard";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchMovies = async () => {
    if (search === "") {
      return
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`https://www.omdbapi.com/?apikey=1f06f994&s=${search}`);
      const data = await response.json();
      if (data.Response === "True") {
        setMovies(data.Search);
        setSearch("");
      }
      else {
        setMovies([]);
        setError(data.Error)
      }
    }
    catch (error) {
      setError("Something went wrong")
    }
    setLoading(false);
  }

  const [favourites, setfavourites] = useState([]);

  const toggleFavourite = (movie) => {
    console.log("clicked : ", movie.Title)
    const isFavourite = favourites.some((fav) => fav.imdbID === movie.imdbID);
    if (!isFavourite) {
      setfavourites([...favourites, movie]);
    }
    else {
      setfavourites(favourites.filter((fav) => fav.imdbID !== movie.imdbID))
    }
  }

  return (
    <div>
      <h1>Movie Search App</h1>
      <br />
      <input type="text" placeholder="Search the movie" value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { searchMovies(); } }} />
      <button onClick={searchMovies}>Search</button>
      {loading && <p>Loading....</p>}
      {error && <p>{error}</p>}
      {search && <h3>Searching for {search}</h3>}
      <br />
      <p>Favourites : {favourites.length}</p>
      <br />
      {favourites.length > 0 && (
        <>
      <h2>My Favourites</h2>
      <div className="favouriteContainer">
      {favourites.map((movie) => (
        <div key={movie.imdbID}>
          <h4>{movie.Title}</h4>
          <p>{movie.Year}</p>
        </div>
      ))}</div>
      </>)}
      <br />
      <div className="movie-container">{movies.map((movie) => (
        <Moviecard
          key={movie.imdbID}
          movie={movie}
          title={movie.Title}
          year={movie.Year}
          type={movie.Type}
          poster={movie.Poster}
          favourites={favourites}
          toggleFavourite={toggleFavourite}
        />
      ))}
      </div>
    </div>
  )
}

export default App;