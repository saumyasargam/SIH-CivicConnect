'use client';

import { Camera, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function QuickActions({ onNavigateToCommunity }) {
  const router = useRouter();

  return (
    <div className="grid grid-cols-2 gap-4">
      <button
        onClick={() => router.push('/citizen')}
        className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300 transform hover:-translate-y-1"
      >
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
          <Camera className="h-6 w-6 text-white" />
        </div>
        <h3 className="font-semibold text-gray-900 mb-2 text-center">Report Issue</h3>
        <p className="text-sm text-gray-600 text-center leading-relaxed">Take a photo and report problems in your area</p>
      </button>

      <button
        onClick={onNavigateToCommunity}
        className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:border-green-300 transition-all duration-300 transform hover:-translate-y-1"
      >
        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
          <Users className="h-6 w-6 text-white" />
        </div>
        <h3 className="font-semibold text-gray-900 mb-2 text-center">Community</h3>
        <p className="text-sm text-gray-600 text-center leading-relaxed">View and upvote community reports</p>
      </button>
    </div>
  );
}
