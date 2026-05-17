"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.push("/rooms");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-navy flex flex-col px-6 pt-12 pb-8">
      <Link href="/" className="mb-8 w-10 h-10 flex items-center justify-center bg-white/5 rounded-full text-white">
        <ArrowLeft size={20} />
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl font-bold text-white mb-2 font-outfit">Đăng nhập</h1>
        <p className="text-slate-400">Chào mừng bạn quay trở lại với Hiểu Nhau.</p>
      </motion.div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input
              type="email"
              required
              placeholder="example@gmail.com"
              className="w-full bg-navy-dark border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-blueAccent/50 transition-all placeholder:text-slate-600"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center ml-1">
            <label className="text-sm font-medium text-slate-300">Mật khẩu</label>
            <button type="button" className="text-xs text-blueAccent font-medium">Quên mật khẩu?</button>
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input
              type={showPassword ? "text" : "password"}
              required
              placeholder="••••••••"
              className="w-full bg-navy-dark border border-white/5 rounded-2xl py-4 pl-12 pr-12 text-white focus:outline-none focus:border-blueAccent/50 transition-all placeholder:text-slate-600"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button
          disabled={loading}
          className="mt-4 w-full py-4 bg-blueAccent text-white font-semibold rounded-2xl shadow-lg shadow-blueAccent/20 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            "Đăng nhập"
          )}
        </button>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-white/5"></span>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-navy px-4 text-slate-600 font-bold">Hoặc</span>
          </div>
        </div>

        <button
          type="button"
          className="w-full py-4 bg-white text-navy font-semibold rounded-2xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-3"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
          Tiếp tục với Google
        </button>
      </form>

      <div className="mt-auto pt-8 text-center">
        <p className="text-slate-500 text-sm">
          Chưa có tài khoản?{" "}
          <Link href="/register" className="text-blueAccent font-semibold">
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </div>
  );
}
