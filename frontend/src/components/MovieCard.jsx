import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext"

export default function MovieCard({ movie }) {
    const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
    const favorite = isFavorite(movie.id);

    function toggleFavorite() {
        if (favorite) {
            removeFromFavorites(movie.id)
        } else {
            addToFavorites(movie)
        }
    }

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img
                    src={movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : "https://via.placeholder.com/300x450?text=No+Image"}
                    alt={movie.poster_path
                        ? `${movie.title} Poster`
                        : "No poster available"}
                />
                <div className="movie-overlay">
                    <button
                        className={`favorite-btn ${favorite ? "active" : ""}`}
                        onClick={toggleFavorite}
                        title={favorite ? "Remove from favorites" : "Add to favorites"}
                    >
                        &#9733;
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
    )
}