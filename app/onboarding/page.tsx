"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, GraduationCap, ChevronRight, Plus, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<"parent" | "student" | null>(null);

  const handleRoleSelect = (selectedRole: "parent" | "student") => {
    setRole(selectedRole);
    setStep(2);
  };

  return (
    <div className="min-h-screen bg-navy px-6 py-12 flex flex-col">
      {step === 1 ? (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 flex flex-col"
        >
          <h1 className="text-3xl font-bold text-white mb-2 font-outfit">Bạn là ai?</h1>
          <p className="text-slate-400 mb-12">Chọn vai trò của bạn để chúng tôi tùy chỉnh trải nghiệm.</p>

          <div className="grid gap-4">
            <button
              onClick={() => handleRoleSelect("parent")}
              className={cn(
                "group relative flex items-center p-6 bg-navy-dark border rounded-3xl transition-all text-left",
                role === "parent" ? "border-blueAccent bg-blueAccent/5" : "border-white/5"
              )}
            >
              <div className="w-14 h-14 bg-blueAccent/10 rounded-2xl flex items-center justify-center mr-5 group-hover:bg-blueAccent/20 transition-colors">
                <User className="text-blueAccent" size={28} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Phụ huynh</h3>
                <p className="text-sm text-slate-500">Tôi muốn thấu hiểu cảm xúc của con mình.</p>
              </div>
            </button>

            <button
              onClick={() => handleRoleSelect("student")}
              className={cn(
                "group relative flex items-center p-6 bg-navy-dark border rounded-3xl transition-all text-left",
                role === "student" ? "border-coral bg-coral/5" : "border-white/5"
              )}
            >
              <div className="w-14 h-14 bg-coral/10 rounded-2xl flex items-center justify-center mr-5 group-hover:bg-coral/20 transition-colors">
                <GraduationCap className="text-coral" size={28} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Học sinh</h3>
                <p className="text-sm text-slate-500">Tôi muốn chia sẻ tâm tư với cha mẹ.</p>
              </div>
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 flex flex-col"
        >
          <h1 className="text-3xl font-bold text-white mb-2 font-outfit">Kết nối phòng</h1>
          <p className="text-slate-400 mb-12">Tạo phòng mới hoặc tham gia phòng đã có.</p>

          <div className="grid gap-4">
            <button
              onClick={() => router.push("/rooms")}
              className="flex items-center p-6 bg-blueAccent rounded-3xl text-left shadow-lg shadow-blueAccent/20"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                <Plus className="text-white" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">Tạo phòng mới</h3>
                <p className="text-sm text-white/70">Xây dựng không gian riêng cho gia đình.</p>
              </div>
              <ChevronRight className="text-white/50" />
            </button>

            <button
              onClick={() => router.push("/rooms")}
              className="flex items-center p-6 bg-navy-dark border border-white/5 rounded-3xl text-left"
            >
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mr-4">
                <Users className="text-slate-400" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">Tham gia bằng mã</h3>
                <p className="text-sm text-slate-500">Nhập mã mời từ thành viên khác.</p>
              </div>
              <ChevronRight className="text-slate-700" />
            </button>
          </div>

          <button
            onClick={() => setStep(1)}
            className="mt-auto py-4 text-slate-500 font-medium"
          >
            Quay lại
          </button>
        </motion.div>
      )}
    </div>
  );
}
