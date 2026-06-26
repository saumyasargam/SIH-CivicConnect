'use client';

import { useRouter } from 'next/navigation';
import {
  Home,
  Camera,
  Users,
  User,
  Eye
} from 'lucide-react';

export default function BottomNavigation({ activeTab, setActiveTab }) {
  const router = useRouter();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 z-20 shadow-lg">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-around py-3 px-2">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all duration-200 ${
              activeTab === 'home'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Home className={`h-6 w-6 mb-1 ${activeTab === 'home' ? 'fill-current' : ''}`} />
            <span className="text-xs font-medium">Home</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all duration-200 ${
              activeTab === 'reports'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Eye className={`h-6 w-6 mb-1 ${activeTab === 'reports' ? 'fill-current' : ''}`} />
            <span className="text-xs font-medium">Reports</span>
          </button>

          <button
            onClick={() => router.push('/citizen')}
            className="flex flex-col items-center py-2 px-3 transition-all duration-200 hover:scale-105"
          >
            <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl flex items-center justify-center mb-1 shadow-lg hover:shadow-xl transition-shadow">
              <Camera className="h-7 w-7 text-white" />
            </div>
            <span className="text-xs font-medium text-gray-700">Report</span>
          </button>

          <button
            onClick={() => setActiveTab('community')}
            className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all duration-200 ${
              activeTab === 'community'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Users className={`h-6 w-6 mb-1 ${activeTab === 'community' ? 'fill-current' : ''}`} />
            <span className="text-xs font-medium">Community</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all duration-200 ${
              activeTab === 'profile'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <User className={`h-6 w-6 mb-1 ${activeTab === 'profile' ? 'fill-current' : ''}`} />
            <span className="text-xs font-medium">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
