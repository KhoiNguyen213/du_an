"use client";

import { Bell, Search, Settings } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-navy/80 backdrop-blur-md border-b border-white/5">
      <div className="flex h-16 items-center justify-between px-6">
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-blueAccent rounded-lg flex items-center justify-center shadow-lg shadow-blueAccent/20">
            <span className="text-white font-bold text-lg">H</span>
          </div>
          <span className="text-lg font-bold text-white font-outfit tracking-tight">Hiểu Nhau</span>
        </motion.div>
        
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-white transition-colors">
            <Search size={20} />
          </button>
          <button className="relative text-slate-400 hover:text-white transition-colors">
            <Bell size={20} />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-coral rounded-full border border-navy" />
          </button>
        </div>
      </div>
    </header>
  );
}
