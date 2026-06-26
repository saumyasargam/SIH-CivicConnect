'use client';

import { useState } from 'react';
import WelcomeSection from '../WelcomeSection';
import QuickActions from '../QuickActions';
import ReportList from '../ReportList';

export default function HomeTab({ user, onNavigateToCommunity, onNavigateToReports }) {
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
      <WelcomeSection user={user} />
      
      <QuickActions onNavigateToCommunity={onNavigateToCommunity} />

      <ReportList
        reports={myReports}
        title="My Recent Reports"
        showViewAll={true}
        onViewAll={onNavigateToReports}
      />

      <ReportList
        reports={communityReports}
        title="Community Highlights"
        showLocation={true}
        showUpvote={true}
        upvotedReports={upvotedReports}
        onUpvote={handleUpvote}
      />
    </div>
  );
}
