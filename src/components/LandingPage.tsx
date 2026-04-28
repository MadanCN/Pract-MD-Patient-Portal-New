import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowRight, Calendar, MessageSquare, FileText, UserPlus, 
  Users, Plus, ChevronRight, LogOut, Settings, Loader2, 
  Sparkles, Check, ChevronLeft, X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Header, BottomNav } from "./Layout";
import { LOGO_URL } from "../constants";
import { useProfile } from "../context/ProfileContext";
import { cn } from "../lib/utils";
import { auth } from "../lib/firebase";
import { signOut } from "firebase/auth";

// --- Sub-components ---

function WelcomeModal({ onComplete }: { onComplete: () => void }) {
  const steps = [
    { title: "Complete your profile", description: "Fill in your basic info, contact details, and emergency contact so your care team knows you." },
    { title: "Submit required forms", description: "Complete your assigned forms to help us provide you with the best possible care." },
    { title: "Upload your documents", description: "Add your insurance card, photo ID, and any relevant prior medical records." }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-[2px]"
    >
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        className="bg-white rounded-t-card sm:rounded-card w-full max-w-md overflow-hidden shadow-2xl p-8 pb-10 space-y-8"
      >
        <div className="text-center space-y-3 pt-2">
          <h2 className="text-[28px] font-bold text-gray-900 leading-tight tracking-tight">
            Welcome to Penfield Psychiatry! 👋
          </h2>
          <p className="text-[15px] font-medium text-gray-500 max-w-[280px] mx-auto">
            Complete these 3 steps to prepare for your first visit.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, idx) => (
            <div key={idx} className="flex gap-5 items-start">
              <div className="w-12 h-12 rounded-[14px] bg-[#D1F7F1] text-[#13AD98] flex items-center justify-center font-bold text-xl shrink-0">
                {idx + 1}
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-gray-900 text-[17px]">{step.title}</h3>
                <p className="text-[14px] text-gray-500 leading-normal font-medium">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={onComplete}
          className="w-full py-4.5 bg-[#6E6AA8] text-white rounded-button font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#6E6AA8]/20 active:scale-[0.98] transition-all text-lg"
        >
          Got it, Let's Start <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    </motion.div>
  );
}

// --- Main Page ---

