import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';
import PlayerList from '../../components/Admin/PlayerList';
import DashboardStats from '../../components/Admin/DashboardStats';
import ImageModal from '../../components/Admin/ImageModal';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [players, setPlayers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    role: '',
    payment_status: '',
    approved: ''
  });
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 1,
    total_count: 0,
    per_page: 10
  });
  const [selectedImage, setSelectedImage] = useState(null);

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'players', name: 'Players', icon: '👥' },
    { id: 'pending', name: 'Pending Verification', icon: '⏳' },
    { id: 'approved', name: 'Approved Players', icon: '✅' }
  ];

  // Fetch dashboard stats
  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/admin/dashboard/stats');
      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('Failed to fetch dashboard statistics');
    }
  };

  // Fetch players
  const fetchPlayers = async (page = 1, currentFilters = filters) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: pagination.per_page.toString(),
        ...currentFilters
      });

      const response = await axios.get(`/api/players?${params}`);
      if (response.data.success) {
        setPlayers(response.data.data.players);
        setPagination(response.data.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching players:', error);
      toast.error('Failed to fetch players');
    } finally {
      setLoading(false);
    }
  };

  // Handle tab change
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    
    // Set filters based on tab
    let newFilters = { role: '', payment_status: '', approved: '' };
    
    if (tabId === 'pending') {
      newFilters.payment_status = 'pending';
    } else if (tabId === 'approved') {
      newFilters.approved = 'true';
    }
    
    setFilters(newFilters);
    
    if (tabId !== 'dashboard') {
      fetchPlayers(1, newFilters);
    }
  };

  // Handle filter change
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchPlayers(1, newFilters);
  };

  // Handle page change
  const handlePageChange = (page) => {
    fetchPlayers(page);
  };

  // Handle player verification
  const handleVerifyPayment = async (playerId, verified) => {
    try {
      const response = await axios.patch(`/api/admin/players/${playerId}/verify-payment`, {
        payment_verified: verified
      });

      if (response.data.success) {
        toast.success(`Payment ${verified ? 'verified' : 'unverified'} successfully`);
        fetchPlayers(pagination.current_page);
        fetchStats(); // Refresh stats
      }
    } catch (error) {
      console.error('Error verifying payment:', error);
      toast.error('Failed to update payment verification');
    }
  };

  // Handle auction approval
  const handleApproveAuction = async (playerId, approved) => {
    try {
      const response = await axios.patch(`/api/admin/players/${playerId}/approve-auction`, {
        approved_for_auction: approved
      });

      if (response.data.success) {
        toast.success(`Player ${approved ? 'approved for' : 'removed from'} auction successfully`);
        fetchPlayers(pagination.current_page);
        fetchStats(); // Refresh stats
      }
    } catch (error) {
      console.error('Error approving auction:', error);
      toast.error(error.response?.data?.message || 'Failed to update auction approval');
    }
  };

  // Handle player deletion
  const handleDeletePlayer = async (playerId) => {
    if (!window.confirm('Are you sure you want to delete this player? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await axios.delete(`/api/admin/players/${playerId}`);

      if (response.data.success) {
        toast.success('Player deleted successfully');
        fetchPlayers(pagination.current_page);
        fetchStats(); // Refresh stats
      }
    } catch (error) {
      console.error('Error deleting player:', error);
      toast.error('Failed to delete player');
    }
  };

  // Handle image preview
  const handleImagePreview = (imageUrl, title) => {
    setSelectedImage({ url: imageUrl, title });
  };

  // Initial load
  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    if (activeTab !== 'dashboard') {
      fetchPlayers();
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Manage player registrations, verify payments, and approve players for auction
          </p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'dashboard' && (
            <DashboardStats stats={stats} loading={!stats} />
          )}

          {activeTab !== 'dashboard' && (
            <PlayerList
              players={players}
              loading={loading}
              filters={filters}
              pagination={pagination}
              onFilterChange={handleFilterChange}
              onPageChange={handlePageChange}
              onVerifyPayment={handleVerifyPayment}
              onApproveAuction={handleApproveAuction}
              onDeletePlayer={handleDeletePlayer}
              onImagePreview={handleImagePreview}
            />
          )}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          imageUrl={selectedImage.url}
          title={selectedImage.title}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
