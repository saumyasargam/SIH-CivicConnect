'use client';

import { Globe, MapPin, CheckCircle } from 'lucide-react';

export default function LocationCapture({ location, onLocationCapture, onAddressChange }) {
  return (
    <div className="space-y-4">
      <button
        onClick={onLocationCapture}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
      >
        <Globe className="h-5 w-5" />
        <span>Get Current Location</span>
      </button>

      {location.coordinates && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center mb-2">
            <CheckCircle className="h-5 w-5 text-blue-600 mr-2" />
            <span className="font-medium text-blue-900">Location Captured</span>
          </div>
          <p className="text-sm text-blue-700">
            Coordinates: {location.coordinates.lat.toFixed(6)}, {location.coordinates.lng.toFixed(6)}
          </p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Address (Optional)</label>
        <input
          type="text"
          value={location.address}
          onChange={(e) => onAddressChange(e.target.value)}
          placeholder="Enter street address or landmark"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Mini Map Preview */}
      <div className="bg-gray-100 rounded-lg h-32 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-500">Map Preview</p>
        </div>
      </div>
    </div>
  );
}
