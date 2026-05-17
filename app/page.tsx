"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";

export default function Home() {
  const router = useRouter();

  // In a real app, check auth state here
  // useEffect(() => {
  //   if (isLoggedIn) router.push("/rooms");
  // }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-navy relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-blueAccent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[200px] h-[200px] bg-coral/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10"
      >
        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-8 bg-blueAccent rounded-[2rem] shadow-lg shadow-blueAccent/30">
          <Heart className="text-white fill-white" size={40} />
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-white mb-4 font-outfit">
          Hiểu Nhau
        </h1>
        <p className="text-slate-400 text-lg mb-12 max-w-[280px] mx-auto leading-relaxed">
          Nơi phụ huynh và con cái tìm thấy tiếng nói chung qua cảm xúc.
        </p>

        <div className="flex flex-col gap-4 w-full max-w-[280px] mx-auto">
          <Link
            href="/register"
            className="flex items-center justify-center gap-2 w-full py-4 bg-blueAccent hover:bg-blueAccent-light text-white font-semibold rounded-2xl transition-all shadow-lg shadow-blueAccent/20 active:scale-[0.98]"
          >
            Bắt đầu ngay
            <ArrowRight size={20} />
          </Link>
          
          <Link
            href="/login"
            className="w-full py-4 text-slate-300 font-medium hover:text-white transition-colors"
          >
            Đã có tài khoản? Đăng nhập
          </Link>
        </div>
      </motion.div>

      <div className="absolute bottom-12 text-slate-500 text-xs">
        © 2026 Hiểu Nhau. Made with love.
      </div>
    </div>
  );
}
