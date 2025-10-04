import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllData, clearAllData } from "../utils/Storage";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(getAllData());
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Simple auth guard
    const current = JSON.parse(localStorage.getItem("currentUser"));
    if (!current || current.role !== "admin") {
      navigate("/admin-login");
    }
  }, [navigate]);

  const handleRefresh = async () => {
    setIsLoading(true);
    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 500));
    setData(getAllData());
    setIsLoading(false);
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear ALL data? This action cannot be undone.")) {
      clearAllData();
      handleRefresh();
    }
  };

  const StatCard = ({ title, count, icon, color, bgColor }) => (
    <div className={`${bgColor} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{count}</p>
        </div>
        <div className={`${color} p-3 rounded-full`}>
          {icon}
        </div>
      </div>
    </div>
  );

  const DataSection = ({ title, data, emptyMessage, renderItem }) => (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        {title}
        <span className="ml-2 bg-gray-100 text-gray-600 text-sm px-2 py-1 rounded-full">
          {data.length}
        </span>
      </h3>
      {data.length === 0 ? (
        <p className="text-gray-500 text-center py-8">{emptyMessage}</p>
      ) : (
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {data.map(renderItem)}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Monitor and manage the entire FarmTrace ecosystem</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
          >
            <svg className={`w-5 h-5 mr-2 ${isLoading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            {isLoading ? 'Refreshing...' : 'Refresh Data'}
          </button>
          <button
            onClick={handleClear}
            className="flex items-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-sm hover:shadow-md"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear All Data
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Farmers"
            count={data.farmers.length}
            icon={
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            }
            color="text-green-600"
            bgColor="bg-green-50"
          />
          <StatCard
            title="Total Distributors"
            count={data.distributors.length}
            icon={
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            }
            color="text-blue-600"
            bgColor="bg-blue-50"
          />
          <StatCard
            title="Total Retailers"
            count={data.retailers.length}
            icon={
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            }
            color="text-purple-600"
            bgColor="bg-purple-50"
          />
          <StatCard
            title="Total Batches"
            count={data.distributorBatches.length}
            icon={
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            }
            color="text-orange-600"
            bgColor="bg-orange-50"
          />
        </div>

        {/* Data Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <DataSection
            title="Farmers"
            data={data.farmers}
            emptyMessage="No farmers registered yet"
            renderItem={(farmer) => (
              <div key={farmer.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{farmer.farmName}</h4>
                    <p className="text-sm text-gray-600">{farmer.ownerName}</p>
                  </div>
                  <span className="text-sm text-gray-500">{farmer.mobileNumber}</span>
                </div>
              </div>
            )}
          />

          <DataSection
            title="Distributors"
            data={data.distributors}
            emptyMessage="No distributors registered yet"
            renderItem={(distributor) => (
              <div key={distributor.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{distributor.distributorName}</h4>
                  </div>
                  <span className="text-sm text-gray-500">{distributor.mobileNumber}</span>
                </div>
              </div>
            )}
          />

          <DataSection
            title="Retailers"
            data={data.retailers}
            emptyMessage="No retailers registered yet"
            renderItem={(retailer) => (
              <div key={retailer.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{retailer.retailerName}</h4>
                  </div>
                  <span className="text-sm text-gray-500">{retailer.mobileNumber}</span>
                </div>
              </div>
            )}
          />

          <DataSection
            title="Distributor Batches"
            data={data.distributorBatches}
            emptyMessage="No batches created yet"
            renderItem={(batch) => (
              <div key={batch.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{batch.batchName}</h4>
                    <p className="text-sm text-gray-600">{batch.quantity} units @ ₹{batch.price}</p>
                  </div>
                  <span className="text-sm text-gray-500">{batch.farmerName}</span>
                </div>
              </div>
            )}
          />
        </div>

        {/* Retailer Entries - Full Width */}
        <div className="mt-8">
          <DataSection
            title="Retailer Entries"
            data={data.retailerEntries}
            emptyMessage="No retailer entries yet"
            renderItem={(entry, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{entry.retailerName}</h4>
                    <p className="text-sm text-gray-600">Purchased {entry.quantity} units on {entry.purchaseDate}</p>
                  </div>
                  <span className="text-sm text-gray-500">from {entry.distributorName}</span>
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}
