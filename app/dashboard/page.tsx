"use client";
import useAuth from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { getDashboardStats } from "@/services/dashboard";
import {
  LayoutDashboard,
  QrCode,
  FolderOpen,
  User,
  Settings,
  LogOut,
  Search,
  Bell,
} from "lucide-react";

export default function DashboardPage() {
  const loading = useAuth();
  const [totalQR, setTotalQR] = useState(0);
  const router = useRouter();
  

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { totalQRCodes } = await getDashboardStats(user.id);

    setTotalQR(totalQRCodes);
  }
  async function handleLogout() {
  await supabase.auth.signOut();
  router.push("/login");
}
if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h2 className="text-2xl font-bold">Loading...</h2>
    </div>
  );
}
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
<aside className="w-72 bg-slate-900 text-white flex flex-col">

  <div className="p-8 border-b border-slate-700">
    <h1 className="text-3xl font-bold">
      Unified QR
    </h1>

    <p className="text-slate-400 text-sm mt-2">
      QR Management Platform
    </p>
  </div>

  <nav className="flex-1 p-6 space-y-2">

    <a
      href="/dashboard"
      className="flex items-center gap-3 p-3 rounded-lg bg-blue-600"
    >
      <LayoutDashboard size={20} />
      Dashboard
    </a>

    <a
      href="/generate"
      className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
    >
      <QrCode size={20} />
      Generate QR
    </a>

    <a
      href="/my-qr-codes"
      className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
    >
      <FolderOpen size={20} />
      My QR Codes
    </a>

    <a
  href="/profile"
  className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
>
  <User size={20} />
  Profile
</a>

  <a
  href="/settings"
  className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
>
  <Settings size={20} />
  Settings
</a>

  </nav>

  <div className="p-6 border-t border-slate-700">

    <button
  onClick={handleLogout}
  className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 rounded-lg py-3"
>
      <LogOut size={18} />
      Logout
    </button>

  </div>

</aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100">

  <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">

    <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-4 py-2 w-96">

      <Search size={18} className="text-gray-500" />

      <input
        type="text"
        placeholder="Search QR codes..."
        className="bg-transparent outline-none w-full"
      />

    </div>

    <div className="flex items-center gap-6">

      <Bell size={22} className="cursor-pointer" />

      <div className="flex items-center gap-3">

      <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
  JS
</div>

        <div>

          <p className="font-semibold">
            J Satheesh Kumar
          </p>

          <p className="text-sm text-gray-500">
            Administrator
          </p>

        </div>

      </div>

    </div>

  </header>

  <div className="p-8">
  </div>

  <h1 className="text-4xl font-bold">
    Welcome 👋
  </h1>

  <p className="text-gray-600 mt-2 mb-8">
    Manage your QR codes from one place.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-gray-500">Total QR Codes</h2>
      <p className="text-3xl font-bold mt-2">
  {totalQR}
</p>
    </div>

    <div className="bg-white rounded-xl shadow-md p-6">
  <h2 className="text-gray-500">Scans</h2>
  <p className="text-3xl font-bold mt-2">0</p>
  <p className="text-sm text-gray-400 mt-2">
    Coming Soon
  </p>
</div>
<div className="bg-white rounded-xl shadow-md p-6">
  <h2 className="text-gray-500">Active QR</h2>
  <p className="text-3xl font-bold mt-2">
    {totalQR}
  </p>
</div>
    <div className="bg-white rounded-xl shadow-md p-6">
  <h2 className="text-gray-500">Account Status</h2>
  <p className="text-3xl font-bold mt-2 text-green-600">
    Active
  </p>

  <p className="text-sm text-gray-500 mt-2">
    Connected to Supabase
  </p>
</div>
</div>
  
</main>

    </div>
  );
}