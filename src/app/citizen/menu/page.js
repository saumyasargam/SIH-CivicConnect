'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Camera,
  Users,
  FileText,
  User,
  LogOut,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';

export default function CitizenMenu() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('menu');

  const menuOptions = [
    {
      id: 'report',
      title: 'Add/Report Issue',
      description: 'Report a new civic issue with photos and location',
      icon: Camera,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      path: '/citizen'
    },
    {
      id: 'community',
      title: 'Community',
      description: 'View and interact with community reports',
      icon: Users,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      path: '/citizen/community'
    },
    {
      id: 'past-reports',
      title: 'Past Reported Issues',
      description: 'Track your submitted reports and their status',
      icon: FileText,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      path: '/citizen/past-reports'
    }
  ];

  const handleLogout = () => {
    // Clear any stored auth data
    router.push('/');
  };

  const handleMenuClick = (path) => {
    router.push(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-md lg:max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
            <h1 className="text-lg lg:text-xl font-semibold text-gray-900">CivicConnect</h1>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="max-w-md lg:max-w-6xl mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:p-8 mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 lg:h-10 lg:w-10 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Welcome back!</h2>
              <p className="text-gray-600 lg:text-lg">Ready to make your community better?</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-6 mb-6">
          <div className="bg-white rounded-lg p-4 lg:p-6 text-center shadow-sm border border-gray-200">
            <div className="w-8 h-8 lg:w-12 lg:h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <FileText className="h-4 w-4 lg:h-6 lg:w-6 text-blue-600" />
            </div>
            <div className="text-lg lg:text-2xl font-bold text-gray-900">12</div>
            <div className="text-xs lg:text-sm text-gray-500">Reports</div>
          </div>
          <div className="bg-white rounded-lg p-4 lg:p-6 text-center shadow-sm border border-gray-200">
            <div className="w-8 h-8 lg:w-12 lg:h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <CheckCircle className="h-4 w-4 lg:h-6 lg:w-6 text-green-600" />
            </div>
            <div className="text-lg lg:text-2xl font-bold text-gray-900">8</div>
            <div className="text-xs lg:text-sm text-gray-500">Resolved</div>
          </div>
          <div className="bg-white rounded-lg p-4 lg:p-6 text-center shadow-sm border border-gray-200">
            <div className="w-8 h-8 lg:w-12 lg:h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="h-4 w-4 lg:h-6 lg:w-6 text-purple-600" />
            </div>
            <div className="text-lg lg:text-2xl font-bold text-gray-900">67%</div>
            <div className="text-xs lg:text-sm text-gray-500">Success</div>
          </div>
        </div>

        {/* Menu Options */}
        <div className="space-y-4 lg:space-y-6">
          <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4 lg:mb-6">What would you like to do?</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            {menuOptions.map((option) => (
              <div
                key={option.id}
                onClick={() => handleMenuClick(option.path)}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:p-8 cursor-pointer hover:shadow-md transition-all duration-200 transform hover:scale-[1.02]"
              >
                <div className="flex flex-col lg:items-center lg:text-center space-y-4">
                  <div className={`w-12 h-12 lg:w-16 lg:h-16 ${option.bgColor} rounded-xl flex items-center justify-center`}>
                    <option.icon className={`h-6 w-6 lg:h-8 lg:w-8 ${option.iconColor}`} />
                  </div>
                  <div className="flex-1 lg:flex-none">
                    <h4 className="text-lg lg:text-xl font-semibold text-gray-900 mb-1 lg:mb-2">{option.title}</h4>
                    <p className="text-sm lg:text-base text-gray-600">{option.description}</p>
                  </div>
                  <div className="w-6 h-6 lg:w-8 lg:h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <ArrowLeft className="h-4 w-4 lg:h-5 lg:w-5 text-gray-400 rotate-180" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 lg:mt-12">
          <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-4 lg:mb-6">Recent Activity</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-6">
            {[
              {
                id: 1,
                title: "Pothole on Main Street",
                status: "In Progress",
                time: "2 hours ago",
                statusColor: "bg-blue-100 text-blue-800"
              },
              {
                id: 2,
                title: "Broken Streetlight",
                status: "Completed",
                time: "1 day ago",
                statusColor: "bg-green-100 text-green-800"
              },
              {
                id: 3,
                title: "Garbage Collection Issue",
                status: "Pending",
                time: "3 days ago",
                statusColor: "bg-yellow-100 text-yellow-800"
              }
            ].map((activity) => (
              <div key={activity.id} className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm lg:text-base">{activity.title}</h4>
                    <div className="flex items-center space-x-2 mt-1 lg:mt-2">
                      <span className={`px-2 py-1 rounded-full text-xs lg:text-sm font-medium ${activity.statusColor}`}>
                        {activity.status}
                      </span>
                      <span className="text-xs lg:text-sm text-gray-500 flex items-center">
                        <Clock className="h-3 w-3 lg:h-4 lg:w-4 mr-1" />
                        {activity.time}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 lg:mt-12 bg-blue-50 border border-blue-200 rounded-xl p-4 lg:p-6">
          <div className="flex items-center space-x-3 lg:space-x-4">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 lg:h-6 lg:w-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-blue-900 text-sm lg:text-base">Need Help?</h4>
              <p className="text-xs lg:text-sm text-blue-700">Contact support or check our FAQ for assistance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
