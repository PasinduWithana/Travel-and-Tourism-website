import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Car, Plus, Edit2, Trash2, AlertCircle, CheckCircle, Wrench } from 'lucide-react';

export default function VehicleManagement() {
    const [vehicles, setVehicles] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        fetchVehicles();
        fetchStats();
    }, []);

    const fetchVehicles = async () => {
        try {
            const token = localStorage.getItem('token');
            let url = 'http://localhost:3002/api/vehicles';
            
            // Add filters if selected
            const params = new URLSearchParams();
            if (filterCategory !== 'all') params.append('category', filterCategory);
            if (filterStatus !== 'all') params.append('status', filterStatus);
            if (params.toString()) url += `?${params.toString()}`;

            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setVehicles(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching vehicles:', error);
            setError('Failed to load vehicles');
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:3002/api/vehicles/stats', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStats(response.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const handleStatusChange = async (vehicleId, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(
                `http://localhost:3002/api/vehicles/${vehicleId}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchVehicles();
            fetchStats();
        } catch (error) {
            console.error('Error updating vehicle status:', error);
            setError('Failed to update vehicle status');
        }
    };

    const handleDelete = async (vehicleId) => {
        if (!window.confirm('Are you sure you want to delete this vehicle?')) return;

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:3002/api/vehicles/${vehicleId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchVehicles();
            fetchStats();
        } catch (error) {
            console.error('Error deleting vehicle:', error);
            setError('Failed to delete vehicle');
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Available':
                return 'bg-green-100 text-green-800';
            case 'Booked':
                return 'bg-blue-100 text-blue-800';
            case 'Maintenance':
                return 'bg-orange-100 text-orange-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
    );

    return (
        <div className="p-6">
            {/* Stats Section */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg shadow p-4">
                        <div className="flex items-center">
                            <Car className="h-8 w-8 text-blue-500" />
                            <div className="ml-4">
                                <p className="text-sm text-gray-500">Total Vehicles</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.totalVehicles}</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <div className="flex items-center">
                            <CheckCircle className="h-8 w-8 text-green-500" />
                            <div className="ml-4">
                                <p className="text-sm text-gray-500">Available</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.availableVehicles}</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <div className="flex items-center">
                            <AlertCircle className="h-8 w-8 text-blue-500" />
                            <div className="ml-4">
                                <p className="text-sm text-gray-500">Booked</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.bookedVehicles}</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <div className="flex items-center">
                            <Wrench className="h-8 w-8 text-orange-500" />
                            <div className="ml-4">
                                <p className="text-sm text-gray-500">In Maintenance</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.maintenanceVehicles}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Filters and Add Vehicle Button */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex flex-wrap items-center gap-4">
                    <select
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    >
                        <option value="all">All Categories</option>
                        <option value="Car">Cars</option>
                        <option value="Van">Vans</option>
                        <option value="Bus">Buses</option>
                        <option value="Bike">Bikes</option>
                        <option value="Three Wheeler">Three Wheelers</option>
                    </select>

                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    >
                        <option value="all">All Status</option>
                        <option value="Available">Available</option>
                        <option value="Booked">Booked</option>
                        <option value="Maintenance">Maintenance</option>
                    </select>

                    <button
                        onClick={fetchVehicles}
                        className="px-4 py-2 text-sm text-blue-600 hover:text-blue-700"
                    >
                        Apply Filters
                    </button>
                </div>

                <button
                    onClick={() => {/* Add navigation to add vehicle form */}}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add Vehicle
                </button>
            </div>

            {error && (
                <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                </div>
            )}

            {/* Vehicles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles.map(vehicle => (
                    <div key={vehicle.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <img
                            src={vehicle.image}
                            alt={vehicle.name}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-semibold text-gray-900">{vehicle.name}</h3>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(vehicle.status)}`}>
                                    {vehicle.status}
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{vehicle.category}</p>
                            <p className="text-lg font-bold text-blue-600 mb-4">LKR {vehicle.price}/day</p>
                            
                            <div className="border-t pt-4">
                                <div className="flex justify-between items-center">
                                    <div className="space-x-2">
                                        <button
                                            onClick={() => {/* Add navigation to edit form */}}
                                            className="p-2 text-gray-600 hover:text-blue-600"
                                        >
                                            <Edit2 className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(vehicle.id)}
                                            className="p-2 text-gray-600 hover:text-red-600"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                    
                                    <select
                                        value={vehicle.status}
                                        onChange={(e) => handleStatusChange(vehicle.id, e.target.value)}
                                        className="rounded-md border-gray-300 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    >
                                        <option value="Available">Available</option>
                                        <option value="Booked">Booked</option>
                                        <option value="Maintenance">Maintenance</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {vehicles.length === 0 && (
                <div className="text-center py-12 bg-white rounded-lg shadow">
                    <Car className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No vehicles found</h3>
                    <p className="mt-1 text-sm text-gray-500">Add a new vehicle or adjust your filters.</p>
                </div>
            )}
        </div>
    );
} 