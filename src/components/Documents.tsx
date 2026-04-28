import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Header, BottomNav } from "./Layout";
import { useProfile } from "../context/ProfileContext";
import { cn } from "../lib/utils";
import { FileText, Plus, Shield, Upload, Sparkles, X, ChevronDown, CheckCircle2 } from "lucide-react";

interface Insurance {
  company: string;
  planType: string;
  memberId: string;
  groupNumber: string;
  relationship: string;
  subscriberFirstName: string;
  subscriberMiddleName: string;
  subscriberLastName: string;
  dob: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export default function Documents() {
  const { activeProfile } = useProfile();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [insurances, setInsurances] = useState<Insurance[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  
  const [uploadData, setUploadData] = useState({
    name: "Driver's License",
    category: "Identity",
  });

  const [formData, setFormData] = useState<Insurance>({
// ... (existing formData initialization)
  });

  if (!activeProfile) return null;

  const handleAddInsurance = () => {
    setInsurances([...insurances, formData]);
    setShowAddModal(false);
    // Reset form
    setFormData({
      company: "",
      planType: "",
      memberId: "",
      groupNumber: "",
      relationship: "Self",
      subscriberFirstName: "",
      subscriberMiddleName: "",
      subscriberLastName: "",
      dob: "",
      address: "",
      city: "",
      state: "",
      zip: ""
    });
  };

  const handleUploadSubmit = () => {
    setDocuments([...documents, { 
      name: uploadData.name, 
      status: "Pending Approval",
      description: "Valid government-issued photo ID.",
      image: "https://firebasestorage.googleapis.com/v0/b/clinical-form-builder.appspot.com/o/license_placeholder.png?alt=media" 
    }]);
    setShowUploadModal(false);
  };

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
            <h1 className="text-[24px] font-bold">Documents</h1>
            <p className="text-white/90 text-sm font-medium mt-1">Securely manage your documents.</p>
          </div>
        </motion.div>

        {/* My Insurances Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className={cn(
              "text-[20px] font-bold",
              activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
            )}>My Insurances</h3>
            <button 
              onClick={() => setShowAddModal(true)}
              className={cn(
                "flex items-center gap-2 text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm active:scale-95 transition-all",
                activeProfile.type === 'dependent' ? "bg-purple-600" : "bg-[#13AD98]"
              )}
            >
              <Plus className="w-4 h-4" /> Add Insurance
            </button>
          </div>
          
          {insurances.length > 0 ? (
            <div className="space-y-4">
              {insurances.map((ins, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={cn(
                    "rounded-[24px] p-6 shadow-sm relative overflow-hidden group border",
                    activeProfile.type === 'dependent' ? "bg-white border-purple-100 shadow-purple-50" : "bg-white border-[#B2DFDB]/30"
                  )}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={cn(
                      "w-12 h-12 rounded-[18px] flex items-center justify-center",
                      activeProfile.type === 'dependent' ? "bg-purple-100 text-purple-600" : "bg-[#F5F3FF] text-[#7C3AED]"
                    )}>
                      <Shield className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className={cn(
                          "text-[18px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                        )}>{ins.company}</h4>
                        <span className={cn(
                          "text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider border",
                          activeProfile.type === 'dependent' ? "text-purple-600 bg-purple-50 border-purple-200" : "text-[#13AD98] bg-[#F0FDFD] border-[#13AD98]/20"
                        )}>
                          Active
                        </span>
                      </div>
                      <p className={cn(
                        "text-[13px] font-bold capitalize",
                        activeProfile.type === 'dependent' ? "text-purple-400" : "text-gray-400"
                      )}>{ins.planType}</p>
                    </div>
                  </div>

                  <div className={cn(
                    "space-y-3 pt-6 border-t border-dashed",
                    activeProfile.type === 'dependent' ? "border-purple-100" : "border-[#B2DFDB]/50"
                  )}>
                    <div className="flex justify-between items-center text-[14px]">
                      <span className="font-bold text-gray-400">Subscriber ID</span>
                      <span className={cn(
                        "font-black",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>{ins.memberId || "N/A"}</span>
                    </div>
                    <div className="flex justify-between items-center text-[14px]">
                      <span className="font-bold text-gray-400">Relationship</span>
                      <span className={cn(
                        "font-black",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>{ins.relationship}</span>
                    </div>
                    <div className="flex justify-between items-center text-[14px]">
                      <span className="font-bold text-gray-400">Policy Number</span>
                      <span className={cn(
                        "font-black tracking-wider",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>{ins.groupNumber || "N/A"}</span>
                    </div>
                    <div className="flex justify-between items-center text-[14px]">
                      <span className="font-bold text-gray-400">Policy Holder</span>
                      <span className={cn(
                        "font-black",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>{ins.subscriberFirstName} {ins.subscriberLastName}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "border rounded-[28px] p-12 flex flex-col items-center justify-center gap-6 text-center",
                activeProfile.type === 'dependent' ? "bg-purple-50/50 border-purple-100" : "bg-[#F0FDFD]/60 border border-[#26C2A9]/30"
              )}
            >
              <div className={cn(
                "w-20 h-20 rounded-full flex items-center justify-center",
                activeProfile.type === 'dependent' ? "bg-purple-100 text-purple-600" : "bg-[#26C2A9]/20 text-[#26C2A9]"
              )}>
                <Shield className="w-10 h-10" />
              </div>
              <p className={cn(
                "font-bold text-[17px]",
                activeProfile.type === 'dependent' ? "text-purple-700" : "text-[#13AD98]"
              )}>No insurance added yet.</p>
            </motion.div>
          )}
        </div>

        {/* Documents Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className={cn(
              "text-[20px] font-bold",
              activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
            )}>Documents</h3>
            <button 
              onClick={() => setShowUploadModal(true)}
              className={cn(
                "flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm active:scale-95 transition-all",
                activeProfile.type === 'dependent' ? "bg-purple-600" : "bg-[#13AD98]"
              )}
            >
              <Upload className="w-4 h-4" /> Upload
            </button>
          </div>
          
          {documents.length > 0 ? (
            <div className="space-y-4">
              {documents.map((doc, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <div className={cn(
                    "bg-white border rounded-2xl p-4 flex items-center gap-4",
                    activeProfile.type === 'dependent' ? "border-purple-100" : "border-[#26C2A9]/20"
                  )}>
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      activeProfile.type === 'dependent' ? "bg-purple-50 text-purple-600" : "bg-[#F0FDFD] text-[#13AD98]"
                    )}>
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <h4 className={cn(
                          "text-[17px] font-black",
                          activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                        )}>{doc.name}</h4>
                        <span className={cn(
                          "text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider",
                          activeProfile.type === 'dependent' ? "text-amber-600 bg-amber-50" : "text-[#D97706] bg-[#FEF3C7]"
                        )}>
                          {doc.status}
                        </span>
                      </div>
                      <p className={cn(
                        "text-[13px] font-bold mt-0.5",
                        activeProfile.type === 'dependent' ? "text-purple-500" : "text-[#26C2A9]"
                      )}>{doc.description}</p>
                    </div>
                  </div>
                  {doc.image && (
                    <div className={cn(
                      "rounded-[32px] overflow-hidden border shadow-sm",
                      activeProfile.type === 'dependent' ? "border-purple-100 shadow-purple-50" : "border border-[#26C2A9]/10 shadow-sm"
                    )}>
                      <img 
                        src="https://firebasestorage.googleapis.com/v0/b/clinical-form-builder.appspot.com/o/license-ny.png?alt=media" 
                        alt="Document Preview" 
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "border rounded-[28px] p-12 flex flex-col items-center justify-center gap-6 text-center",
                activeProfile.type === 'dependent' ? "bg-purple-50/50 border-purple-100" : "bg-[#F0FDFD]/60 border border-[#26C2A9]/30"
              )}
            >
              <div className={cn(
                "w-20 h-20 rounded-full flex items-center justify-center",
                activeProfile.type === 'dependent' ? "bg-purple-100 text-purple-600" : "bg-[#26C2A9]/20 text-[#26C2A9]"
              )}>
                <FileText className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <p className={cn(
                  "font-bold text-[17px]",
                  activeProfile.type === 'dependent' ? "text-purple-700" : "text-[#13AD98]"
                )}>No document added yet.</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Upload Document Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-6"
          >
            <div className="absolute inset-0 bg-[#0A4D45]/40 backdrop-blur-[2px]" onClick={() => setShowUploadModal(false)} />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white w-full max-w-md rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className={cn(
                    "text-[22px] font-black",
                    activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                  )}>Upload Document</h2>
                  <button 
                    onClick={() => setShowUploadModal(false)}
                    className={cn(
                      "p-1",
                      activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                    )}
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className={cn(
                      "text-[14px] font-black",
                      activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                    )}>Document Name</label>
                    <div className="relative">
                      <select 
                        value={uploadData.name}
                        onChange={(e) => setUploadData({ ...uploadData, name: e.target.value })}
                        className={cn(
                          "w-full rounded-2xl px-6 py-4 text-[14px] font-bold focus:outline-none appearance-none pr-12",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45]"
                        )}
                      >
                        <option>Driver's License</option>
                        <option>Insurance Card</option>
                        <option>PPO, HMO, EPO</option>
                      </select>
                      <ChevronDown className={cn(
                        "absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none",
                        activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                      )} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className={cn(
                      "text-[14px] font-black",
                      activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                    )}>Category</label>
                    <div className="relative">
                      <select 
                        value={uploadData.category}
                        onChange={(e) => setUploadData({ ...uploadData, category: e.target.value })}
                        className={cn(
                          "w-full rounded-2xl px-6 py-4 text-[14px] font-bold focus:outline-none appearance-none pr-12 text-[#94A3B8]",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100" : "bg-[#F5FBFB] border border-[#26C2A9]/30"
                        )}
                      >
                        <option>Identity</option>
                        <option>PPO, HMO, EPO</option>
                      </select>
                      <ChevronDown className={cn(
                        "absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none",
                        activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                      )} />
                    </div>
                  </div>

                  <div className={cn(
                    "w-full aspect-[1.4/1] rounded-[24px] border-2 border-dashed flex flex-col items-center justify-center gap-3",
                    activeProfile.type === 'dependent' ? "border-purple-100 bg-purple-50/30" : "border-[#26C2A9]/30 bg-[#F5FBFB]"
                  )}>
                    <Upload className={cn(
                      "w-10 h-10",
                      activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                    )} />
                    <p className={cn(
                      "text-[17px] font-black",
                      activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                    )}>Drop or click to upload</p>
                  </div>
                </div>

                <div className="flex gap-4 pt-2">
                  <button 
                    onClick={() => setShowUploadModal(false)}
                    className="flex-1 py-4.5 rounded-xl border border-gray-200 text-gray-500 font-bold active:scale-95 transition-all text-sm"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleUploadSubmit}
                    className={cn(
                      "flex-1 py-4.5 rounded-xl text-white font-bold shadow-lg active:scale-95 transition-all text-sm",
                      activeProfile.type === 'dependent' ? "bg-purple-600 shadow-purple-100" : "bg-[#26C2A9] shadow-[#26C2A9]/20"
                    )}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Insurance Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden h-screen"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
            
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative bg-white w-full h-[95vh] rounded-t-[40px] flex flex-col shadow-2xl mt-auto mx-1"
            >
              {/* Modal Header */}
              <div className="px-8 pt-8 pb-4 flex items-center justify-between">
                <div className="space-y-1">
                  <h2 className={cn(
                    "text-[24px] font-black tracking-tight",
                    activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                  )}>Add Insurance</h2>
                  <div className={cn(
                    "w-full h-1 rounded-full overflow-hidden",
                    activeProfile.type === 'dependent' ? "bg-purple-100" : "bg-[#26C2A9]/10"
                  )}>
                    <div className={cn(
                      "w-full h-full",
                      activeProfile.type === 'dependent' ? "bg-purple-600" : "bg-[#26C2A9]"
                    )} />
                  </div>
                </div>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                    activeProfile.type === 'dependent' ? "bg-purple-50 text-purple-600" : "bg-gray-50 text-[#13AD98] hover:bg-gray-100"
                  )}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto no-scrollbar p-8 space-y-8 pb-32">
                {/* Basic Info */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className={cn(
                      "text-[15px] font-black",
                      activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                    )}>Insurance Company</label>
                    <input 
                      type="text" 
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={cn(
                        "w-full rounded-2xl px-6 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2",
                        activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                      )}
                      placeholder="e.g. Blue Cross Blue Shield"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className={cn(
                      "text-[15px] font-black",
                      activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                    )}>Plan Type</label>
                    <input 
                      type="text" 
                      value={formData.planType}
                      onChange={(e) => setFormData({ ...formData, planType: e.target.value })}
                      className={cn(
                        "w-full rounded-2xl px-6 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                        activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                      )}
                      placeholder="e.g. PPO, HMO, EPO"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                      <label className={cn(
                        "text-[15px] font-black",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>Member ID / Policy Number</label>
                      <input 
                        type="text" 
                        value={formData.memberId}
                        onChange={(e) => setFormData({ ...formData, memberId: e.target.value })}
                        className={cn(
                          "w-full rounded-2xl px-6 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                        placeholder="Member ID or Policy #"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className={cn(
                        "text-[15px] font-black",
                        activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                      )}>Group Number</label>
                      <input 
                        type="text" 
                        value={formData.groupNumber}
                        onChange={(e) => setFormData({ ...formData, groupNumber: e.target.value })}
                        className={cn(
                          "w-full rounded-2xl px-6 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                        placeholder="Group #"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className={cn(
                      "text-[15px] font-black",
                      activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                    )}>Relationship to Subscriber</label>
                    <div className="relative">
                      <select 
                        value={formData.relationship}
                        onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                        className={cn(
                          "w-full rounded-2xl px-6 py-4 text-[15px] font-bold transition-all appearance-none focus:outline-none focus:ring-2",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                      >
                        <option>Self</option>
                        <option>Spouse</option>
                        <option>Child</option>
                        <option>Other</option>
                      </select>
                      <ChevronDown className={cn(
                        "absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none",
                        activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                      )} />
                    </div>
                  </div>
                </div>

                {/* Subscriber Info */}
                <div className="pt-4 space-y-6">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className={cn(
                      "text-[17px] font-black",
                      activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                    )}>Subscriber Information</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className={cn(
                        "text-[14px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-700" : "text-[#0A4D45]"
                      )}>Subscriber First Name</label>
                      <input 
                        type="text" 
                        value={formData.subscriberFirstName}
                        onChange={(e) => setFormData({ ...formData, subscriberFirstName: e.target.value })}
                        className={cn(
                          "w-full rounded-2xl px-6 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                        placeholder="First Name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className={cn(
                        "text-[14px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-700" : "text-[#0A4D45]"
                      )}>Subscriber Middle Name</label>
                      <input 
                        type="text" 
                        value={formData.subscriberMiddleName}
                        onChange={(e) => setFormData({ ...formData, subscriberMiddleName: e.target.value })}
                        className={cn(
                          "w-full rounded-2xl px-6 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                        placeholder="Middle Name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className={cn(
                        "text-[14px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-700" : "text-[#0A4D45]"
                      )}>Subscriber Last Name</label>
                      <input 
                        type="text" 
                        value={formData.subscriberLastName}
                        onChange={(e) => setFormData({ ...formData, subscriberLastName: e.target.value })}
                        className={cn(
                          "w-full rounded-2xl px-6 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                        placeholder="Last Name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className={cn(
                        "text-[14px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-700" : "text-[#0A4D45]"
                      )}>Date of Birth</label>
                      <input 
                        type="date" 
                        value={formData.dob}
                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        className={cn(
                          "w-full rounded-2xl px-6 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className={cn(
                        "text-[14px] font-bold",
                        activeProfile.type === 'dependent' ? "text-purple-700" : "text-[#0A4D45]"
                      )}>Address</label>
                      <input 
                        type="text" 
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className={cn(
                          "w-full rounded-2xl px-6 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                        placeholder="Street Name"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <input 
                        type="text" 
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className={cn(
                          "col-span-1 rounded-2xl px-4 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                        placeholder="City"
                      />
                      <input 
                        type="text" 
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className={cn(
                          "col-span-1 rounded-2xl px-4 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                        placeholder="State"
                      />
                      <input 
                        type="text" 
                        value={formData.zip}
                        onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                        className={cn(
                          "col-span-1 rounded-2xl px-4 py-4 text-[15px] font-bold transition-all focus:outline-none focus:ring-2 placeholder:text-gray-300",
                          activeProfile.type === 'dependent' ? "bg-purple-50/30 border border-purple-100 text-purple-900 focus:ring-purple-200" : "bg-[#F5FBFB] border border-[#26C2A9]/30 text-[#0A4D45] focus:ring-[#26C2A9]/20"
                        )}
                        placeholder="ZIP"
                      />
                    </div>
                  </div>
                </div>

                {/* Card Images */}
                <div className="pt-4 space-y-6">
                  <h3 className={cn(
                    "text-[17px] font-black",
                    activeProfile.type === 'dependent' ? "text-purple-900" : "text-[#0A4D45]"
                  )}>Insurance Card Images</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[13px] font-black text-gray-400 uppercase tracking-wider">Card Front</label>
                      <div className={cn(
                        "w-full aspect-[1.58/1] rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-3 group cursor-pointer transition-all",
                        activeProfile.type === 'dependent' ? "border-purple-100 bg-purple-50/30 hover:border-purple-600" : "border-[#26C2A9]/30 bg-[#F5FBFB] hover:border-[#13AD98]"
                      )}>
                        <Upload className={cn(
                          "w-8 h-8 group-hover:scale-110 transition-transform",
                          activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                        )} />
                        <p className={cn(
                          "text-[15px] font-bold",
                          activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                        )}>Drop or click to upload</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[13px] font-black text-gray-400 uppercase tracking-wider">Card Back</label>
                      <div className={cn(
                        "w-full aspect-[1.58/1] rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-3 group cursor-pointer transition-all",
                        activeProfile.type === 'dependent' ? "border-purple-100 bg-purple-50/30 hover:border-purple-600" : "border-[#26C2A9]/30 bg-[#F5FBFB] hover:border-[#13AD98]"
                      )}>
                        <Upload className={cn(
                          "w-8 h-8 group-hover:scale-110 transition-transform",
                          activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                        )} />
                        <p className={cn(
                          "text-[15px] font-bold",
                          activeProfile.type === 'dependent' ? "text-purple-600" : "text-[#13AD98]"
                        )}>Drop or click to upload</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-8 pt-4 pb-12 bg-white border-t flex gap-4">
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-4.5 rounded-2xl bg-gray-100 text-gray-500 font-bold active:scale-95 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleAddInsurance}
                  className={cn(
                    "flex-[1.5] py-4.5 rounded-2xl text-white font-bold shadow-lg active:scale-95 transition-all",
                    activeProfile.type === 'dependent' ? "bg-purple-600 shadow-purple-200" : "bg-[#13AD98] shadow-[#13AD98]/20"
                  )}
                >
                  Add Insurance
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
