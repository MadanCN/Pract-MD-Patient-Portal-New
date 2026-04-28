import { useNavigate } from "react-router-dom";
import { Check, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { Header, Footer } from "./Layout";

export default function VerificationSent() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col pt-0">
      <Header />
      
      <div className="px-6 flex-1 flex flex-col justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-10 card-shadow text-center space-y-8"
        >
          <div className="flex justify-center">
             <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center">
                <div className="w-16 h-16 bg-teal-400 rounded-full flex items-center justify-center text-white">
                   <Check className="w-8 h-8" strokeWidth={3} />
                </div>
             </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-800 leading-tight">
              A verification link has been sent to your email account
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed px-2">
              Please click on the link that has just been sent to your email account to verify your email and continue the registration process.
            </p>
          </div>

          <button 
            onClick={() => navigate("/signin")}
            className="btn-primary flex items-center justify-center gap-3"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Sign In
          </button>

          <p className="text-sm text-primary-teal/80 font-medium pt-2">
            Didn't get the email? <button className="underline font-bold">Resend Link</button>
          </p>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
