import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { useProfile } from '../context/ProfileContext';

interface TourStep {
  title: string;
  content: string;
  targetId: string;
  position: 'top' | 'bottom' | 'middle';
  arrowPosition?: 'top' | 'bottom' | 'left' | 'right';
}

const TOUR_STEPS: TourStep[] = [
  {
    title: "You're in Emma's profile",
    content: "All information submitted here is stored under Emma's profile. To view or edit your own data, tap this button to switch profiles.",
    targetId: "profile-switcher",
    position: 'top',
    arrowPosition: 'top'
  },
  {
    title: "Your setup roadmap",
    content: "Complete all 3 steps shown here to reach 100% profile completion - the more we know, the better care your team can provide. Tap any step to get started.",
    targetId: "getting-started",
    position: 'middle',
    arrowPosition: 'top'
  },
  {
    title: "Your Profile Progress",
    content: "Tap the progress circle to see what's contributing to your profile completion.",
    targetId: "progress-circle",
    position: 'middle',
    arrowPosition: 'top'
  },
  {
    title: "Meet Agent IRIS",
    content: "IRIS is your AI health assistant. Tap the sparkle button anytime for instant help with forms, questions, or guidance through your care journey.",
    targetId: "agent-iris",
    position: 'bottom',
    arrowPosition: 'bottom'
  },
  {
    title: "Know what to do next?",
    content: "We'll always keep your next step front and center here. Right now, start by completing your profile so your care team can get to know you better.",
    targetId: "next-step",
    position: 'bottom',
    arrowPosition: 'bottom'
  }
];

export function TourOverlay() {
  const { activeProfile, updateProfile } = useProfile();
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Show welcome if dependent profile and hasn't seen tour
    if (activeProfile?.type === 'dependent' && !activeProfile?.hasSeenTour) {
      setShowWelcome(true);
    }
  }, [activeProfile]);

  const handleStartTour = () => {
    setShowWelcome(false);
    setIsVisible(true);
  };

  const handleComplete = async () => {
    setIsVisible(false);
    if (activeProfile) {
      await updateProfile(activeProfile.id, { hasSeenTour: true });
    }
  };

  const step = TOUR_STEPS[currentStep];

  if (showWelcome) {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[40px] p-8 w-full max-w-sm shadow-2xl space-y-8"
        >
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-gray-900 leading-tight">Welcome to Penfield Psychiatry! 👋</h2>
            <p className="text-[14px] font-medium text-gray-500">Complete these 3 steps to prepare for your first visit.</p>
          </div>

          <div className="space-y-6">
            {[
              { id: '1', title: 'Complete your profile', desc: 'Fill in your basic info, contact details, and emergency contact so your care team knows you.' },
              { id: '2', title: 'Submit required forms', desc: 'Complete your assigned forms to help us provide you with the best possible care.' },
              { id: '3', title: 'Upload your documents', desc: 'Add your insurance card, photo ID, and any relevant prior medical records.' }
            ].map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 font-bold text-lg shrink-0">
                  {item.id}
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-[13px] font-medium text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={handleStartTour}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-purple-200 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            Got it, Let's Start
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    );
  }

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-black/40 backdrop-blur-[2px]">
      <AnimatePresence mode="wait">
        <motion.div 
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={cn(
            "fixed left-6 right-6 z-[210] bg-white rounded-[32px] p-6 shadow-2xl",
            step.position === 'top' ? "top-28" : step.position === 'bottom' ? "bottom-32" : "top-1/2 -translate-y-1/2"
          )}
        >
          {/* Arrow */}
          {step.arrowPosition === 'top' && (
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45" />
          )}
          {step.arrowPosition === 'bottom' && (
            <div className="absolute -bottom-2 right-12 w-4 h-4 bg-white rotate-45" />
          )}

          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-black text-gray-900">{step.title}</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-[13px] font-bold text-purple-600">
                <button 
                  disabled={currentStep === 0}
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="disabled:opacity-30"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span>{currentStep + 1} / {TOUR_STEPS.length}</span>
                <button 
                  disabled={currentStep === TOUR_STEPS.length - 1}
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  className="disabled:opacity-30"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <p className="text-[15px] font-medium text-gray-500 leading-relaxed mb-8">
            {step.content}
          </p>

          <button 
            onClick={currentStep === TOUR_STEPS.length - 1 ? handleComplete : () => setCurrentStep(prev => prev + 1)}
            className="w-full bg-purple-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-purple-100 flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            {currentStep === TOUR_STEPS.length - 1 ? "Finish Tour" : "Got It"}
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
