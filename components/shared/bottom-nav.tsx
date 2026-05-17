"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageSquare, Heart, User } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Phòng", icon: Home, href: "/rooms" },
  { label: "Tin nhắn", icon: MessageSquare, href: "/messages" },
  { label: "Cảm xúc", icon: Heart, href: "/emotions" },
  { label: "Cá nhân", icon: User, href: "/profile" },
];

export default function BottomNav() {
  const pathname = usePathname();

  // Hide bottom nav on specific pages like login or chat
  const hideNav = pathname === "/login" || pathname === "/register" || pathname.startsWith("/room/");

  if (hideNav) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-navy-dark/80 backdrop-blur-lg border-t border-white/5 pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center w-full h-full"
            >
              <div
                className={cn(
                  "flex flex-col items-center gap-1 transition-colors duration-200",
                  isActive ? "text-blueAccent" : "text-slate-400"
                )}
              >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </div>
              
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -top-[1px] w-12 h-[2px] bg-blueAccent"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
