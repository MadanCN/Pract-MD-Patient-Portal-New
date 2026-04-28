import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Header, BottomNav } from "./Layout";
import { useProfile } from "../context/ProfileContext";
import { cn } from "../lib/utils";
import { 
  FileText, 
  Sparkles, 
  Clock, 
  Check, 
  ArrowLeft,
  ChevronRight,
  Send,
  X
} from "lucide-react";
import { LOGO_URL } from "../constants";

export default function Forms() {
  const { activeProfile } = useProfile();
  const [activeTab, setActiveTab] = useState("All");
  const [selectedForm, setSelectedForm] = useState<any | null>(null);
  const [formAnswers, setFormAnswers] = useState<Record<string, any>>({});
  const [completedForms, setCompletedForms] = useState<number[]>([]);

  const isInProgress = (formId: number) => {
    if (isCompleted(formId)) return false;
    // For the demo, we'll assume "Patient Health Information" (ID 1) is the one being filled
    // If there are any answers and it's not completed, it's in progress
    return formId === 1 && Object.keys(formAnswers).length > 0;
  };

  const isCompleted = (formId: number) => {
    return completedForms.includes(formId);
  };

  const handleFormSubmit = () => {
    if (selectedForm) {
      setCompletedForms([...completedForms, selectedForm.id]);
      setSelectedForm(null);
      // Clear answers for the next form or demo purpose
      // setFormAnswers({}); 
    }
  };

  const toggleCheckbox = (section: string, question: string, option: string) => {
    const key = `${section}-${question}`;
    const current = formAnswers[key] || [];
    const updated = current.includes(option)
      ? current.filter((o: string) => o !== option)
      : [...current, option];
    setFormAnswers({ ...formAnswers, [key]: updated });
  };

  const setRadio = (section: string, question: string, option: string) => {
    const key = `${section}-${question}`;
    setFormAnswers({ ...formAnswers, [key]: option });
  };

  const setTextInput = (key: string, value: string) => {
    setFormAnswers({ ...formAnswers, [key]: value });
  };

  if (!activeProfile) return null;

  const tabs = ["All", "Required", "In-progress", "Completed"];

  const forms = [
    { 
      id: 1, 
      title: "Patient Health Information", 
      type: "Patient Intake", 
      status: "Required",
      color: "#F59E0B"
    },
    { 
      id: 2, 
      title: "Mental Health Information", 
      type: "Patient Intake", 
      status: "Start",
      color: "#13AD98"
    },
    { 
      id: 3, 
      title: "PHQ-9", 
      type: "Clinical Assessment", 
      status: "Start",
      color: "#13AD98"
    },
    { 
      id: 4, 
      title: "Modified Mini Screen", 
      type: "Clinical Assessment", 
      status: "Start",
      color: "#13AD98"
    }
  ];

  return (
    <div className="flex-1 flex flex-col pt-0 transition-colors duration-500 w-full h-screen relative overflow-hidden bg-gradient-to-b from-[#F3E8FF] via-[#F5F3FF] to-white">
      <Header />
      
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-2 pb-32 space-y-6 relative">
        <AnimatePresence mode="wait">
          {!selectedForm ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-card p-6 text-white shadow-app bg-app-primary relative overflow-hidden"
              >
                <div className="relative z-10">
                  <h1 className="text-[24px] font-bold">Forms</h1>
                  <p className="text-white/90 text-sm font-medium mt-1">Securely manage your health records.</p>
                </div>
              </motion.div>

              <div className="flex items-center justify-between px-2 bg-transparent">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "pb-2 px-1 text-sm font-bold transition-all border-b-2",
                      activeTab === tab 
                        ? (activeProfile.type === 'dependent' ? "text-purple-600 border-purple-600" : "text-[#13AD98] border-[#13AD98]")
                        : "text-gray-500 border-transparent"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {activeTab === "All" && forms.map((form, idx) => (
                  <FormCard 
                    key={form.id} 
                    form={form} 
                    idx={idx} 
                    onStart={() => setSelectedForm(form)} 
                    isInProgress={isInProgress(form.id)}
                    isCompleted={isCompleted(form.id)}
                  />
                ))}

                {activeTab === "Required" && forms.filter(f => f.status === "Required").map((form, idx) => (
                  <FormCard 
                    key={form.id} 
                    form={form} 
                    idx={idx} 
                    onStart={() => setSelectedForm(form)} 
                    isInProgress={isInProgress(form.id)}
                    isCompleted={isCompleted(form.id)}
                  />
                ))}

                {activeTab === "In-progress" && (
                  <>
                    {forms.some(f => isInProgress(f.id)) ? (
                      forms.filter(f => isInProgress(f.id)).map((form, idx) => (
                        <FormCard 
                          key={form.id} 
                          form={form} 
                          idx={idx} 
                          onStart={() => setSelectedForm(form)} 
                          isInProgress={true}
                        />
                      ))
                    ) : (
                      <EmptyState 
                        icon={<div className="w-20 h-20 rounded-full border-2 border-dashed border-[#26C2A9]/40 flex items-center justify-center text-[#26C2A9] mb-4">
                          <Clock className="w-10 h-10" />
                        </div>}
                        title="Nothing in progress yet"
                        description="Start a form and it'll appear here while you work on it"
                        onViewAll={() => setActiveTab("All")}
                      />
                    )}
                  </>
                )}

                {activeTab === "Completed" && (
                  <>
                    {forms.some(f => isCompleted(f.id)) ? (
                      forms.filter(f => isCompleted(f.id)).map((form, idx) => (
                        <FormCard 
                          key={form.id} 
                          form={form} 
                          idx={idx} 
                          onStart={() => setSelectedForm(form)} 
                          isCompleted={true}
                        />
                      ))
                    ) : (
                      <EmptyState 
                        icon={<div className="w-16 h-16 rounded-full bg-[#26C2A9] flex items-center justify-center text-white mb-4">
                          <Check className="w-10 h-10" />
                        </div>}
                        title="No completed forms yet"
                        description="Forms you finish will show up here for your records."
                        onViewAll={() => setActiveTab("All")}
                      />
                    )}
                  </>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className={cn(
                "bg-white rounded-[32px] p-6 shadow-sm flex flex-col gap-6",
                activeProfile.type === 'dependent' ? "border-purple-100" : "border-[#26C2A9]/20"
              )}>
                <div className="flex items-center justify-between">
                  {isCompleted(selectedForm.id) ? (
                    <div className="space-y-1">
                      <h2 className={cn(
                        "text-[19px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>Intake form</h2>
                      <p className="text-[13px] font-bold text-gray-400">Submitted on: 12/28/2025</p>
                      <div className="inline-block px-3 py-1 rounded-lg bg-[#FEF3C7] text-[#D97706] text-[11px] font-black uppercase tracking-wider mt-1">
                        Pending Review
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setSelectedForm(null)}
                      className={cn(
                        "flex items-center gap-2 font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                      )}
                    >
                      <ArrowLeft className="w-5 h-5" /> Back
                    </button>
                  )}
                  
                  {isCompleted(selectedForm.id) ? (
                    <button 
                      onClick={() => setSelectedForm(null)}
                      className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  ) : (
                    <button 
                      onClick={handleFormSubmit}
                      className={cn(
                        "flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm",
                        activeProfile.type === 'dependent' ? "bg-purple-600" : "bg-[#13AD98]"
                      )}
                    >
                      Submit Form <Check className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className={cn(
                  "border rounded-[24px] p-1 overflow-hidden h-[70vh]",
                  activeProfile.type === 'dependent' ? "border-purple-100" : "border-[#26C2A9]/20"
                )}>
                  <div className={cn(
                    "bg-white rounded-[22px] p-6 space-y-8 overflow-y-auto h-full no-scrollbar",
                    isCompleted(selectedForm.id) && "pointer-events-none opacity-90"
                  )}>
                    <div className="flex items-center gap-3 mb-8">
                       <img src={LOGO_URL} alt="Logo" className="w-8 h-8 rounded-full border border-gray-100" />
                       <span className={cn(
                         "text-[17px] font-black",
                         activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                       )}>Penfield Psychiatry</span>
                    </div>

                    <div className="space-y-4">
                      <h2 className={cn(
                        "text-2xl font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>{selectedForm.title}</h2>
                      <p className="text-[14px] font-bold text-gray-500 leading-snug">
                        This intake form helps us understand your needs, background, and goals before your first visit.
                      </p>
                    </div>

                    {/* Section 1: Service and Healthcare Information */}
                    <div className="space-y-6">
                      <div className="text-white p-4 rounded-xl font-bold text-[17px] bg-gradient-to-br from-[#6E6AA8] to-[#8E8AC6]">
                        Service and Healthcare Information
                      </div>

                      <div className="space-y-4">
                        <label className={cn(
                          "text-[15px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                        )}>
                          1. What services are you interested in? (Select all that apply) *
                        </label>
                        <div className="grid grid-cols-1 gap-3">
                          {[
                            "Medication Management",
                            "Talk Therapy",
                            "Transcranial Magnetic Stimulation (TMS)",
                            "Spravato",
                            "Neuropsychiatric Testing",
                            "ADHD Services",
                            "Other"
                          ].map((option, i) => {
                            const isChecked = (formAnswers['services-1'] || []).includes(option);
                            const mainColor = activeProfile.type === 'dependent' ? "purple" : "teal";
                            const mainHex = activeProfile.type === 'dependent' ? "#9333ea" : "#13AD98";
                            return (
                              <div 
                                key={i} 
                                className="flex items-center gap-3 cursor-pointer group"
                                onClick={() => toggleCheckbox('services', '1', option)}
                              >
                                <div className={cn(
                                  "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all",
                                  isChecked 
                                    ? (activeProfile.type === 'dependent' ? "bg-purple-600 border-purple-600" : "bg-[#13AD98] border-[#13AD98]") 
                                    : (activeProfile.type === 'dependent' ? "border-gray-200 group-hover:border-purple-600" : "border-gray-200 group-hover:border-[#13AD98]")
                                )}>
                                  {isChecked && <Check className="w-4 h-4 text-white" />}
                                </div>
                                <span className={cn(
                                  "text-[15px] font-bold transition-colors",
                                  isChecked 
                                    ? (activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]") 
                                    : (activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]")
                                )}>{option}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className={cn(
                          "text-[17px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                        )}>Primary Care Provider</label>
                        <div className="space-y-3">
                          <input 
                            type="text" 
                            placeholder="Provider Name" 
                            value={formAnswers['pcp-name'] || ''}
                            onChange={(e) => setTextInput('pcp-name', e.target.value)}
                            className={cn(
                              "w-full border rounded-2xl px-6 py-4 text-[15px] font-bold focus:outline-none",
                              activeProfile.type === 'dependent' ? "bg-purple-50/30 border-purple-100 text-purple-900" : "bg-[#F5FBFB] border-[#B2DFDB] text-[#0A4D45]"
                            )} 
                          />
                          <input 
                            type="text" 
                            placeholder="Practice Name" 
                            value={formAnswers['pcp-practice'] || ''}
                            onChange={(e) => setTextInput('pcp-practice', e.target.value)}
                            className={cn(
                              "w-full border rounded-2xl px-6 py-4 text-[15px] font-bold focus:outline-none",
                              activeProfile.type === 'dependent' ? "bg-purple-50/30 border-purple-100 text-purple-900" : "bg-[#F5FBFB] border-[#B2DFDB] text-[#0A4D45]"
                            )} 
                          />
                          <input 
                            type="text" 
                            placeholder="Contact Number" 
                            value={formAnswers['pcp-phone'] || ''}
                            onChange={(e) => setTextInput('pcp-phone', e.target.value)}
                            className={cn(
                              "w-full border rounded-2xl px-6 py-4 text-[15px] font-bold focus:outline-none",
                              activeProfile.type === 'dependent' ? "bg-purple-50/30 border-purple-100 text-purple-900" : "bg-[#F5FBFB] border-[#B2DFDB] text-[#0A4D45]"
                            )} 
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className={cn(
                          "text-[17px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                        )}>Pharmacy Information</label>
                        <div className="space-y-3">
                          <input 
                            type="text" 
                            placeholder="Pharmacy Name" 
                            value={formAnswers['pharmacy-name'] || ''}
                            onChange={(e) => setTextInput('pharmacy-name', e.target.value)}
                            className={cn(
                              "w-full border rounded-2xl px-6 py-4 text-[15px] font-bold focus:outline-none",
                              activeProfile.type === 'dependent' ? "bg-purple-50/30 border-purple-100 text-purple-900" : "bg-[#F5FBFB] border-[#B2DFDB] text-[#0A4D45]"
                            )} 
                          />
                          <input 
                            type="text" 
                            placeholder="Pharmacy Phone" 
                            value={formAnswers['pharmacy-phone'] || ''}
                            onChange={(e) => setTextInput('pharmacy-phone', e.target.value)}
                            className={cn(
                              "w-full border rounded-2xl px-6 py-4 text-[15px] font-bold focus:outline-none",
                              activeProfile.type === 'dependent' ? "bg-purple-50/30 border-purple-100 text-purple-900" : "bg-[#F5FBFB] border-[#B2DFDB] text-[#0A4D45]"
                            )} 
                          />
                          <textarea 
                            placeholder="Please provide your pharmacy address" 
                            rows={3} 
                            value={formAnswers['pharmacy-address'] || ''}
                            onChange={(e) => setTextInput('pharmacy-address', e.target.value)}
                            className={cn(
                              "w-full border rounded-2xl px-6 py-4 text-[15px] font-bold focus:outline-none resize-none",
                              activeProfile.type === 'dependent' ? "bg-purple-50/30 border-purple-100 text-purple-900" : "bg-[#F5FBFB] border-[#B2DFDB] text-[#0A4D45]"
                            )} 
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className={cn(
                          "text-[17px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                        )}>Insurance Information</label>
                        <div className="space-y-3">
                          <p className={cn(
                            "text-[15px] font-black",
                            activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                          )}>Do you have an Insurance? *</p>
                          <div className="flex flex-col gap-3">
                            {["Yes", "Self-pay"].map((opt) => {
                              const isSelected = formAnswers['insurance-has'] === opt;
                              return (
                                <div 
                                  key={opt} 
                                  className="flex items-center gap-3 cursor-pointer group"
                                  onClick={() => setRadio('insurance', 'has', opt)}
                                >
                                  <div className={cn(
                                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                    isSelected 
                                      ? (activeProfile.type === 'dependent' ? "border-purple-600" : "border-[#13AD98]") 
                                      : (activeProfile.type === 'dependent' ? "border-gray-200 group-hover:border-purple-600" : "border-gray-200 group-hover:border-[#13AD98]")
                                  )}>
                                    {isSelected && <div className={cn(
                                      "w-3 h-3 rounded-full",
                                      activeProfile.type === 'dependent' ? "bg-purple-600" : "bg-[#13AD98]"
                                    )} />}
                                  </div>
                                  <span className={cn(
                                    "text-[15px] font-bold transition-colors",
                                    isSelected 
                                      ? (activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]") 
                                      : (activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]")
                                  )}>{opt}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Basic Information */}
                    <div className="space-y-6">
                      <div className="text-white p-4 rounded-xl font-bold text-[17px] bg-gradient-to-br from-[#6E6AA8] to-[#8E8AC6]">
                        Basic Information
                      </div>

                      <div className="space-y-4">
                        <label className={cn(
                          "text-[15px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                        )}>1. Employment Status *</label>
                        <div className="flex flex-col gap-3">
                          {["Full-time", "Part-time", "Looking for work", "Disability", "Retired", "Student"].map((opt) => {
                            const isChecked = (formAnswers['employment-1'] || []).includes(opt);
                            return (
                              <div 
                                key={opt} 
                                className="flex items-center gap-3 cursor-pointer group"
                                onClick={() => toggleCheckbox('employment', '1', opt)}
                              >
                                <div className={cn(
                                  "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all",
                                  isChecked 
                                    ? (activeProfile.type === 'dependent' ? "bg-purple-600 border-purple-600" : "bg-[#13AD98] border-[#13AD98]") 
                                    : (activeProfile.type === 'dependent' ? "border-gray-200 group-hover:border-purple-600" : "border-gray-200 group-hover:border-[#13AD98]")
                                )}>
                                  {isChecked && <Check className="w-4 h-4 text-white" />}
                                </div>
                                <span className={cn(
                                  "text-[15px] font-bold transition-colors",
                                  isChecked 
                                    ? (activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]") 
                                    : (activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]")
                                )}>{opt}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className={cn(
                          "text-[15px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                        )}>How did you hear about us? *</label>
                        <div className="flex flex-col gap-3">
                          {["Self", "Mental Health Therapist", "PCP / Family Physician", "Advertisement / Social Media", "Other"].map((opt) => {
                            const isChecked = (formAnswers['referral-1'] || []).includes(opt);
                            return (
                              <div 
                                key={opt} 
                                className="flex items-center gap-3 cursor-pointer group"
                                onClick={() => toggleCheckbox('referral', '1', opt)}
                              >
                                <div className={cn(
                                  "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all",
                                  isChecked 
                                    ? (activeProfile.type === 'dependent' ? "bg-purple-600 border-purple-600" : "bg-[#13AD98] border-[#13AD98]") 
                                    : (activeProfile.type === 'dependent' ? "border-gray-200 group-hover:border-purple-600" : "border-gray-200 group-hover:border-[#13AD98]")
                                )}>
                                  {isChecked && <Check className="w-4 h-4 text-white" />}
                                </div>
                                <span className={cn(
                                  "text-[15px] font-bold transition-colors",
                                  isChecked 
                                    ? (activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]") 
                                    : (activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]")
                                )}>{opt}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Section 3: Mental Health Information */}
                    <div className="space-y-6">
                      <div className="text-white p-4 rounded-xl font-bold text-[17px] bg-gradient-to-br from-[#6E6AA8] to-[#8E8AC6]">
                        Mental Health Information
                      </div>

                      <div className="space-y-4">
                        <label className={cn(
                          "text-[15px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                        )}>Primary Mental Health Concerns (in your own words) *</label>
                        <textarea 
                          placeholder="Please describe your primary concerns....." 
                          rows={4} 
                          value={formAnswers['concerns-primary'] || ''}
                          onChange={(e) => setTextInput('concerns-primary', e.target.value)}
                          className={cn(
                            "w-full border rounded-2xl px-6 py-4 text-[15px] font-bold focus:outline-none resize-none",
                            activeProfile.type === 'dependent' ? "bg-purple-50/30 border-purple-100 text-purple-900" : "bg-[#F5FBFB] border-[#B2DFDB] text-[#0A4D45]"
                          )} 
                        />
                      </div>

                      <div className="space-y-4">
                        <label className={cn(
                          "text-[15px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                        )}>What brings you here today? (Select all that apply) *</label>
                        <div className="flex flex-col gap-3">
                          {[
                            "Address specific symptoms (e.g., anxiety, depression)",
                            "Cope with a recent life stressor",
                            "Explore past experiences or trauma",
                            "Improve relationships",
                            "Personal growth and self-discovery",
                            "Manage a diagnosed mental health condition",
                            "Explore psychedelic integration",
                            "Other"
                          ].map((opt) => {
                            const isChecked = (formAnswers['concerns-reasons'] || []).includes(opt);
                            return (
                              <div 
                                key={opt} 
                                className="flex items-center gap-3 cursor-pointer group"
                                onClick={() => toggleCheckbox('concerns', 'reasons', opt)}
                              >
                                <div className={cn(
                                  "w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all shrink-0",
                                  isChecked 
                                    ? (activeProfile.type === 'dependent' ? "bg-purple-600 border-purple-600" : "bg-[#13AD98] border-[#13AD98]") 
                                    : (activeProfile.type === 'dependent' ? "border-gray-200 group-hover:border-purple-600" : "border-gray-200 group-hover:border-[#13AD98]")
                                )}>
                                  {isChecked && <Check className="w-4 h-4 text-white" />}
                                </div>
                                <span className={cn(
                                  "text-[15px] font-bold transition-colors leading-tight",
                                  isChecked 
                                    ? (activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]") 
                                    : (activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]")
                                )}>{opt}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className={cn(
                          "text-[15px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                        )}>Please elaborate on your reason for seeking care *</label>
                        <textarea 
                          placeholder="Please provide more details about what you hope to achieve..." 
                          rows={4} 
                          value={formAnswers['concerns-elaboration'] || ''}
                          onChange={(e) => setTextInput('concerns-elaboration', e.target.value)}
                          className={cn(
                            "w-full border rounded-2xl px-6 py-4 text-[15px] font-bold focus:outline-none resize-none",
                            activeProfile.type === 'dependent' ? "bg-purple-50/30 border-purple-100 text-purple-900" : "bg-[#F5FBFB] border-[#B2DFDB] text-[#0A4D45]"
                          )} 
                        />
                      </div>
                    </div>

                    {/* Section 4: Risk Assessment */}
                    <div className="space-y-6">
                      <div className="text-white p-4 rounded-xl font-bold text-[17px] bg-gradient-to-br from-[#6E6AA8] to-[#8E8AC6]">
                        Risk Assessment
                      </div>

                      {[
                        "1. In the past week, have you experienced thoughts of harming yourself?",
                        "2. In the past week, have you experienced thoughts of harming others?",
                        "3. Do you currently have access to means (e.g., weapons, medications) to harm yourself or others?",
                        "4. Have you had any recent psychiatric hospitalizations or emergency mental health interventions?",
                        "5. Are you currently experiencing any active substance use that interferes with your daily functioning or safety?"
                      ].map((question, qIdx) => (
                        <div key={qIdx} className="space-y-4">
                          <label className={cn(
                            "text-[15px] font-black leading-snug",
                            activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                          )}>{question}</label>
                          <div className="flex flex-col gap-3">
                            {["Yes", "No", "Prefer not to answer"].map((opt) => {
                              const isSelected = formAnswers[`risk-${qIdx}`] === opt;
                              return (
                                <div 
                                  key={opt} 
                                  className="flex items-center gap-3 cursor-pointer group"
                                  onClick={() => setRadio('risk', `${qIdx}`, opt)}
                                >
                                  <div className={cn(
                                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                    isSelected 
                                      ? (activeProfile.type === 'dependent' ? "border-purple-600" : "border-[#13AD98]") 
                                      : (activeProfile.type === 'dependent' ? "border-gray-200 group-hover:border-purple-600" : "border-gray-200 group-hover:border-[#13AD98]")
                                  )}>
                                    {isSelected && <div className={cn(
                                      "w-3 h-3 rounded-full",
                                      activeProfile.type === 'dependent' ? "bg-purple-600" : "bg-[#13AD98]"
                                    )} />}
                                  </div>
                                  <span className={cn(
                                    "text-[15px] font-bold transition-colors",
                                    isSelected 
                                      ? (activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]") 
                                      : (activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]")
                                  )}>{opt}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}

                      <div className="space-y-4">
                        <label className={cn(
                          "text-[15px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                        )}>If yes, please provide details...</label>
                        <textarea 
                          placeholder="Please provide more details about what you hope to achieve..." 
                          rows={4} 
                          value={formAnswers['risk-details'] || ''}
                          onChange={(e) => setTextInput('risk-details', e.target.value)}
                          className={cn(
                            "w-full border rounded-2xl px-6 py-4 text-[15px] font-bold focus:outline-none resize-none",
                            activeProfile.type === 'dependent' ? "bg-purple-50/30 border-purple-100 text-purple-900" : "bg-[#F5FBFB] border-[#B2DFDB] text-[#0A4D45]"
                          )} 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button 
        className="fixed bottom-24 right-4 w-14 h-14 rounded-2xl bg-[#6E6AA8] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all z-40"
      >
        <Sparkles className="w-6 h-6" />
      </button>

      <BottomNav />
    </div>
  );
}

interface FormCardProps {
  key?: any;
  form: any;
  idx: number;
  onStart: () => void;
  isInProgress?: boolean;
  isCompleted?: boolean;
}

function FormCard({ form, idx, onStart, isInProgress, isCompleted }: FormCardProps) {
  const { activeProfile } = useProfile();
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05 }}
      className={cn(
        "bg-white rounded-[24px] p-5 border shadow-sm transition-all flex flex-col gap-4",
        form.status === "Required" && !isCompleted ? "border-[#F59E0B]/50 ring-1 ring-[#F59E0B]/20" : "border-[#B2DFDB]/30"
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
          form.status === "Required" && !isCompleted ? "bg-[#FFF7ED]" : "bg-gray-50"
        )}>
          {isCompleted ? (
            <Check className="w-6 h-6 text-[#6E6AA8]" />
          ) : (
            <FileText className={cn(
              "w-6 h-6",
              form.status === "Required" ? "text-[#F59E0B]" : "text-gray-400"
            )} />
          )}
        </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h3 className={cn(
            "text-[17px] font-black tracking-tight",
            isCompleted 
              ? "text-purple-700"
              : form.status === "Required" ? "text-[#C2410C]" : "text-purple-900"
          )}>{form.title}</h3>
          {form.status === "Required" && !isCompleted && (
            <span className="text-[10px] font-black text-[#C2410C] bg-[#FFF7ED] px-2.5 py-1 rounded-md uppercase tracking-wider border border-[#F59E0B]/20">
              Required
            </span>
          )}
          {isCompleted && (
            <span className="text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider border text-purple-600 bg-purple-50 border-purple-100">
              Approved
            </span>
          )}
        </div>
        <p className="text-[13px] font-bold text-gray-400">{form.type}</p>
      </div>
    </div>
    
    {isCompleted ? (
      <button 
        onClick={onStart}
        className="w-full py-3 rounded-xl text-white font-black transition-all active:scale-[0.98] shadow-md bg-purple-600 shadow-purple-200"
      >
        View
      </button>
    ) : (
      <button 
        onClick={onStart}
        className={cn(
          "w-full py-3 rounded-xl text-white font-black transition-all active:scale-[0.98] shadow-md",
          isInProgress 
            ? "bg-purple-500 shadow-purple-100"
            : form.status === "Required" ? "bg-[#F97316] shadow-md shadow-[#F97316]/20" 
            : "bg-purple-600 shadow-purple-200"
        )}
      >
        {isInProgress ? "Continue" : "Start"}
      </button>
    )}
    </motion.div>
  );
}

function EmptyState({ icon, title, description, onViewAll }: { icon: React.ReactNode, title: string, description: string, onViewAll: () => void }) {
  const { activeProfile } = useProfile();
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 px-4 text-center"
    >
      {icon}
      <h3 className="text-[22px] font-black mb-2 text-purple-900">{title}</h3>
      <p className="text-[15px] font-bold max-w-[280px] leading-relaxed mb-8 text-purple-600">
        {description}
      </p>
      <button 
        onClick={onViewAll}
        className="text-white px-8 py-3.5 rounded-xl font-black shadow-lg active:scale-95 transition-all text-lg bg-purple-600 shadow-purple-100"
      >
        View all forms
      </button>
    </motion.div>
  );
}
