'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LogOut, 
  Users, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp,
  Settings,
  Bell,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  X,
  Camera,
  Phone,
  Mail,
  Calendar,
  User,
  Building,
  Save,
  Plus,
  Download,
  Shield
} from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedReport, setSelectedReport] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  const handleLogout = () => {
    router.push('/admin');
  };

  const openModal = (report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedReport(null);
  };

  const updateReport = (reportId, updates) => {
    console.log('Updating report:', reportId, updates);
    closeModal();
  };

  const deleteReport = (reportId) => {
    console.log('Deleting report:', reportId);
    closeModal();
  };

  const departments = [
    { id: 'public-works', name: 'Public Works' },
    { id: 'traffic', name: 'Traffic Department' },
    { id: 'parks', name: 'Parks & Recreation' },
    { id: 'utilities', name: 'Utilities' },
    { id: 'emergency', name: 'Emergency Services' },
    { id: 'sanitation', name: 'Sanitation' }
  ];

  const stats = [
    { title: 'Total Reports', value: '127', change: '+12%', color: 'blue', icon: MapPin },
    { title: 'Pending', value: '49', change: '-5%', color: 'yellow', icon: Clock },
    { title: 'In Progress', value: '26', change: '+8%', color: 'orange', icon: AlertTriangle },
    { title: 'Completed', value: '52', change: '+15%', color: 'green', icon: CheckCircle },
  ];

  const recentReports = [
    {
      id: 1,
      title: 'Pothole on Main Street',
      description: 'Large pothole approximately 2 feet wide and 6 inches deep on the right lane of Main Street, near the intersection with 1st Avenue. The pothole is causing traffic issues and potential damage to vehicles.',
      location: 'Main St & 1st Ave',
      coordinates: { lat: 40.7128, lng: -74.0060 },
      status: 'pending',
      priority: 'high',
      reportedBy: 'John Doe',
      reporterEmail: 'john.doe@email.com',
      reporterPhone: '+1 (555) 123-4567',
      date: '2 hours ago',
      department: 'public-works',
      assignedTo: 'Road Maintenance Team',
      images: ['/api/placeholder/400/300'],
      estimatedCost: '$500',
      estimatedTime: '2-3 hours'
    },
    {
      id: 2,
      title: 'Broken Streetlight',
      description: 'Streetlight pole #247 is completely out of order. The light has been flickering for the past week and finally stopped working yesterday evening. This creates a safety hazard for pedestrians.',
      location: 'Oak Street, Block 150',
      coordinates: { lat: 40.7589, lng: -73.9851 },
      status: 'in-progress',
      priority: 'medium',
      reportedBy: 'Jane Smith',
      reporterEmail: 'jane.smith@email.com',
      reporterPhone: '+1 (555) 234-5678',
      date: '4 hours ago',
      department: 'utilities',
      assignedTo: 'Electrical Maintenance',
      images: ['/api/placeholder/400/300'],
      estimatedCost: '$800',
      estimatedTime: '1-2 days'
    },
    {
      id: 3,
      title: 'Overflowing Garbage Bin',
      description: 'Public garbage bin at the corner of Park Avenue and 5th Street is overflowing with trash. The bin appears to be damaged and trash is spilling onto the sidewalk and street.',
      location: 'Park Avenue & 5th Street',
      coordinates: { lat: 40.7831, lng: -73.9712 },
      status: 'completed',
      priority: 'low',
      reportedBy: 'Mike Johnson',
      reporterEmail: 'mike.johnson@email.com',
      reporterPhone: '+1 (555) 345-6789',
      date: '1 day ago',
      department: 'sanitation',
      assignedTo: 'Waste Management Team',
      images: ['/api/placeholder/400/300'],
      estimatedCost: '$150',
      estimatedTime: '30 minutes',
      resolutionNotes: 'Garbage bin was emptied and replaced with a new unit. Area was cleaned and sanitized.'
    },
    {
      id: 4,
      title: 'Damaged Traffic Sign',
      description: 'Stop sign at the intersection of Elm Street and Maple Avenue is bent and partially obscured by overgrown vegetation. This creates a visibility issue for drivers.',
      location: 'Elm Street & Maple Avenue',
      coordinates: { lat: 40.7505, lng: -73.9934 },
      status: 'pending',
      priority: 'medium',
      reportedBy: 'Sarah Wilson',
      reporterEmail: 'sarah.wilson@email.com',
      reporterPhone: '+1 (555) 456-7890',
      date: '6 hours ago',
      department: 'traffic',
      assignedTo: 'Traffic Sign Maintenance',
      images: ['/api/placeholder/400/300'],
      estimatedCost: '$200',
      estimatedTime: '1 hour'
    },
    {
      id: 5,
      title: 'Broken Bench in Park',
      description: 'Wooden bench in Central Park near the fountain has a broken backrest and loose bolts. The bench is unsafe for public use and needs immediate attention.',
      location: 'Central Park, Near Fountain',
      coordinates: { lat: 40.7829, lng: -73.9654 },
      status: 'in-progress',
      priority: 'low',
      reportedBy: 'David Brown',
      reporterEmail: 'david.brown@email.com',
      reporterPhone: '+1 (555) 567-8901',
      date: '1 day ago',
      department: 'parks',
      assignedTo: 'Park Maintenance Team',
      images: ['/api/placeholder/400/300'],
      estimatedCost: '$300',
      estimatedTime: '2 hours'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-orange-100 text-orange-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDepartmentName = (deptId) => {
    return departments.find(dept => dept.id === deptId)?.name || 'Unassigned';
  };

  // Filter reports based on search and filters
  const filteredReports = recentReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.reportedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || report.priority === priorityFilter;
    const matchesDepartment = departmentFilter === 'all' || report.department === departmentFilter;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesDepartment;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">CivicConnect</h1>
                <p className="text-sm text-gray-600">Admin Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
                <Bell className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
                <Settings className="h-5 w-5" />
              </button>
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-green-600 flex items-center mt-1">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className={`p-3 rounded-xl bg-${stat.color}-100`}>
                    <Icon className={`h-6 w-6 text-${stat.color}-600`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'reports', label: 'All Reports' },
                { id: 'map', label: 'Map View' },
                { id: 'analytics', label: 'Analytics' },
                { id: 'settings', label: 'Settings' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content Area */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Recent Reports */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-gray-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Recent Reports (5)</h3>
                </div>
              </div>
              
              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {/* Row 1 */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">RPT-001</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Potholes</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">Main St & 1st Ave</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Pending
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          High
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Road Maintenance Team</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2 hours ago</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button 
                          onClick={() => openModal({
                            id: 1,
                            title: 'Pothole on Main Street',
                            description: 'Large pothole approximately 2 feet wide and 6 inches deep on the right lane of Main Street, near the intersection with 1st Avenue. The pothole is causing traffic issues and potential damage to vehicles.',
                            location: 'Main St & 1st Ave',
                            coordinates: { lat: 40.7128, lng: -74.0060 },
                            status: 'pending',
                            priority: 'high',
                            reportedBy: 'John Doe',
                            reporterEmail: 'john.doe@email.com',
                            reporterPhone: '+1 (555) 123-4567',
                            date: '2 hours ago',
                            department: 'public-works',
                            assignedTo: 'Road Maintenance Team',
                            images: ['/api/placeholder/400/300'],
                            estimatedCost: '$500',
                            estimatedTime: '2-3 hours'
                          })}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </button>
                      </td>
                    </tr>
                    
                    {/* Row 2 */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">RPT-002</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Streetlights</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">Oak Street, Block 150</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          In Progress
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                          Medium
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Electrical Maintenance</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">4 hours ago</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button 
                          onClick={() => openModal({
                            id: 2,
                            title: 'Broken Streetlight',
                            description: 'Streetlight pole #247 is completely out of order. The light has been flickering for the past week and finally stopped working yesterday evening. This creates a safety hazard for pedestrians.',
                            location: 'Oak Street, Block 150',
                            coordinates: { lat: 40.7589, lng: -73.9851 },
                            status: 'in-progress',
                            priority: 'medium',
                            reportedBy: 'Jane Smith',
                            reporterEmail: 'jane.smith@email.com',
                            reporterPhone: '+1 (555) 234-5678',
                            date: '4 hours ago',
                            department: 'utilities',
                            assignedTo: 'Electrical Maintenance',
                            images: ['/api/placeholder/400/300'],
                            estimatedCost: '$800',
                            estimatedTime: '1-2 days'
                          })}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </button>
                      </td>
                    </tr>
                    
                    {/* Row 3 */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">RPT-003</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Garbage/Recycling</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">Park Avenue & 5th Street</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Completed
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Low
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Waste Management Team</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">1 day ago</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button 
                          onClick={() => openModal({
                            id: 3,
                            title: 'Overflowing Garbage Bin',
                            description: 'Public garbage bin at the corner of Park Avenue and 5th Street is overflowing with trash. The bin appears to be damaged and trash is spilling onto the sidewalk and street.',
                            location: 'Park Avenue & 5th Street',
                            coordinates: { lat: 40.7831, lng: -73.9712 },
                            status: 'completed',
                            priority: 'low',
                            reportedBy: 'Mike Johnson',
                            reporterEmail: 'mike.johnson@email.com',
                            reporterPhone: '+1 (555) 345-6789',
                            date: '1 day ago',
                            department: 'sanitation',
                            assignedTo: 'Waste Management Team',
                            images: ['/api/placeholder/400/300'],
                            estimatedCost: '$150',
                            estimatedTime: '30 minutes',
                            resolutionNotes: 'Garbage bin was emptied and replaced with a new unit. Area was cleaned and sanitized.'
                          })}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </button>
                      </td>
                    </tr>
                    
                    {/* Row 4 */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">RPT-004</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Traffic Signs</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">Elm Street & Maple Avenue</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Pending
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                          Medium
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Traffic Sign Maintenance</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">6 hours ago</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button 
                          onClick={() => openModal({
                            id: 4,
                            title: 'Damaged Traffic Sign',
                            description: 'Stop sign at the intersection of Elm Street and Maple Avenue is bent and partially obscured by overgrown vegetation. This creates a visibility issue for drivers.',
                            location: 'Elm Street & Maple Avenue',
                            coordinates: { lat: 40.7505, lng: -73.9934 },
                            status: 'pending',
                            priority: 'medium',
                            reportedBy: 'Sarah Wilson',
                            reporterEmail: 'sarah.wilson@email.com',
                            reporterPhone: '+1 (555) 456-7890',
                            date: '6 hours ago',
                            department: 'traffic',
                            assignedTo: 'Traffic Sign Maintenance',
                            images: ['/api/placeholder/400/300'],
                            estimatedCost: '$200',
                            estimatedTime: '1 hour'
                          })}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </button>
                      </td>
                    </tr>
                    
                    {/* Row 5 */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">RPT-005</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Parks & Recreation</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">Central Park, Near Fountain</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          In Progress
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Low
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Park Maintenance Team</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">1 day ago</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button 
                          onClick={() => openModal({
                            id: 5,
                            title: 'Broken Bench in Park',
                            description: 'Wooden bench in Central Park near the fountain has a broken backrest and loose bolts. The bench is unsafe for public use and needs immediate attention.',
                            location: 'Central Park, Near Fountain',
                            coordinates: { lat: 40.7829, lng: -73.9654 },
                            status: 'in-progress',
                            priority: 'low',
                            reportedBy: 'David Brown',
                            reporterEmail: 'david.brown@email.com',
                            reporterPhone: '+1 (555) 567-8901',
                            date: '1 day ago',
                            department: 'parks',
                            assignedTo: 'Park Maintenance Team',
                            images: ['/api/placeholder/400/300'],
                            estimatedCost: '$300',
                            estimatedTime: '2 hours'
                          })}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900">Reports (3)</h3>
                </div>
              </div>
              
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {/* Row 1 */}
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">RPT-001</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Potholes</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">Main Street & 5th Ave</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        In Progress
                        </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        High
                        </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Public Works</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Jan 15, 04:00 PM</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button 
                        onClick={() => openModal({
                          id: 'RPT-001',
                          title: 'Pothole on Main Street',
                          description: 'Large pothole approximately 2 feet wide and 6 inches deep on the right lane of Main Street, near the intersection with 1st Avenue.',
                          location: 'Main Street & 5th Ave',
                          coordinates: { lat: 40.7128, lng: -74.0060 },
                          status: 'in-progress',
                          priority: 'high',
                          reportedBy: 'John Doe',
                          reporterEmail: 'john.doe@email.com',
                          reporterPhone: '+1 (555) 123-4567',
                          date: 'Jan 15, 04:00 PM',
                          department: 'public-works',
                          assignedTo: 'Public Works',
                          images: ['/api/placeholder/400/300'],
                          estimatedCost: '$500',
                          estimatedTime: '2-3 hours'
                        })}
                        className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </button>
                    </td>
                  </tr>
                  
                  {/* Row 2 */}
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">RPT-002</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Streetlights</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">Oak Street between 2nd and 3rd</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Resolved
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Medium
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Electrical Dept</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Jan 10, 01:45 PM</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </button>
                    </td>
                  </tr>
                  
                  {/* Row 3 */}
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">RPT-003</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Garbage/Recycling</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">Park Avenue near bus stop</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Pending
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Medium
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Unassigned</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Jan 18, 05:30 PM</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'map' && (
          <div className="space-y-6">
            {/* Map Controls */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Reports Map View</h3>
                <div className="flex items-center space-x-4">
                  <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="all">All Reports</option>
                    <option value="pending">Pending Only</option>
                    <option value="in-progress">In Progress Only</option>
                    <option value="completed">Completed Only</option>
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="all">All Departments</option>
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <MapPin className="h-4 w-4 inline mr-2" />
                    Refresh Map
                  </button>
                </div>
              </div>
              
              {/* Map Legend */}
              <div className="flex items-center space-x-6 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                  <span className="text-sm text-gray-600">Pending (89)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
                  <span className="text-sm text-gray-600">In Progress (156)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-400 rounded-full"></div>
                  <span className="text-sm text-gray-600">Completed (1,002)</span>
                </div>
              </div>
            </div>

            {/* Map Container */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="h-96 bg-gradient-to-br from-blue-50 to-green-50 relative">
                {/* Simulated Map with Report Markers */}
                <div className="absolute inset-0 p-4">
                  {/* Map Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <svg width="100%" height="100%" className="absolute inset-0">
                      <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#64748b" strokeWidth="1"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>
                  
                  {/* Report Markers */}
                  <div className="relative z-10">
                    {/* Main Street Pothole */}
                    <div className="absolute top-1/4 left-1/3">
                      <div className="relative group">
                        <div className="w-6 h-6 bg-red-500 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-transform">
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            Pothole - High Priority
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Oak Street Light */}
                    <div className="absolute top-1/3 right-1/4">
                      <div className="relative group">
                        <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-transform">
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            Broken Streetlight - Medium
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Park Avenue Garbage */}
                    <div className="absolute bottom-1/3 left-1/4">
                      <div className="relative group">
                        <div className="w-6 h-6 bg-green-500 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-transform">
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            Garbage Issue - Completed
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Traffic Sign */}
                    <div className="absolute top-1/2 right-1/3">
                      <div className="relative group">
                        <div className="w-6 h-6 bg-yellow-500 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-transform">
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            Damaged Sign - Medium
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Park Bench */}
                    <div className="absolute bottom-1/4 right-1/5">
                      <div className="relative group">
                        <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-transform">
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            Broken Bench - In Progress
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Map Info Overlay */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <div className="text-sm text-gray-600">
                      <div className="font-semibold text-gray-900 mb-1">City Overview</div>
                      <div>Total Reports: 1,247</div>
                      <div>Active Reports: 245</div>
                      <div>Coverage: 100%</div>
                    </div>
                  </div>
                  
                  {/* Zoom Controls */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
                    <div className="flex flex-col space-y-2">
                      <button className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded">
                        <span className="text-lg font-bold">+</span>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded">
                        <span className="text-lg font-bold">−</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Map Statistics */}
              <div className="p-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">89</div>
                    <div className="text-sm text-gray-600">Pending Reports</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">156</div>
                    <div className="text-sm text-gray-600">In Progress</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">1,002</div>
                    <div className="text-sm text-gray-600">Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">245</div>
                    <div className="text-sm text-gray-600">Active Locations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-8">
            {/* Analytics Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg p-8 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                  <h1 className="text-4xl font-bold mb-3">Analytics & Insights</h1>
                  <p className="text-blue-100 text-lg">Understand reporting patterns and performance metrics</p>
                    </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  <select className="px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-white/50 focus:border-transparent">
                    <option value="30" className="text-gray-900">Last 30 days</option>
                    <option value="7" className="text-gray-900">Last 7 days</option>
                    <option value="90" className="text-gray-900">Last 90 days</option>
                    <option value="365" className="text-gray-900">Last year</option>
                  </select>
                </div>
                  </div>
                </div>
                
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                    <p className="text-sm font-medium text-gray-600">Total Reports</p>
                    <p className="text-3xl font-bold text-gray-900">847</p>
                    <p className="text-sm text-green-600 flex items-center mt-1">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      +12% from last month
                    </p>
                    </div>
                  <div className="p-3 rounded-xl bg-blue-100">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  </div>
                </div>
                
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                    <p className="text-sm font-medium text-gray-600">Resolved</p>
                    <p className="text-3xl font-bold text-gray-900">679</p>
                    <p className="text-sm text-green-600 flex items-center mt-1">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      +8% from last month
                    </p>
                    </div>
                  <div className="p-3 rounded-xl bg-green-100">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  </div>
                </div>
                
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                    <p className="text-sm font-medium text-gray-600">Avg. Response Time</p>
                    <p className="text-3xl font-bold text-gray-900">2.3h</p>
                    <p className="text-sm text-red-600 flex items-center mt-1">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      +0.2h from last month
                    </p>
                    </div>
                  <div className="p-3 rounded-xl bg-orange-100">
                    <Clock className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Satisfaction</p>
                    <p className="text-3xl font-bold text-gray-900">4.7/5</p>
                    <p className="text-sm text-green-600 flex items-center mt-1">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      +0.3 from last month
                    </p>
                      </div>
                  <div className="p-3 rounded-xl bg-purple-100">
                    <Users className="h-6 w-6 text-purple-600" />
                    </div>
                      </div>
                    </div>
                      </div>
            {/* Main Analytics Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Reports by Category - Bar Chart */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-gray-900">Reports by Category</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>Total: 847 reports</span>
                    </div>
                  </div>
                
                <div className="relative">
                  {/* Y-axis labels */}
                  <div className="flex items-end justify-between h-80 relative">
                    {/* Y-axis */}
                    <div className="flex flex-col justify-between h-full text-sm text-gray-500 pr-6">
                      <span className="font-medium">260</span>
                      <span className="font-medium">195</span>
                      <span className="font-medium">130</span>
                      <span className="font-medium">65</span>
                      <span className="font-medium">0</span>
                </div>

                    {/* Chart bars */}
                    <div className="flex-1 flex items-end justify-between px-6">
                      {/* Potholes - 250 */}
                      <div className="flex flex-col items-center group">
                        <div className="w-16 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer" style={{height: '240px'}}>
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            250 reports
                      </div>
                      </div>
                        <span className="text-xs text-gray-600 mt-3 font-medium">Potholes</span>
                    </div>
                      
                      {/* Streetlights - 190 */}
                      <div className="flex flex-col items-center group">
                        <div className="w-16 bg-gradient-to-t from-green-600 to-green-400 rounded-t-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer" style={{height: '182px'}}>
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            190 reports
                      </div>
                      </div>
                        <span className="text-xs text-gray-600 mt-3 font-medium">Streetlights</span>
                    </div>
                      
                      {/* Garbage/Recycling - 140 */}
                      <div className="flex flex-col items-center group">
                        <div className="w-16 bg-gradient-to-t from-orange-600 to-orange-400 rounded-t-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer" style={{height: '134px'}}>
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            140 reports
                      </div>
                      </div>
                        <span className="text-xs text-gray-600 mt-3 font-medium">Garbage/Recycling</span>
                    </div>
                      
                      {/* Traffic Signs - 90 */}
                      <div className="flex flex-col items-center group">
                        <div className="w-16 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer" style={{height: '86px'}}>
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            90 reports
                      </div>
                      </div>
                        <span className="text-xs text-gray-600 mt-3 font-medium">Traffic Signs</span>
                    </div>
                      
                      {/* Sidewalk Issues - 75 */}
                      <div className="flex flex-col items-center group">
                        <div className="w-16 bg-gradient-to-t from-red-600 to-red-400 rounded-t-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer" style={{height: '72px'}}>
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            75 reports
                      </div>
                      </div>
                        <span className="text-xs text-gray-600 mt-3 font-medium">Sidewalk Issues</span>
                </div>

                      {/* Water/Sewer - 65 */}
                      <div className="flex flex-col items-center group">
                        <div className="w-16 bg-gradient-to-t from-teal-600 to-teal-400 rounded-t-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer" style={{height: '62px'}}>
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            65 reports
                      </div>
                      </div>
                        <span className="text-xs text-gray-600 mt-3 font-medium">Water/Sewer</span>
                    </div>
                      </div>
                      </div>
                  
                  {/* Grid lines */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="h-full w-full" style={{
                      backgroundImage: 'linear-gradient(to bottom, transparent 0%, transparent 19%, #e5e7eb 19%, #e5e7eb 20%, transparent 20%), linear-gradient(to bottom, transparent 39%, transparent 40%, #e5e7eb 40%, #e5e7eb 41%, transparent 41%), linear-gradient(to bottom, transparent 59%, transparent 60%, #e5e7eb 60%, #e5e7eb 61%, transparent 61%), linear-gradient(to bottom, transparent 79%, transparent 80%, #e5e7eb 80%, #e5e7eb 81%, transparent 81%)'
                    }}></div>
                    </div>
                      </div>
                      </div>

              {/* Status Distribution - Pie Chart */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg mr-3">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Status Distribution</h3>
                      </div>
                  <div className="text-sm text-gray-500">
                    <span className="font-medium">Total: 847 reports</span>
                      </div>
                    </div>
                
                <div className="flex items-center justify-center mb-8">
                  {/* Pie Chart */}
                  <div className="relative">
                    <svg width="240" height="240" className="transform -rotate-90 drop-shadow-lg">
                      {/* Resolved - 80% (Green) */}
                      <circle
                        cx="120"
                        cy="120"
                        r="90"
                        fill="none"
                        stroke="url(#greenGradient)"
                        strokeWidth="24"
                        strokeDasharray={`${2 * Math.PI * 90 * 0.8} ${2 * Math.PI * 90}`}
                        strokeDashoffset="0"
                        className="hover:stroke-width-28 transition-all duration-300"
                      />
                      {/* In Progress - 15% (Blue) */}
                      <circle
                        cx="120"
                        cy="120"
                        r="90"
                        fill="none"
                        stroke="url(#blueGradient)"
                        strokeWidth="24"
                        strokeDasharray={`${2 * Math.PI * 90 * 0.15} ${2 * Math.PI * 90}`}
                        strokeDashoffset={`-${2 * Math.PI * 90 * 0.8}`}
                        className="hover:stroke-width-28 transition-all duration-300"
                      />
                      {/* Pending - 5% (Orange) */}
                      <circle
                        cx="120"
                        cy="120"
                        r="90"
                        fill="none"
                        stroke="url(#orangeGradient)"
                        strokeWidth="24"
                        strokeDasharray={`${2 * Math.PI * 90 * 0.05} ${2 * Math.PI * 90}`}
                        strokeDashoffset={`-${2 * Math.PI * 90 * 0.95}`}
                        className="hover:stroke-width-28 transition-all duration-300"
                      />
                      
                      {/* Gradient definitions */}
                      <defs>
                        <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#10b981" />
                          <stop offset="100%" stopColor="#059669" />
                        </linearGradient>
                        <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#2563eb" />
                        </linearGradient>
                        <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f59e0b" />
                          <stop offset="100%" stopColor="#d97706" />
                        </linearGradient>
                      </defs>
                    </svg>
                    
                    {/* Center text */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">847</div>
                        <div className="text-sm text-gray-500">Total Reports</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-green-600 rounded-full shadow-sm"></div>
                      <span className="text-sm font-medium text-gray-700">Resolved</span>
                        </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-gray-900">679</span>
                      <span className="text-sm text-gray-500 ml-2">(80%)</span>
                      </div>
                    </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full shadow-sm"></div>
                      <span className="text-sm font-medium text-gray-700">In Progress</span>
                        </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-gray-900">124</span>
                      <span className="text-sm text-gray-500 ml-2">(15%)</span>
                      </div>
                    </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full shadow-sm"></div>
                      <span className="text-sm font-medium text-gray-700">Pending</span>
                        </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-gray-900">44</span>
                      <span className="text-sm text-gray-500 ml-2">(5%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Settings</h3>
            <p className="text-gray-600 text-center py-8">
              System configuration and settings will be available here.
            </p>
          </div>
        )}
      </div>

      {/* Report Details Modal */}
      {isModalOpen && selectedReport && (
        <div className="fixed inset-0 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Report Details</h2>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-300 rounded-lg transition-colors text-black"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Report Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{selectedReport.title}</h3>
                  <p className="text-gray-600 mb-4">{selectedReport.description}</p>
                  <div className="flex items-center space-x-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedReport.status)}`}>
                      {selectedReport.status.replace('-', ' ')}
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(selectedReport.priority)}`}>
                      {selectedReport.priority} priority
                    </span>
                  </div>
                </div>
              </div>

              {/* Report Information Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Location & Coordinates */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-blue-600" />
                    Location Details
                  </h4>
                  <p className="text-gray-700 mb-2">{selectedReport.location}</p>
                  <p className="text-sm text-gray-500">
                    Coordinates: {selectedReport.coordinates.lat}, {selectedReport.coordinates.lng}
                  </p>
                </div>

                {/* Reporter Information */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <User className="h-5 w-5 mr-2 text-green-600" />
                    Reporter Information
                  </h4>
                  <p className="text-gray-700 mb-1">{selectedReport.reportedBy}</p>
                  <div className="flex items-center text-sm text-gray-500 mb-1">
                    <Mail className="h-4 w-4 mr-2" />
                    {selectedReport.reporterEmail}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Phone className="h-4 w-4 mr-2" />
                    {selectedReport.reporterPhone}
                  </div>
                </div>

                {/* Department Assignment */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Building className="h-5 w-5 mr-2 text-purple-600" />
                    Department Assignment
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                      <select
                        defaultValue={selectedReport.department}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                      >
                        <option value="">Select Department</option>
                        {departments.map(dept => (
                          <option key={dept.id} value={dept.id}>{dept.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Team</label>
                      <input
                        type="text"
                        defaultValue={selectedReport.assignedTo}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                        placeholder="Enter team name"
                      />
                    </div>
                  </div>
                </div>

                {/* Status & Priority */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Settings className="h-5 w-5 mr-2 text-orange-600" />
                    Status & Priority
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        defaultValue={selectedReport.status}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                      >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                      <select
                        defaultValue={selectedReport.priority}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>
                </div>

                

                {/* Report Date */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Calendar className="h-5 w-5 mr-2 text-red-600" />
                    Report Information
                  </h4>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Reported: {selectedReport.date}</p>
                    <p className="text-sm text-gray-600">Report ID: #{selectedReport.id}</p>
                  </div>
                </div>
              </div>

              {/* Images */}
              {selectedReport.images && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Camera className="h-5 w-5 mr-2 text-pink-600" />
                    Attached Images
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {selectedReport.images.map((image, index) => (
                      <div key={index} className="bg-gray-200 rounded-lg p-8 text-center">
                        <Camera className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500">Image {index + 1}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Resolution Notes */}
              {selectedReport.resolutionNotes && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Resolution Notes</h4>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-gray-700">{selectedReport.resolutionNotes}</p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => deleteReport(selectedReport.id)}
                    className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Delete Report</span>
                  </button>
                </div>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={closeModal}
                    className="px-6 py-2 border border-gray-500 rounded-lg hover:bg-gray-50 transition-colors text-black"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => updateReport(selectedReport.id, {})}
                    className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save Changes</span>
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
