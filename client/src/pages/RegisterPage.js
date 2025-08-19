import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import axios from 'axios';
import { PhotoIcon, CameraIcon } from '@heroicons/react/24/outline';

const RegisterPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [playerPhoto, setPlayerPhoto] = useState(null);
  const [paymentScreenshot, setPaymentScreenshot] = useState(null);
  const [playerPhotoPreview, setPlayerPhotoPreview] = useState(null);
  const [paymentPreview, setPaymentPreview] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file (JPG, PNG)');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    if (type === 'player_photo') {
      setPlayerPhoto(file);
      setPlayerPhotoPreview(URL.createObjectURL(file));
    } else {
      setPaymentScreenshot(file);
      setPaymentPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    if (!playerPhoto) {
      toast.error('Player photo is required');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('full_name', data.full_name);
      formData.append('phone_number', data.phone_number);
      formData.append('role', data.role);
      formData.append('player_photo', playerPhoto);
      
      if (paymentScreenshot) {
        formData.append('payment_screenshot', paymentScreenshot);
      }

      const response = await axios.post('/api/players/register', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        toast.success('Registration successful! Your application is under review.');
        reset();
        setPlayerPhoto(null);
        setPaymentScreenshot(null);
        setPlayerPhotoPreview(null);
        setPaymentPreview(null);
      } else {
        toast.error(response.data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      toast.error(
        error.response?.data?.message || 
        'Registration failed. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Player Registration
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join the cricket auction by registering as a player. Fill out the form below 
            and upload your photo to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Registration Form */}
          <div className="lg:col-span-2">
            <div className="cricket-card p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Registration Details
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="cricket-label">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    className={`cricket-input ${errors.full_name ? 'border-red-500' : ''}`}
                    placeholder="Enter your full name"
                    {...register('full_name', {
                      required: 'Full name is required',
                      minLength: {
                        value: 2,
                        message: 'Name must be at least 2 characters'
                      },
                      maxLength: {
                        value: 100,
                        message: 'Name must not exceed 100 characters'
                      }
                    })}
                  />
                  {errors.full_name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.full_name.message}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label className="cricket-label">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    className={`cricket-input ${errors.phone_number ? 'border-red-500' : ''}`}
                    placeholder="Enter your phone number"
                    {...register('phone_number', {
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[0-9]{10,15}$/,
                        message: 'Please enter a valid phone number (10-15 digits)'
                      }
                    })}
                  />
                  {errors.phone_number && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.phone_number.message}
                    </p>
                  )}
                </div>

                {/* Role */}
                <div>
                  <label className="cricket-label">
                    Playing Role *
                  </label>
                  <select
                    className={`cricket-input ${errors.role ? 'border-red-500' : ''}`}
                    {...register('role', {
                      required: 'Please select your playing role'
                    })}
                  >
                    <option value="">Select your role</option>
                    <option value="Batsman">Batsman</option>
                    <option value="Bowler">Bowler</option>
                    <option value="All-Rounder">All-Rounder</option>
                    <option value="Wicket Keeper">Wicket Keeper</option>
                  </select>
                  {errors.role && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.role.message}
                    </p>
                  )}
                </div>

                {/* Player Photo Upload */}
                <div>
                  <label className="cricket-label">
                    Player Photo * (JPG, PNG - Max 5MB)
                  </label>
                  <div className="mt-2">
                    <div className="flex items-center justify-center w-full">
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        {playerPhotoPreview ? (
                          <img
                            src={playerPhotoPreview}
                            alt="Player preview"
                            className="h-28 w-28 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <PhotoIcon className="w-8 h-8 mb-4 text-gray-500" />
                            <p className="mb-2 text-sm text-gray-500">
                              <span className="font-semibold">Click to upload</span> player photo
                            </p>
                            <p className="text-xs text-gray-500">PNG, JPG (MAX. 5MB)</p>
                          </div>
                        )}
                        <input
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => handleFileChange(e, 'player_photo')}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Payment Screenshot Upload */}
                <div>
                  <label className="cricket-label">
                    Payment Screenshot (Optional - JPG, PNG - Max 5MB)
                  </label>
                  <div className="mt-2">
                    <div className="flex items-center justify-center w-full">
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        {paymentPreview ? (
                          <img
                            src={paymentPreview}
                            alt="Payment preview"
                            className="h-28 w-28 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <CameraIcon className="w-8 h-8 mb-4 text-gray-500" />
                            <p className="mb-2 text-sm text-gray-500">
                              <span className="font-semibold">Click to upload</span> payment screenshot
                            </p>
                            <p className="text-xs text-gray-500">PNG, JPG (MAX. 5MB)</p>
                          </div>
                        )}
                        <input
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => handleFileChange(e, 'payment_screenshot')}
                        />
                      </label>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Upload payment screenshot for faster verification. This is optional but recommended.
                  </p>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full cricket-button-primary ${
                      isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {isSubmitting ? 'Registering...' : 'Register for Auction'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Payment Information */}
          <div className="lg:col-span-1">
            <div className="cricket-card p-6 sticky top-24">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Payment Information
              </h3>
              
              {/* QR Code Placeholder */}
              <div className="bg-gray-100 rounded-lg p-6 text-center mb-4">
                <div className="w-32 h-32 bg-gray-300 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <span className="text-gray-600 text-sm">QR Code</span>
                </div>
                <p className="text-sm text-gray-600">
                  Scan this QR code to make payment
                </p>
              </div>

              {/* Payment Details */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Registration Fee:</span>
                  <span className="font-semibold">₹500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Processing Fee:</span>
                  <span className="font-semibold">₹50</span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span className="font-semibold">Total Amount:</span>
                  <span className="font-bold text-lg">₹550</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">
                  Important Notes:
                </h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Payment screenshot is optional but recommended</li>
                  <li>• Admin verification required for auction approval</li>
                  <li>• Only verified players can participate in auction</li>
                  <li>• Registration fee is non-refundable</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
