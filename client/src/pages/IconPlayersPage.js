import React from 'react';
import { StarIcon } from '@heroicons/react/24/solid';

const IconPlayersPage = () => {
  const iconPlayers = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      role: 'Batsman',
      image: '/placeholder-player.jpg',
      stats: {
        matches: 150,
        runs: 8500,
        average: 45.2,
        centuries: 12
      },
      achievements: [
        'Top scorer in 2023 tournament',
        'Player of the series - Summer League',
        'Fastest century in local cricket'
      ],
      description: 'Aggressive right-handed batsman known for his powerful hitting and consistent performance in pressure situations.'
    },
    {
      id: 2,
      name: 'Amit Sharma',
      role: 'Bowler',
      image: '/placeholder-player.jpg',
      stats: {
        matches: 120,
        wickets: 180,
        average: 22.5,
        bestFigures: '7/25'
      },
      achievements: [
        'Leading wicket-taker 2023',
        'Best bowling figures in finals',
        'Hat-trick specialist'
      ],
      description: 'Right-arm fast bowler with exceptional pace and accuracy. Known for his deadly yorkers and swing bowling.'
    },
    {
      id: 3,
      name: 'Vikram Singh',
      role: 'All-Rounder',
      image: '/placeholder-player.jpg',
      stats: {
        matches: 140,
        runs: 4200,
        wickets: 95,
        average: 35.8
      },
      achievements: [
        'Best all-rounder 2022-23',
        'Match-winner in 15 games',
        'Consistent performer'
      ],
      description: 'Dynamic all-rounder who can change the game with both bat and ball. Excellent fielder and team motivator.'
    },
    {
      id: 4,
      name: 'Suresh Patel',
      role: 'Wicket Keeper',
      image: '/placeholder-player.jpg',
      stats: {
        matches: 130,
        dismissals: 145,
        runs: 3800,
        stumpings: 25
      },
      achievements: [
        'Best wicket-keeper 2023',
        'Lightning-fast reflexes',
        'Captain of winning team'
      ],
      description: 'Agile wicket-keeper with excellent glove work and batting skills. Natural leader and strategist.'
    },
    {
      id: 5,
      name: 'Arjun Reddy',
      role: 'Batsman',
      image: '/placeholder-player.jpg',
      stats: {
        matches: 110,
        runs: 6200,
        average: 52.1,
        centuries: 8
      },
      achievements: [
        'Highest individual score: 185*',
        'Most consistent batsman',
        'Pressure game specialist'
      ],
      description: 'Elegant left-handed batsman with classical technique and ability to build long innings under pressure.'
    },
    {
      id: 6,
      name: 'Deepak Yadav',
      role: 'Bowler',
      image: '/placeholder-player.jpg',
      stats: {
        matches: 100,
        wickets: 125,
        average: 24.8,
        bestFigures: '6/18'
      },
      achievements: [
        'Spin wizard of local cricket',
        'Most economical bowler',
        'Breakthrough performer'
      ],
      description: 'Left-arm spinner with exceptional control and variations. Master of flight and turn on any surface.'
    },
    {
      id: 7,
      name: 'Rohit Gupta',
      role: 'All-Rounder',
      image: '/placeholder-player.jpg',
      stats: {
        matches: 125,
        runs: 3900,
        wickets: 78,
        average: 38.2
      },
      achievements: [
        'Versatile performer',
        'Clutch player in finals',
        'Team player of the year'
      ],
      description: 'Reliable all-rounder who contributes in all departments. Known for his calm demeanor and smart cricket.'
    },
    {
      id: 8,
      name: 'Karan Joshi',
      role: 'Batsman',
      image: '/placeholder-player.jpg',
      stats: {
        matches: 95,
        runs: 4800,
        average: 48.5,
        centuries: 6
      },
      achievements: [
        'Rising star of cricket',
        'Youngest to score 4000 runs',
        'Future captain material'
      ],
      description: 'Young and talented right-handed batsman with modern approach and excellent temperament.'
    }
  ];

  const getRoleColor = (role) => {
    const colors = {
      'Batsman': 'bg-blue-100 text-blue-800',
      'Bowler': 'bg-green-100 text-green-800',
      'All-Rounder': 'bg-purple-100 text-purple-800',
      'Wicket Keeper': 'bg-orange-100 text-orange-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <StarIcon className="h-12 w-12 text-yellow-500" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Icon Players
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the legendary players who have made their mark in local cricket. 
            These icons bring experience, skill, and leadership to the tournament.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="cricket-card p-6 text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">8</div>
            <div className="text-gray-600">Icon Players</div>
          </div>
          <div className="cricket-card p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">1000+</div>
            <div className="text-gray-600">Total Matches</div>
          </div>
          <div className="cricket-card p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">35K+</div>
            <div className="text-gray-600">Total Runs</div>
          </div>
          <div className="cricket-card p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
            <div className="text-gray-600">Total Wickets</div>
          </div>
        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {iconPlayers.map((player) => (
            <div key={player.id} className="cricket-card p-8">
              <div className="flex items-start space-x-6">
                {/* Player Image */}
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 relative">
                    <img
                      src={player.image}
                      alt={player.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/placeholder-avatar.png';
                      }}
                    />
                    <div className="absolute top-0 right-0 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <StarIcon className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Player Info */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">
                      {player.name}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(player.role)}`}>
                      {player.role}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4 text-sm">
                    {player.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-lg font-bold text-gray-900">
                        {player.stats.matches}
                      </div>
                      <div className="text-xs text-gray-600">Matches</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-lg font-bold text-gray-900">
                        {player.role === 'Bowler' ? player.stats.wickets : player.stats.runs}
                      </div>
                      <div className="text-xs text-gray-600">
                        {player.role === 'Bowler' ? 'Wickets' : 'Runs'}
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                      Key Achievements:
                    </h4>
                    <ul className="space-y-1">
                      {player.achievements.slice(0, 2).map((achievement, index) => (
                        <li key={index} className="text-xs text-gray-600 flex items-start">
                          <span className="text-yellow-500 mr-2">★</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 cricket-card p-8 text-center cricket-gradient text-white">
          <h2 className="text-2xl font-bold mb-4">
            Dream of Playing with Icons?
          </h2>
          <p className="text-lg mb-6 opacity-90">
            Register now and get a chance to be selected in the same team as these legendary players!
          </p>
          <a
            href="/register"
            className="cricket-button bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3"
          >
            Register Now
          </a>
        </div>

        {/* Note */}
        <div className="mt-8 cricket-card p-6 bg-yellow-50 border-l-4 border-yellow-400">
          <div className="flex items-start">
            <div className="text-yellow-600 mr-3 mt-1">ℹ️</div>
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                Icon Player Selection
              </h3>
              <p className="text-yellow-700">
                Icon players are pre-selected based on their past performance and contribution to local cricket. 
                They will be distributed among teams during the auction to ensure balanced competition.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IconPlayersPage;
