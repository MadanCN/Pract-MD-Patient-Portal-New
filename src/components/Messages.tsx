import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Header, BottomNav } from "./Layout";
import { useProfile } from "../context/ProfileContext";
import { cn } from "../lib/utils";
import { 
  MessageCircle, 
  HelpCircle, 
  Calendar, 
  Pill, 
  Shield, 
  Sparkles,
  ChevronLeft,
  MoreHorizontal,
  Paperclip,
  Send,
  Check,
  X
} from "lucide-react";

export default function Messages() {
  const { activeProfile } = useProfile();
  const [view, setView] = useState<'options' | 'list' | 'chat'>('options');
  const [activeMessage, setActiveMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      id: 1,
      sender: "Penfield Psychiatry",
      initials: "PP",
      text: "Hi, I have a general health question & would like to speak with someone from the care team.",
      time: "10:30 AM",
      isMe: false
    }
  ]);

  if (!activeProfile) return null;

  const handleSendMessage = () => {
    if (!activeMessage.trim()) return;
    const newMessage = {
      id: chatHistory.length + 1,
      sender: activeProfile.name,
      initials: activeProfile.name.split(' ').map(n => n[0]).join(''),
      text: activeMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    setChatHistory([...chatHistory, newMessage]);
    setActiveMessage("");
  };

  const options = [
    { icon: <HelpCircle className="w-5 h-5" />, label: "General Inquiry" },
    { icon: <Calendar className="w-5 h-5" />, label: "Reschedule Appointment" },
    { icon: <Pill className="w-5 h-5" />, label: "Medication Refill" },
    { icon: <Shield className="w-5 h-5" />, label: "General Inquiry" },
  ];

  const handleOptionClick = (label: string) => {
    if (label === "General Inquiry") {
      setView('chat');
    }
  };

  const conversationList = [
    {
      id: 1,
      sender: "Penfield Psychiatry",
      initials: "PP",
      preview: chatHistory[chatHistory.length - 1]?.text.substring(0, 30) + "...",
      time: chatHistory[chatHistory.length - 1]?.time
    }
  ];

  if (view === 'chat') {
    return (
      <div className={cn(
        "flex-1 flex flex-col pt-0 w-full h-screen relative bg-slate-50",
        activeProfile.type === 'dependent' ? "bg-purple-50/30" : "bg-teal-50/30"
      )}>
        <Header />
        
        {/* Main Chat Container */}
        <div className="flex-1 flex flex-col relative px-4 pt-1 pb-24 overflow-hidden mt-2">
          {/* THE CARD */}
          <div className="flex-1 bg-white rounded-t-[32px] rounded-b-[24px] shadow-sm border border-gray-100 flex flex-col overflow-hidden">
            
            {/* CHAT HEADER (Solid Top Bar) */}
            <div className="h-[72px] bg-app-primary flex items-center px-5 shrink-0">
              <button 
                onClick={() => setView('list')}
                className="text-white/80 hover:text-white transition-colors mr-3"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center font-bold text-[14px] text-[#4B49AC]">
                    PP
                  </div>
                  {/* Online Indicator */}
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#4ADE80] border-2 border-[#4B49AC] rounded-full" />
                </div>
                <h2 className="text-white font-bold text-[17px] tracking-tight">Penfield Psychiatry</h2>
              </div>
            </div>

            {/* CHAT AREA (Messages) */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 bg-[#F8F9FA] scroll-smooth">
              
              {/* TODAY DIVIDER */}
              <div className="flex items-center gap-4 my-8">
                <div className="h-[1px] bg-gray-200 flex-1" />
                <span className="text-[13px] font-bold text-gray-400 capitalize">Today</span>
                <div className="h-[1px] bg-gray-200 flex-1" />
              </div>

              {/* MESSAGES */}
              <div className="space-y-6">
                <AnimatePresence initial={false}>
                  {chatHistory.map((msg) => (
                    <motion.div 
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-center"
                    >
                      <div className={cn(
                        "px-6 py-4 rounded-[24px] max-w-[70%] text-[14.5px] font-medium leading-relaxed shadow-sm",
                        msg.isMe 
                          ? "bg-indigo-600 text-white" 
                          : "bg-[#F2F1FF] text-gray-700"
                      )}>
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* INPUT SECTION (Fixed Bottom) */}
            <div className="p-4 bg-white border-t border-gray-50">
              <div className="h-14 bg-white border border-indigo-100 rounded-[16px] px-4 flex items-center gap-3 focus-within:border-indigo-400 focus-within:ring-1 focus-within:ring-indigo-100 transition-all">
                <input 
                  type="text" 
                  placeholder="Type a message"
                  className="flex-1 text-[15px] font-bold text-gray-700 placeholder:text-gray-300 bg-transparent outline-none"
                  value={activeMessage}
                  onChange={(e) => setActiveMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                
                <div className="flex items-center gap-4 ml-2">
                  {/* Divider Line */}
                  <div className="w-[1px] h-6 bg-gray-200" />
                  
                  <button className="text-gray-400 hover:text-indigo-600 transition-colors">
                    <Paperclip className="w-6 h-6 rotate-45" />
                  </button>
                  
                  <button 
                    onClick={handleSendMessage}
                    disabled={!activeMessage.trim()}
                    className={cn(
                      "transition-all duration-200",
                      activeMessage.trim() ? "text-indigo-600 scale-110" : "text-gray-300 opacity-50"
                    )}
                  >
                    <Send className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  return (
    <div className={cn(
      "flex-1 flex flex-col pt-0 transition-colors duration-500 w-full h-screen relative overflow-hidden",
      activeProfile.type === 'dependent' 
        ? "bg-gradient-to-b from-[#F3E8FF] via-[#F5F3FF] to-white" 
        : "bg-gradient-to-b from-[#DAF5F4] via-[#F0FDFA] to-white"
    )}>
      <Header />
      
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-2 pb-32 space-y-6 relative">
        {/* Header Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-card p-6 text-white shadow-app bg-app-primary relative overflow-hidden"
        >
          <div className="relative z-10">
            <h1 className="text-[24px] font-bold">Message</h1>
            <p className="text-white/90 text-sm font-medium mt-1">We're here to assist you.</p>
          </div>
        </motion.div>

        {view === 'options' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className={cn(
              "backdrop-blur-sm rounded-[32px] p-8 shadow-sm border flex flex-col items-center gap-6",
              activeProfile.type === 'dependent' ? "bg-purple-50/50 border-purple-100" : "bg-[#F0FDFD]/60 border border-[#26C2A9]/20"
            )}
          >
            <div className={cn(
              "w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm border",
              activeProfile.type === 'dependent' ? "text-purple-600 border-purple-100" : "text-[#13AD98] border-[#26C2A9]/10"
            )}>
              <MessageCircle className="w-8 h-8" />
            </div>

            <div className="text-center space-y-3">
              <h2 className={cn(
                "text-[22px] font-black tracking-tight uppercase",
                activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
              )}>How Can We Help You?</h2>
              <p className={cn(
                "text-[17px] font-bold leading-snug",
                activeProfile.type === 'dependent' ? "text-purple-600" : "text-gray-500"
              )}>
                Select an option below to start a conversation with our care team.
              </p>
            </div>

            <div className="w-full space-y-3">
              {options.map((option, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => handleOptionClick(option.label)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    "w-full bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border text-left transition-all group",
                    activeProfile.type === 'dependent' ? "border-purple-50 hover:border-purple-300" : "border-[#E0F2F1] hover:border-[#13AD98]/30"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl bg-transparent flex items-center justify-center text-gray-400 transition-colors shrink-0",
                    activeProfile.type === 'dependent' ? "group-hover:text-purple-600" : "group-hover:text-[#13AD98]"
                  )}>
                    {option.icon}
                  </div>
                  <span className={cn(
                    "text-[17px] font-bold flex-1",
                    activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                  )}>
                    {option.label}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "rounded-[32px] p-2 border min-h-[400px]",
              activeProfile.type === 'dependent' ? "bg-white/90 border-purple-100" : "bg-white/80 border border-[#26C2A9]/10"
            )}
          >
            {conversationList.map((msg) => (
              <button
                key={msg.id}
                onClick={() => setView('chat')}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-[28px] border hover:bg-opacity-80 transition-colors text-left",
                  activeProfile.type === 'dependent' ? "bg-purple-50 border-white hover:bg-purple-100" : "bg-[#E0F2F1]/40 border border-white hover:bg-[#E0F2F1]/60"
                )}
              >
                <div className={cn(
                  "w-14 h-14 rounded-full flex items-center justify-center font-bold text-[18px] shrink-0",
                  activeProfile.type === 'dependent' ? "bg-purple-200 text-purple-600" : "bg-[#B2EBF2] text-[#13AD98]"
                )}>
                  {msg.initials}
                </div>
                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h4 className={cn(
                      "text-[16px] font-black truncate",
                      activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                    )}>{msg.sender}</h4>
                    <span className="text-[11px] font-bold text-[#94A3B8]">{msg.time}</span>
                  </div>
                  <p className="text-[13px] font-bold text-[#94A3B8] truncate leading-tight">
                    {msg.preview}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>
        )}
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
