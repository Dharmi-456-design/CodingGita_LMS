import React, { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown, Settings, User, LogOut } from "lucide-react";
import { getInitials } from "../utils/getInitials";
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef(null);
  const navigate = useNavigate();

  let user = null;
  try {
    const data = localStorage.getItem("user");
    user = data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Error parsing user data:", error);
    user = null;
  }

  const initials = getInitials(user?.name);

  // Close settings when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (settingsRef.current && !settingsRef.current.contains(event.target)) {
        setSettingsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-neutral-800 bg-neutral-900/80 backdrop-blur supports-backdrop-filter:bg-neutral-900/60">
      {/* TOP BAR */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* LEFT */}
        <div className="flex items-center gap-3">
          {/* LOGO */}
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden border border-neutral-700/50">
            {user?.image || "https://avatars.githubusercontent.com/u/226024353?s=400&u=bfbea7413ba384bd76f8f8b144ddbdb864a9867c&v=4" ? (
              <img 
                src={user?.image || "https://avatars.githubusercontent.com/u/226024353?s=400&u=bfbea7413ba384bd76f8f8b144ddbdb864a9867c&v=4"} 
                alt={user?.name} 
                className="w-full h-full object-cover" 
              />
            ) : (
              initials
            )}
          </div>

          <span className="text-white font-semibold">Student</span>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex items-center gap-1 ml-2">
            <NavLink 
              to="/student"
              className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'text-neutral-300 hover:bg-neutral-800'}`}
            >
              Dashboard
            </NavLink>

            <NavLink 
              to="/attendance"
              className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'text-neutral-300 hover:bg-neutral-800'}`}
            >
              Attendance
            </NavLink>

            <NavLink 
              to="/calendar"
              className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'text-neutral-300 hover:bg-neutral-800'}`}
            >
              Calendar
            </NavLink>

            <NavLink 
              to="/chat"
              className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'text-neutral-300 hover:bg-neutral-800'}`}
            >
              Chat
            </NavLink>

            {/* MORE */}
            <div className="relative group">
              <button className="px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800 rounded flex items-center gap-1">
                More <ChevronDown size={16} />
              </button>

              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 mt-2 w-48 rounded-lg border border-neutral-800 bg-neutral-900 shadow-xl">
                <div className="p-2 space-y-1">
                  <NavLink 
                    to="/semester-attendance"
                    className={({ isActive }) => `block w-full text-left px-3 py-2 text-sm rounded transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'hover:bg-neutral-800 text-neutral-300'}`}
                  >
                    Semester Attendance
                  </NavLink>

                  <NavLink 
                    to="/feedback"
                    className={({ isActive }) => `block w-full text-left px-3 py-2 text-sm rounded transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'hover:bg-neutral-800 text-neutral-300'}`}
                  >
                    Feedback
                  </NavLink>

                  <NavLink 
                    to="/weekly-subject-feedback"
                    className={({ isActive }) => `block w-full text-left px-3 py-2 text-sm rounded transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'hover:bg-neutral-800 text-neutral-300'}`}
                  >
                    Weekly Subject Feedback
                  </NavLink>

                  <NavLink 
                    to="/apply-leave"
                    className={({ isActive }) => `block w-full text-left px-3 py-2 text-sm rounded transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'hover:bg-neutral-800 text-neutral-300'}`}
                  >
                    Apply Leave
                  </NavLink>
                </div>
              </div>
            </div>
          </nav>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          {/* SETTINGS DROPDOWN */}
          <div className="relative hidden md:block" ref={settingsRef}>
            <button 
              onClick={() => setSettingsOpen(!settingsOpen)}
              className={`p-2 rounded-lg transition-colors ${settingsOpen ? 'bg-neutral-800 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
            >
              <Settings size={18} />
            </button>

            {/* DROPDOWN */}
            {settingsOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl border border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-150">
                {/* USER INFO HEADER */}
                <div className="p-4 bg-neutral-800/30 border-b border-neutral-800 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full border-2 border-neutral-700 overflow-hidden bg-neutral-700 flex items-center justify-center">
                    {user?.image || "https://avatars.githubusercontent.com/u/226024353?s=400&u=bfbea7413ba384bd76f8f8b144ddbdb864a9867c&v=4" ? (
                      <img
                        src={user?.image || "https://avatars.githubusercontent.com/u/226024353?s=400&u=bfbea7413ba384bd76f8f8b144ddbdb864a9867c&v=4"}
                        alt={user?.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-sm font-bold text-neutral-300">{initials}</span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-white text-sm font-bold truncate uppercase">
                      {user?.name}
                    </div>
                    <div className="text-neutral-500 text-[10px] uppercase font-bold tracking-tight">
                      Student • {user?.uid}
                    </div>
                  </div>
                </div>

                {/* MENU OPTIONS */}
                <div className="p-2 space-y-1">
                  <button
                    onClick={() => {
                      setSettingsOpen(false);
                      navigate("/profile");
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
                  >
                    <User size={16} />
                    View Profile
                  </button>

                  <button
                    onClick={() => {
                      setSettingsOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden p-2 rounded-md text-neutral-300 hover:bg-neutral-800"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden border-b border-neutral-800 bg-neutral-900/95 backdrop-blur px-4 sm:px-6 lg:px-8 py-3">
          <div className="max-w-7xl mx-auto flex flex-col gap-1">
            <NavLink 
              to="/student"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `px-3 py-2 rounded-md font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'text-neutral-300 hover:bg-neutral-800'}`}
            >
              Dashboard
            </NavLink>

            <NavLink 
              to="/attendance"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `px-3 py-2 rounded-md font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'text-neutral-300 hover:bg-neutral-800'}`}
            >
              Attendance
            </NavLink>

            <NavLink 
              to="/calendar"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `px-3 py-2 rounded-md font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'text-neutral-300 hover:bg-neutral-800'}`}
            >
              Calendar
            </NavLink>

            <NavLink 
              to="/chat"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `px-3 py-2 rounded-md font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'text-neutral-300 hover:bg-neutral-800'}`}
            >
              Chat
            </NavLink>

            <NavLink 
              to="/semester-attendance"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `px-3 py-2 rounded font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'hover:bg-neutral-800 text-neutral-300'}`}
            >
              Semester Attendance
            </NavLink>

            <NavLink 
              to="/feedback"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `px-3 py-2 rounded font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'hover:bg-neutral-800 text-neutral-300'}`}
            >
              Feedback
            </NavLink>

            <NavLink 
              to="/weekly-subject-feedback"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `px-3 py-2 rounded font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'hover:bg-neutral-800 text-neutral-300'}`}
            >
              Weekly Subject Feedback
            </NavLink>

            <NavLink 
              to="/apply-leave"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `px-3 py-2 rounded font-medium transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'hover:bg-neutral-800 text-neutral-300'}`}
            >
              Apply Leave
            </NavLink>

            <div className="border-t border-neutral-800 my-2" />

            <NavLink 
              to="/profile"
              onClick={() => setOpen(false)}
              className={({ isActive }) => `px-3 py-2 rounded-md font-medium flex items-center gap-3 transition-colors ${isActive ? 'bg-neutral-800 text-white' : 'text-neutral-300 hover:bg-neutral-800'}`}
            >
              <User size={18} />
              View Profile
            </NavLink>

            <button 
              onClick={() => {
                setOpen(false);
                handleLogout();
              }}
              className="w-full px-3 py-2 rounded-md font-medium flex items-center gap-3 text-red-400 hover:bg-red-900/20 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
