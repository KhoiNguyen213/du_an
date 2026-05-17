"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Image as ImageIcon, Smile, MoreVertical, Phone, Video } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn, formatTime } from "@/lib/utils";

const MESSAGES = [
  { id: "1", sender: "Mẹ", text: "Con đi học về chưa?", time: new Date(Date.now() - 3600000 * 2), self: false },
  { id: "2", sender: "Con", text: "Con đang trên đường về ạ. Hôm nay hơi mệt chút.", time: new Date(Date.now() - 3600000 * 1.5), self: true },
  { id: "3", sender: "Mẹ", text: "Sao vậy con? Có chuyện gì ở trường à?", time: new Date(Date.now() - 3600000 * 1.4), self: false },
  { id: "4", sender: "Con", text: "Dạ bài kiểm tra Toán hơi khó, con làm không tốt lắm.", time: new Date(Date.now() - 3600000 * 1.2), self: true },
  { id: "5", sender: "Mẹ", text: "Không sao đâu, lần sau cố gắng là được. Về mẹ nấu món con thích nhé! ❤️", time: new Date(Date.now() - 3600000 * 1.1), self: false },
];

export default function ChatRoomPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [inputText, setInputText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  const handleSend = () => {
    if (!inputText.trim()) return;
    // Add logic to send message to Firestore
    setInputText("");
  };

  return (
    <div className="flex flex-col h-screen bg-navy overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-navy-dark border-b border-white/5 z-20">
        <div className="flex items-center gap-3">
          <Link href="/rooms" className="text-white p-1">
            <ArrowLeft size={24} />
          </Link>
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=family"
                className="w-10 h-10 rounded-full bg-white/5"
                alt="Room"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-navy-dark rounded-full" />
            </div>
            <div>
              <h1 className="text-white font-bold text-sm leading-tight">Gia đình yêu thương</h1>
              <p className="text-[10px] text-green-500 font-medium">Đang hoạt động</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <button><Phone size={20} /></button>
          <button><Video size={20} /></button>
          <button><MoreVertical size={20} /></button>
        </div>
      </header>

      {/* Message List */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth"
      >
        {MESSAGES.map((msg, index) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              "flex flex-col max-w-[80%]",
              msg.self ? "ml-auto items-end" : "mr-auto items-start"
            )}
          >
            {!msg.self && (
              <span className="text-[10px] text-slate-500 ml-2 mb-1">{msg.sender}</span>
            )}
            <div
              className={cn(
                "px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                msg.self 
                  ? "bg-blueAccent text-white rounded-tr-none" 
                  : "bg-navy-dark text-slate-200 border border-white/5 rounded-tl-none"
              )}
            >
              {msg.text}
            </div>
            <span className="text-[9px] text-slate-600 mt-1 mx-1">
              {formatTime(msg.time)}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-navy-dark border-t border-white/5 pb-safe">
        <div className="flex items-center gap-3">
          <button className="text-slate-400 p-1 hover:text-white transition-colors">
            <ImageIcon size={24} />
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Nhập tin nhắn..."
              className="w-full bg-navy border border-white/5 rounded-full py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-blueAccent/50 transition-all"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-blueAccent p-1">
              <Smile size={20} />
            </button>
          </div>
          <button
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={cn(
              "w-11 h-11 rounded-full flex items-center justify-center transition-all shadow-lg shadow-blueAccent/20",
              inputText.trim() ? "bg-blueAccent text-white" : "bg-slate-800 text-slate-500"
            )}
          >
            <Send size={20} className={inputText.trim() ? "translate-x-0.5" : ""} />
          </button>
        </div>
      </div>
    </div>
  );
}
