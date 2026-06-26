'use client';

import { User, LogOut } from 'lucide-react';

export default function ProfileCard({ user, onLogout }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          {user?.profileImage ? (
            <img
              src={URL.createObjectURL(user.profileImage)}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
            />
          ) : (
            <User className="h-10 w-10 text-white" />
          )}
        </div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">{user?.name}</h2>
        <p className="text-gray-600 mb-4">{user?.email}</p>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">2</div>
            <div className="text-sm text-gray-600">Reports</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">68</div>
            <div className="text-sm text-gray-600">Upvotes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">5</div>
            <div className="text-sm text-gray-600">Fixed</div>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
