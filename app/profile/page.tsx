"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import useAuth from "@/hooks/useAuth";

export default function ProfilePage() {
  const loading = useAuth();

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
    }

    loadUser();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">Loading...</h2>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-2xl">

        <h1 className="text-4xl font-bold mb-8">
          My Profile
        </h1>

        <div className="space-y-6">

          <div>
            <p className="text-gray-500 font-semibold">
              Email
            </p>

            <p className="text-xl">
              {user?.email}
            </p>
          </div>

          <div>
            <p className="text-gray-500 font-semibold">
              User ID
            </p>

            <p className="break-all">
              {user?.id}
            </p>
          </div>

          <div>
            <p className="text-gray-500 font-semibold">
              Email Verified
            </p>

            <p className="text-xl">
              {user?.email_confirmed_at ? "✅ Yes" : "❌ No"}
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}