import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AssignmentsPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Sort by deadline");
  const [sortOrder, setSortOrder] = useState("Asc");

  let user = null;
  try {
    const data = localStorage.getItem("user");
    user = data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Error parsing user data:", error);
    user = null;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center font-bold">
        Please login to access assignments.
      </div>
    );
  }

  const assignments = user.assignments || { pending: [], completed: [], evaluated: [] };
  
  // Consolidate all assignments for filtering/searching
  const allAssignments = [
    ...assignments.pending.map(a => ({ ...a, status: "Pending" })),
    ...assignments.completed.map(a => ({ ...a, status: "Submitted (On time)" })),
    ...assignments.evaluated.map(a => ({ ...a, status: "Submitted (On time)" }))
  ];

  // Filtering Logic
  const filteredAssignments = allAssignments.filter(a => {
    const matchesSearch = a.name?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "All" || a.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-neutral-950 text-white pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 space-y-8">
        {/* HEADER */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">Assignments</h1>
            <p className="text-neutral-500 text-sm">Search, filter and sort your assignments.</p>
          </div>
          <button 
            onClick={() => navigate("/student")} 
            className="text-sm font-medium text-neutral-400 hover:text-white transition-colors flex items-center gap-1 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Dashboard
          </button>
        </div>

        {/* FILTER BAR */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-3 flex flex-wrap items-center gap-3 shadow-xl">
          <div className="flex-1 min-w-[200px]">
            <input 
              type="text" 
              placeholder="Search by heading" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-neutral-700 transition-colors"
            />
          </div>
          
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-black border border-neutral-800 rounded-lg px-4 py-2 text-sm text-neutral-400 focus:outline-none focus:border-neutral-700 cursor-pointer"
          >
            <option>All</option>
            <option>Pending</option>
            <option>Submitted (On time)</option>
            <option>Submitted (Late)</option>
          </select>

          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-black border border-neutral-800 rounded-lg px-4 py-2 text-sm text-neutral-400 focus:outline-none focus:border-neutral-700 cursor-pointer"
          >
            <option>Sort by deadline</option>
            <option>Sort by created date</option>
            <option>Sort by heading</option>
          </select>

          <select 
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="bg-black border border-neutral-800 rounded-lg px-4 py-2 text-sm text-neutral-400 focus:outline-none focus:border-neutral-700 cursor-pointer"
          >
            <option>Asc</option>
            <option>Desc</option>
          </select>
        </div>

        {/* CONTENT AREA */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl">
          <div className="px-6 py-4 border-b border-neutral-800">
            <h2 className="text-white font-bold text-lg">All Assignments</h2>
          </div>

          <div className="p-6 min-h-[100px]">
            {filteredAssignments.length > 0 ? (
              <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredAssignments.map((a, i) => (
                  <div 
                    key={i} 
                    className="bg-neutral-950 border border-neutral-800 rounded-lg p-4 hover:border-neutral-700 transition-all group"
                  >
                    <div className="flex justify-between items-start mb-2 text-xs">
                       <span className={`px-2 py-0.5 rounded border ${
                         a.status === 'Pending' ? 'bg-amber-950/20 border-amber-900/50 text-amber-500' :
                         a.status === 'Submitted (On time)' ? 'bg-green-950/20 border-green-900/50 text-green-500' :
                         a.status === 'Submitted (Late)' ? 'bg-red-950/20 border-red-900/50 text-red-500' :
                         'bg-blue-950/20 border-blue-900/50 text-blue-500'
                       }`}>
                         {a.status}
                       </span>
                    </div>
                    <h3 className="text-white font-bold mb-1 group-hover:text-blue-400 transition-colors">
                      {a.name}
                    </h3>
                    <p className="text-xs text-neutral-500 font-mono italic">
                      {a.date}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-neutral-800/50 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-white font-medium text-lg mb-1">No assignment found.</h3>
                <p className="text-neutral-500 text-sm max-w-xs">You don't have any assignments at the moment. Check back later!</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
 }
