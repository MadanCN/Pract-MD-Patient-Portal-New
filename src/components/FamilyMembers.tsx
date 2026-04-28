import { motion } from "motion/react";
import { Header, BottomNav } from "./Layout";
import { useProfile } from "../context/ProfileContext";
import { cn } from "../lib/utils";
import { Info, Plus, Sparkles } from "lucide-react";

export default function Family() {
  const { activeProfile, account, switchProfile } = useProfile();

  if (!activeProfile) return null;

  const familyMembers = account?.profiles || [];

  return (
    <div className="flex-1 flex flex-col pt-0 transition-colors duration-500 w-full h-screen relative overflow-hidden bg-gradient-to-b from-[#F3E8FF] via-[#F5F3FF] to-white">
      <Header />
      
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-2 pb-32 space-y-6 relative">
        {/* Header Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-card p-6 text-white shadow-app bg-app-primary relative overflow-hidden"
        >
          <div className="relative z-10">
            <h1 className="text-[24px] font-bold">Family</h1>
            <p className="text-white/90 text-sm font-medium mt-1">You can add family Member</p>
          </div>
        </motion.div>

        {/* Info Banner */}
        <motion.div
           initial={{ opacity: 0, scale: 0.98 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-purple-50 rounded-[24px] p-5 flex gap-4 border border-purple-100 shadow-sm"
        >
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 border border-purple-200 shadow-sm">
            <Info className="w-5 h-5 text-[#6E6AA8]" />
          </div>
          <p className="text-[14px] font-bold text-purple-900 leading-relaxed">
            After adding a family member, you stay on your own profile. Use the profile switcher in the top bar to manage their forms and documents.
          </p>
        </motion.div>

        {/* Family Members List */}
        <div className="space-y-4">
          {familyMembers.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => switchProfile(member.id)}
              className={cn(
                "bg-white rounded-[24px] p-5 shadow-sm border flex items-center gap-4 active:scale-[0.98] transition-all cursor-pointer",
                activeProfile.id === member.id ? "border-[#13AD98] ring-1 ring-[#13AD98]/10 bg-[#F0FDFD]/30" : "border-[#B2DFDB]/20"
              )}
            >
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-xl",
                "bg-[#6E6AA8]"
              )}>
                {member.firstName[0]}{member.lastName[0]}
              </div>
              <div className="flex-1">
                <h3 className="text-[17px] font-black text-purple-900 tracking-tight">
                  {member.firstName} {member.lastName}
                  {activeProfile.id === member.id && (
                    <span className="ml-2 text-[10px] font-bold text-[#6E6AA8] bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200 bg-white">Active</span>
                  )}
                </h3>
                <p className="text-[14px] font-bold text-gray-400 capitalize">
                  {member.type === 'myself' ? "Primary account · Guardian" : "Dependent"}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Add Family Member card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-purple-50/30 rounded-[24px] p-8 border-2 border-dashed border-purple-200 flex flex-col items-center gap-4 text-center cursor-pointer hover:bg-white transition-colors"
          >
            <div className="w-14 h-14 rounded-full border-2 border-purple-200 border-dashed flex items-center justify-center text-purple-400">
              <Plus className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-[17px] font-black text-purple-900">Add family member</h3>
              <p className="text-[13px] font-bold text-gray-400">Guardian can fill forms on their behalf</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Sparkle Button */}
      <button 
        className="fixed bottom-24 right-4 w-14 h-14 rounded-2xl bg-[#6E6AA8] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all z-40"
      >
        <Sparkles className="w-6 h-6" />
      </button>

      <BottomNav />
    </div>
  );
}
