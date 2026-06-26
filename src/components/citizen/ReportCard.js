'use client';

import {
  Clock,
  ThumbsUp,
  MessageCircle,
  MapPin,
  Eye
} from 'lucide-react';

export default function ReportCard({ 
  report, 
  showLocation = false, 
  showUpvote = false, 
  upvotedReports = new Set(),
  onUpvote = () => {},
  onViewDetails = () => {}
}) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-lg hover:border-gray-300 transition-all duration-300 cursor-pointer">
      <div className="flex items-start space-x-4">
        <div className="relative">
          <img
            src={report.image}
            alt="Report"
            className="w-20 h-20 object-cover rounded-xl shadow-sm group-hover:shadow-md transition-shadow"
          />
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full shadow-sm flex items-center justify-center">
            <span className={`w-3 h-3 rounded-full ${
              report.status === 'Completed' ? 'bg-green-500' :
              report.status === 'In Progress' ? 'bg-blue-500' :
              'bg-yellow-500'
            }`}></span>
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-3">
            <h4 className="font-semibold text-gray-900 text-base leading-tight pr-2">{report.title}</h4>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(report.status)}`}>
              {report.status}
            </span>
          </div>
          
          <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-2">{report.description}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              {showLocation && (
                <div className="flex items-center space-x-1.5">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="truncate max-w-24">{report.location}</span>
                </div>
              )}
              <div className="flex items-center space-x-1.5">
                <Clock className="h-4 w-4 text-gray-400" />
                <span>{report.timeAgo}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {showUpvote ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpvote(report.id);
                  }}
                  className={`flex items-center space-x-1.5 px-2 py-1 rounded-lg transition-all duration-200 ${
                    upvotedReports.has(report.id)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  <ThumbsUp className={`h-4 w-4 ${upvotedReports.has(report.id) ? 'fill-current' : ''}`} />
                  <span className="text-sm font-medium">{report.upvotes}</span>
                </button>
              ) : (
                <div className="flex items-center space-x-1.5 text-gray-500">
                  <ThumbsUp className="h-4 w-4" />
                  <span className="text-sm">{report.upvotes}</span>
                </div>
              )}
              
              <div className="flex items-center space-x-1.5 text-gray-500">
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm">{report.comments}</span>
              </div>
              
              {onViewDetails && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewDetails(report);
                  }}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1 px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                  <span>View</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
