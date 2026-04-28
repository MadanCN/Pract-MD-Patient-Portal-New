import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import LandingPage from "./components/LandingPage";
import OnboardingProfile from "./components/OnboardingProfile";
import SignUp from "./components/SignUp";
import VerificationSent from "./components/VerificationSent";
import SignIn from "./components/SignIn";
import Appointments from "./components/Appointments";
import Forms from "./components/Forms";
import FamilyMembers from "./components/FamilyMembers";
import Documents from "./components/Documents";
import Messages from "./components/Messages";
import Profile from "./components/Profile";
import { MobileFrame } from "./components/Layout";
import { ProfileProvider } from "./context/ProfileContext";

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verification-sent" element={<VerificationSent />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/onboarding" element={<OnboardingProfile />} />
        <Route path="/onboarding-profile" element={<OnboardingProfile />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/forms" element={<Forms />} />
        <Route path="/family" element={<FamilyMembers />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ProfileProvider>
      <Router>
        <MobileFrame>
          <AnimatedRoutes />
        </MobileFrame>
      </Router>
    </ProfileProvider>
  );
}

