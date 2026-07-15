"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  LayoutDashboard,
  QrCode,
  FolderOpen,
  User,
  Settings,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  const menuItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Generate QR",
      href: "/generate",
      icon: QrCode,
    },
    {
      name: "My QR Codes",
      href: "/my-qr-codes",
      icon: FolderOpen,
    },
    {
      name: "Profile",
      href: "/profile",
      icon: User,
    },
    {
      name: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="w-72 bg-slate-900 text-white min-h-screen flex flex-col">

      <div className="p-8 border-b border-slate-700">
        <h1 className="text-3xl font-bold">
          Unified QR
        </h1>

        <p className="text-slate-400 mt-2 text-sm">
          QR Management Platform
        </p>
      </div>

      <nav className="flex-1 p-5 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 p-3 rounded-lg transition ${
                pathname === item.href
                  ? "bg-blue-600"
                  : "hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-5 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg flex justify-center items-center gap-2"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

    </aside>
  );
}