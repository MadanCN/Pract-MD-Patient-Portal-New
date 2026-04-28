import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Header, BottomNav } from "./Layout";
import { useProfile } from "../context/ProfileContext";
import { cn } from "../lib/utils";
import { 
  User, 
  Settings as SettingsIcon, 
  Check, 
  ChevronDown, 
  LogOut,
  Sparkles,
  ShieldCheck,
  Phone,
  MapPin,
  ShieldAlert
} from "lucide-react";
import { auth } from "../lib/firebase";
import { signOut } from "firebase/auth";
import { useNavigate, useLocation } from "react-router-dom";

export default function Profile() {
  const { activeProfile, user } = useProfile();
  const navigate = useNavigate();
  const location = useLocation();
  const [view, setView] = useState<"profile" | "settings" | "edit_profile">(
    (location.state as any)?.view === "settings" ? "settings" : "profile"
  );

  useEffect(() => {
    if ((location.state as any)?.view) {
      setView((location.state as any).view);
    }
  }, [location.state]);

  if (!activeProfile) return null;

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/");
  };

  const InputField = ({ label, required, placeholder, value, showCheck }: { label: string, required?: boolean, placeholder?: string, value?: string, showCheck?: boolean }) => (
    <div className="space-y-2">
      <label className="text-[15px] font-black text-gray-700 flex items-center gap-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <input 
          type="text"
          defaultValue={value}
          placeholder={placeholder}
          className={cn(
            "w-full border rounded-[18px] px-5 py-4 text-[15px] font-bold focus:outline-none focus:ring-2 transition-all placeholder:text-gray-300",
            activeProfile?.type === 'dependent' ? "bg-white border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-white border-[#B2DFDB] text-[#0A4D45] focus:ring-[#13AD98]/20"
          )}
        />
        {showCheck && (
          <div className={cn(
            "absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center",
            activeProfile?.type === 'dependent' ? "bg-purple-600" : "bg-[#13AD98]"
          )}>
            <Check className="w-3.5 h-3.5 text-white" />
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col pt-0 transition-colors duration-500 w-full h-screen relative overflow-hidden bg-gradient-to-b from-[#F3E8FF] via-[#F5F3FF] to-white">
      <Header />
      
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-2 pb-32 space-y-6 relative">
        <AnimatePresence mode="wait">
          {view === "edit_profile" ? (
            <motion.div
              key="edit-profile-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h1 className={cn(
                  "text-[28px] font-black tracking-tight",
                  activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                )}>Profile</h1>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setView("profile")}
                    className={cn(
                      "px-5 py-2 border-2 rounded-xl text-sm font-bold active:scale-95 transition-all text-gray-500",
                      activeProfile.type === 'dependent' ? "border-purple-200 hover:bg-purple-50" : "border-[#13AD98] text-[#13AD98]"
                    )}
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => setView("profile")}
                    className={cn(
                      "px-6 py-2 text-white rounded-xl text-sm font-bold shadow-sm active:scale-95 transition-all",
                      activeProfile.type === 'dependent' ? "bg-purple-600 shadow-purple-100" : "bg-[#13AD98]"
                    )}
                  >
                    Save
                  </button>
                </div>
              </div>

              {/* User Preview Card */}
              <div className={cn(
                "rounded-[24px] p-5 border flex items-center gap-4 shadow-sm",
                activeProfile.type === 'dependent' ? "bg-white border-purple-100" : "bg-white border text-[#13AD98]/20"
              )}>
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-xl",
                  activeProfile.type === 'dependent' ? "bg-purple-600" : "bg-[#13AD98]"
                )}>
                  {activeProfile.firstName[0]}{activeProfile.lastName[0]}
                </div>
                <div>
                  <h3 className={cn(
                    "text-[18px] font-black tracking-tight",
                    activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                  )}>
                    {activeProfile.firstName} {activeProfile.lastName}
                  </h3>
                  <p className="text-[13px] font-bold text-gray-400 uppercase tracking-wide">
                    DOB: 05/14/2010
                  </p>
                </div>
              </div>

              {/* Full Form Sections */}
              <div className="space-y-6">
                {/* Basic Information */}
                <div className={cn(
                  "rounded-[32px] p-7 shadow-sm border space-y-6",
                  activeProfile.type === 'dependent' ? "bg-white border-purple-100" : "bg-white border-[#26C2A9]/20"
                )}>
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-11 h-11 rounded-2xl flex items-center justify-center shrink-0",
                      activeProfile.type === 'dependent' ? "bg-purple-50" : "bg-[#E0F7F6]"
                    )}>
                      <User className={cn(
                        "w-5 h-5",
                        activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                      )} />
                    </div>
                    <div className="space-y-1">
                      <h2 className={cn(
                        "text-[18px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>Basic Information</h2>
                      <p className="text-[13px] font-bold text-gray-400 leading-tight">
                        Tell us who you are. This helps us personalize your experience.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-2">
                    <InputField label="First Name" required value={activeProfile.firstName} showCheck />
                    <InputField label="Last Name" required value={activeProfile.lastName} showCheck />
                    <InputField label="Date of Birth" required value="05/14/2010" showCheck />
                    
                    <div className="space-y-2">
                      <label className="text-[15px] font-black text-gray-700">Gender</label>
                      <div className="relative">
                        <select className={cn(
                          "w-full rounded-[18px] px-5 py-4 text-[15px] font-bold appearance-none focus:outline-none transition-all",
                          activeProfile.type === 'dependent' ? "bg-white border border-purple-100 text-purple-900" : "bg-white border border-[#B2DFDB] text-[#0A4D45]"
                        )}>
                          <option>Select</option>
                          <option>Male</option>
                          <option>Female</option>
                        </select>
                        <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    <InputField label="Pronouns" placeholder="e.g. She/Her" />
                    <InputField label="Preferred Name" value="-" />
                  </div>
                </div>

                {/* How to Reach You */}
                <div className={cn(
                  "rounded-[32px] p-7 shadow-sm border space-y-6",
                  activeProfile.type === 'dependent' ? "bg-white border-purple-100" : "bg-white border-[#26C2A9]/20"
                )}>
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-11 h-11 rounded-2xl flex items-center justify-center shrink-0",
                      activeProfile.type === 'dependent' ? "bg-purple-50" : "bg-[#E0F7F6]"
                    )}>
                      <Phone className={cn(
                        "w-5 h-5",
                        activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                      )} />
                    </div>
                    <div className="space-y-1">
                      <h2 className={cn(
                        "text-[18px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>How to Reach You</h2>
                      <p className="text-[13px] font-bold text-gray-400 leading-tight">
                        We'll use these to send reminders and important updates.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <InputField label="Email Address" value="sarah.thompson@example.com" />
                    <InputField label="Phone Number" required value="6546578768" showCheck />
                  </div>
                </div>

                {/* Where You Live */}
                <div className={cn(
                  "rounded-[32px] p-7 shadow-sm border space-y-6",
                  activeProfile.type === 'dependent' ? "bg-white border-purple-100" : "bg-white border-[#26C2A9]/20"
                )}>
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-11 h-11 rounded-2xl flex items-center justify-center shrink-0",
                      activeProfile.type === 'dependent' ? "bg-purple-50" : "bg-[#E0F7F6]"
                    )}>
                      <MapPin className={cn(
                        "w-5 h-5",
                        activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                      )} />
                    </div>
                    <div className="space-y-1">
                      <h2 className={cn(
                        "text-[18px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>Where You Live</h2>
                      <p className="text-[13px] font-bold text-gray-400 leading-tight">
                        Your current residential address.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <InputField label="Street Address" />
                    <InputField label="City" />
                    <InputField label="State" />
                    <InputField label="Zip Code" />
                  </div>
                </div>

                {/* In Case of Emergency */}
                <div className={cn(
                  "rounded-[32px] p-7 shadow-sm border space-y-6",
                  activeProfile.type === 'dependent' ? "bg-white border-purple-100" : "bg-white border-[#26C2A9]/20"
                )}>
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-11 h-11 rounded-2xl flex items-center justify-center shrink-0",
                      activeProfile.type === 'dependent' ? "bg-purple-50" : "bg-[#E0F7F6]"
                    )}>
                      <ShieldAlert className={cn(
                        "w-5 h-5",
                        activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                      )} />
                    </div>
                    <div className="space-y-1">
                      <h2 className={cn(
                        "text-[18px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>In Case of Emergency</h2>
                      <p className="text-[13px] font-bold text-gray-400 leading-tight">
                        Who should we call if something happens?
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <InputField label="Contact Name" />
                    <InputField label="Contact Phone" />
                    <InputField label="Relationship" placeholder="e.g. Spouse, Parent" />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : view === "profile" ? (
            <motion.div
              key="profile-view"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h1 className={cn(
                  "text-[28px] font-black tracking-tight",
                  activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                )}>Profile</h1>
                <button 
                  onClick={() => setView("edit_profile")}
                  className={cn(
                    "text-white px-6 py-2 rounded-xl text-sm font-bold shadow-sm active:scale-95 transition-all",
                    activeProfile.type === 'dependent' ? "bg-purple-600 shadow-purple-100" : "bg-[#13AD98]"
                  )}
                >
                  Update
                </button>
              </div>

              {/* Active Profile Card */}
              <div className={cn(
                "rounded-[24px] p-4 border flex items-center gap-4",
                activeProfile.type === 'dependent' ? "bg-white border-purple-100" : "bg-white border border-[#B2DFDB]"
              )}>
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-xl ring-4",
                  activeProfile.type === 'dependent' ? "bg-purple-600 ring-purple-100" : "bg-[#13AD98] ring-[#13AD98]/10"
                )}>
                  {activeProfile.firstName[0]}{activeProfile.lastName[0]}
                </div>
                <div>
                  <h3 className={cn(
                    "text-[17px] font-black tracking-tight",
                    activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                  )}>
                    {activeProfile.firstName} {activeProfile.lastName}
                  </h3>
                  <p className="text-[13px] font-bold text-gray-400 uppercase tracking-wide">
                    DOB: 05/14/2010
                  </p>
                </div>
              </div>

              {/* Basic Info Section */}
              <div className={cn(
                "rounded-[32px] p-8 shadow-sm border space-y-8 relative overflow-hidden",
                activeProfile.type === 'dependent' ? "bg-white border-purple-100" : "bg-white border border-[#26C2A9]/20"
              )}>
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                    activeProfile.type === 'dependent' ? "bg-purple-50" : "bg-[#E0F7F6]"
                  )}>
                    <User className={cn(
                      "w-6 h-6",
                      activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                    )} />
                  </div>
                  <div className="space-y-1">
                    <h2 className={cn(
                      "text-xl font-bold",
                      activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                    )}>Basic Information</h2>
                    <p className="text-[14px] font-bold text-gray-500 leading-snug">
                      Tell us who you are. This helps us personalize your experience.
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    { label: "First Name", value: activeProfile.firstName },
                    { label: "Last Name", value: activeProfile.lastName },
                    { label: "Date of Birth", value: "05/14/2010" }
                  ].map((field, idx) => (
                    <div key={idx} className="space-y-1">
                      <p className="text-[13px] font-bold text-gray-400 uppercase tracking-wide">{field.label}</p>
                      <p className={cn(
                        "text-[16px] font-black",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>{field.value || "-"}</p>
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={() => setView("edit_profile")}
                  className={cn(
                    "w-full py-4 border-2 font-bold rounded-2xl transition-colors",
                    activeProfile.type === 'dependent' ? "border-purple-100 text-purple-600 hover:bg-purple-50" : "border-[#13AD98]/20 text-[#13AD98] hover:bg-[#13AD98]/5"
                  )}
                >
                  Edit Information
                </button>
              </div>

              <button 
                onClick={() => setView("settings")}
                className={cn(
                  "w-full py-4 border font-bold rounded-2xl flex items-center justify-center gap-2",
                  activeProfile.type === 'dependent' ? "bg-white border-purple-50 text-purple-600" : "bg-white border border-[#B2DFDB]/50 text-gray-500"
                )}
              >
                <SettingsIcon className="w-5 h-5" /> Settings
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="settings-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
               {/* Settings Header Card */}
               <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-card p-6 text-white shadow-app bg-app-primary relative overflow-hidden"
              >
                <div className="relative z-10">
                  <h1 className="text-[24px] font-bold">Settings</h1>
                  <p className="text-white/90 text-sm font-medium mt-1">Manage your preferences.</p>
                </div>
              </motion.div>

              {/* Notification Section */}
              <div className={cn(
                "rounded-[24px] p-6 shadow-sm border space-y-5",
                activeProfile.type === 'dependent' ? "bg-white border-purple-50" : "bg-white border border-[#B2DFDB]/30"
              )}>
                <h3 className={cn(
                  "text-xl font-bold",
                  activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                )}>Notifications</h3>
                
                {[
                  { title: "SMS Notifications", desc: "Receive text alerts for time-sensitive messages." },
                  { title: "Push Notifications", desc: "Receive alerts on your device." }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-2 pt-2 border-t border-[#B2DFDB]/20 first:border-0 first:pt-0">
                    <div className="flex items-center justify-between">
                      <h4 className={cn(
                        "text-[17px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>{item.title}</h4>
                      <div className={cn(
                        "w-12 h-6 rounded-full relative cursor-pointer transition-colors",
                        activeProfile.type === 'dependent' ? "bg-purple-100" : "bg-gray-200"
                      )}>
                        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>
                    <p className="text-[13px] font-bold text-gray-400 max-w-[240px]">{item.desc}</p>
                    <div className={cn(
                      "h-[1px] w-full mt-2",
                      activeProfile.type === 'dependent' ? "bg-purple-100" : "bg-[#13AD98]/20"
                    )} />
                  </div>
                ))}
              </div>

               {/* Security Section */}
               <div className={cn(
                 "rounded-[24px] p-6 shadow-sm border space-y-5",
                 activeProfile.type === 'dependent' ? "bg-white border-purple-50" : "bg-white border border-[#B2DFDB]/30"
               )}>
                <h3 className={cn(
                  "text-xl font-bold",
                  activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                )}>Security & Login</h3>
                
                <div className="flex flex-col gap-2 pt-2">
                  <div className="flex items-center justify-between">
                    <h4 className={cn(
                      "text-[17px] font-bold",
                      activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                    )}>Biometric Login</h4>
                    <div className={cn(
                      "w-12 h-6 rounded-full relative cursor-pointer transition-colors",
                      activeProfile.type === 'dependent' ? "bg-purple-100" : "bg-gray-200"
                    )}>
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                  <p className="text-[13px] font-bold text-gray-400">Use Face ID or Fingerprint to sign in.</p>
                  <div className={cn(
                    "h-[1px] w-full mt-2",
                    activeProfile.type === 'dependent' ? "bg-purple-100" : "bg-[#13AD98]/20"
                  )} />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <h4 className={cn(
                      "text-[17px] font-bold",
                      activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                    )}>Password</h4>
                    <p className="text-[13px] font-bold text-gray-400">Last changed 3 months ago.</p>
                  </div>
                  <button className={cn(
                    "px-4 py-2 rounded-xl text-sm font-bold border transition-all active:scale-95",
                    activeProfile.type === 'dependent' ? "bg-purple-50 text-purple-600 border-purple-100" : "bg-[#FFF1F2] text-[#EB445A] border-[#EB445A]/20"
                  )}>
                    Change Password
                  </button>
                </div>
              </div>

              {/* Sign Out Button */}
              <button 
                onClick={handleSignOut}
                className={cn(
                  "w-full py-4 font-black rounded-2xl border-2 flex items-center justify-center gap-2 active:scale-[0.98] transition-all text-lg shadow-sm",
                  activeProfile.type === 'dependent' ? "bg-white text-purple-600 border-purple-200 shadow-purple-50" : "bg-white text-[#EB445A] border-[#EB445A]/30"
                )}
              >
                Sign out
              </button>

              <button 
                onClick={() => setView("profile")}
                className={cn(
                  "w-full text-center font-bold hover:underline",
                  activeProfile.type === 'dependent' ? "text-purple-600" : "text-teal-600"
                )}
              >
                Back to Profile
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Sparkle Button */}
      <button 
        className={cn(
          "fixed bottom-24 right-4 w-14 h-14 rounded-2xl text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all z-40",
          activeProfile.type === 'dependent' ? "bg-purple-600" : "bg-[#0D8E7D]"
        )}
      >
        <Sparkles className="w-6 h-6" />
      </button>

      <BottomNav />
    </div>
  );
}
