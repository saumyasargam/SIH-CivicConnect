'use client';

import { CheckCircle, Clock } from 'lucide-react';

export default function AIAnalysis({ aiData, isLoading, onUpdateData }) {
  if (isLoading) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Clock className="h-8 w-8 text-yellow-600 animate-spin" />
        </div>
        <p className="text-yellow-800">AI is analyzing your photo...</p>
        <p className="text-sm text-yellow-700 mt-2">This may take a few seconds</p>
      </div>
    );
  }

  if (!aiData.issueType) {
    return null;
  }

  return (
    <div className="bg-green-50 border border-green-200 rounded-xl p-6">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
          <CheckCircle className="h-5 w-5 text-green-600" />
        </div>
        <div>
          <h4 className="font-semibold text-green-900">AI Analysis Results</h4>
          <p className="text-sm text-green-700">Confidence: {aiData.confidence}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Issue Type</label>
          <input
            type="text"
            value={aiData.issueType}
            onChange={(e) => onUpdateData('issueType', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="bg-white rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
          <select
            value={aiData.severity}
            onChange={(e) => onUpdateData('severity', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="bg-white rounded-lg p-4 md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <input
            type="text"
            value={aiData.category}
            onChange={(e) => onUpdateData('category', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="bg-white rounded-lg p-4 md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            value={aiData.description}
            onChange={(e) => onUpdateData('description', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  );
}
