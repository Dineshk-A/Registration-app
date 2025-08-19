import React from 'react';
import { Link } from 'react-router-dom';
import { 
  UserPlusIcon, 
  TrophyIcon, 
  UsersIcon, 
  DocumentTextIcon 
} from '@heroicons/react/24/outline';

const HomePage = () => {
  const features = [
    {
      icon: UserPlusIcon,
      title: 'Easy Registration',
      description: 'Simple player registration with photo upload and payment verification'
    },
    {
      icon: TrophyIcon,
      title: 'Competitive Auction',
      description: 'Fair and transparent auction process for all verified players'
    },
    {
      icon: UsersIcon,
      title: 'Team Formation',
      description: 'Balanced team formation based on player roles and skills'
    },
    {
      icon: DocumentTextIcon,
      title: 'Clear Rules',
      description: 'Comprehensive rules and regulations for fair play'
    }
  ];

  const stats = [
    { label: 'Registered Players', value: '500+' },
    { label: 'Teams Formed', value: '12' },
    { label: 'Matches Played', value: '150+' },
    { label: 'Prize Money', value: '₹50,000' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="cricket-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Cricket Auction Portal
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Join the ultimate cricket auction experience. Register as a player, 
              get verified, and compete with the best talents in the game.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="cricket-button bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4"
              >
                Register Now
              </Link>
              <Link
                to="/players"
                className="cricket-button border-2 border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
              >
                View Players
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the most organized and fair cricket auction system 
              with advanced features and transparent processes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="cricket-card p-6 text-center">
                <div className="w-16 h-16 cricket-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to join the cricket auction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Register
              </h3>
              <p className="text-gray-600">
                Fill out the registration form with your details, upload your photo, 
                and optionally submit payment screenshot.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Get Verified
              </h3>
              <p className="text-gray-600">
                Admin will verify your payment and approve you for the auction. 
                You'll be notified once approved.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Join Auction
              </h3>
              <p className="text-gray-600">
                Participate in the auction and get selected by team captains 
                based on your role and skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 cricket-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Join the Action?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Don't miss out on the opportunity to showcase your cricket skills 
            and be part of an exciting tournament.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="cricket-button bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4"
            >
              Register as Player
            </Link>
            <Link
              to="/rules"
              className="cricket-button border-2 border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
            >
              Read Rules
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
              <p className="text-gray-300 mb-6">
                Have questions about the auction process or need help with registration? 
                We're here to help!
              </p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="text-primary-400 mr-3">📧</span>
                  <span>info@cricketauction.com</span>
                </div>
                <div className="flex items-center">
                  <span className="text-primary-400 mr-3">📞</span>
                  <span>+1 (234) 567-890</span>
                </div>
                <div className="flex items-center">
                  <span className="text-primary-400 mr-3">📍</span>
                  <span>123 Cricket Street, Sports City, SC 12345</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-4">Quick Links</h3>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/register" className="text-gray-300 hover:text-white transition-colors">
                  Player Registration
                </Link>
                <Link to="/players" className="text-gray-300 hover:text-white transition-colors">
                  Player Pool
                </Link>
                <Link to="/rules" className="text-gray-300 hover:text-white transition-colors">
                  Rules & Regulations
                </Link>
                <Link to="/icon-players" className="text-gray-300 hover:text-white transition-colors">
                  Icon Players
                </Link>
                <Link to="/teams" className="text-gray-300 hover:text-white transition-colors">
                  Teams
                </Link>
                <Link to="/admin/login" className="text-gray-300 hover:text-white transition-colors">
                  Admin Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
