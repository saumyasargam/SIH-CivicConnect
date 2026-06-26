'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ReportList from '../ReportList';

export default function CommunityTab() {
  const router = useRouter();
  const [upvotedReports, setUpvotedReports] = useState(new Set());

  const handleUpvote = (reportId) => {
    const newUpvotedReports = new Set(upvotedReports);
    if (newUpvotedReports.has(reportId)) {
      newUpvotedReports.delete(reportId);
    } else {
      newUpvotedReports.add(reportId);
    }
    setUpvotedReports(newUpvotedReports);
  };

  const communityReports = [
    {
      id: 3,
      title: "Water Leak on Oak Street",
      description: "Water is leaking from underground pipe",
      location: "Oak Street",
      upvotes: 27,
      comments: 6,
      status: "In Progress",
      timeAgo: "3 hours ago",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400"
    },
    {
      id: 4,
      title: "Garbage Collection Issue",
      description: "Garbage not collected for a week",
      location: "Park Avenue",
      upvotes: 18,
      comments: 3,
      status: "Completed",
      timeAgo: "2 days ago",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Community</h2>
        <button
          onClick={() => router.push('/citizen/community')}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          View All →
        </button>
      </div>

      <ReportList
        reports={communityReports}
        title=""
        showLocation={true}
        showUpvote={true}
        upvotedReports={upvotedReports}
        onUpvote={handleUpvote}
      />
    </div>
  );
}
