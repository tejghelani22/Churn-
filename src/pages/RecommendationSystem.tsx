import React, { useState, useEffect, useRef } from 'react';
import { Search, Film, Star, User, Tag, Play, Globe, Clock, X } from 'lucide-react';

interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  overview: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
}

interface MovieDetails {
  id: number;
  title: string;
  poster_path: string | null;
  overview: string;
  vote_average: number;
  release_date: string;
  runtime: number;
  genres: { id: number; name: string }[];
  credits: {
    cast: { id: number; name: string }[];
    crew: { id: number; name: string; job: string }[];
  };
  watch_providers?: {
    results: {
      [country: string]: {
        flatrate?: { provider_id: number; provider_name: string; logo_path: string }[];
        rent?: { provider_id: number; provider_name: string; logo_path: string }[];
        buy?: { provider_id: number; provider_name: string; logo_path: string }[];
      };
    };
  };
}

const TMDB_API_KEY = "8265bd1679663a7ea12ac168da84d2e8";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

function App() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchSuggestions, setSearchSuggestions] = useState<Movie[]>([]);
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<MovieDetails | null>(null);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const searchTimeoutRef = useRef<NodeJS.Timeout>();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getYear = (dateString: string | null | undefined) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? 'N/A' : date.getFullYear().toString();
  };

  const getRating = (rating: number | null | undefined) => {
    if (rating === null || rating === undefined || isNaN(rating)) return 'N/A';
    return rating.toFixed(1);
  };

  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  const searchMovies = async (query: string) => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1`
      );
      
      if (!response.ok) {
        throw new Error('Failed to search movies');
      }
      
      const data = await response.json();
      setSearchResults(data.results);
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getMovieDetails = async (movieId: number) => {
    try {
      const [detailsResponse, creditsResponse, watchProvidersResponse] = await Promise.all([
        fetch(`${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&language=en-US`),
        fetch(`${TMDB_BASE_URL}/movie/${movieId}/credits?api_key=${TMDB_API_KEY}`),
        fetch(`${TMDB_BASE_URL}/movie/${movieId}/watch/providers?api_key=${TMDB_API_KEY}`)
      ]);

      if (!detailsResponse.ok || !creditsResponse.ok || !watchProvidersResponse.ok) {
        throw new Error('Failed to fetch movie details');
      }

      const details = await detailsResponse.json();
      const credits = await creditsResponse.json();
      const watchProviders = await watchProvidersResponse.json();

      return {
        ...details,
        credits,
        watch_providers: watchProviders
      };
    } catch (err) {
      console.error('Error fetching movie details:', err);
      throw err;
    }
  };

  const getRecommendations = async (movieId: number) => {
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/movie/${movieId}/recommendations?api_key=${TMDB_API_KEY}&language=en-US&page=1`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch recommendations');
      }
      
      const data = await response.json();
      return data.results;
    } catch (err) {
      console.error('Error fetching recommendations:', err);
      throw err;
    }
  };

  const getSuggestions = async (query: string) => {
    if (!query.trim()) {
      setSearchSuggestions([]);
      return;
    }

    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch suggestions');
      }
      
      const data = await response.json();
      setSearchSuggestions(data.results.slice(0, 5));
    } catch (err) {
      console.error('Suggestions error:', err);
    }
  };

  const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    setShowSuggestions(true);

    // Clear existing timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Set new timeout for suggestions
    searchTimeoutRef.current = setTimeout(() => {
      getSuggestions(query);
    }, 300);
  };

  const handleMovieSelect = async (movie: Movie) => {
    setLoading(true);
    setError(null);
    setShowSuggestions(false);
    
    try {
      const details = await getMovieDetails(movie.id);
      setSelectedMovie(details);
      
      const recommendations = await getRecommendations(movie.id);
      setRecommendations(recommendations);
    } catch (err) {
      setError('Failed to load movie details and recommendations.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    searchMovies(searchQuery);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Movie Recommender System</h1>
        
        <form onSubmit={handleSearch} className="mb-8">
          <div className="relative max-w-2xl mx-auto" ref={searchRef}>
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              className="w-full pl-10 pr-4 py-3 bg-white rounded-lg shadow-md border-0 focus:ring-2 focus:ring-blue-500"
              placeholder="Search for a movie..."
              value={searchQuery}
              onChange={handleSearchInput}
              onFocus={() => setShowSuggestions(true)}
            />
            {searchQuery && (
              <button
                type="button"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                onClick={() => {
                  setSearchQuery('');
                  setSearchSuggestions([]);
                }}
              >
                <X className="w-5 h-5" />
              </button>
            )}
            
            {/* Search Suggestions */}
            {showSuggestions && searchSuggestions.length > 0 && (
              <div className="absolute w-full mt-2 bg-white rounded-lg shadow-lg z-50 border border-gray-200">
                {searchSuggestions.map((movie) => (
                  <div
                    key={movie.id}
                    className="p-3 hover:bg-gray-50 cursor-pointer flex items-center gap-3"
                    onClick={() => handleMovieSelect(movie)}
                  >
                    {movie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                        alt={movie.title}
                        className="w-12 h-16 object-cover rounded"
                      />
                    ) : (
                      <div className="w-12 h-16 bg-gray-200 flex items-center justify-center rounded">
                        <Film className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                    <div>
                      <div className="font-medium">{movie.title}</div>
                      <div className="text-sm text-gray-500">{getYear(movie.release_date)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </form>

        {error && (
          <div className="text-red-500 text-center mb-4">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <>
            {searchResults.length > 0 && !selectedMovie && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {searchResults.map((movie) => (
                  <div
                    key={movie.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105"
                    onClick={() => handleMovieSelect(movie)}
                  >
                    {movie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-96 object-cover"
                      />
                    ) : (
                      <div className="w-full h-96 bg-gray-200 flex items-center justify-center">
                        <Film className="w-12 h-12 text-gray-400" />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-2">{movie.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>{getRating(movie.vote_average)}</span>
                        <span className="mx-2">•</span>
                        <span>{getYear(movie.release_date)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedMovie && (
              <div className="mb-12">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
                  <div className="md:flex">
                    {selectedMovie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`}
                        alt={selectedMovie.title}
                        className="w-full md:w-1/3 object-cover"
                      />
                    ) : (
                      <div className="w-full md:w-1/3 bg-gray-200 flex items-center justify-center">
                        <Film className="w-12 h-12 text-gray-400" />
                      </div>
                    )}
                    <div className="p-6 md:w-2/3">
                      <h2 className="text-3xl font-bold mb-4">{selectedMovie.title}</h2>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <Star className="w-5 h-5 text-yellow-500" />
                          <span className="text-lg">{getRating(selectedMovie.vote_average)}</span>
                        </div>
                        <span className="text-gray-400">•</span>
                        <span>{getYear(selectedMovie.release_date)}</span>
                        {selectedMovie.runtime > 0 && (
                          <>
                            <span className="text-gray-400">•</span>
                            <div className="flex items-center gap-2">
                              <Clock className="w-5 h-5 text-gray-500" />
                              <span>{formatRuntime(selectedMovie.runtime)}</span>
                            </div>
                          </>
                        )}
                      </div>
                      <p className="text-gray-600 mb-4">{selectedMovie.overview}</p>
                      
                      {/* Streaming Availability */}
                      {selectedMovie.watch_providers?.results?.US && (
                        <div className="mb-6">
                          <h3 className="font-semibold mb-3">Where to Watch</h3>
                          {selectedMovie.watch_providers.results.US.flatrate && (
                            <div className="mb-3">
                              <h4 className="text-sm text-gray-600 mb-2">Stream</h4>
                              <div className="flex flex-wrap gap-3">
                                {selectedMovie.watch_providers.results.US.flatrate.map(provider => (
                                  <div key={provider.provider_id} className="flex items-center gap-2 bg-gray-50 rounded-full px-3 py-1">
                                    <img
                                      src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                                      alt={provider.provider_name}
                                      className="w-6 h-6 rounded-full"
                                    />
                                    <span className="text-sm">{provider.provider_name}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {selectedMovie.watch_providers.results.US.rent && (
                            <div className="mb-3">
                              <h4 className="text-sm text-gray-600 mb-2">Rent</h4>
                              <div className="flex flex-wrap gap-3">
                                {selectedMovie.watch_providers.results.US.rent.map(provider => (
                                  <div key={provider.provider_id} className="flex items-center gap-2 bg-gray-50 rounded-full px-3 py-1">
                                    <img
                                      src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                                      alt={provider.provider_name}
                                      className="w-6 h-6 rounded-full"
                                    />
                                    <span className="text-sm">{provider.provider_name}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className="mb-4">
                        <h3 className="font-semibold mb-2">Genres</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedMovie.genres.map((genre) => (
                            <span
                              key={genre.id}
                              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                            >
                              {genre.name}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mb-4">
                        <h3 className="font-semibold mb-2">Cast</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedMovie.credits.cast.slice(0, 5).map((actor) => (
                            <span
                              key={actor.id}
                              className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm"
                            >
                              {actor.name}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Director</h3>
                        {selectedMovie.credits.crew
                          .filter((crew) => crew.job === "Director")
                          .map((director) => (
                            <span
                              key={director.id}
                              className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm"
                            >
                              {director.name}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>

                {recommendations.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Recommended Movies</h2>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                      {recommendations.map((movie) => (
                        <div
                          key={movie.id}
                          className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105"
                          onClick={() => handleMovieSelect(movie)}
                        >
                          {movie.poster_path ? (
                            <img
                              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                              alt={movie.title}
                              className="w-full h-64 object-cover"
                            />
                          ) : (
                            <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
                              <Film className="w-12 h-12 text-gray-400" />
                            </div>
                          )}
                          <div className="p-4">
                            <h3 className="font-bold text-lg mb-2">{movie.title}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Star className="w-4 h-4 text-yellow-500" />
                              <span>{getRating(movie.vote_average)}</span>
                              <span className="mx-2">•</span>
                              <span>{getYear(movie.release_date)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;