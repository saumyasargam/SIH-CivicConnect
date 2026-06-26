'use client';

import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ReportList from '../ReportList';

export default function ReportsTab() {
  const router = useRouter();

  const myReports = [
    {
      id: 1,
      title: "My Report: Broken Streetlight",
      description: "Streetlight has been out for 2 days on Main Street",
      status: "In Progress",
      timeAgo: "2 hours ago",
      upvotes: 23,
      comments: 5,
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400"
    },
    {
      id: 2,
      title: "My Report: Pothole Near School",
      description: "Large pothole that needs immediate attention",
      status: "Pending",
      timeAgo: "1 day ago",
      upvotes: 45,
      comments: 12,
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400"
    }
  ];

  const handleViewDetails = (report) => {
    console.log('View details for report:', report);
    // Implement view details functionality
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">My Reports</h2>
        <button
          onClick={() => router.push('/citizen')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>New Report</span>
        </button>
      </div>

      <ReportList
        reports={myReports}
        title=""
        onViewDetails={handleViewDetails}
      />
    </div>
  );
}