export default function LandingPage() {
  const navigate = useNavigate();
  const { user, account, activeProfile, refreshAccount, updateOnboarding, updateProfile, loading: profileLoading } = useProfile();
  const [showWelcome, setShowWelcome] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  useEffect(() => {
    if (user && !activeProfile && !profileLoading) {
      navigate("/onboarding-profile");
    }
  }, [user, activeProfile, profileLoading, navigate]);

  useEffect(() => {
    if (account && !account.hasSeenWelcome) {
      setShowWelcome(true);
    } else if (activeProfile && activeProfile.type === 'dependent' && !activeProfile.hasSeenTour) {
      // Trigger new 5-step tour for children
      setTourStep(1);
    } else {
      setTourStep(0);
    }
  }, [account, activeProfile]);

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/");
  };

  const completeWelcome = async () => {
    setShowWelcome(false);
    await updateOnboarding({ hasSeenWelcome: true });
  };

  const nextTourStep = async () => {
    const next = tourStep + 1;
    if (next <= 5) {
      setTourStep(next);
    } else {
      if (activeProfile && updateProfile) {
        await updateProfile(activeProfile.id, { hasSeenTour: true });
      }
      setTourStep(0);
    }
  };

  const prevTourStep = () => {
    if (tourStep > 1) {
      setTourStep(tourStep - 1);
    }
  };

  if (profileLoading || (user && !activeProfile)) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
      </div>
    );
  }

  if (user && activeProfile) {
    return (
      <div className="flex-1 flex flex-col pt-0 transition-colors duration-500 w-full h-screen relative overflow-hidden bg-gradient-to-b from-[#F3E8FF] via-[#F5F3FF] to-white">
        <Header />
        
        {/* Tour Backdrop */}
        <AnimatePresence>
          {(tourStep >= 1 && tourStep <= 5) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-[45] backdrop-blur-[1px]"
              onClick={nextTourStep}
            />
          )}
        </AnimatePresence>

        {/* Tour Popover Step 1: Profile Switcher (Global) */}
        <AnimatePresence>
          {tourStep === 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              className="fixed top-24 left-1/2 -translate-x-1/2 w-[320px] z-[70] bg-white rounded-3xl p-7 shadow-2xl border border-gray-100"
            >
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-l border-t border-gray-100" />
              
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 leading-tight">You're in {activeProfile.firstName}'s profile</h3>
                <div className="flex items-center gap-2">
                  <span className="text-purple-600 font-bold text-sm min-w-[30px] text-center">{tourStep}/5</span>
                  <button onClick={nextTourStep} className="p-1 text-purple-600 hover:text-purple-800 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <p className="text-[#6B7280] text-[15px] leading-relaxed mb-8 font-medium">
                All information submitted here is stored under {activeProfile.firstName}'s profile. To view or edit your own data, tap this button to switch profiles.
              </p>

              <button 
                onClick={nextTourStep}
                className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all text-lg shadow-lg shadow-purple-200"
              >
                Got it <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-2 pb-32 space-y-6 relative">
          
          {/* Getting Started Progress */}
          <div className="relative">
            <motion.div 
              id="getting-started"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "bg-white border rounded-card p-6 shadow-sm transition-all duration-300",
                tourStep === 2 ? "relative z-[55] border-white ring-8 ring-white/20 shadow-2xl scale-[1.02]" : "border-purple-100"
              )}
            >
              <div className="flex items-center justify-between mb-6 px-1">
                <h2 className="text-[22px] font-bold tracking-tight text-purple-900">Getting Started</h2>
                <span className="text-sm font-semibold text-[#8E8AC6]">0 of 3 complete</span>
              </div>
              
              <div className="flex gap-3">
                {[
                  { label: "Complete profile", step: 1, active: true },
                  { label: "Forms (0/3)", step: 2, active: false },
                  { label: "Upload documents", step: 3, active: false }
                ].map((item, idx) => (
                  <div 
                    key={idx} 
                    className="flex-1 border rounded-xl py-5 px-2 flex flex-col items-center gap-3 text-center transition-all cursor-pointer bg-purple-50/30 border-purple-100 hover:bg-purple-100/50"
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0",
                      item.active 
                        ? "bg-[#6E6AA8] text-white"
                        : "bg-white border-2 border-purple-200 text-[#6E6AA8]"
                    )}>
                      {item.step}
                    </div>
                    <span className="text-[11px] font-bold leading-tight px-1 text-purple-700">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tour Popover Step 2: Roadmap */}
            <AnimatePresence>
              {tourStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  className="absolute top-full left-0 right-0 mt-4 z-[70] bg-white rounded-3xl p-7 shadow-2xl border border-gray-100"
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-l border-t border-gray-100" />
                  
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">Your setup roadmap</h3>
                    <div className="flex items-center gap-2">
                      <button onClick={prevTourStep} className="p-1 text-gray-300 hover:text-gray-600 transition-colors">
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <span className="text-purple-600 font-bold text-sm min-w-[30px] text-center">{tourStep}/5</span>
                      <button onClick={nextTourStep} className="p-1 text-purple-600 hover:text-purple-800 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-[#6B7280] text-[15px] leading-relaxed mb-8 font-medium">
                    Complete all 3 steps shown here to reach 100% profile completion - the more we know, the better care your team can provide. Tap any step to get started.
                  </p>

                  <button 
                    onClick={nextTourStep}
                    className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all text-lg shadow-lg shadow-purple-200"
                  >
                    Got it <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Greeting Card */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="overflow-hidden rounded-card p-5 text-white shadow-app bg-app-primary transition-all duration-300"
            >
              <div className="relative flex justify-between items-start mb-5">
                <div className="space-y-1.5 pr-2">
                  <h1 className="text-[24px] font-bold leading-tight tracking-tight">
                    Good Morning,<br />{activeProfile.firstName}
                  </h1>
                  <p className="text-white/80 text-[13px] font-medium leading-relaxed max-w-[210px]">
                    {activeProfile.type === 'dependent' 
                      ? "Help our team know about your child — the more complete your child profile, the better care we provide."
                      : "Help our team know about you — the more complete your profile, the better care we provide."
                    }
                  </p>
                </div>
                
                <div 
                  id="progress-circle"
                  className={cn(
                    "relative shrink-0 transition-all duration-300 rounded-full mt-1",
                    tourStep === 3 ? "z-[55] ring-8 ring-white/20 scale-110 shadow-2xl bg-[#6E6AA8]" : ""
                  )}
                >
                  <div className="w-[76px] h-[76px] rounded-full border-[6px] border-white/20 flex flex-col items-center justify-center">
                    <div className="absolute inset-0 border-[6px] border-white rounded-full" style={{ clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 50%)' }} />
                    <span className="text-xs font-bold text-white">25%</span>
                    <span className="text-[7px] font-bold uppercase tracking-tighter text-center leading-none text-white/90">Profile<br/>Completed</span>
                  </div>
                </div>
              </div>
  
              <button 
                onClick={() => navigate("/profile")}
                className="w-full rounded-xl py-3 text-[14px] font-bold transition-all flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30"
              >
                Complete Your Profile <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Tour Popover Step 3: Progress Circle */}
            <AnimatePresence>
              {tourStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  className="absolute top-full left-0 right-0 mt-4 z-[70] bg-white rounded-3xl p-7 shadow-2xl border border-gray-100"
                >
                  <div className="absolute -top-2 right-[12%] w-4 h-4 bg-white rotate-45 border-l border-t border-gray-100" />
                  
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">Your Profile Progress</h3>
                    <div className="flex items-center gap-2">
                      <button onClick={prevTourStep} className="p-1 text-gray-300 hover:text-gray-600 transition-colors">
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <span className="text-purple-600 font-bold text-sm min-w-[30px] text-center">{tourStep}/5</span>
                      <button onClick={nextTourStep} className="p-1 text-purple-600 hover:text-purple-800 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-[#6B7280] text-[15px] leading-relaxed mb-8 font-medium">
                    Tap the progress circle to see what's contributing to your profile completion.
                  </p>

                  <button 
                    onClick={nextTourStep}
                    className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all text-lg shadow-lg shadow-purple-200"
                  >
                    Got it <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Activity List */}
          <div className="relative">
            <motion.div 
              id="activity-list"
              className={cn(
                "space-y-4 transition-all duration-300",
                tourStep === 5 ? "relative z-[55] scale-[1.02]" : ""
              )}
            >
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 bg-[#EB445A] rounded-full shrink-0" />
                  <div>
                    <h3 className="text-[15px] font-bold text-gray-900">Complete Your Profile</h3>
                    <p className="text-[13px] font-medium text-gray-400">Help us get to know you better</p>
                  </div>
                </div>
                <button className={cn(
                  "px-7 py-2.5 text-white rounded-xl text-sm font-bold shadow-sm",
                  activeProfile.type === 'dependent' ? "bg-purple-600" : "bg-[#0D8E7D]"
                )}>
                  Start
                </button>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50 cursor-pointer active:scale-[0.98] transition-transform space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      activeProfile.type === 'dependent' ? "bg-purple-50" : "bg-teal-50"
                    )}>
                      <FileText className={cn(
                        "w-6 h-6",
                        activeProfile.type === 'dependent' ? "text-purple-500" : "text-teal-500"
                      )} />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-gray-900">Forms</h3>
                      <p className="text-[13px] font-medium text-gray-400">2 required pending</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-[#EB445A] bg-red-50 px-2.5 py-1 rounded-md uppercase tracking-wide">2 required</span>
                </div>
                
                <div className="space-y-3">
                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                     <div className={cn(
                       "h-full w-[10%] transition-all duration-1000",
                       activeProfile.type === 'dependent' ? "bg-purple-500" : "bg-teal-500"
                     )} />
                  </div>
                  <div className="flex justify-end items-center text-[11px] font-bold text-gray-400">
                    <span>0 of 2 done</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tour Popover Step 5: Next Step */}
            <AnimatePresence>
              {tourStep === 5 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  className="absolute bottom-full left-0 right-0 mb-6 z-[70] bg-white rounded-3xl p-7 shadow-2xl border border-gray-100"
                >
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r border-b border-gray-100" />
                  
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900 leading-tight">Know what to do next?</h3>
                    <div className="flex items-center gap-2">
                       <button onClick={prevTourStep} className="p-1 text-gray-300 hover:text-gray-600 transition-colors">
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <span className="text-purple-600 font-bold text-sm min-w-[30px] text-center">{tourStep}/5</span>
                      <button onClick={nextTourStep} className="p-1 text-purple-600 hover:text-purple-800 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-[#6B7280] text-[15px] leading-relaxed mb-8 font-medium">
                    We'll always keep your next step front and center here. Right now, start by completing your profile.
                  </p>

                  <button 
                    onClick={nextTourStep}
                    className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all text-lg shadow-lg shadow-purple-200"
                  >
                    Finish <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* AI Floating Button */}
          <div className="relative">
            <button 
              id="iris-button"
              className={cn(
                "fixed bottom-24 right-4 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all",
                activeProfile.type === 'dependent' ? "bg-purple-600" : "bg-[#0D8E7D]",
                tourStep === 4 ? "z-[60] ring-8 ring-purple-600/20 scale-110" : "z-[40]"
              )}
              onClick={tourStep === 4 ? nextTourStep : undefined}
            >
              <Sparkles className="w-6 h-6 text-white" />
            </button>

            {/* Tour Popover Step 4: IRIS */}
            <AnimatePresence>
              {tourStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: 10 }}
                  className="fixed bottom-40 right-4 w-[280px] z-[70] bg-white rounded-3xl p-6 shadow-2xl border border-gray-100"
                >
                  <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white rotate-45 border-r border-b border-gray-100" />
                  
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-1.5">
                      Meet Agent IRIS <Sparkles className="w-4 h-4 text-purple-500 fill-purple-500" />
                    </h3>
                    <div className="flex items-center gap-2">
                       <button onClick={prevTourStep} className="p-1 text-gray-300 hover:text-gray-600 transition-colors">
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-purple-600 font-bold text-[11px] min-w-[24px] text-center">{tourStep}/5</span>
                      <button onClick={nextTourStep} className="p-1 text-purple-600 hover:text-purple-800 transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-[#6B7280] text-[13px] leading-relaxed mb-6 font-medium">
                    IRIS is your AI health assistant. Tap the sparkle button anytime for instant help with forms or questions.
                  </p>

                  <button 
                    onClick={nextTourStep}
                    className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-lg shadow-purple-100 text-sm"
                  >
                    Got it <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        <AnimatePresence>
          {showWelcome && <WelcomeModal onComplete={completeWelcome} />}
        </AnimatePresence>
        
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col pt-24 h-full overflow-hidden">
      <Header />
      
      <div className="px-6 pb-6 text-center space-y-6 flex-1 overflow-y-auto no-scrollbar">
        {/* Landing content remains the same or slightly adjusted */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center"
        >
          <div className="w-16 h-16 rounded-full p-2 bg-white card-shadow mb-4">
             <img src={LOGO_URL} alt="Logo" className="w-full h-full object-cover rounded-full" />
          </div>
        </motion.div>

        <h1 className="text-3xl font-black text-gray-900 tracking-tight leading-tight">
          Your Health,<br />One Click Away
        </h1>
        
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button onClick={() => navigate("/signin")} className="btn-primary">Sign In <ArrowRight className="w-4 h-4 ml-1" /></button>
          <button onClick={() => navigate("/signup")} className="btn-outline"><UserPlus className="w-4 h-4 mr-1" /> Create Account</button>
        </div>
      </div>
    </div>
  );
}
