import { motion } from "motion/react";
import { Header, BottomNav } from "./Layout";
import { useProfile } from "../context/ProfileContext";
import { cn } from "../lib/utils";
import { Calendar, Check, ArrowRight } from "lucide-react";

export default function Appointments() {
  const { activeProfile } = useProfile();

  if (!activeProfile) return null;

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
            <h1 className="text-[24px] font-bold">Appointment</h1>
            <p className="text-white/90 text-sm font-medium mt-1">Manage your visits!</p>
          </div>
        </motion.div>

        {/* Content Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-card p-8 shadow-app space-y-8 border border-purple-100"
        >
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-20 h-20 rounded-full flex items-center justify-center bg-purple-50">
              <Calendar className="w-10 h-10 text-[#6E6AA8]" />
            </div>
            
            <h2 className="text-2xl font-bold text-purple-900">Appointments Coming Soon!</h2>
          </div>

          <div className="border rounded-[24px] p-6 space-y-5 bg-purple-50/30 border-purple-100">
            <h3 className="font-bold text-lg mb-2 text-[#6E6AA8]">What's coming your way:</h3>
            
            <div className="space-y-4">
              {[
                "Book & manage appointments online",
                "Join virtual video visits",
                "Browse your provider directory",
                "Smart appointment reminders",
                "Family appointment management"
              ].map((text, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 bg-purple-100">
                    <Check className="w-4 h-4 text-[#6E6AA8]" />
                  </div>
                  <span className="font-medium text-[15px] text-purple-900/80">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-gray-500 font-medium">
            Need to book now? Call us at <span className="font-bold text-[#6E6AA8]">(555) 123-4567</span>
          </p>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
