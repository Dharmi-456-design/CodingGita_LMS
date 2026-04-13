import React from "react";
import { Link } from "react-router-dom";

export default function AssignmentsCard({ assignments }) {
  // Handle new object structure or legacy numbers
  const data = (typeof assignments === 'object' && !Array.isArray(assignments)) 
    ? assignments 
    : { pending: [], completed: [], evaluated: [] };

  const pendingCount = data.pending?.length || 0;
  const completedCount = data.completed?.length || 0;
  const evaluatedCount = data.evaluated?.length || 0;
  const totalCount = pendingCount + completedCount + evaluatedCount;
  const progress = totalCount > 0 ? Math.round(((completedCount + evaluatedCount) / totalCount) * 100) : 0;

  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900 mb-6">
      {/* HEADER */}
      <div className="p-4 border-b border-neutral-800">
        <div className="flex items-center justify-between">
          <div className="text-white font-semibold">
            Assignments
            <span className="text-neutral-400 text-sm ml-2">
              ({completedCount + evaluatedCount}/{totalCount} - {progress}%)
            </span>
          </div>

          <div className="flex items-center gap-3 text-sm text-neutral-400">
            <span>Pending: {pendingCount}</span>

            <Link 
              to="/assignments"
              className="text-xs underline hover:text-white cursor-pointer"
            >
              View all
            </Link>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="p-4">
        {pendingCount === 0 ? (
          <div className="text-neutral-500 text-sm italic py-2">
            No assignment found.
          </div>
        ) : (
          <div className="space-y-2">
            {data.pending.map((a, i) => (
              <div key={i} className="flex justify-between items-center text-sm">
                <span className="text-neutral-200">{a.name}</span>
                <span className="text-neutral-500 text-xs italic">{a.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
