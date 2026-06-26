'use client';

import { User, Camera, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function WelcomeSection({ user, onNavigateToCommunity }) {
  const router = useRouter();

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-12 -translate-x-12"></div>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-1">Welcome back, {user?.name?.split(' ')[0]}!</h2>
            <p className="text-blue-100 text-sm">Make your community better together</p>
          </div>
          <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
            <User className="h-7 w-7" />
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="text-2xl font-bold mb-1">2</div>
            <div className="text-xs text-blue-100 font-medium">My Reports</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="text-2xl font-bold mb-1">68</div>
            <div className="text-xs text-blue-100 font-medium">Upvotes Given</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="text-2xl font-bold mb-1">5</div>
            <div className="text-xs text-blue-100 font-medium">Issues Fixed</div>
          </div>
        </div>
      </div>
    </div>
  );
}
