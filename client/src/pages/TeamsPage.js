import React from 'react';
import { TrophyIcon, UsersIcon } from '@heroicons/react/24/outline';

const TeamsPage = () => {
  // Placeholder team data - this would come from API after auction
  const teams = [
    {
      id: 1,
      name: 'Thunder Bolts',
      captain: 'TBD',
      players: 0,
      budget: 50000,
      color: 'bg-blue-600'
    },
    {
      id: 2,
      name: 'Fire Eagles',
      captain: 'TBD',
      players: 0,
      budget: 50000,
      color: 'bg-red-600'
    },
    {
      id: 3,
      name: 'Storm Riders',
      captain: 'TBD',
      players: 0,
      budget: 50000,
      color: 'bg-green-600'
    },
    {
      id: 4,
      name: 'Lightning Strikes',
      captain: 'TBD',
      players: 0,
      budget: 50000,
      color: 'bg-yellow-600'
    },
    {
      id: 5,
      name: 'Royal Warriors',
      captain: 'TBD',
      players: 0,
      budget: 50000,
      color: 'bg-purple-600'
    },
    {
      id: 6,
      name: 'Mighty Lions',
      captain: 'TBD',
      players: 0,
      budget: 50000,
      color: 'bg-orange-600'
    },
    {
      id: 7,
      name: 'Speed Demons',
      captain: 'TBD',
      players: 0,
      budget: 50000,
      color: 'bg-indigo-600'
    },
    {
      id: 8,
      name: 'Power Rangers',
      captain: 'TBD',
      players: 0,
      budget: 50000,
      color: 'bg-pink-600'
    }
  ];

  const auctionInfo = {
    date: 'January 15, 2025',
    time: '10:00 AM',
    venue: 'Cricket Stadium, Main Hall',
    totalBudget: '₹4,00,000',
    teamsCount: 8,
    maxPlayersPerTeam: 15,
    minPlayersPerTeam: 11
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <TrophyIcon className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Teams
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the teams that will compete in the cricket tournament. 
            Team compositions will be finalized after the auction process.
          </p>
        </div>

        {/* Auction Information */}
        <div className="cricket-card p-8 mb-12 cricket-gradient text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Auction Information</h2>
            <p className="text-lg opacity-90">
              The team formation will take place during the live auction event
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-white bg-opacity-20 rounded-lg">
              <div className="text-2xl font-bold mb-2">{auctionInfo.date}</div>
              <div className="text-sm opacity-90">Auction Date</div>
            </div>
            <div className="text-center p-4 bg-white bg-opacity-20 rounded-lg">
              <div className="text-2xl font-bold mb-2">{auctionInfo.time}</div>
              <div className="text-sm opacity-90">Start Time</div>
            </div>
            <div className="text-center p-4 bg-white bg-opacity-20 rounded-lg">
              <div className="text-2xl font-bold mb-2">{auctionInfo.totalBudget}</div>
              <div className="text-sm opacity-90">Total Budget</div>
            </div>
            <div className="text-center p-4 bg-white bg-opacity-20 rounded-lg">
              <div className="text-2xl font-bold mb-2">{auctionInfo.teamsCount}</div>
              <div className="text-sm opacity-90">Total Teams</div>
            </div>
            <div className="text-center p-4 bg-white bg-opacity-20 rounded-lg">
              <div className="text-2xl font-bold mb-2">₹50,000</div>
              <div className="text-sm opacity-90">Budget per Team</div>
            </div>
            <div className="text-center p-4 bg-white bg-opacity-20 rounded-lg">
              <div className="text-2xl font-bold mb-2">11-15</div>
              <div className="text-sm opacity-90">Players per Team</div>
            </div>
          </div>
        </div>

        {/* Teams Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Tournament Teams
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teams.map((team) => (
              <div key={team.id} className="cricket-card p-6 text-center">
                {/* Team Logo/Color */}
                <div className={`w-20 h-20 ${team.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                  <span className="text-white text-2xl font-bold">
                    {team.name.split(' ').map(word => word[0]).join('')}
                  </span>
                </div>

                {/* Team Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {team.name}
                </h3>

                {/* Team Stats */}
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Captain:</span>
                    <span className="font-medium">{team.captain}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Players:</span>
                    <span className="font-medium">{team.players}/15</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Budget:</span>
                    <span className="font-medium">₹{team.budget.toLocaleString()}</span>
                  </div>
                </div>

                {/* Status */}
                <div className="mt-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    Awaiting Auction
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Auction Rules */}
        <div className="cricket-card p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <UsersIcon className="h-8 w-8 mr-3 text-primary-600" />
            Team Formation Rules
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Team Composition Requirements
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  Minimum 11 players, maximum 15 players per team
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  At least 1 wicket keeper is mandatory
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  Balanced mix of batsmen, bowlers, and all-rounders
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  Each team gets 1 icon player automatically
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Auction Process
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  Live bidding by team captains/owners
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  Base price starts at ₹1,000 for all players
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  Bidding increments of ₹500 minimum
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  Teams cannot exceed ₹50,000 budget limit
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tournament Format */}
        <div className="cricket-card p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Tournament Format
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                League Stage
              </h3>
              <p className="text-gray-600 text-sm">
                Round-robin format where each team plays every other team once. 
                Top 4 teams qualify for playoffs.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Playoffs
              </h3>
              <p className="text-gray-600 text-sm">
                Semi-finals and finals to determine the champion. 
                Knockout format with no second chances.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrophyIcon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Prize Distribution
              </h3>
              <p className="text-gray-600 text-sm">
                Winner: ₹25,000, Runner-up: ₹15,000, 
                Best Player: ₹5,000, Best Bowler: ₹3,000
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <div className="cricket-card p-8 cricket-gradient text-white">
            <h2 className="text-2xl font-bold mb-4">
              Want to Be Part of a Team?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Register now to participate in the auction and join one of these amazing teams!
            </p>
            <a
              href="/register"
              className="cricket-button bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3"
            >
              Register for Auction
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamsPage;
