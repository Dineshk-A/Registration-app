import React from 'react';
import { 
  EyeIcon, 
  CheckCircleIcon, 
  XCircleIcon, 
  TrashIcon,
  PhotoIcon 
} from '@heroicons/react/24/outline';

const PlayerList = ({
  players,
  loading,
  filters,
  pagination,
  onFilterChange,
  onPageChange,
  onVerifyPayment,
  onApproveAuction,
  onDeletePlayer,
  onImagePreview
}) => {

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const getPaymentStatusBadge = (player) => {
    const status = player.payment_status;
    
    if (status === 'verified') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          🟢 Verified
        </span>
      );
    } else if (status === 'pending') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          🟡 Pending
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
          🔴 No Screenshot
        </span>
      );
    }
  };

  const getApprovalBadge = (approved) => {
    return approved ? (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
        ✅ Approved
      </span>
    ) : (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
        ⏳ Pending
      </span>
    );
  };

  if (loading) {
    return (
      <div className="cricket-card p-6">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="h-16 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="cricket-card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="cricket-label">Role</label>
            <select
              className="cricket-input"
              value={filters.role}
              onChange={(e) => handleFilterChange('role', e.target.value)}
            >
              <option value="">All Roles</option>
              <option value="Batsman">Batsman</option>
              <option value="Bowler">Bowler</option>
              <option value="All-Rounder">All-Rounder</option>
              <option value="Wicket Keeper">Wicket Keeper</option>
            </select>
          </div>
          
          <div>
            <label className="cricket-label">Payment Status</label>
            <select
              className="cricket-input"
              value={filters.payment_status}
              onChange={(e) => handleFilterChange('payment_status', e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending</option>
              <option value="none">No Screenshot</option>
            </select>
          </div>
          
          <div>
            <label className="cricket-label">Auction Status</label>
            <select
              className="cricket-input"
              value={filters.approved}
              onChange={(e) => handleFilterChange('approved', e.target.value)}
            >
              <option value="">All Players</option>
              <option value="true">Approved</option>
              <option value="false">Not Approved</option>
            </select>
          </div>
        </div>
      </div>

      {/* Players Table */}
      <div className="cricket-card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Players ({pagination.total_count})
          </h3>
        </div>
        
        {players.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No players found matching the current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Player
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Payment Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Auction Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Images
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {players.map((player) => (
                  <tr key={player.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {player.full_name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {player.phone_number}
                        </div>
                        <div className="text-xs text-gray-400">
                          {new Date(player.registration_date).toLocaleDateString()}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {player.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getPaymentStatusBadge(player)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getApprovalBadge(player.approved_for_auction)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        {/* Player Photo */}
                        <button
                          onClick={() => onImagePreview(`/uploads/photos/${player.player_photo}`, `${player.full_name} - Photo`)}
                          className="p-1 text-blue-600 hover:text-blue-800"
                          title="View player photo"
                        >
                          <PhotoIcon className="h-5 w-5" />
                        </button>
                        
                        {/* Payment Screenshot */}
                        {player.payment_screenshot && (
                          <button
                            onClick={() => onImagePreview(`/uploads/payments/${player.payment_screenshot}`, `${player.full_name} - Payment`)}
                            className="p-1 text-green-600 hover:text-green-800"
                            title="View payment screenshot"
                          >
                            <EyeIcon className="h-5 w-5" />
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        {/* Payment Verification Toggle */}
                        <button
                          onClick={() => onVerifyPayment(player.id, !player.payment_verified)}
                          className={`p-1 rounded ${
                            player.payment_verified
                              ? 'text-red-600 hover:text-red-800'
                              : 'text-green-600 hover:text-green-800'
                          }`}
                          title={player.payment_verified ? 'Unverify payment' : 'Verify payment'}
                        >
                          {player.payment_verified ? (
                            <XCircleIcon className="h-5 w-5" />
                          ) : (
                            <CheckCircleIcon className="h-5 w-5" />
                          )}
                        </button>

                        {/* Auction Approval Toggle */}
                        <button
                          onClick={() => onApproveAuction(player.id, !player.approved_for_auction)}
                          disabled={!player.can_be_approved && !player.approved_for_auction}
                          className={`p-1 rounded ${
                            !player.can_be_approved && !player.approved_for_auction
                              ? 'text-gray-400 cursor-not-allowed'
                              : player.approved_for_auction
                              ? 'text-red-600 hover:text-red-800'
                              : 'text-blue-600 hover:text-blue-800'
                          }`}
                          title={
                            !player.can_be_approved && !player.approved_for_auction
                              ? 'Payment must be verified first'
                              : player.approved_for_auction
                              ? 'Remove from auction'
                              : 'Approve for auction'
                          }
                        >
                          {player.approved_for_auction ? '❌' : '✅'}
                        </button>

                        {/* Delete Player */}
                        <button
                          onClick={() => onDeletePlayer(player.id)}
                          className="p-1 text-red-600 hover:text-red-800"
                          title="Delete player"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pagination.total_pages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing {((pagination.current_page - 1) * pagination.per_page) + 1} to{' '}
                {Math.min(pagination.current_page * pagination.per_page, pagination.total_count)} of{' '}
                {pagination.total_count} results
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => onPageChange(pagination.current_page - 1)}
                  disabled={pagination.current_page === 1}
                  className="cricket-button-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                
                <span className="px-4 py-2 text-sm text-gray-700">
                  Page {pagination.current_page} of {pagination.total_pages}
                </span>
                
                <button
                  onClick={() => onPageChange(pagination.current_page + 1)}
                  disabled={pagination.current_page === pagination.total_pages}
                  className="cricket-button-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerList;
