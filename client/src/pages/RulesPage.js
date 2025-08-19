import React from 'react';
import { 
  DocumentTextIcon, 
  CurrencyDollarIcon, 
  UserGroupIcon, 
  TrophyIcon 
} from '@heroicons/react/24/outline';

const RulesPage = () => {
  const sections = [
    {
      icon: DocumentTextIcon,
      title: 'Registration Rules',
      content: [
        'All players must be 18 years or older to participate',
        'Each player can register only once with a unique phone number',
        'Player photo upload is mandatory for registration',
        'Payment screenshot is optional but recommended for faster verification',
        'Registration fee is ₹550 (₹500 + ₹50 processing fee)',
        'Registration fee is non-refundable once paid',
        'False information will lead to immediate disqualification'
      ]
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Payment & Verification',
      content: [
        'Payment can be made via UPI using the provided QR code',
        'Payment screenshot upload helps in faster verification',
        'Admin verification is required for auction participation',
        'Only verified players will be approved for auction',
        'Payment verification typically takes 24-48 hours',
        'Players will be notified via email/SMS once verified',
        'Disputes regarding payment should be raised within 7 days'
      ]
    },
    {
      icon: UserGroupIcon,
      title: 'Auction Process',
      content: [
        'Only admin-approved players can participate in auction',
        'Players are categorized by roles: Batsman, Bowler, All-Rounder, Wicket Keeper',
        'Team captains will bid for players during live auction',
        'Base price for all players starts at ₹1,000',
        'Maximum team budget is ₹50,000 per team',
        'Each team must have minimum 11 and maximum 15 players',
        'Team composition must include at least 1 wicket keeper',
        'Auction decisions are final and cannot be challenged'
      ]
    },
    {
      icon: TrophyIcon,
      title: 'Tournament Rules',
      content: [
        'Tournament format will be announced after team formation',
        'All matches will follow standard cricket rules',
        'Each team must field minimum 11 players per match',
        'Substitute players allowed only in case of injury',
        'Umpire decisions are final and binding',
        'Fair play and sportsmanship are mandatory',
        'Any form of misconduct will lead to penalties',
        'Prize distribution will be based on tournament performance'
      ]
    }
  ];

  const importantNotes = [
    'Registration deadline: December 31, 2024',
    'Auction date: January 15, 2025',
    'Tournament starts: February 1, 2025',
    'All participants must carry valid ID proof',
    'Medical fitness certificate may be required',
    'Organizers reserve the right to modify rules if necessary'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Rules & Regulations
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Please read all rules carefully before registering. By participating, 
            you agree to abide by these terms and conditions.
          </p>
        </div>

        {/* Rules Sections */}
        <div className="space-y-8 mb-12">
          {sections.map((section, index) => (
            <div key={index} className="cricket-card p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 cricket-gradient rounded-lg flex items-center justify-center mr-4">
                  <section.icon className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {section.title}
                </h2>
              </div>
              
              <ul className="space-y-3">
                {section.content.map((rule, ruleIndex) => (
                  <li key={ruleIndex} className="flex items-start">
                    <span className="text-primary-600 mr-3 mt-1">•</span>
                    <span className="text-gray-700">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Important Notes */}
        <div className="cricket-card p-8 bg-yellow-50 border-l-4 border-yellow-400">
          <h2 className="text-2xl font-bold text-yellow-800 mb-6 flex items-center">
            <span className="mr-3">⚠️</span>
            Important Notes
          </h2>
          <ul className="space-y-3">
            {importantNotes.map((note, index) => (
              <li key={index} className="flex items-start">
                <span className="text-yellow-600 mr-3 mt-1">•</span>
                <span className="text-yellow-800 font-medium">{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div className="mt-12 cricket-card p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Questions About Rules?
          </h2>
          <p className="text-gray-600 mb-6">
            If you have any questions or need clarification about the rules, 
            please don't hesitate to contact us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:info@cricketauction.com"
              className="cricket-button-primary"
            >
              Email Us
            </a>
            <a
              href="tel:+1234567890"
              className="cricket-button-secondary"
            >
              Call Us
            </a>
          </div>
        </div>

        {/* Agreement */}
        <div className="mt-8 cricket-card p-6 bg-primary-50 border border-primary-200">
          <div className="flex items-start">
            <input
              type="checkbox"
              id="agreement"
              className="mt-1 mr-3 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="agreement" className="text-sm text-primary-800">
              <strong>By registering, I acknowledge that I have read, understood, and agree to abide by all the rules and regulations mentioned above.</strong>
            </label>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="/register"
            className="cricket-button-primary text-lg px-8 py-4"
          >
            I Agree - Register Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default RulesPage;
