import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { Calendar, Clock, MapPin, Car } from 'lucide-react';

export default function Booking() {
    const navigate = useNavigate();
    const { vehicleId } = useParams();
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        vehicleId: vehicleId ? parseInt(vehicleId) : '',
        startDate: '',
        endDate: '',
        pickupLocation: '',
        dropoffLocation: '',
        driverRequired: false,
        specialRequests: ''
    });

    useEffect(() => {
        // Fetch available vehicles
        const fetchVehicles = async () => {
            try {
                const response = await axios.get('http://localhost:3002/api/products');
                setVehicles(response.data);
                
                // If vehicleId is provided and exists in the fetched vehicles, pre-select it
                if (vehicleId) {
                    const vehicle = response.data.find(v => v.id === parseInt(vehicleId));
                    if (!vehicle) {
                        setError('Selected vehicle not found.');
                        navigate('/vehicles');
                    }
                }
            } catch (error) {
                console.error('Error fetching vehicles:', error);
                setError('Failed to load vehicles. Please try again later.');
            }
        };

        fetchVehicles();
    }, [vehicleId, navigate]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : 
                    name === 'vehicleId' ? parseInt(value) : value
        }));
    };

    const calculateTotalPrice = () => {
        const vehicle = vehicles.find(v => v.id === formData.vehicleId);
        if (!vehicle || !formData.startDate || !formData.endDate) return 0;

        const start = new Date(formData.startDate);
        const end = new Date(formData.endDate);
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) || 1; // Ensure minimum 1 day
        
        let total = vehicle.price * days;
        if (formData.driverRequired) {
            total += 1000 * days; // Driver cost per day
        }
        return total;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }

            const bookingData = {
                ...formData,
                totalPrice: calculateTotalPrice()
            };

            const response = await axios.post('http://localhost:3002/api/bookings', bookingData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setSuccess('Booking created successfully! We will contact you shortly.');
            // Clear form after successful submission
            setFormData({
                vehicleId: '',
                startDate: '',
                endDate: '',
                pickupLocation: '',
                dropoffLocation: '',
                driverRequired: false,
                specialRequests: ''
            });

            // Navigate to user profile or booking confirmation page after 2 seconds
            setTimeout(() => {
                navigate('/userPage');
            }, 2000);

        } catch (error) {
            console.error('Error creating booking:', error);
            setError(error.response?.data?.message || 'Failed to create booking. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Calculate total price for display
    const totalPrice = calculateTotalPrice();

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Book a Vehicle</h1>
                    <p className="mt-2 text-lg text-gray-600">Fill out the form below to rent your desired vehicle</p>
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-8">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Select Vehicle
                            </label>
                            <div className="mt-1 relative">
                                <Car className="absolute left-3 top-3 text-gray-400" size={20} />
                                <select
                                    name="vehicleId"
                                    value={formData.vehicleId}
                                    onChange={handleChange}
                                    required
                                    className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                >
                                    <option value="">Choose a vehicle</option>
                                    {vehicles.map(vehicle => (
                                        <option key={vehicle.id} value={vehicle.id}>
                                            {vehicle.name} - ${vehicle.price}/day
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Start Date
                            </label>
                            <div className="mt-1 relative">
                                <Calendar className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="date"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                    className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                End Date
                            </label>
                            <div className="mt-1 relative">
                                <Calendar className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="date"
                                    name="endDate"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                    required
                                    min={formData.startDate || new Date().toISOString().split('T')[0]}
                                    className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Pickup Location
                            </label>
                            <div className="mt-1 relative">
                                <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    name="pickupLocation"
                                    value={formData.pickupLocation}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter pickup location"
                                    className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Drop-off Location
                            </label>
                            <div className="mt-1 relative">
                                <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    name="dropoffLocation"
                                    value={formData.dropoffLocation}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter drop-off location"
                                    className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    name="driverRequired"
                                    checked={formData.driverRequired}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <label className="ml-2 block text-sm text-gray-700">
                                    Driver Required (+LKR 1000/day)
                                </label>
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">
                                Special Requests (Optional)
                            </label>
                            <div className="mt-1">
                                <textarea
                                    name="specialRequests"
                                    value={formData.specialRequests}
                                    onChange={handleChange}
                                    rows={3}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    placeholder="Any special requirements or requests..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Total Price Display */}
                    {totalPrice > 0 && (
                        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                            <div className="flex items-center justify-between">
                                <span className="text-lg font-medium text-gray-700">Total Price:</span>
                                <span className="text-2xl font-bold text-blue-600">LKR {totalPrice.toFixed(2)}</span>
                            </div>
                            {formData.driverRequired && (
                                <p className="text-sm text-gray-500 mt-1">
                                    (Includes driver fee of LKR 1000/day)
                                </p>
                            )}
                        </div>
                    )}

                    <div className="mt-6">
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {loading ? 'Processing...' : 'Confirm Booking'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
