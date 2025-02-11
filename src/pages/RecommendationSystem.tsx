import React, { useState, useMemo, useEffect } from 'react';
import { Search, Loader2, Film, Tv, Clock, Calendar, Award, Tag } from 'lucide-react';
import { loadMediaData } from '../data/movies';
import { searchMedia, getRecommendations, clearCache } from '../utils/recommendations';
import type { MediaItem } from '../data/movies';
import { sampleMediaData } from '../data/sampleData';

function MediaCard({ item, onClick, isSelected = false }: { 
  item: MediaItem; 
  onClick?: () => void;
  isSelected?: boolean;
}) {
  return (
    <div
      className={`bg-white rounded-xl shadow-lg transition-all duration-300 ${
        onClick ? 'cursor-pointer hover:scale-[1.02] hover:shadow-xl' : ''
      } ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
      onClick={onClick}
    >
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
              {item.type === 'Movie' ? (
                <Film className="w-4 h-4" />
              ) : (
                <Tv className="w-4 h-4" />
              )}
              <span>{item.type}</span>
              <span>•</span>
              <Clock className="w-4 h-4" />
              <span>{item.duration}</span>
              <span>•</span>
              <Calendar className="w-4 h-4" />
              <span>{item.release_year}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              {item.rating}
            </span>
          </div>
        </div>

        {item.director && (
          <div className="flex items-center gap-2 text-sm text-gray-700 mb-2">
            <Award className="w-4 h-4" />
            <span className="font-medium">Director:</span> {item.director}
          </div>
        )}

        {item.cast && (
          <div className="flex items-center gap-2 text-sm text-gray-700 mb-2">
            <Tag className="w-4 h-4" />
            <span className="font-medium">Cast:</span> {item.cast}
          </div>
        )}

        {!onClick && (
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            {item.description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {item.listed_in.split(',').map((genre) => (
            <span
              key={genre}
              className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
            >
              {genre.trim()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecommendationSystem() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [mediaData, setMediaData] = useState<MediaItem[]>(sampleMediaData);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        try {
          const response = await fetch('/combined_data.csv');
          if (!response.ok) throw new Error('CSV file not found');
          const csvContent = await response.text();
          const data = await loadMediaData(csvContent);
          if (data.length > 0) {
            console.log('Loaded data from CSV:', data.length, 'items');
            setMediaData(data);
            return;
          }
        } catch (e) {
          console.log('Failed to load CSV, using sample data:', e);
        }

        setMediaData(sampleMediaData);
        console.log('Using sample data:', sampleMediaData.length, 'items');
      } catch (err) {
        console.error('Error loading data:', err);
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    loadData();

    return () => {
      clearCache();
    };
  }, []);

  const handleSearch = () => {
    setActiveSearch(searchQuery);
    setSelectedItem(null);
    setSearching(true);
    // Small delay to show loading state
    setTimeout(() => setSearching(false), 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const searchResults = useMemo(() => {
    if (!activeSearch) return [];
    return searchMedia(activeSearch, mediaData);
  }, [activeSearch, mediaData]);

  const recommendations = useMemo(() => {
    if (!selectedItem) return [];
    return getRecommendations(selectedItem, mediaData);
  }, [selectedItem, mediaData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-6 flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-lg text-gray-700">Loading recommendations...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-6 max-w-md">
          <h2 className="text-red-600 font-bold text-xl mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Smart Product Recommendations
          </h1>
          <p className="text-gray-600 text-lg">
            Discover products your customers will love based on their preferences
          </p>
        </div>
        
        <div className="relative mb-12 max-w-2xl mx-auto">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search by title, cast, or director..."
                className="block w-full pl-10 pr-4 py-4 rounded-xl border-2 border-gray-200 
                         focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         shadow-lg transition-shadow duration-200
                         text-gray-900 placeholder-gray-500
                         bg-white/90 backdrop-blur-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl
                       shadow-lg hover:shadow-xl transition-all duration-200
                       flex items-center gap-2"
            >
              <Search className="w-5 h-5" />
              Search
            </button>
          </div>
        </div>

        {searching && (
          <div className="flex justify-center mb-8">
            <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          </div>
        )}

        {searchResults.length > 0 && !searching && (
          <div className="mb-12 animate-fadeIn">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Search Results ({searchResults.length})
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {searchResults.map((item) => (
                <MediaCard
                  key={item.title}
                  item={item}
                  onClick={() => setSelectedItem(item)}
                  isSelected={selectedItem?.title === item.title}
                />
              ))}
            </div>
          </div>
        )}

        {selectedItem && !searching && (
          <div className="animate-fadeIn">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Similar Products
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {recommendations.map((item) => (
                <MediaCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default RecommendationSystem;