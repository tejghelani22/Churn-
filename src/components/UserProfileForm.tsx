import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';

interface UserProfile {
  name: string;
  age: number;
  genre: string;
  favoriteMovies: string[];
  favoriteSeries: string[];
  watchingFrequency: string;
  preferredPlatforms: string[];
}

const genres = [
  'Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary',
  'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller'
];

const platforms = [
  'Netflix', 'Amazon Prime', 'Disney+', 'HBO Max', 'Hulu', 'Apple TV+',
  'Peacock', 'Paramount+'
];

const frequencies = [
  'Daily', 'Few times a week', 'Weekly', 'Few times a month', 'Monthly'
];

const UserProfileForm = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: 0,
    genre: '',
    favoriteMovies: ['', '', ''],
    favoriteSeries: ['', '', ''],
    watchingFrequency: '',
    preferredPlatforms: []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('userProfile', JSON.stringify(profile));
    navigate('/chat');
  };

  const handlePlatformToggle = (platform: string) => {
    setProfile(prev => ({
      ...prev,
      preferredPlatforms: prev.preferredPlatforms.includes(platform)
        ? prev.preferredPlatforms.filter(p => p !== platform)
        : [...prev.preferredPlatforms, platform]
    }));
  };

  const updateFavorite = (index: number, value: string, type: 'movies' | 'series') => {
    const key = type === 'movies' ? 'favoriteMovies' : 'favoriteSeries';
    setProfile(prev => ({
      ...prev,
      [key]: prev[key].map((item, i) => i === index ? value : item)
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="px-6 py-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Create Your Profile</h2>
            <button
              onClick={() => navigate('/')}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <X className="h-6 w-6 text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                  value={profile.name}
                  onChange={e => setProfile(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Age</label>
                <input
                  type="number"
                  required
                  min="13"
                  max="120"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                  value={profile.age || ''}
                  onChange={e => setProfile(prev => ({ ...prev, age: parseInt(e.target.value) }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Favorite Genre</label>
                <select
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                  value={profile.genre}
                  onChange={e => setProfile(prev => ({ ...prev, genre: e.target.value }))}
                >
                  <option value="">Select a genre</option>
                  {genres.map(genre => (
                    <option key={genre} value={genre}>{genre}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Favorite Movies */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Your Top 3 Movies</h3>
              {[0, 1, 2].map(index => (
                <input
                  key={`movie-${index}`}
                  type="text"
                  required
                  placeholder={`Favorite movie #${index + 1}`}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                  value={profile.favoriteMovies[index]}
                  onChange={e => updateFavorite(index, e.target.value, 'movies')}
                />
              ))}
            </div>

            {/* Favorite Series */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Your Top 3 TV Series</h3>
              {[0, 1, 2].map(index => (
                <input
                  key={`series-${index}`}
                  type="text"
                  required
                  placeholder={`Favorite TV series #${index + 1}`}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                  value={profile.favoriteSeries[index]}
                  onChange={e => updateFavorite(index, e.target.value, 'series')}
                />
              ))}
            </div>

            {/* Watching Frequency */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">How often do you watch?</h3>
              <select
                required
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                value={profile.watchingFrequency}
                onChange={e => setProfile(prev => ({ ...prev, watchingFrequency: e.target.value }))}
              >
                <option value="">Select frequency</option>
                {frequencies.map(frequency => (
                  <option key={frequency} value={frequency}>{frequency}</option>
                ))}
              </select>
            </div>

            {/* Streaming Platforms */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Streaming Platforms You Use</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {platforms.map(platform => (
                  <button
                    key={platform}
                    type="button"
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
                      ${profile.preferredPlatforms.includes(platform)
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    onClick={() => handlePlatformToggle(platform)}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex-1 py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserProfileForm;