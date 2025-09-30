import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, MapPin, Car, DollarSign, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function AdminBookings() {
    const [bookings, setBookings] = useState([]);
    const [vehicles, setVehicles] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        fetchBookings();
        fetchVehicles();
    }, []);

    const fetchBookings = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:3002/api/bookings', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBookings(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching bookings:', error);
            setError('Failed to load bookings');
            setLoading(false);
        }
    };

    const fetchVehicles = async () => {
        try {
            const response = await axios.get('http://localhost:3002/api/products');
            const vehicleMap = {};
            response.data.forEach(vehicle => {
                vehicleMap[vehicle.id] = vehicle;
            });
            setVehicles(vehicleMap);
        } catch (error) {
            console.error('Error fetching vehicles:', error);
        }
    };

    const handleStatusChange = async (bookingId, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(
                `http://localhost:3002/api/bookings/${bookingId}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchBookings(); // Refresh bookings after update
        } catch (error) {
            console.error('Error updating booking status:', error);
            setError('Failed to update booking status');
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'confirmed':
                return 'bg-green-100 text-green-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            case 'completed':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const filteredBookings = statusFilter === 'all' 
        ? bookings 
        : bookings.filter(booking => booking.status === statusFilter);

    if (loading) return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
    );

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Booking Management</h1>
                <div className="flex items-center space-x-4">
                    <label className="text-sm font-medium text-gray-700">Filter by Status:</label>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    >
                        <option value="all">All Bookings</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
            </div>

            {error && (
                <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                </div>
            )}

            <div className="grid gap-6">
                {filteredBookings.map(booking => {
                    const vehicle = vehicles[booking.vehicleId] || {};
                    return (
                        <div key={booking.id} className="bg-white rounded-lg shadow-md p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {/* Vehicle Information */}
                                <div className="space-y-2">
                                    <div className="flex items-center text-gray-600">
                                        <Car className="w-5 h-5 mr-2" />
                                        <span className="font-medium">Vehicle:</span>
                                    </div>
                                    <p className="text-lg font-semibold">{vehicle.name || 'Loading...'}</p>
                                    <img 
                                        src={vehicle.image} 
                                        alt={vehicle.name} 
                                        className="w-full h-32 object-cover rounded-md"
                                    />
                                </div>

                                {/* Booking Details */}
                                <div className="space-y-2">
                                    <div className="flex items-center text-gray-600">
                                        <Calendar className="w-5 h-5 mr-2" />
                                        <span className="font-medium">Dates:</span>
                                    </div>
                                    <p>From: {formatDate(booking.startDate)}</p>
                                    <p>To: {formatDate(booking.endDate)}</p>
                                    <p className="flex items-center mt-2">
                                        <DollarSign className="w-5 h-5 mr-1" />
                                        <span className="font-bold text-lg">${booking.totalPrice}</span>
                                    </p>
                                </div>

                                {/* Location Information */}
                                <div className="space-y-2">
                                    <div className="flex items-center text-gray-600">
                                        <MapPin className="w-5 h-5 mr-2" />
                                        <span className="font-medium">Locations:</span>
                                    </div>
                                    <p>Pickup: {booking.pickupLocation}</p>
                                    <p>Dropoff: {booking.dropoffLocation}</p>
                                    <p className="mt-2">
                                        {booking.driverRequired ? '✓ Driver Required' : '✗ No Driver'}
                                    </p>
                                </div>

                                {/* Status and Actions */}
                                <div className="space-y-4">
                                    <div>
                                        <span className="font-medium text-gray-600">Status:</span>
                                        <span className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                        </span>
                                    </div>
                                    
                                    {booking.status === 'pending' && (
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleStatusChange(booking.id, 'confirmed')}
                                                className="flex items-center px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                                            >
                                                <CheckCircle className="w-4 h-4 mr-1" />
                                                Confirm
                                            </button>
                                            <button
                                                onClick={() => handleStatusChange(booking.id, 'cancelled')}
                                                className="flex items-center px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                                            >
                                                <XCircle className="w-4 h-4 mr-1" />
                                                Cancel
                                            </button>
                                        </div>
                                    )}
                                    
                                    {booking.status === 'confirmed' && (
                                        <button
                                            onClick={() => handleStatusChange(booking.id, 'completed')}
                                            className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                                        >
                                            <CheckCircle className="w-4 h-4 mr-1" />
                                            Mark as Completed
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}

                {filteredBookings.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-lg shadow">
                        <p className="text-gray-500 text-lg">No bookings found</p>
                    </div>
                )}
            </div>
        </div>
    );
} 