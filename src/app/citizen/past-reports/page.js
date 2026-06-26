'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Search,
  Filter,
  Eye,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Calendar,
  Camera,
  ThumbsUp,
  MessageCircle,
  Building,
  Flag,
  X,
  FileText
} from 'lucide-react';

export default function PastReports() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filters = [
    { id: 'all', label: 'All Reports', count: 12 },
    { id: 'pending', label: 'Pending', count: 3 },
    { id: 'in-progress', label: 'In Progress', count: 4 },
    { id: 'completed', label: 'Completed', count: 5 }
  ];

  const mockReports = [
    {
      id: 'RPT-001',
      title: 'Large Pothole on Main Street',
      description: 'Dangerous pothole that could damage vehicles and cause accidents. Located near the intersection with Oak Avenue.',
      location: 'Main Street, Downtown',
      coordinates: { lat: 28.6139, lng: 77.2090 },
      status: 'Completed',
      priority: 'High',
      category: 'Road Infrastructure',
      department: 'Public Works',
      submittedDate: '2024-01-15',
      resolvedDate: '2024-01-18',
      timeAgo: '3 days ago',
      upvotes: 23,
      comments: 5,
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
      reporter: 'John Doe',
      estimatedResolution: '2-3 days',
      actualResolution: '3 days'
    },
    {
      id: 'RPT-002',
      title: 'Broken Streetlight',
      description: 'Streetlight has been out for several days, making the area unsafe at night for pedestrians.',
      location: 'Park Avenue, Residential Area',
      coordinates: { lat: 28.6140, lng: 77.2091 },
      status: 'In Progress',
      priority: 'Medium',
      category: 'Street Lighting',
      department: 'Electrical Department',
      submittedDate: '2024-01-20',
      resolvedDate: null,
      timeAgo: '1 day ago',
      upvotes: 15,
      comments: 3,
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
      reporter: 'John Doe',
      estimatedResolution: '1-2 days'
    },
    {
      id: 'RPT-003',
      title: 'Garbage Not Collected',
      description: 'Garbage bags have been sitting on the sidewalk for over a week, causing odor and attracting pests.',
      location: 'Oak Street, Commercial District',
      coordinates: { lat: 28.6141, lng: 77.2092 },
      status: 'Pending',
      priority: 'Medium',
      category: 'Sanitation',
      department: 'Waste Management',
      submittedDate: '2024-01-22',
      resolvedDate: null,
      timeAgo: '2 hours ago',
      upvotes: 8,
      comments: 2,
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
      reporter: 'John Doe',
      estimatedResolution: '1 day'
    },
    {
      id: 'RPT-004',
      title: 'Damaged Sidewalk',
      description: 'Large crack in the sidewalk that poses a tripping hazard for pedestrians.',
      location: 'Elm Street, School Zone',
      coordinates: { lat: 28.6142, lng: 77.2093 },
      status: 'Completed',
      priority: 'High',
      category: 'Sidewalk Maintenance',
      department: 'Public Works',
      submittedDate: '2024-01-10',
      resolvedDate: '2024-01-12',
      timeAgo: '1 week ago',
      upvotes: 31,
      comments: 7,
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
      reporter: 'John Doe',
      estimatedResolution: '2-3 days',
      actualResolution: '2 days'
    },
    {
      id: 'RPT-005',
      title: 'Traffic Signal Malfunction',
      description: 'Traffic light at the intersection is not working properly, causing traffic congestion.',
      location: 'Central Avenue & First Street',
      coordinates: { lat: 28.6143, lng: 77.2094 },
      status: 'In Progress',
      priority: 'High',
      category: 'Traffic Management',
      department: 'Traffic Department',
      submittedDate: '2024-01-21',
      resolvedDate: null,
      timeAgo: '4 hours ago',
      upvotes: 19,
      comments: 4,
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
      reporter: 'John Doe',
      estimatedResolution: '1 day'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'In Progress':
        return <Clock className="h-4 w-4" />;
      case 'Pending':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <XCircle className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || report.status.toLowerCase().replace(' ', '-') === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const openModal = (report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedReport(null);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/citizen/menu')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
            <h1 className="text-lg font-semibold text-gray-900">My Reports</h1>
            <div className="w-12"></div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search your reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="space-y-4">
          {filteredReports.length > 0 ? (
            filteredReports.map((report) => (
              <div
                key={report.id}
                onClick={() => openModal(report)}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm leading-tight">{report.title}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(report.status)}`}>
                            {getStatusIcon(report.status)}
                            <span>{report.status}</span>
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(report.priority)}`}>
                            {report.priority}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-xs text-gray-500 mb-2">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate">{report.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{report.timeAgo}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 text-xs text-gray-500">
                        <span>{report.department}</span>
                        <span>•</span>
                        <span>{report.category}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1 text-gray-500">
                          <ThumbsUp className="h-3 w-3" />
                          <span>{report.upvotes}</span>
                        </div>
                        <Eye className="h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No reports found</h3>
              <p className="text-gray-600 text-sm">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* Report Details Modal */}
      {isModalOpen && selectedReport && (
        <div className="fixed inset-0 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="relative">
              <img
                src={selectedReport.image}
                alt="Report"
                className="w-full h-48 object-cover rounded-t-2xl"
              />
              <div className="absolute top-4 right-4 flex space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(selectedReport.status)}`}>
                  {getStatusIcon(selectedReport.status)}
                  <span>{selectedReport.status}</span>
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(selectedReport.priority)}`}>
                  {selectedReport.priority}
                </span>
              </div>
              <button
                onClick={closeModal}
                className="absolute top-4 left-4 w-8 h-8 bg-black bg-opacity-50 text-white rounded-full flex items-center justify-center hover:bg-opacity-70 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Report Title and Basic Info */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">{selectedReport.title}</h2>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{selectedReport.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{selectedReport.timeAgo}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{selectedReport.description}</p>
              </div>

              {/* Report Details Grid */}
              <div className="grid grid-cols-1 gap-4 text-gray-800">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Report Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Report ID:</span>
                      <span className="font-medium">{selectedReport.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-medium">{selectedReport.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Department:</span>
                      <span className="font-medium">{selectedReport.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Reported By:</span>
                      <span className="font-medium">{selectedReport.reporter}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Submitted:</span>
                      <span className="font-medium">{selectedReport.submittedDate}</span>
                    </div>
                    {selectedReport.resolvedDate && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Resolved:</span>
                        <span className="font-medium">{selectedReport.resolvedDate}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Location Details */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Location Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Address:</span>
                      <span className="font-medium">{selectedReport.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Coordinates:</span>
                      <span className="font-medium text-xs">
                        {selectedReport.coordinates.lat.toFixed(6)}, {selectedReport.coordinates.lng.toFixed(6)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Community Engagement */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Community Engagement</h4>
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
                      <ThumbsUp className="h-4 w-4" />
                      <span className="font-semibold">{selectedReport.upvotes} Upvotes</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <button
                  onClick={closeModal}
                  className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                >
                  Close
                </button>
                
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
