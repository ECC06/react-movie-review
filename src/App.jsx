import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("Batman");
    const [notFound, setNotFound] = useState(false);

    const fetchMovies = (query) => {
        const apiKey = import.meta.env.VITE_API_KEY;

        fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`)
            .then((res) => res.json())
            .then(async (data) => {
                if (data.Response === "True" && data.Search) {
                    setNotFound(false);
                    const firstThree = data.Search.slice(0, 3);

                    const detailedMovies = await Promise.all(
                        firstThree.map((movie) =>
                            fetch(
                                `https://www.omdbapi.com/?apikey=${apiKey}&i=${movie.imdbID}`,
                            ).then((res) => res.json()),
                        ),
                    );
                    setMovies(detailedMovies);
                } else {
                    setMovies([]);
                    setNotFound(true);
                }
            });
    };

    useEffect(() => {
        fetchMovies("Batman");
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (search.trim()) {
            fetchMovies(search);
        }
    };

    return (
        <div className="container">
            <h1>Movie Reviews</h1>

            <form onSubmit={handleSubmit} className="search-form">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search for a movie..."
                />
                <button type="submit">Search</button>
            </form>

            {notFound ? (
                <div className="not-found">
                    <p>No movies found. Try searching for something else!</p>
                </div>
            ) : (
                <ul className="book-list">
                    {movies.map((movie) => (
                        <li key={movie.imdbID} className="book-card">
                            <img src={movie.Poster} alt={movie.Title} />
                            <div className="book-info">
                                <h2>
                                    {movie.Title} ({movie.Year})
                                </h2>
                                <p className="author">
                                    ⭐ IMDb Rating: {movie.imdbRating}/10
                                </p>

                                <div className="reviews-section">
                                    <strong>Reviews & Scores:</strong>
                                    <ul className="ratings-list">
                                        {movie.Ratings &&
                                            movie.Ratings.map(
                                                (review, index) => (
                                                    <li key={index}>
                                                        <span>
                                                            {review.Source}:
                                                        </span>{" "}
                                                        {review.Value}
                                                    </li>
                                                ),
                                            )}
                                    </ul>
                                </div>

                                <p className="description">
                                    <strong>Plot:</strong> {movie.Plot}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default App;
