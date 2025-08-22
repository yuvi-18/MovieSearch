import "../css/Favorites.css"
import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"
import { useEffect, useState } from "react"

export default function Favorites() {
    const { favorites, clearFavorites } = useMovieContext();
    const [cleared, setCleared] = useState(false);

    useEffect(() => {
        if (favorites.length > 0 && cleared) {
            setCleared(false);
        }
    }, [favorites]);

    if (favorites.length === 0) {
        return (
            <div className="favorites-empty" >
                <h2>No Favorites Movies Yet</h2>
                <p>Add some to see them here!</p>
                {cleared && <p style={{ color: "#e50914", marginTop: "1rem" }}>All favorites cleared!</p>}
            </div>
        )
    }
    return (
        <div className="favorites">
            <h2>Your Favorites</h2>
            <button
                style={{
                    margin: "0 auto 2rem",
                    display: "block",
                    background: "#e50914",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    padding: "0.5rem 1rem",
                    cursor: "pointer"
                }}
                onClick={() => {
                    clearFavorites();
                    setCleared(true);
                }}
            >
                Clear All
            </button>
            <div className="movies-grid">
                {favorites.map(movie => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                    />))}
            </div>
        </div>
    )
}