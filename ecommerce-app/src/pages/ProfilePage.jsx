import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { X } from "lucide-react";

export default function ProfilePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const [user, setUser] = useState(() => {
    try {
      const data = localStorage.getItem("user");
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Error parsing user data:", error);
      return null;
    }
  });

  const [editData, setEditData] = useState(user || {});

  if (!user) return <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center">Please login to view profile.</div>;

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(editData));
    setUser(editData);
    setIsEditModalOpen(false);
  };

  const InfoCard = ({ label, value, isLink }) => (
    <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-lg">
      <div className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider mb-1">{label}</div>
      <div className={`text-sm font-medium truncate ${isLink ? 'text-blue-400 hover:underline cursor-pointer' : 'text-neutral-200'}`}>
        {isLink ? <a href={value} target="_blank" rel="noreferrer">{value}</a> : (value || "—")}
      </div>
    </div>
  );

  const SectionTitle = ({ title, subtitle }) => (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      {subtitle && <p className="text-neutral-400 text-sm mt-1">{subtitle}</p>}
    </div>
  );

  const InputField = ({ label, name, value, placeholder, type = "text" }) => (
    <div className="space-y-1.5 flex-1">
      <label className="text-xs font-semibold text-neutral-400">{label}</label>
      <input
        type={type}
        name={name}
        value={value || ""}
        onChange={handleEditChange}
        placeholder={placeholder}
        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-blue-600 transition-colors"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-950 text-white pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 space-y-12">
        
        {/* HEADER & TOP SECTION */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* PROFILE SIDEBAR */}
          <div className="w-full lg:w-1/3 bg-neutral-900 border border-neutral-800 rounded-2xl p-8 flex flex-col items-center text-center">
            <div className="relative mb-6">
              <img 
                src={user.image || "https://avatars.githubusercontent.com/u/226024353?s=400&u=bfbea7413ba384bd76f8f8b144ddbdb864a9867c&v=4"} 
                alt={user.name} 
                className="w-32 h-32 rounded-full object-cover border-4 border-neutral-800"
              />
            </div>
            
            <h3 className="text-xl font-bold text-white uppercase mb-1">{user.name}</h3>
            <p className="text-neutral-400 text-sm mb-4">Student</p>
            <p className="text-neutral-500 text-xs font-mono mb-8">SUXCG 714 • 108691</p>
            
            <div className="w-full grid grid-cols-2 gap-3">
              <button 
                onClick={() => {
                  setEditData(user);
                  setIsEditModalOpen(true);
                }}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Edit Profile
              </button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Reset Password
              </button>
            </div>
          </div>

          {/* PROFILE FIELDS */}
          <div className="flex-1">
            <div className="flex justify-between items-start mb-6">
              <SectionTitle title="Profile" subtitle="View and update your personal information" />
              <div className="flex gap-2">
                 <button 
                   onClick={() => setIsModalOpen(true)}
                   className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded flex items-center gap-1"
                 >
                   Reset Password
                 </button>
                 <button 
                   onClick={() => {
                     setEditData(user);
                     setIsEditModalOpen(true);
                   }}
                   className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold rounded flex items-center gap-1"
                 >
                   Edit
                 </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoCard label="Enrollment Number" value={user.enrollmentNo || user.uid} />
              <InfoCard label="Course" value={user.course} />
              <InfoCard label="Branch" value={user.branch} />
              <InfoCard label="Semester" value={user.semester} />
              <InfoCard label="Gender" value={user.gender} />
              <InfoCard label="Alternate Email" value={user.alternateEmail} />
              <InfoCard label="Alternate Phone" value={user.alternatePhone} />
              <InfoCard label="Guardian" value={user.guardian} />
            </div>
          </div>
        </div>

        {/* ... CONTACT & LINKS ... */}
        <section>
          <SectionTitle title="Contact & Links" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            <InfoCard label="Mobile" value={user.mobile} />
            <InfoCard label="Parent Mobile" value={user.parentMobile} />
            <InfoCard label="University Email" value={user.universityEmail} />
            <InfoCard label="Current Email" value={user.currentEmail} />
            <InfoCard label="Address" value={user.address} />
            <InfoCard label="Portfolio" value={user.portfolio} isLink={!!user.portfolio && user.portfolio !== "—"} />
            <InfoCard label="Resume" value={user.resume} isLink={!!user.resume && user.resume !== "—"} />
            <InfoCard label="Github" value={user.github} isLink={!!user.github && user.github !== "—"} />
            <InfoCard label="Linkedin" value={user.linkedin} isLink={!!user.linkedin && user.linkedin !== "—"} />
            <InfoCard label="Twitter" value={user.twitter} isLink={!!user.twitter && user.twitter !== "—"} />
            <InfoCard label="Youtube" value={user.youtube} isLink={!!user.youtube && user.youtube !== "—"} />
          </div>
        </section>

        {/* ACADEMICS */}
        <section>
          <SectionTitle title="Academics" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoCard label="University" value={user.university} />
            <InfoCard label="University UID" value={user.universityUid} />
            <InfoCard label="Date of Birth" value={user.dob} />
            <InfoCard label="Admission Year" value={user.admissionYear} />
            <InfoCard label="Current Year" value={user.currentYear} />
            <InfoCard label="Section" value={user.section} />
            <div className="md:col-span-2">
               <InfoCard label="Subjects" value={user.subjects?.join(", ")} />
            </div>
            <div className="md:col-span-2">
               <InfoCard label="Mentors" value={user.mentors?.map(m => m.name).join(", ")} />
            </div>
          </div>
        </section>

      </main>

      {/* RESET PASSWORD MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-bold text-white mb-4">Reset Password?</h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-8">
              Are you sure you want to reset your password? A one-time password (OTP) will be sent to your registered email.
            </p>
            
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-bold rounded-xl transition-colors min-w-[70px]"
              >
                No
              </button>
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                }}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors min-w-[70px]"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT PROFILE MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="p-4 border-b border-neutral-800 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Edit Profile</h3>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="p-1 hover:bg-neutral-800 rounded-lg transition-colors text-neutral-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Form */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="flex flex-col md:flex-row gap-4">
                <InputField label="Avatar URL" name="image" value={editData.image} placeholder="https://..." />
                <InputField label="Address" name="address" value={editData.address} placeholder="Your address" />
              </div>
              <div className="flex flex-col md:flex-row gap-4">
                <InputField label="Current Email" name="currentEmail" value={editData.currentEmail} placeholder="email@gmail.com" />
                <InputField label="Parent Mobile (Optional)" name="parentMobile" value={editData.parentMobile} placeholder="10-digit parent mobile" />
              </div>
              <div className="flex flex-col md:flex-row gap-4">
                <InputField label="Portfolio Link" name="portfolio" value={editData.portfolio} placeholder="https://..." />
                <InputField label="Resume Link" name="resume" value={editData.resume} placeholder="https://..." />
              </div>
              <div className="flex flex-col md:flex-row gap-4">
                <InputField label="Github Link" name="github" value={editData.github} placeholder="https://..." />
                <InputField label="LinkedIn Link" name="linkedin" value={editData.linkedin} placeholder="https://..." />
              </div>
              <div className="flex flex-col md:flex-row gap-4">
                <InputField label="Twitter Link" name="twitter" value={editData.twitter} placeholder="https://..." />
                <InputField label="YouTube Link" name="youtube" value={editData.youtube} placeholder="https://..." />
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-neutral-800 flex justify-end gap-3">
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="px-6 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-bold rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
