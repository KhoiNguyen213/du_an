"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, History, TrendingUp, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const EMOJIS = [
  { label: "Vui vẻ", emoji: "😊", color: "bg-green-500/10 text-green-500", border: "border-green-500/20" },
  { label: "Bình thường", emoji: "😌", color: "bg-blueAccent/10 text-blueAccent", border: "border-blueAccent/20" },
  { label: "Buồn bã", emoji: "😔", color: "bg-indigo-500/10 text-indigo-500", border: "border-indigo-500/20" },
  { label: "Áp lực", emoji: "😣", color: "bg-orange-500/10 text-orange-500", border: "border-orange-500/20" },
  { label: "Tức giận", emoji: "😡", color: "bg-coral/10 text-coral", border: "border-coral/20" },
];

export default function EmotionsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    // Logic to save to Firestore
  };

  return (
    <div className="px-6 py-8 flex flex-col gap-8 pb-32">
      <div>
        <h1 className="text-2xl font-bold text-white font-outfit">Theo dõi cảm xúc</h1>
        <p className="text-slate-500 text-sm">Chia sẻ cảm xúc của bạn ngày hôm nay.</p>
      </div>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="check-in"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-3 gap-4">
              {EMOJIS.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSelected(index)}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-3xl border transition-all active:scale-95",
                    selected === index 
                      ? `${item.border} ${item.color} shadow-lg scale-105` 
                      : "border-white/5 bg-navy-dark text-slate-500"
                  )}
                >
                  <span className="text-4xl mb-2">{item.emoji}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium text-slate-300 ml-1">Thêm ghi chú (tùy chọn)</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Hôm nay bạn thấy thế nào? Có chuyện gì đặc biệt không?"
                className="w-full h-32 bg-navy-dark border border-white/5 rounded-3xl p-4 text-white text-sm focus:outline-none focus:border-blueAccent/50 transition-all resize-none"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={selected === null}
              className="w-full py-4 bg-blueAccent text-white font-bold rounded-2xl shadow-lg shadow-blueAccent/20 disabled:opacity-50 transition-all"
            >
              Lưu cảm xúc
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="text-green-500" size={40} />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Đã lưu thành công!</h2>
            <p className="text-slate-500 text-sm mb-8">Cảm ơn bạn đã chia sẻ. Hãy giữ tinh thần tích cực nhé!</p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-blueAccent font-semibold"
            >
              Cập nhật lại
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Preview */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <TrendingUp size={20} className="text-blueAccent" />
          Xu hướng tuần này
        </h2>
        <div className="bg-navy-dark border border-white/5 rounded-3xl p-6">
          <div className="flex items-end justify-around h-32 gap-2">
            {[40, 70, 45, 90, 65, 80, 60].map((val, i) => (
              <div key={i} className="flex flex-col items-center gap-2 w-full">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  className={cn(
                    "w-full rounded-t-lg",
                    val > 70 ? "bg-green-500/40" : val > 50 ? "bg-blueAccent/40" : "bg-coral/40"
                  )}
                />
                <span className="text-[10px] text-slate-600">T{i+2}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Calendar size={14} /> Streak: 5 ngày
            </span>
            <span className="flex items-center gap-1">
              <History size={14} /> Xem lịch sử
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
