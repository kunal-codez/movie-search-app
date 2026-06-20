function MovieCard({movie, title, year, type, poster, favourites, toggleFavourite}) {
    const isFavourite = favourites.some((fav) => fav.imdbID===movie.imdbID);
    return (
        <div className="movie-card">
            {poster !=="N/A" && (<img src={poster} alt={title} width="200"/>)}
                <h3>{title}</h3>
                <h4>{year}</h4>
                <p>{type}</p>
                <button onClick={()=> toggleFavourite(movie)}>{isFavourite ? "Remove Favourite" : "Favourite"}</button>
        </div>
    )
}

export default MovieCard;