import React, { useState, useEffect } from 'react';
import { User } from 'lucide-react';
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/user`, {
        headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => {
        let data = res.data;
        if (Array.isArray(data)) {
          const tokenPayload = token ? JSON.parse(atob(token.split('.')[1])) : null;
          const userEmail = tokenPayload && tokenPayload.email ? tokenPayload.email : null;
          // Print all emails for debugging
          console.log("Decoded email from token:", userEmail);
          console.log("Emails in user array:", data.map(u => u.email));
          // Try to match by email, fallback to first user if not found
          const found = userEmail ? data.find(u => (u.email || '').trim().toLowerCase() === (userEmail || '').trim().toLowerCase()) : null;
          data = found || data[0] || null;
        }
        setUser(data);
        setLoading(false);
    })
    .catch((err) => {
        setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-16 h-16 border-4 border-b-blue-500 border-t-blue-200 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-gray-500 text-lg">No user data found.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-2xl rounded-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mr-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <h2 className="text-3xl font-bold text-white">My Profile</h2>
        </div>
        <div className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
              <label className="block text-sm font-medium text-gray-600 mb-2">Email</label>
              <div className="text-lg font-semibold text-gray-800 bg-white p-2 rounded border border-gray-200">
                {user.email}
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
              <label className="block text-sm font-medium text-gray-600 mb-2">Role</label>
              <div className="text-lg font-semibold text-gray-800 bg-white p-2 rounded border border-gray-200">
                {user.role}
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
              <label className="block text-sm font-medium text-gray-600 mb-2">First Name</label>
              <div className="text-lg font-semibold text-gray-800 bg-white p-2 rounded border border-gray-200">
                {user.firstName}
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
              <label className="block text-sm font-medium text-gray-600 mb-2">Last Name</label>
              <div className="text-lg font-semibold text-gray-800 bg-white p-2 rounded border border-gray-200">
                {user.lastName}
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
              <label className="block text-sm font-medium text-gray-600 mb-2">Address</label>
              <div className="text-lg font-semibold text-gray-800 bg-white p-2 rounded border border-gray-200">
                {user.address}
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
              <label className="block text-sm font-medium text-gray-600 mb-2">Phone Number</label>
              <div className="text-lg font-semibold text-gray-800 bg-white p-2 rounded border border-gray-200">
                {user.phone}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}