"use client";

import { motion } from "framer-motion";
import { Mail, Lock, User, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  signInWithRedirect, // NEW: Mobile friendly Google login
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  sendEmailVerification,
  reload, 
  signOut,
  onAuthStateChanged // NEW: Listens for the Google redirect return
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const [isWaiting, setIsWaiting] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const router = useRouter();

  // NEW: Listen for the user automatically returning from the Google login screen
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // We check if user exists AND is verified. 
      // Google accounts are auto-verified, so this works perfectly for them!
      if (user && user.emailVerified) {
        router.push("/portfolio");
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setError(""); 
    
    try {
      if (isLogin) {
        // --- REAL LOGIN ---
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        
        // CHECK: Did they actually verify their email?
        if (!userCredential.user.emailVerified) {
          await signOut(auth);
          setError("Please verify your email address before logging in. Check your inbox!");
          return; 
        }

        console.log("Successfully logged in with verified email!");
        router.push('/portfolio');
        
      } else {
        // --- REAL REGISTER WITH AUTO-DETECT ---
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        
        // 1. Send the magic link
        await sendEmailVerification(userCredential.user);
        
        // 2. Change the UI to the "Waiting" screen
        setIsWaiting(true);
        
        // 3. Pro Trick: Silently check Firebase every 3 seconds to see if they clicked it
        const verificationCheck = setInterval(async () => {
          if (auth.currentUser) {
            await reload(auth.currentUser); // Silently refresh their data
            
            if (auth.currentUser.emailVerified) {
              clearInterval(verificationCheck); // Stop checking
              console.log("Email verified! Teleporting to portfolio...");
              router.push('/portfolio'); // Teleport!
            }
          }
        }, 3000);
      }
      
    } catch (error: any) {
      console.error("Email Auth Error: ", error);
      setIsWaiting(false); // If it fails, bring the form back
      
      if (error.code === 'auth/invalid-credential') {
         setError("Incorrect email or password. Please try again.");
      } else if (error.code === 'auth/email-already-in-use') {
         setError("An account with this email already exists.");
      } else if (error.code === 'auth/weak-password') {
         setError("Password should be at least 6 characters.");
      } else {
         setError(error.message);
      }
    }
  };

  // NEW: Updated Google Login to use Redirect instead of Popup
  const handleGoogleLogin = async () => {
    try {
      await signInWithRedirect(auth, googleProvider);
      // The redirect takes them to Google, so we don't need to push to portfolio here.
      // The useEffect at the top will catch them when they come back!
    } catch (error: any) {
      console.error("GOOGLE LOGIN ERROR: ", error);
      setError(`Error: ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl grid md:grid-cols-2 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl overflow-hidden shadow-2xl z-10"
      >
        <div className="p-8 md:p-12 flex flex-col justify-center min-h-[500px]">
          
          {isWaiting ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 bg-cyan-500/20 rounded-full animate-ping" />
                <div className="relative bg-white/10 p-6 rounded-full border border-white/20 backdrop-blur-md">
                  <Mail className="w-12 h-12 text-cyan-400" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Check Your Inbox!</h3>
                <p className="text-gray-400">
                  We sent a secure verification link to <br/>
                  <span className="text-white font-medium">{email}</span>
                </p>
              </div>
              <div className="pt-8">
                <p className="text-sm text-cyan-400/80 animate-pulse">
                  Waiting for you to click the link... <br/>
                  This page will automatically redirect.
                </p>
              </div>
            </motion.div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
                  <Sparkles className="text-cyan-400 w-6 h-6" />
                  {isLogin ? "Welcome Back" : "Create Account"}
                </h2>
                <p className="text-gray-400 text-sm">
                  {isLogin ? "Enter your details to access your creative portal." : "Start your artistic journey with us today."}
                </p>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <p className="text-red-400 text-sm font-medium">{error}</p>
                </div>
              )}

              <form className="space-y-4" onSubmit={handleEmailAuth}>
                {!isLogin && (
                  <div className="space-y-1">
                    <label className="text-sm text-gray-400">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe" 
                        className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cyan-500 transition-colors" 
                      />
                    </div>
                  </div>
                )}
                
                <div className="space-y-1">
                  <label className="text-sm text-gray-400">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com" 
                      className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cyan-500 transition-colors" 
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm text-gray-400">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••" 
                      className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cyan-500 transition-colors" 
                    />
                  </div>
                </div>

                <motion.button 
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold py-3 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] mt-6 transition-all"
                >
                  {isLogin ? "Sign In" : "Sign Up"}
                </motion.button>
              </form>

              <div className="mt-6 flex items-center gap-4">
                <div className="h-px bg-white/10 flex-1"></div>
                <span className="text-xs text-gray-500 uppercase tracking-wider">Or continue with</span>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>

              <motion.button 
                onClick={handleGoogleLogin}
                type="button"
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-6 bg-white/5 border border-white/10 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-3 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google
              </motion.button>

              <p className="mt-8 text-center text-sm text-gray-400">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button 
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError(""); 
                  }} 
                  className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
                >
                  {isLogin ? "Sign up" : "Log in"}
                </button>
              </p>
            </>
          )}
        </div>

        <div className="hidden md:flex flex-col items-center justify-center p-12 bg-black/40 border-l border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-cyan-600/10" />
          
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-64 h-64 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.4)] flex items-center justify-center p-1"
          >
            <div className="w-full h-full bg-black rounded-xl overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-medium">Wedding Masterpiece</p>
                <p className="text-cyan-400 text-sm">By You</p>
              </div>
            </div>
          </motion.div>
          
          <h3 className="mt-12 text-2xl font-bold text-white relative z-10 text-center leading-snug">
            Bringing Memories <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              To Life
            </span>
          </h3>
        </div>
      </motion.div>
    </div>
  );
}