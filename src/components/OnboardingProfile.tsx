import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Users, Calendar as CalendarIcon, ArrowRight, Check, Phone, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Header, Footer } from "./Layout";
import { cn } from "../lib/utils";
import { auth, db } from "../lib/firebase";
import { collection, doc, setDoc, addDoc, updateDoc } from "firebase/firestore";
import { useProfile } from "../context/ProfileContext";

type OnboardingPath = "myself" | "dependent";

export default function OnboardingProfile() {
  const navigate = useNavigate();
  const { user, refreshAccount } = useProfile();
  const [path, setPath] = useState<OnboardingPath | null>(null);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    userFirstName: "",
    userLastName: "",
    userDob: "",
    dependentFirstName: "",
    dependentLastName: "",
    dependentDob: "",
    relationship: "",
    mobile: "",
    needs: [] as string[],
    location: ""
  });

  const totalSteps = path === "dependent" ? 5 : 4;

  const isStepComplete = () => {
    switch(step) {
      case 1:
        if (!path) return false;
        if (path === 'myself') {
          return formData.userFirstName.trim() !== "" && formData.userLastName.trim() !== "" && formData.userDob.trim() !== "";
        } else {
          return formData.userFirstName.trim() !== "" && formData.userLastName.trim() !== "";
        }
      case 2:
        if (path === 'dependent') {
          return formData.dependentFirstName.trim() !== "" && formData.dependentLastName.trim() !== "" && formData.dependentDob.trim() !== "" && formData.relationship !== "";
        } else {
          return formData.mobile.trim() !== "";
        }
      case 3:
        if (path === 'dependent') {
          return formData.mobile.trim() !== "";
        } else {
          return formData.needs.length > 0;
        }
      case 4:
        if (path === 'dependent') {
          return formData.needs.length > 0;
        } else {
          return formData.location !== "";
        }
      case 5:
        return formData.location !== "";
      default:
        return false;
    }
  };

  useEffect(() => {
    const frame = document.querySelector('.iphone-16-frame') as HTMLElement;
    if (frame) {
      if (path === 'dependent') {
        frame.style.setProperty('--iphone-bg', 'linear-gradient(180deg, #C7C2EE 0%, #F5F3FF 50%, #FFFFFF 100%)');
      } else {
        frame.style.setProperty('--iphone-bg', 'linear-gradient(180deg, #D1F3F5 0%, #E6FBFC 50%, #FFFFFF 100%)');
      }
    }
  }, [path]);

  const handleFinalSave = async () => {
    if (!user) {
      alert("Please sign up first");
      navigate("/signup");
      return;
    }

    setLoading(true);
    try {
      const profilesRef = collection(db, "users", user.uid, "profiles");
      let activeId = "";

      // 1. Create "Myself" profile (Parent)
      const myselfProfile = {
        firstName: formData.userFirstName,
        lastName: formData.userLastName,
        dob: formData.userDob || "", // Step 1 myself dob OR blank for parent
        type: "myself" as const,
        needs: path === 'myself' ? formData.needs : [],
        location: path === 'myself' ? formData.location : "",
        mobile: formData.mobile,
      };
      
      const myselfDoc = await addDoc(profilesRef, myselfProfile);
      activeId = myselfDoc.id;

      // 2. If dependent path, create Dependent profile
      if (path === 'dependent') {
        const dependentProfile = {
          firstName: formData.dependentFirstName,
          lastName: formData.dependentLastName,
          dob: formData.dependentDob,
          type: "dependent" as const,
          relationship: formData.relationship,
          needs: formData.needs,
          location: formData.location,
          mobile: formData.mobile,
        };
        const dependentDoc = await addDoc(profilesRef, dependentProfile);
        activeId = dependentDoc.id; // Dependent becomes active
      }

      // 3. Update User doc with activeProfileId
      await updateDoc(doc(db, "users", user.uid), {
        activeProfileId: activeId
      });

      await refreshAccount();
      navigate("/");
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Failed to save profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleFinalSave();
    }
  };

  const toggleNeed = (need: string) => {
    setFormData(prev => ({
      ...prev,
      needs: prev.needs.includes(need) 
        ? prev.needs.filter(n => n !== need)
        : [...prev.needs, need]
    }));
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-8">
            <div className="space-y-2 text-left">
              <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">Let's get to know you</p>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">Who is this for?</h2>
              <p className="text-gray-500 text-sm">Choose how you'd like to get started.</p>
            </div>
            <div className="space-y-4">
              {[
                { 
                  id: "myself", 
                  icon: <User className="w-6 h-6" />, 
                  title: "For myself", 
                  description: "I am 18 or older creating my own account", 
                  theme: "teal",
                  accent: "bg-teal-400",
                  activeBorder: "border-teal-400"
                },
                { 
                  id: "dependent", 
                  icon: <Users className="w-6 h-6" />, 
                  title: "For my child or dependent", 
                  description: "I'm managing care for a family member.", 
                  theme: "purple",
                  accent: "bg-indigo-600",
                  activeBorder: "border-purple-400"
                }
              ].map((opt) => (
                <div
                  key={opt.id}
                  className={cn(
                    "w-full border-2 rounded-2xl transition-all duration-300 overflow-hidden",
                    path === opt.id 
                      ? (opt.theme === 'teal' ? "border-teal-400 bg-white" : "border-indigo-600 bg-white") 
                      : "border-gray-100 bg-white"
                  )}
                >
                  <button
                    onClick={() => setPath(opt.id as OnboardingPath)}
                    className="w-full p-4 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center shrink-0", 
                        opt.theme === 'teal' ? "bg-teal-50 text-teal-500" : "bg-purple-50 text-purple-500"
                      )}>
                        {opt.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 leading-tight">{opt.title}</h3>
                        <p className="text-xs text-gray-500 mt-1">{opt.description}</p>
                      </div>
                    </div>
                    <div className={cn(
                      "w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center",
                      path === opt.id ? (opt.theme === 'teal' ? "border-teal-400" : "border-purple-400") : "border-gray-200"
                    )}>
                      {path === opt.id && <div className={cn("w-3 h-3 rounded-full", opt.theme === 'teal' ? "bg-teal-400" : "bg-indigo-600")} />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {path === opt.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-4 pb-4 mt-2 space-y-4"
                      >
                        {opt.id === 'dependent' && (
                          <div className="bg-indigo-50/50 p-4 rounded-xl text-left border border-indigo-100/50">
                            <p className="text-xs text-indigo-700 leading-relaxed font-semibold">
                              Tell us about yourself first - your child's details come on the next step.
                            </p>
                          </div>
                        )}

                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5 text-left">
                              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">First Name</label>
                              <input 
                                type="text" 
                                placeholder="First Name" 
                                value={formData.userFirstName}
                                onChange={(e) => setFormData({...formData, userFirstName: e.target.value})}
                                className={cn(
                                  "input-soft !py-3 !text-sm border-gray-100", 
                                  opt.theme === 'purple' ? "focus:ring-indigo-600 focus:border-indigo-600" : "focus:ring-teal-500 focus:border-teal-500"
                                )} 
                              />
                            </div>
                            <div className="space-y-1.5 text-left">
                              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Last Name</label>
                              <input 
                                type="text" 
                                placeholder="Last Name" 
                                value={formData.userLastName}
                                onChange={(e) => setFormData({...formData, userLastName: e.target.value})}
                                className={cn(
                                  "input-soft !py-3 !text-sm border-gray-100", 
                                  opt.theme === 'purple' ? "focus:ring-indigo-600 focus:border-indigo-600" : "focus:ring-teal-500 focus:border-teal-500"
                                )} 
                              />
                            </div>
                          </div>
                          
                          {opt.id === 'myself' && (
                            <div className="space-y-1.5 text-left">
                              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Date of Birth</label>
                              <div className="relative">
                                <input 
                                  type="date" 
                                  value={formData.userDob}
                                  onChange={(e) => setFormData({...formData, userDob: e.target.value})}
                                  className="input-soft !py-3 !text-sm pr-10 border-gray-100 focus:ring-teal-500 focus:border-teal-500 w-full appearance-none" 
                                  onClick={(e) => e.currentTarget.showPicker?.()}
                                />
                                <CalendarIcon className="w-5 h-5 text-gray-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                              </div>
                            </div>
                          )}

                          <button 
                            onClick={nextStep}
                            disabled={!isStepComplete() || loading}
                            className={cn(
                              "w-full py-4 rounded-xl font-bold transition-all mt-2 flex items-center justify-center gap-2",
                              opt.theme === 'teal' 
                                ? "bg-teal-500 text-white shadow-md shadow-teal-100 disabled:bg-teal-100 disabled:text-teal-300 disabled:shadow-none"
                                : "bg-indigo-600 text-white shadow-md shadow-indigo-100 disabled:bg-indigo-100 disabled:text-indigo-300 disabled:shadow-none"
                            )}
                          >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save & Continue"}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        );

      case 2:
        return path === "dependent" ? (
          <div className="space-y-6">
            <div className="space-y-2 text-left">
              <p className="text-gray-400 text-sm font-medium">About the person in your care</p>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">Tell us about your care member</h2>
              <p className="text-gray-500 text-sm leading-relaxed">This helps us set up their care profile accurately.</p>
            </div>
            <div className="bg-white border-2 border-indigo-100 rounded-3xl p-5 space-y-4 shadow-sm">
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-tight">First Name <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  placeholder="Enter your first name" 
                  value={formData.dependentFirstName}
                  onChange={(e) => setFormData({...formData, dependentFirstName: e.target.value})}
                  className={cn("input-soft !py-2.5 !text-sm focus:ring-primary-purple border-gray-100")} 
                />
              </div>
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-tight">Last Name <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  placeholder="Enter your last name" 
                  value={formData.dependentLastName}
                  onChange={(e) => setFormData({...formData, dependentLastName: e.target.value})}
                  className={cn("input-soft !py-2.5 !text-sm focus:ring-primary-purple border-gray-100")} 
                />
              </div>
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-tight">Date of Birth <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input 
                    type="date" 
                    value={formData.dependentDob}
                    onChange={(e) => setFormData({...formData, dependentDob: e.target.value})}
                    className={cn("input-soft !py-2.5 !text-sm pr-10 focus:ring-primary-purple border-gray-100 w-full appearance-none")} 
                    onClick={(e) => e.currentTarget.showPicker?.()}
                  />
                  <CalendarIcon className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-3 text-left">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-tight">Your relationship with care receiver <span className="text-red-500">*</span></label>
                <div className="flex flex-wrap gap-2">
                  {["Parent", "Child", "Spouse / Partner", "Sibling", "Other"].map(rel => (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => setFormData(p => ({...p, relationship: rel}))}
                      className={cn(
                        "px-3 py-2 text-xs font-medium border-2 rounded-xl transition-all",
                        formData.relationship === rel 
                          ? "border-primary-purple bg-purple-50 text-indigo-700" 
                          : "border-gray-100 text-gray-400 hover:border-indigo-200"
                      )}
                    >
                      {rel}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={nextStep}
                disabled={!isStepComplete()}
                className={cn(
                  "w-full py-4 rounded-xl font-bold transition-all mt-2",
                  isStepComplete() ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" : "bg-indigo-50 text-indigo-300"
                )}
              >
                Save & Continue
              </button>
            </div>
          </div>
        ) : (
          /* For Myself, the next screen is mobile */
          <div className="space-y-6">
            <div className="space-y-2 text-left">
              <p className="text-gray-400 text-sm font-medium">How can we reach you?</p>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">Best number to reach you?</h2>
              <p className="text-gray-500 text-sm leading-relaxed">Our care team may need to reach you for appointment reminders or follow-ups.</p>
            </div>
            <div className="bg-white border-2 border-teal-50 rounded-3xl p-6 space-y-6 shadow-sm">
                <div className="space-y-1.5 text-left">
                  <label className="text-sm font-bold text-gray-600">Mobile number <span className="text-red-500">*</span></label>
                  <input 
                    type="tel" 
                    placeholder="+1 (555) 000-0000" 
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                    className="input-soft !py-3 border-gray-100 focus:ring-primary-teal" 
                  />
                </div>
                <button 
                  onClick={nextStep}
                  disabled={!isStepComplete()}
                  className={cn(
                    "w-full py-4 rounded-xl font-bold transition-all",
                    isStepComplete() ? "bg-teal-500 text-white shadow-md shadow-teal-100" : "bg-teal-50 text-teal-300"
                  )}
                >
                  Save & Continue
                </button>
            </div>
          </div>
        );

      case 3:
        return path === "dependent" ? (
          <div className="space-y-6">
            <div className="space-y-2 text-left">
              <p className="text-gray-400 text-sm font-medium">How can we reach you?</p>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">Best number to reach you?</h2>
              <p className="text-gray-500 text-sm leading-relaxed">Our care team may need to reach you for appointment reminders or follow-ups.</p>
            </div>
            <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 space-y-6 shadow-sm">
                <div className="space-y-1.5 text-left">
                  <label className="text-sm font-bold text-gray-600">Mobile number <span className="text-red-500">*</span></label>
                  <input 
                    type="tel" 
                    placeholder="+1 (555) 000-0000" 
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                    className="input-soft !py-3 border-gray-100 focus:ring-primary-purple" 
                  />
                </div>
                <button 
                  onClick={nextStep}
                  disabled={!isStepComplete()}
                  className={cn(
                    "w-full py-4 rounded-xl font-bold transition-all",
                    isStepComplete() ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" : "bg-indigo-50 text-indigo-300"
                  )}
                >
                  Save & Continue
                </button>
            </div>
          </div>
        ) : (
          /* For Myself step 3: Needs */
          <div className="space-y-6">
            <div className="space-y-2 text-left">
              <p className="text-gray-400 text-sm font-medium">What brings you to us?</p>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">What are you looking for help with?</h2>
              <p className="text-gray-500 text-sm leading-relaxed">Helps us match you with the right specialist or care programme</p>
            </div>
            <div className="bg-white border-2 border-teal-50 rounded-3xl p-6 space-y-8 shadow-sm">
               <div className="flex flex-wrap gap-2 justify-center">
                  {[
                    "Mental Health", "Primary Care", "Chronic Condition", 
                    "Preventive Care", "Specialist Referral", "Anxiety/Depression",
                    "Medication Management", "Therapy"
                  ].map(need => (
                    <button
                      key={need}
                      type="button"
                      onClick={() => toggleNeed(need)}
                      className={cn(
                        "px-4 py-2.5 text-xs font-semibold border-2 rounded-xl transition-all",
                        formData.needs.includes(need)
                          ? "bg-teal-500 text-white shadow-sm border-teal-500"
                          : "border-gray-200 text-gray-500 hover:border-gray-300"
                      )}
                    >
                      {need}
                    </button>
                  ))}
               </div>
               <div className="space-y-3">
                  <button 
                    onClick={nextStep} 
                    disabled={!isStepComplete()}
                    className={cn(
                      "w-full py-4 rounded-xl font-bold transition-all",
                      isStepComplete() ? "bg-teal-500 text-white shadow-md shadow-teal-100" : "bg-teal-50 text-teal-300"
                    )}
                  >
                    Save & Continue
                  </button>
                  <button onClick={nextStep} className="w-full py-4 bg-gray-50 text-gray-400 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                    Skip
                  </button>
               </div>
            </div>
          </div>
        );

      case 4:
        return path === "dependent" ? (
          /* Dependent step 4: Needs */
          <div className="space-y-6">
            <div className="space-y-2 text-left">
              <p className="text-gray-400 text-sm font-medium">What brings you to us?</p>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">What are you looking for help with?</h2>
              <p className="text-gray-500 text-sm leading-relaxed">Helps us match you with the right specialist or care programme</p>
            </div>
            <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 space-y-8 shadow-sm">
               <div className="flex flex-wrap gap-2 justify-center">
                  {[
                    "Mental Health", "Primary Care", "Chronic Condition", 
                    "Preventive Care", "Specialist Referral", "Anxiety/Depression",
                    "Medication Management", "Therapy"
                  ].map(need => (
                    <button
                      key={need}
                      type="button"
                      onClick={() => toggleNeed(need)}
                      className={cn(
                        "px-4 py-2.5 text-xs font-semibold border-2 rounded-xl transition-all",
                        formData.needs.includes(need)
                          ? "bg-indigo-600 text-white shadow-sm border-indigo-600"
                          : "border-gray-200 text-gray-500 hover:border-gray-300"
                      )}
                    >
                      {need}
                    </button>
                  ))}
               </div>
               <div className="space-y-3">
                  <button 
                    onClick={nextStep} 
                    disabled={!isStepComplete()}
                    className={cn(
                      "w-full py-4 rounded-xl font-bold transition-all",
                      isStepComplete() ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" : "bg-indigo-50 text-indigo-300"
                    )}
                  >
                    Save & Continue
                  </button>
                  <button onClick={nextStep} className="w-full py-4 bg-gray-50 text-gray-400 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                    Skip
                  </button>
               </div>
            </div>
          </div>
        ) : (
          /* Myself step 4: Location (Final) */
          <div className="space-y-6">
            <div className="space-y-2 text-left">
              <p className="text-gray-400 text-sm font-medium">Where would you like care?</p>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">Any location preference?</h2>
              <p className="text-gray-500 text-sm leading-relaxed">We'll find providers and availability near you.</p>
            </div>
            <div className="bg-white border-2 border-teal-50 rounded-3xl p-6 space-y-8 shadow-sm">
                <div className="flex flex-wrap gap-2 justify-center">
                   {["Penfield Clinic", "NY Clinic", "Virtual / Telehealth", "Rochester, NY"].map(loc => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setFormData(p => ({...p, location: loc}))}
                        className={cn(
                          "px-4 py-2.5 text-xs font-semibold border-2 rounded-xl transition-all",
                          formData.location === loc
                            ? "bg-teal-500 text-white shadow-sm border-teal-500"
                            : "border-gray-200 text-gray-400 hover:border-gray-300"
                        )}
                      >
                        {loc}
                      </button>
                   ))}
                </div>
                <div className="space-y-3">
                  <button 
                    onClick={nextStep} 
                    disabled={!isStepComplete() || loading}
                    className={cn(
                      "w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2",
                      isStepComplete() ? "bg-teal-500 text-white shadow-md shadow-teal-100" : "bg-teal-50 text-teal-300"
                    )}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save & Continue"}
                  </button>
                  <button onClick={nextStep} disabled={loading} className="w-full py-4 bg-gray-50 text-gray-500 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                    Skip
                  </button>
               </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="space-y-2 text-left">
              <p className="text-gray-400 text-sm font-medium">Where would you like care?</p>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">Any location preference?</h2>
              <p className="text-gray-500 text-sm leading-relaxed">We'll find providers and availability near you.</p>
            </div>
            <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 space-y-8 shadow-sm">
                <div className="flex flex-wrap gap-2 justify-center">
                   {["Penfield Clinic", "NY Clinic", "Virtual / Telehealth", "Rochester, NY"].map(loc => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setFormData(p => ({...p, location: loc}))}
                        className={cn(
                          "px-4 py-2.5 text-xs font-semibold border-2 rounded-xl transition-all",
                          formData.location === loc
                            ? "bg-indigo-600 text-white shadow-sm border-indigo-600"
                            : "border-gray-200 text-gray-400 hover:border-gray-300"
                        )}
                      >
                        {loc}
                      </button>
                   ))}
                </div>
                <div className="space-y-3">
                  <button 
                    onClick={nextStep} 
                    disabled={!isStepComplete() || loading}
                    className={cn(
                      "w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2",
                      isStepComplete() ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" : "bg-indigo-50 text-indigo-300"
                    )}
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save & Continue"}
                  </button>
                  <button onClick={nextStep} disabled={loading} className="w-full py-4 bg-gray-50 text-gray-500 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                    Skip
                  </button>
               </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <Header />
      
      <div className="px-6 flex-1 overflow-y-auto no-scrollbar py-10 pt-2">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-6 sm:p-8 card-shadow"
        >
          {/* Progress Bar */}
          <div className="flex items-center justify-start gap-4 mb-8">
             <div className="flex gap-2 items-center">
                {[...Array(totalSteps)].map((_, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      i + 1 === step ? "w-8" : "w-2",
                      i + 1 <= step 
                        ? (path === 'dependent' ? "bg-indigo-600" : "bg-primary-teal") 
                        : (path === 'dependent' ? "bg-indigo-100" : "bg-teal-100")
                    )} 
                  />
                ))}
             </div>
             <span className="text-sm font-medium text-gray-400 whitespace-nowrap">{step} of {totalSteps}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${path}-${step}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
