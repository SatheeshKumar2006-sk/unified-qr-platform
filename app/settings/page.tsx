"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import useAuth from "@/hooks/useAuth";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function SettingsPage() {
  const loading = useAuth();

  const [email, setEmail] = useState("");

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setEmail(user.email || "");
      }
    }

    loadUser();
  }, []);

 if (loading) {
  return <LoadingSpinner />;
}

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-2xl">

        <h1 className="text-4xl font-bold mb-8">
          Settings
        </h1>

        <div className="space-y-6">

          <div>
            <label className="block text-gray-600 mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              readOnly
              className="w-full border rounded-lg p-3 bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-2">
              App Version
            </label>

            <input
              type="text"
              value="Unified QR Platform v1.0"
              readOnly
              className="w-full border rounded-lg p-3 bg-gray-100"
            />
          </div>

         

        </div>

      </div>
    </main>
  );
}