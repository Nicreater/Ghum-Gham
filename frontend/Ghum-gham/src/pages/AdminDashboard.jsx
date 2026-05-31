import React, { useState, useEffect } from 'react';
import { Users, Map, Settings, CheckCircle, XCircle } from 'lucide-react';
import useStore from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const mockChartData = [
  { name: 'Jan', users: 400, locations: 240 },
  { name: 'Feb', users: 600, locations: 350 },
  { name: 'Mar', users: 800, locations: 400 },
  { name: 'Apr', users: 1200, locations: 600 },
  { name: 'May', users: 1500, locations: 800 },
];

const mockPieData = [
  { name: 'Nature', value: 400 },
  { name: 'Culture', value: 300 },
  { name: 'Hidden Gem', value: 300 },
  { name: 'Adventure', value: 200 },
];
const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [locations, setLocations] = useState([]);
  const [users, setUsers] = useState([]);
  const { user, darkMode } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:5000/api/admin/analytics').then(res => res.json()),
      fetch('http://localhost:5000/api/locations').then(res => res.json()),
      fetch('http://localhost:5000/api/admin/users').then(res => res.json())
    ]).then(([analyticsData, locationsData, usersData]) => {
      setAnalytics(analyticsData);
      setLocations(locationsData);
      setUsers(usersData);
    });
  }, [user, navigate]);

  const handleApprove = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/locations/${id}/approve`, { method: 'PUT' });
      setLocations(locations.map(loc => loc.id === id ? { ...loc, status: 'approved' } : loc));
    } catch (err) {
      console.error("Error approving", err);
    }
  };

  return (
    <div className={`min-h-screen py-10 ${darkMode ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-2">
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'analytics' ? 'bg-primary-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-800'}`}
            >
              <BarChartIcon size={20} /> Analytics
            </button>
            <button 
              onClick={() => setActiveTab('locations')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'locations' ? 'bg-primary-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-800'}`}
            >
              <Map size={20} /> Manage Places
            </button>
            <button 
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'users' ? 'bg-primary-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-800'}`}
            >
              <Users size={20} /> Manage Users
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 glass-panel p-6 rounded-2xl">
            {activeTab === 'analytics' && analytics && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold border-b border-gray-200 dark:border-gray-700 pb-4">Platform Analytics</h2>
                
                {/* Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-900/50">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{analytics.activeUsers}</div>
                    <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Active Users</div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-xl border border-green-100 dark:border-green-900/50">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">{analytics.totalLocations}</div>
                    <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Total Locations</div>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-xl border border-yellow-100 dark:border-yellow-900/50">
                    <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{analytics.pendingApprovals}</div>
                    <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Pending Approvals</div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                  <div className="bg-white dark:bg-dark-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold mb-6">Growth Over Time</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={mockChartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
                          <XAxis dataKey="name" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
                          <YAxis stroke={darkMode ? '#9ca3af' : '#6b7280'} />
                          <RechartsTooltip contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#fff', border: 'none', borderRadius: '8px' }} />
                          <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} activeDot={{ r: 8 }} />
                          <Line type="monotone" dataKey="locations" stroke="#10b981" strokeWidth={3} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-dark-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold mb-6">Locations by Category</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={mockPieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                            {mockPieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <RechartsTooltip contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#fff', border: 'none', borderRadius: '8px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="flex justify-center gap-4 mt-4">
                        {mockPieData.map((entry, index) => (
                          <div key={entry.name} className="flex items-center gap-1 text-xs">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                            {entry.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Other tabs remain largely the same, kept simple for brevity in the replacement */}
            {activeTab === 'locations' && (
              <div>
                <h2 className="text-2xl font-bold border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">Manage Locations</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="py-3 px-4">Name</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {locations.map(loc => (
                        <tr key={loc.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-dark-800">
                          <td className="py-3 px-4 font-medium">{loc.name}</td>
                          <td className="py-3 px-4">{loc.category}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 text-xs rounded-full ${loc.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                              {loc.status || 'pending'}
                            </span>
                          </td>
                          <td className="py-3 px-4 flex gap-2">
                            {loc.status !== 'approved' && (
                              <button onClick={() => handleApprove(loc.id)} className="text-green-500 hover:text-green-600"><CheckCircle size={20} /></button>
                            )}
                            <button 
                              onClick={() => {
                                if(window.confirm('Are you sure you want to delete this location?')) {
                                  setLocations(locations.filter(l => l.id !== loc.id));
                                }
                              }} 
                              className="text-red-500 hover:text-red-600"
                            >
                              <XCircle size={20} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div>
                <h2 className="text-2xl font-bold border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">Manage Users</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="py-3 px-4">Email</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(u => (
                        <tr key={u.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-dark-800">
                          <td className="py-3 px-4">{u.email}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 text-xs rounded-full ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                              {u.role}
                            </span>
                          </td>
                          <td className="py-3 px-4 flex gap-2">
                            <button className="text-sm text-blue-500 font-medium hover:underline">Edit Role</button>
                            <button 
                              onClick={() => {
                                if(window.confirm('Are you sure you want to ban this user?')) {
                                  setUsers(users.filter(user => user.id !== u.id));
                                }
                              }}
                              className="text-sm text-red-500 font-medium hover:underline ml-2"
                            >
                              Ban User
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Quick inline icon component to avoid missing import
const BarChartIcon = ({size}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
);
