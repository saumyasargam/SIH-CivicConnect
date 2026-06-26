'use client';

import { Smartphone, Monitor, Camera, Users, MapPin, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AppSelection() {
  const router = useRouter();

  const handleNavigation = (path) => {
    router.push(path);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose Your Role
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you are a citizen reporting issues or municipal staff managing them, we have the right tools for you
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Citizen App Card */}
          <div 
            className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border border-white/20"
            onClick={() => handleNavigation('/citizen')}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Smartphone className="h-8 w-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Citizen Portal</h3>
              <p className="text-gray-600 text-center mb-6">Report issues and track their progress</p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <Camera className="h-4 w-4 text-blue-500" />
                  <span>Photo reporting with AI analysis</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <MapPin className="h-4 w-4 text-blue-500" />
                  <span>GPS location tracking</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  <span>Real-time progress updates</span>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Dashboard Card */}
          <div 
            className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border border-white/20"
            onClick={() => handleNavigation('/admin')}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-green-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-gradient-to-br from-green-500 to-green-600 p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Monitor className="h-8 w-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Staff Dashboard</h3>
              <p className="text-gray-600 text-center mb-6">Manage and resolve civic issues efficiently</p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <Users className="h-4 w-4 text-green-500" />
                  <span>Team collaboration tools</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Issue prioritization</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <Clock className="h-4 w-4 text-green-500" />
                  <span>Performance analytics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
