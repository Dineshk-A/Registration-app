import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const PlayerPoolPage = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchApprovedPlayers();
  }, []);

  const fetchApprovedPlayers = async () => {
    try {
      const response = await axios.get('/api/players/approved');
      if (response.data.success) {
        setPlayers(response.data.data.players);
      }
    } catch (error) {
      console.error('Error fetching players:', error);
      toast.error('Failed to fetch approved players');
    } finally {
      setLoading(false);
    }
  };

  const filteredPlayers = players.filter(player => 
    filter === '' || player.role === filter
  );

  const roleColors = {
    'Batsman': 'bg-blue-100 text-blue-800',
    'Bowler': 'bg-green-100 text-green-800',
    'All-Rounder': 'bg-purple-100 text-purple-800',
    'Wicket Keeper': 'bg-orange-100 text-orange-800'
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading approved players...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Player Pool
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the approved players ready for auction. These players have been 
            verified and are eligible to participate in the cricket tournament.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="cricket-card p-6 text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">
              {players.length}
            </div>
            <div className="text-gray-600">Total Players</div>
          </div>
          <div className="cricket-card p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {players.filter(p => p.role === 'Batsman').length}
            </div>
            <div className="text-gray-600">Batsmen</div>
          </div>
          <div className="cricket-card p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {players.filter(p => p.role === 'Bowler').length}
            </div>
            <div className="text-gray-600">Bowlers</div>
          </div>
          <div className="cricket-card p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {players.filter(p => p.role === 'All-Rounder').length}
            </div>
            <div className="text-gray-600">All-Rounders</div>
          </div>
        </div>

        {/* Filter */}
        <div className="cricket-card p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-0">
              Filter by Role
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilter('')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === '' 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All Players
              </button>
              {['Batsman', 'Bowler', 'All-Rounder', 'Wicket Keeper'].map(role => (
                <button
                  key={role}
                  onClick={() => setFilter(role)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === role 
                      ? 'bg-primary-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Players Grid */}
        {filteredPlayers.length === 0 ? (
          <div className="cricket-card p-12 text-center">
            <div className="text-gray-400 text-6xl mb-4">🏏</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {filter ? `No ${filter}s Found` : 'No Players Found'}
            </h3>
            <p className="text-gray-600">
              {filter 
                ? `There are currently no approved ${filter.toLowerCase()}s in the player pool.`
                : 'There are currently no approved players in the pool.'
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlayers.map((player) => (
              <div key={player.id} className="cricket-card p-6 text-center">
                {/* Player Photo */}
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-gray-200">
                  <img
                    src={`/uploads/photos/${player.player_photo}`}
                    alt={player.full_name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = '/placeholder-avatar.png';
                      e.target.alt = 'Player photo not available';
                    }}
                  />
                </div>

                {/* Player Info */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {player.full_name}
                </h3>

                {/* Role Badge */}
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-3 ${
                  roleColors[player.role] || 'bg-gray-100 text-gray-800'
                }`}>
                  {player.role}
                </span>

                {/* Registration Date */}
                <p className="text-sm text-gray-500">
                  Registered: {new Date(player.registration_date).toLocaleDateString()}
                </p>

                {/* Status Badge */}
                <div className="mt-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    ✅ Approved for Auction
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 cricket-card p-8 text-center cricket-gradient text-white">
          <h2 className="text-2xl font-bold mb-4">
            Want to Join the Player Pool?
          </h2>
          <p className="text-lg mb-6 opacity-90">
            Register now to get verified and become part of the auction!
          </p>
          <a
            href="/register"
            className="cricket-button bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3"
          >
            Register Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default PlayerPoolPage;
