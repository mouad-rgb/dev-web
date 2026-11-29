import { useEffect, useState } from 'react'
import './Card.css'

function MovieApi() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedId, setSelectedId] = useState("");

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=fr-FR`);
                if (!response.ok) {
                    throw new Error(`Erreur ${response.status}`);
                }
                const data = await response.json();
                setMovies(data.results);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    const selectedMovie = movies.find((m) => m.id === Number(selectedId));


  return (
    <div>
        <select
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
        >
            <option value="" disabled>
                Sélectionner un film
            </option>
                {movies.map((movie) => (
                    <option key={movie.id} value={movie.id}>
                    {movie.title}
                    </option>
                ))}
            </select>
      {selectedMovie && (
        <div className='card'>
          {selectedMovie.poster_path && (
            <img
              src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`}
              alt={selectedMovie.title}
              width="300"
            />
          )}
          <h1>{selectedMovie.title}</h1>
          <p>{selectedMovie.overview}</p>
        </div>
      )}
    </div>
  )
}

export default MovieApi