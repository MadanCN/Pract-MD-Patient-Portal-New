import { ReactNode, useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  Bell, 
  Home, 
  Calendar as CalendarIcon, 
  FileText, 
  FolderOpen, 
  MessageCircle, 
  User,
  Users,
  Settings,
  LogOut,
  UserCircle,
  ChevronDown,
  Plus
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LOGO_URL } from "../constants";
import { useProfile } from "../context/ProfileContext";
import { cn } from "../lib/utils";
import { auth } from "../lib/firebase";
import { signOut } from "firebase/auth";

export function Header() {
  const { activeProfile, user, account, switchProfile, isProfileSwitcherVisible } = useProfile();
  const navigate = useNavigate();
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (switcherRef.current && !switcherRef.current.contains(event.target as Node)) {
        setIsSwitcherOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setIsAccountMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const handleSwitch = async (profileId: string) => {
    await switchProfile(profileId);
    setIsSwitcherOpen(false);
  };

  return (
    <div className="relative flex flex-col w-full z-50">
      <header className="px-6 pt-8 pb-3 flex items-center justify-between transition-all duration-300 bg-transparent">
        <div onClick={() => navigate("/")} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-11 h-11 rounded-full border-2 border-white/20 p-1 bg-white flex items-center justify-center overflow-hidden shadow-sm">
            <img 
              src={LOGO_URL} 
              alt="Penfield Logo" 
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* PROFILE SWITCHER (Center Button) */}
        {activeProfile && isProfileSwitcherVisible && (
          <div className="relative" ref={switcherRef}>
            <div 
              id="profile-switcher"
              onClick={() => {
                setIsSwitcherOpen(!isSwitcherOpen);
                setIsAccountMenuOpen(false);
              }}
              className="bg-white rounded-[24px] py-1.5 pl-1.5 pr-4 flex items-center gap-3 shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-all active:scale-[0.98]"
            >
              <div className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center text-white text-[13px] font-black shrink-0",
                activeProfile.type === 'dependent' ? "bg-indigo-600" : "bg-[#13AD98]"
              )}>
                {activeProfile.firstName[0]}{activeProfile.lastName[0]}
              </div>
              <div className="flex flex-col min-w-[60px]">
                <span className="text-[14px] font-black text-gray-900 leading-tight">{activeProfile.firstName}</span>
                <span className="text-[11px] font-bold text-gray-400 leading-none mt-0.5 capitalize">{activeProfile.type}</span>
              </div>
              <motion.div
                animate={{ rotate: isSwitcherOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="ml-1"
              >
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </motion.div>
            </div>

            <AnimatePresence>
              {isSwitcherOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  style={{ maxWidth: '90vw' }}
                  className="absolute top-full mt-3 w-72 bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden z-[100] left-0"
                >
                  <div className="bg-white max-h-[70vh] overflow-y-auto no-scrollbar">
                    <p className="text-[13px] font-bold text-indigo-800 px-6 pt-6 pb-4">Switch Profile to</p>
                    <div className="space-y-0.5">
                      {account?.profiles.map((profile) => (
                        <button
                          key={profile.id}
                          onClick={() => handleSwitch(profile.id)}
                          className={cn(
                            "w-full flex items-center gap-4 px-6 py-4 transition-all text-left group",
                            activeProfile?.id === profile.id 
                              ? "bg-indigo-50/50" 
                              : "hover:bg-gray-50"
                          )}
                        >
                          <div className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center text-[15px] font-black text-white shrink-0 shadow-sm",
                            profile.type === 'dependent' ? "bg-indigo-400" : "bg-[#13AD98]"
                          )}>
                            {profile.firstName[0]}{profile.lastName[0]}
                          </div>
                          <div className="flex-1 overflow-hidden">
                            <p className="text-[16px] font-black text-gray-900 truncate">
                              {profile.firstName} {profile.lastName}
                            </p>
                            <p className="text-[14px] font-bold text-gray-400 leading-tight">
                              {profile.type === 'self' ? 'Your profile' : `${profile.type.charAt(0).toUpperCase() + profile.type.slice(1)} - Age 15`}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                    
                    <button 
                      onClick={() => { navigate("/family"); setIsSwitcherOpen(false); }}
                      className="w-full flex items-center gap-4 px-6 py-5 border-t border-gray-50 hover:bg-gray-50 transition-all text-left"
                    >
                      <div className="w-12 h-12 rounded-full border-2 border-dashed border-gray-200 flex items-center justify-center shrink-0">
                        <Plus className="w-5 h-5 text-gray-400" />
                      </div>
                      <span className="text-[16px] font-black text-[#0D8E7D]">Add family member</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="flex items-center gap-3">
          <button className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center transition-all border",
            activeProfile?.type === 'dependent' 
              ? "bg-purple-100/50 border-purple-200 text-purple-700" 
              : "bg-white/20 backdrop-blur-sm border-white/30 text-teal-800"
          )}>
            < Bell className={cn(
              "w-5 h-5",
              activeProfile?.type === 'dependent' ? "text-purple-600" : "text-[#0A4D45]"
            )} />
          </button>
          
          {/* ACCOUNT MENU (Avatar Trigger) */}
          <div className="relative" ref={accountRef}>
            <div 
              onClick={() => {
                setIsAccountMenuOpen(!isAccountMenuOpen);
                setIsSwitcherOpen(false);
              }}
              className={cn(
                "w-10 h-10 rounded-full overflow-hidden border border-gray-100 shadow-sm cursor-pointer active:scale-95 transition-all",
                isAccountMenuOpen ? "ring-2 ring-indigo-500 ring-offset-2" : ""
              )}
            >
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" 
                alt="Avatar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <AnimatePresence>
              {isAccountMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="absolute top-14 right-0 w-72 bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden z-[100]"
                >
                  <div className="p-6 pb-4 border-b border-gray-50">
                    <p className="text-[16px] font-black text-gray-900 leading-tight">
                      {activeProfile?.firstName} {activeProfile?.lastName}
                    </p>
                    <p className="text-[13px] font-bold text-gray-400 mt-0.5">{user?.email}</p>
                  </div>

                  <div className="p-2">
                    <button 
                      onClick={() => { navigate("/profile"); setIsAccountMenuOpen(false); }}
                      className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 rounded-[20px] transition-all text-left"
                    >
                      <UserCircle className="w-5 h-5 text-gray-400" />
                      <span className="text-[15px] font-bold text-gray-700">My Profile</span>
                    </button>
                    <button 
                      onClick={() => { navigate("/family"); setIsAccountMenuOpen(false); }}
                      className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 rounded-[20px] transition-all text-left"
                    >
                      <Users className="w-5 h-5 text-gray-400" />
                      <span className="text-[15px] font-bold text-gray-700">Family Members</span>
                    </button>
                    <button 
                      onClick={() => { navigate("/profile", { state: { view: 'settings' } }); setIsAccountMenuOpen(false); }}
                      className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 rounded-[20px] transition-all text-left"
                    >
                      <Settings className="w-5 h-5 text-gray-400" />
                      <span className="text-[15px] font-bold text-gray-700">Settings</span>
                    </button>
                    <div className="h-[1px] bg-gray-100 my-2 mx-4" />
                    <button 
                      onClick={() => { handleSignOut(); setIsAccountMenuOpen(false); }}
                      className="w-full flex items-center gap-3 p-4 hover:bg-red-50 rounded-[20px] transition-all text-left text-red-500"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="text-[15px] font-bold">Log Out</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>
 
      {/* Viewing Profile Banner */}
      {activeProfile && activeProfile.type === 'dependent' && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-6 mt-1 mb-2 bg-[#F2F1FF] rounded-full px-4 py-2.5 flex items-center justify-between border border-indigo-50 shadow-sm"
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[11px] font-black shrink-0">
              {activeProfile.firstName[0]}{activeProfile.lastName[0]}
            </div>
            <p className="text-[13px] font-bold text-indigo-900 truncate">
              <span className="opacity-50 font-medium">Viewing </span>
              {activeProfile.firstName} {activeProfile.lastName}'s profile
            </p>
          </div>
          <div className="pl-4 shrink-0">
            <span className="text-[12px] font-black text-indigo-400 capitalize tracking-tighter">
              {activeProfile.type} <span className="opacity-30 mx-0.5">·</span> Age 15
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const { activeProfile } = useProfile();
  const isDependent = activeProfile?.type === 'dependent';

  const navItems = [
    { icon: <Home className="w-6 h-6" />, label: "Home", path: "/" },
    { icon: <CalendarIcon className="w-6 h-6" />, label: "Appts", path: "/appointments" },
    { icon: <FileText className="w-6 h-6" />, label: "Forms", path: "/forms" },
    { icon: <FolderOpen className="w-6 h-6" />, label: "Docs", path: "/documents" },
    { icon: <MessageCircle className="w-6 h-6" />, label: "Messages", path: "/messages" },
    { icon: <User className="w-6 h-6" />, label: "Profile", path: "/profile" },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 px-2 py-4 pb-10 flex items-center justify-between z-40 rounded-t-[40px] shadow-[0_-8px_40px_rgba(0,0,0,0.06)]">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all flex-1",
              isActive 
                ? (isDependent ? "text-purple-700" : "text-[#0D8E7D]") 
                : (isDependent ? "text-purple-300" : "text-gray-400 hover:text-gray-600")
            )}
          >
            <div className={cn(
              "p-1 rounded-xl transition-all duration-300",
              isActive 
                ? (isDependent ? "text-purple-700" : "text-[#0D8E7D]") 
                : (isDependent ? "text-purple-300" : "text-[#7BBEB5]")
            )}>
              {item.icon}
            </div>
            <span className={cn(
              "text-[10px] font-bold tracking-tight",
              isActive 
                ? (isDependent ? "text-purple-700" : "text-[#0D8E7D]") 
                : (isDependent ? "text-purple-300" : "text-[#7BBEB5]")
            )}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto py-8 text-center text-xs text-primary-teal/80">
      <p className="mb-2">© 2026 Penfield Psychiatry. All rights reserved.</p>
      <div className="flex items-center justify-center gap-3">
        <a href="#" className="underline">Privacy policy</a>
        <span>•</span>
        <a href="#" className="underline">Terms and Conditions</a>
      </div>
    </footer>
  );
}

export function MobileFrame({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#FAFAFA] flex items-center justify-center min-h-screen w-full font-sans py-6">
      <main className="iphone-16-frame shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] relative bg-white overflow-hidden flex flex-col rounded-[50px] ring-1 ring-black/5">
        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
          {children}
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-black rounded-full z-[100] opacity-[0.1] pointer-events-none" />
      </main>
    </div>
  );
}
