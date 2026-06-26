'use client';

import { ArrowLeft, Settings } from 'lucide-react';

export default function Header({ 
  title, 
  showBackButton = false, 
  onBack = () => {}, 
  showSettings = false,
  onSettings = () => {}
}) {
  return (
    <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {showBackButton ? (
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
          ) : (
            <div className="w-12"></div>
          )}
          
          <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
          
          {showSettings ? (
            <button
              onClick={onSettings}
              className="text-gray-600 hover:text-gray-900"
            >
              <Settings className="h-5 w-5" />
            </button>
          ) : (
            <div className="w-12"></div>
          )}
        </div>
      </div>
    </div>
  );
}
