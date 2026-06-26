'use client';

import ReportCard from './ReportCard';

export default function ReportList({ 
  reports, 
  title, 
  showLocation = false, 
  showUpvote = false, 
  upvotedReports = new Set(),
  onUpvote = () => {},
  onViewDetails = null,
  showViewAll = false,
  onViewAll = () => {}
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {showViewAll && (
          <button
            onClick={onViewAll}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            View All →
          </button>
        )}
      </div>

      <div className="space-y-4">
        {reports.map((report) => (
          <ReportCard
            key={report.id}
            report={report}
            showLocation={showLocation}
            showUpvote={showUpvote}
            upvotedReports={upvotedReports}
            onUpvote={onUpvote}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </div>
  );
}
