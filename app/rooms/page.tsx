"use client";

import { motion } from "framer-motion";
import { Search, Plus, Bell, Settings, MessageCircle, Heart } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

const ROOMS = [
  {
    id: "1",
    name: "Gia đình yêu thương",
    type: "family",
    lastEmotion: "😊 Vui vẻ",
    members: 4,
    lastActive: new Date(),
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=family",
  },
  {
    id: "2",
    name: "Lớp 12A1 - Kết nối",
    type: "class",
    lastEmotion: "😣 Áp lực",
    members: 32,
    lastActive: new Date(Date.now() - 3600000),
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=class",
  },
];

export default function RoomsPage() {
  return (
    <div className="px-6 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white font-outfit">Xin chào, Cường</h1>
          <p className="text-slate-500 text-sm">Hôm nay gia đình bạn thế nào?</p>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 bg-navy-dark border border-white/5 rounded-xl flex items-center justify-center text-slate-400">
            <Search size={20} />
          </button>
          <button className="relative w-10 h-10 bg-navy-dark border border-white/5 rounded-xl flex items-center justify-center text-slate-400">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-coral rounded-full" />
          </button>
        </div>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blueAccent/10 border border-blueAccent/20 rounded-3xl p-4 flex flex-col gap-3">
          <div className="w-10 h-10 bg-blueAccent rounded-xl flex items-center justify-center text-white">
            <Plus size={20} />
          </div>
          <div>
            <h3 className="text-white font-bold">Tạo mới</h3>
            <p className="text-slate-500 text-xs">Mở phòng mới</p>
          </div>
        </div>
        <div className="bg-coral/10 border border-coral/20 rounded-3xl p-4 flex flex-col gap-3">
          <div className="w-10 h-10 bg-coral rounded-xl flex items-center justify-center text-white">
            <Settings size={20} />
          </div>
          <div>
            <h3 className="text-white font-bold">Quản lý</h3>
            <p className="text-slate-500 text-xs">Cài đặt chung</p>
          </div>
        </div>
      </div>

      {/* Room List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Phòng của bạn</h2>
          <button className="text-blueAccent text-sm font-semibold">Xem tất cả</button>
        </div>

        <div className="grid gap-4">
          {ROOMS.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={`/room/${room.id}`}
                className="flex items-center p-4 bg-navy-dark border border-white/5 rounded-3xl hover:border-white/10 transition-all active:scale-[0.99]"
              >
                <img
                  src={room.avatar}
                  alt={room.name}
                  className="w-14 h-14 rounded-2xl bg-white/5 mr-4"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold truncate">{room.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-slate-500 text-xs flex items-center gap-1">
                      <Heart size={12} className="text-coral" />
                      {room.lastEmotion}
                    </span>
                    <span className="text-slate-700 text-xs">•</span>
                    <span className="text-slate-500 text-xs">{room.members} thành viên</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] text-slate-600">
                    {formatDate(room.lastActive)}
                  </span>
                  <MessageCircle size={18} className="text-blueAccent/50" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
