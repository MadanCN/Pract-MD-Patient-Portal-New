import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { Header, Footer } from "./Layout";
import { cn } from "../lib/utils";
import { auth, db } from "../lib/firebase";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, sendPasswordResetEmail } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function SignIn() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"password" | "magic">("password");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      if (tab === "password") {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        // Check if user info exists in firestore
        const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          if (userData.activeProfileId) {
            navigate("/");
          } else {
            navigate("/onboarding-profile");
          }
        } else {
          navigate("/onboarding-profile");
        }
      } else {
        // Implement magic link or just redirect for demo
        setError("Magic link not implemented in this demo");
      }
    } catch (err: any) {
      setError(err.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setLoading(true);
    setError("");
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      const userDoc = await getDoc(doc(db, "users", result.user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, "users", result.user.uid), {
          uid: result.user.uid,
          email: result.user.email,
          activeProfileId: ""
        });
        navigate("/onboarding-profile");
      } else {
        const userData = userDoc.data();
        if (userData.activeProfileId) {
          navigate("/");
        } else {
          navigate("/onboarding-profile");
        }
      }
    } catch (err: any) {
      setError(err.message || "Failed to sign in with Google");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError("Please enter your email first");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent!");
    } catch (err: any) {
      setError(err.message || "Failed to send reset email");
    }
  };

  return (
    <div className="flex-1 flex flex-col pt-0">
      <Header />
      
      <div className="px-6 py-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 card-shadow space-y-6"
        >
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 text-left">
              Welcome back! 👋
            </h2>
            {error && <p className="text-red-500 text-xs font-medium">{error}</p>}
            <p className="text-gray-500 text-sm text-left">Enter your email and password to continue.</p>
          </div>
          
          <button 
            onClick={signInWithGoogle}
            disabled={loading}
            className="btn-outline w-full flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span className="font-bold">Sign in with Google</span>
              </>
            )}
          </button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center uppercase"><span className="bg-white px-4 text-xs text-gray-400 font-medium tracking-wider">or continue with</span></div>
          </div>

          <div className="bg-teal-50 p-1.5 rounded-2xl flex">
            <button 
              type="button"
              onClick={() => setTab("password")}
              className={cn(
                "flex-1 py-3 text-sm font-semibold rounded-xl transition-all",
                tab === "password" ? "bg-white text-gray-800 shadow-sm" : "text-gray-500"
              )}
            >
              Password
            </button>
            <button 
              type="button"
              onClick={() => setTab("magic")}
              className={cn(
                "flex-1 py-3 text-sm font-semibold rounded-xl transition-all",
                tab === "magic" ? "bg-white text-gray-800 shadow-sm" : "text-gray-500"
              )}
            >
              Magic Link
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5 text-left">
              <label className="text-sm font-semibold text-gray-500">Email</label>
              <input 
                type="email" 
                placeholder="example@gmail.com" 
                className="input-soft"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {tab === "password" && (
              <div className="space-y-1.5 text-left">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-gray-500">Password</label>
                  <button 
                    type="button" 
                    onClick={handleForgotPassword}
                    className="text-xs text-primary-teal font-bold hover:underline"
                  >
                    Forgot your password?
                  </button>
                </div>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Enter password" 
                    className="input-soft"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : <span className="flex items-center justify-center gap-2">Sign In <ArrowRight className="w-4 h-4" /></span>}
            </button>
          </form>

          <div className="text-center pt-2">
            <p className="text-sm text-primary-teal/80 font-medium">Don't have an account yet? <button onClick={() => navigate("/signup")} className="underline font-bold">Sign Up</button></p>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
