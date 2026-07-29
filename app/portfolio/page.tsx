"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code, Video, Palette, Sparkles, ChevronDown, Menu, X, Star } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PortfolioPage() {
  const router = useRouter();
  
  // NEW: State to control the mobile menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const skills = [
    { icon: <Palette className="w-8 h-8 text-pink-400" />, title: "Digital Illustration", desc: "Crafting emotional and vivid wedding portraits." },
    { icon: <Video className="w-8 h-8 text-cyan-400" />, title: "Cinematic Video", desc: "Capturing moments in slow-motion and high definition." },
    { icon: <Code className="w-8 h-8 text-purple-400" />, title: "Creative Direction", desc: "Blending traditional art with modern AI aesthetics." },
  ];

  const projects = [
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800&auto=format&fit=crop"
  ];

  const testimonials = [
    { name: "Sarah & Mike", review: "The custom sketch captured our exact emotions. Truly breathtaking work! It brought tears to our eyes." },
    { name: "David & Emma", review: "Our cinematic video feels like a Hollywood movie. The AI aesthetics made our memories look magical." },
    { name: "Priya & Raj", review: "The blend of traditional art with modern digital styling is exactly what we wanted for our wedding." }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      
      {/* Floating Navigation Bar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      >
        <div className="max-w-6xl mx-auto bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl px-6 py-3 flex flex-col md:flex-row md:items-center justify-between shadow-lg relative">
          
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
              AI.ArtStudio
            </div>
            
            {/* Mobile Hamburger Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white focus:outline-none transition-transform active:scale-95"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          
          {/* Desktop Menu (Hidden on Mobile) */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#expertise" className="hover:text-cyan-400 transition-colors">Expertise</a>
            <a href="#works" className="hover:text-cyan-400 transition-colors">Works</a>
            <a href="#reviews" className="hover:text-pink-400 transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-purple-400 transition-colors">Book Me</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => router.push('/')}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Sign Out
            </button>
          </div>

          {/* Mobile Menu Dropdown (Visible only when open on mobile) */}
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-4 bg-black/95 border border-white/10 backdrop-blur-2xl rounded-2xl p-6 flex flex-col gap-6 shadow-2xl md:hidden"
            >
              <a href="#expertise" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-gray-300 hover:text-cyan-400 transition-colors">Expertise</a>
              <a href="#works" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-gray-300 hover:text-cyan-400 transition-colors">Works</a>
              <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-gray-300 hover:text-pink-400 transition-colors">Reviews</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-gray-300 hover:text-purple-400 transition-colors">Book Me</a>
              
              <div className="h-px w-full bg-white/10 my-2"></div>
              
              <button 
                onClick={() => router.push('/')}
                className="text-lg text-gray-400 hover:text-white transition-colors text-left"
              >
                Sign Out
              </button>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-cyan-600/20 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              I bring <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Memories to Life
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg">
              Specializing in bespoke wedding drawings and cinematic videos. I blend traditional artistry with futuristic digital design.
            </p>
            <button 
              onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 border border-white/20 hover:bg-white/20 text-white px-8 py-3 rounded-full flex items-center gap-2 transition-all backdrop-blur-md"
            >
              <Sparkles className="w-5 h-5 text-cyan-400" />
              View My Work
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative w-72 h-72 rounded-full p-2 bg-gradient-to-tr from-cyan-500 to-purple-600 shadow-[0_0_60px_rgba(6,182,212,0.3)] animate-[spin_10s_linear_infinite]">
              <div className="w-full h-full rounded-full overflow-hidden bg-black animate-[spin_10s_linear_infinite_reverse]">
                <img 
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" 
                  alt="Profile" 
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="expertise" className="py-24 px-6 relative z-10 bg-black/50 backdrop-blur-3xl border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">My Expertise</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors"
              >
                <div className="bg-black/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-white/5">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{skill.title}</h3>
                <p className="text-gray-400">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Gallery Section */}
      <section id="works" className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Selected Works</h2>
          <div className="columns-1 md:columns-2 gap-6 space-y-6">
            {projects.map((img, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="break-inside-avoid rounded-3xl overflow-hidden border border-white/10 group cursor-pointer relative"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-end p-6">
                  <span className="text-white font-medium text-lg">View Project</span>
                </div>
                <img src={img} alt="Project artwork" className="w-full h-auto group-hover:scale-105 transition-transform duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="reviews" className="py-24 px-6 relative z-10 bg-gradient-to-b from-black to-purple-900/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Client Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md relative"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-cyan-400 text-cyan-400" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6">"{item.review}"</p>
                <p className="text-white font-bold">— {item.name}</p>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Booking Section */}
      <section id="contact" className="py-24 px-6 relative z-10 bg-black/40 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to create magic?</h2>
          <p className="text-gray-400 mb-12 text-lg">Let's discuss your wedding vision and bring it to life through art and cinema.</p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl max-w-2xl mx-auto text-left"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-cyan-400">Your Name</label>
                  <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Jane & John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-purple-400">Email</label>
                  <input type="email" className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors" placeholder="hello@couple.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">What are you looking for?</label>
                <select className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500 transition-colors appearance-none">
                  <option>Wedding Portrait Sketch</option>
                  <option>Full Cinematic Video</option>
                  <option>Complete Art & Video Package</option>
                </select>
              </div>
              <button className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all">
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-8 text-center border-t border-white/5 text-gray-500 text-sm">
        <p>© 2026 AI Wedding Art Studio. Designed with passion.</p>
      </footer>
    </div>
  );
}