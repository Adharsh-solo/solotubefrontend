import { useEffect, useState } from "react";
import axios from "axios";
import Banner from "../components/Banner";
import NavBar from "../components/NavBar";
import MovieRow from "../components/MovieRow";
import TrailerModal from "../components/TrailerModel";


function Home() {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState(null);
  const [selectedMovieTitle, setSelectedMovieTitle] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const trendingRes = await axios.get("https://solotube-1.onrender.com/api/movie/?q=action");
        setTrendingMovies(trendingRes.data.Search || []);

        const popularRes = await axios.get("https://solotube-1.onrender.com/api/movie/?q=popular");
        setPopularMovies(popularRes.data.Search || []);

        
        const recommendedRes = await axios.get("https://solotube-1.onrender.com/api/movie/?q=drama");
        setRecommendedMovies(recommendedRes.data.Search || []);
      } catch (err) {
        console.error("Error fetching movies:", err);
      }
    };

    fetchMovies();
  }, []);

  const handleMovieClick = async (movie) => {
    setLoading(true);
    setSelectedMovieTitle(movie.Title);
    
    try {
      const response = await axios.get(
        `https://solotube-1.onrender.com/api/movie/trailer/?title=${encodeURIComponent(movie.Title)}&year=${movie.Year}`
      );
      
      if (response.data.trailerUrl) {
        setTrailerUrl(response.data.trailerUrl);
      } else {
        const searchQuery = `${movie.Title} ${movie.Year} official trailer`;
        const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;
        window.open(searchUrl, '_blank');
        setTrailerUrl(null);
        setLoading(false);
        return;
      }
    } catch (err) {
      console.error("Error fetching trailer:", err);
      const searchQuery = `${movie.Title} ${movie.Year} official trailer`;
      const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;
      window.open(searchUrl, '_blank');
      setTrailerUrl(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setTrailerUrl(null);
    setSelectedMovieTitle("");
  };

  return (
    <div>
      <Banner />
      <NavBar/>
      <MovieRow title="Trending Now" movies={trendingMovies} onMovieClick={handleMovieClick} />
      <MovieRow title="Popular Movies" movies={popularMovies} onMovieClick={handleMovieClick} />
      <MovieRow title="Recommended for You" movies={recommendedMovies} onMovieClick={handleMovieClick} />
      {trailerUrl && (
        <TrailerModal 
          trailerUrl={trailerUrl} 
          movieTitle={selectedMovieTitle}
          onClose={handleCloseModal} 
        />
      )}
    </div>
  );
}

export default Home;
