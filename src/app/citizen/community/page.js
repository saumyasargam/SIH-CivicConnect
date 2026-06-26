'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Search,
  Filter,
  MapPin,
  Clock,
  ThumbsUp,
  MessageCircle,
  Eye,
  Share2,
  TrendingUp,
  Users,
  Star,
  AlertTriangle,
  CheckCircle,
  X,
  Heart,
  Flag,
  MoreHorizontal,
  Camera,
  Smartphone,
  Building
} from 'lucide-react';

export default function CommunityPage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [upvotedReports, setUpvotedReports] = useState(new Set());
  const [favoriteReports, setFavoriteReports] = useState(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);


  const filters = [
    { id: 'all', label: 'All Reports', count: 156 },
    { id: 'pending', label: 'Pending', count: 89 },
    { id: 'in-progress', label: 'In Progress', count: 45 },
    { id: 'completed', label: 'Completed', count: 22 },
    { id: 'nearby', label: 'Nearby', count: 34 }
  ];

  const mockReports = [
    {
      id: 1,
      title: "Broken Streetlight on Main Street",
      description: "Streetlight has been out for 3 days, making the area unsafe at night. Multiple residents have complained about safety concerns.",
      location: "Main Street, Downtown",
      coordinates: { lat: 28.6139, lng: 77.2090 },
      upvotes: 23,
      comments: 5,
      status: "In Progress",
      timeAgo: "2 hours ago",
      category: "Infrastructure",
      severity: "High",
      reporter: "Sarah M.",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
      department: "Public Works",
      estimatedResolution: "2-3 days",
      upvotedBy: ["John D.", "Mike R.", "Lisa K."]
    },
    {
      id: 2,
      title: "Large Pothole Near School",
      description: "Dangerous pothole that could damage vehicles and cause accidents. Located near the school entrance.",
      location: "School Road, Education District",
      coordinates: { lat: 28.6149, lng: 77.2190 },
      upvotes: 45,
      comments: 12,
      status: "Pending",
      timeAgo: "4 hours ago",
      category: "Road Safety",
      severity: "High",
      reporter: "Parent Committee",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
      department: "Traffic Department",
      estimatedResolution: "1-2 weeks",
      upvotedBy: ["Parent Committee", "School Staff", "Local Residents"]
    },
    {
      id: 3,
      title: "Garbage Not Collected",
      description: "Garbage bags have been sitting on the sidewalk for over a week, causing odor and attracting pests.",
      location: "Park Avenue, Residential Area",
      coordinates: { lat: 28.6129, lng: 77.1990 },
      upvotes: 18,
      comments: 3,
      status: "Completed",
      timeAgo: "1 day ago",
      category: "Sanitation",
      severity: "Medium",
      reporter: "Neighborhood Watch",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
      department: "Sanitation",
      estimatedResolution: "Completed",
      upvotedBy: ["Local Residents", "Business Owners"]
    },
    {
      id: 4,
      title: "Damaged Traffic Sign",
      description: "Stop sign is bent and partially obscured, creating confusion for drivers.",
      location: "Intersection of Oak & Pine",
      coordinates: { lat: 28.6159, lng: 77.2290 },
      upvotes: 31,
      comments: 8,
      status: "In Progress",
      timeAgo: "6 hours ago",
      category: "Traffic Safety",
      severity: "Medium",
      reporter: "Traffic Safety Group",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
      department: "Traffic Department",
      estimatedResolution: "3-5 days",
      upvotedBy: ["Drivers", "Local Business", "Safety Advocates"]
    },
    {
      id: 5,
      title: "Broken Bench in Park",
      description: "Wooden bench is broken and unsafe for public use. Needs immediate repair.",
      location: "Central Park, Recreation Area",
      coordinates: { lat: 28.6119, lng: 77.1890 },
      upvotes: 12,
      comments: 2,
      status: "Pending",
      timeAgo: "8 hours ago",
      category: "Parks & Recreation",
      severity: "Low",
      reporter: "Park Visitor",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
      department: "Parks & Recreation",
      estimatedResolution: "1-2 weeks",
      upvotedBy: ["Park Users", "Senior Citizens"]
    },
    {
      id: 6,
      title: "Water Leak on Sidewalk",
      description: "Water is leaking from underground pipe, creating slippery conditions and wasting water.",
      location: "Commerce Street, Business District",
      coordinates: { lat: 28.6169, lng: 77.2390 },
      upvotes: 27,
      comments: 6,
      status: "In Progress",
      timeAgo: "12 hours ago",
      category: "Utilities",
      severity: "High",
      reporter: "Local Business",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
      department: "Utilities",
      estimatedResolution: "1-2 days",
      upvotedBy: ["Business Owners", "Pedestrians", "Environmental Group"]
    }
  ];

  const handleUpvote = (reportId) => {
    const newUpvotedReports = new Set(upvotedReports);
    if (newUpvotedReports.has(reportId)) {
      newUpvotedReports.delete(reportId);
    } else {
      newUpvotedReports.add(reportId);
    }
    setUpvotedReports(newUpvotedReports);
  };

  const handleFavorite = (reportId) => {
    const newFavoriteReports = new Set(favoriteReports);
    if (newFavoriteReports.has(reportId)) {
      newFavoriteReports.delete(reportId);
    } else {
      newFavoriteReports.add(reportId);
    }
    setFavoriteReports(newFavoriteReports);
  };

  const openModal = (report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedReport(null);
  };

  const filteredReports = mockReports.filter(report => {
    const matchesFilter = activeFilter === 'all' || 
      (activeFilter === 'nearby' && report.upvotes > 20) ||
      report.status.toLowerCase().replace(' ', '-') === activeFilter;
    
    const matchesSearch = searchTerm === '' ||
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
onClick={() => router.push('/citizen/menu')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
            <h1 className="text-xl font-bold text-gray-900">Community Reports</h1>
            <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border-b border-gray-200 px-4 py-6">
        <div className="max-w-md lg:max-w-6xl mx-auto space-y-6">
          {/* Search Bar */}
          <div className="relative max-w-md lg:max-w-lg">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search reports, locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 lg:py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black lg:text-lg"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex space-x-3 overflow-x-auto lg:overflow-x-visible lg:flex-wrap lg:gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center space-x-2 px-3 py-1.5 lg:py-1.5 rounded-full text-sm lg:text-base font-medium whitespace-nowrap transition-all duration-200 ${
                  activeFilter === filter.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-200 hover:shadow-md'
                }`}
              >
                <span>{filter.label}</span>
                
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-md lg:max-w-6xl mx-auto">
          <div className="flex items-center justify-between text-sm lg:text-base">
            <div className="flex items-center space-x-4 lg:space-x-6">
              <div className="flex items-center space-x-1">
                <TrendingUp className="h-4 w-4 lg:h-5 lg:w-5 text-green-600" />
                <span className="text-gray-600">Active: 134</span>
              </div>
              <div className="flex items-center space-x-1">
                <CheckCircle className="h-4 w-4 lg:h-5 lg:w-5 text-blue-600" />
                <span className="text-gray-600">Resolved: 22</span>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4 lg:h-5 lg:w-5 text-purple-600" />
              <span className="text-gray-600">Community: 1,247</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reports List - Responsive */}
      <div className="max-w-md lg:max-w-6xl mx-auto px-4 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-6">
        {filteredReports.map((report) => (
          <div key={report.id} className="bg-white rounded-xl border border-gray-200 p-4 lg:p-6 hover:shadow-md transition-shadow cursor-pointer" onClick={() => openModal(report)}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-base lg:text-lg mb-1 line-clamp-2">
                  {report.title}
                </h3>
                <div className="flex items-center text-sm lg:text-base text-gray-500">
                  <MapPin className="h-4 w-4 lg:h-5 lg:w-5 mr-1 flex-shrink-0" />
                  <span className="truncate">{report.location}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-3">
                <span className={`px-2 py-1 rounded-full text-xs lg:text-sm font-medium ${getStatusColor(report.status)}`}>
                  {report.status}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUpvote(report.id);
                  }}
                  className={`flex items-center space-x-1 transition-colors ${
                    upvotedReports.has(report.id)
                      ? 'text-blue-600'
                      : 'text-gray-500 hover:text-blue-600'
                  }`}
                >
                  <ThumbsUp className={`h-4 w-4 lg:h-5 lg:w-5 ${upvotedReports.has(report.id) ? 'fill-current' : ''}`} />
                  <span className="text-sm lg:text-base font-medium">{report.upvotes}</span>
                </button>
                <div className="text-xs lg:text-sm text-gray-500">
                  {report.timeAgo}
                </div>
              </div>
              <div className="text-xs lg:text-sm text-gray-500">
                {report.department}
              </div>
            </div>
          </div>
        ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => router.push('/citizen')}
          className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
        >
          <Camera className="h-6 w-6" />
        </button>
      </div>

      {/* Report Details Modal */}
      {isModalOpen && selectedReport && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="relative">
              <img
                src={selectedReport.image}
                alt="Report"
                className="w-full h-64 object-cover"
              />
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
              >
                <X className="h-5 w-5 text-gray-600" />
              </button>
              <div className="absolute bottom-4 left-4 flex space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm ${getStatusColor(selectedReport.status)}`}>
                  {selectedReport.status}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm ${getSeverityColor(selectedReport.severity)}`}>
                  {selectedReport.severity}
                </span>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedReport.title}</h2>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{selectedReport.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{selectedReport.timeAgo}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{selectedReport.reporter}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                <p className="text-gray-700 leading-relaxed">{selectedReport.description}</p>
              </div>

              {/* Report Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="p-2 bg-blue-200 rounded-lg mr-3">
                      <AlertTriangle className="h-5 w-5 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900">Category</h4>
                  </div>
                  <p className="text-gray-700 font-medium">{selectedReport.category}</p>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="p-2 bg-green-200 rounded-lg mr-3">
                      <Building className="h-5 w-5 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900">Department</h4>
                  </div>
                  <p className="text-gray-700 font-medium">{selectedReport.department}</p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="p-2 bg-purple-200 rounded-lg mr-3">
                      <Users className="h-5 w-5 text-purple-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900">Reported By</h4>
                  </div>
                  <p className="text-gray-700 font-medium">{selectedReport.reporter}</p>
                </div>
              </div>

              {/* Location Details */}
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-blue-600" />
                  Location Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Address</p>
                    <p className="text-gray-900 font-medium">{selectedReport.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Coordinates</p>
                    <p className="text-gray-900 font-medium">{selectedReport.coordinates.lat}, {selectedReport.coordinates.lng}</p>
                  </div>
                </div>
              </div>

              {/* Community Engagement */}
              <div className="border-t border-gray-200 pt-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Community Engagement</h3>
                <div className="flex items-center space-x-6 mb-6">
                  <button
                    onClick={() => handleUpvote(selectedReport.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors ${
                      upvotedReports.has(selectedReport.id)
                        ? 'text-blue-600 bg-blue-50 border-2 border-blue-200'
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50 border-2 border-gray-200'
                    }`}
                  >
                    <ThumbsUp className={`h-5 w-5 ${upvotedReports.has(selectedReport.id) ? 'fill-current' : ''}`} />
                    <span className="font-semibold">{selectedReport.upvotes} Upvotes</span>
                  </button>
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
                <div className="flex items-center space-x-3">
                  <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                    <Flag className="h-4 w-4 inline mr-2" />
                    Report Issue
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
