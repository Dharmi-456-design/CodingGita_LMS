import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const EventSection = ({ title, events }) => (
  <div className="space-y-4">
    <h2 className="text-sm font-semibold text-neutral-400 uppercase tracking-widest px-1">
      {title}
    </h2>
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 min-h-[60px] flex flex-col justify-center">
      {events && events.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((event, index) => (
            <div 
              key={index} 
              className="bg-neutral-950 border border-neutral-800 rounded-lg p-4 hover:border-neutral-700 transition-all cursor-default group"
            >
              <div className="text-white font-bold mb-1 group-hover:text-blue-400 transition-colors">
                {event.name}
              </div>
              <div className="text-xs text-neutral-500 font-mono italic">
                {event.date}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-neutral-500 text-sm italic">No {title.toLowerCase()} events.</div>
      )}
    </div>
  </div>
);

export default function EventsPage() {
  const navigate = useNavigate();
  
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
        Please login to access events.
      </div>
    );
  }

  const events = user.events || { ongoing: [], upcoming: [], past: [] };

  return (
    <div className="min-h-screen bg-neutral-950 text-white pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 space-y-12">
        {/* HEADER */}
        <div className="flex justify-between items-end border-b border-neutral-800 pb-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white">Events</h1>
            <p className="text-neutral-500 text-sm mt-2">Manage and view all your academic and campus events.</p>
          </div>
          <button 
            onClick={() => navigate("/student")} 
            className="text-sm font-medium text-neutral-400 hover:text-white transition-colors flex items-center gap-2 mb-1"
          >
            Back to dashboard
          </button>
        </div>

        {/* SECTIONS */}
        <div className="space-y-10">
          <EventSection title="Ongoing" events={events.ongoing} />
          <EventSection title="Upcoming" events={events.upcoming} />
          <EventSection title="Past" events={events.past} />
        </div>
      </main>
    </div>
  );
}
