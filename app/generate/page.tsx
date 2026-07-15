"use client";

import { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { toast } from "sonner";
import { saveQRCode } from "@/services/qr";
import { supabase } from "@/lib/supabase";
import useAuth from "@/hooks/useAuth";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function GenerateQRPage() {
  const loading = useAuth();

  const [text, setText] = useState("");
  const [showQR, setShowQR] = useState(false);

  const qrRef = useRef<HTMLDivElement>(null);

  function downloadQR() {
    const canvas = qrRef.current?.querySelector("canvas");

    if (!canvas) return;

    const url = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = url;
    link.download = "qr-code.png";
    link.click();
  }

  async function handleSaveQR() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      toast.error("Please login first.");
      return;
    }

    const { error } = await saveQRCode(
      "My QR Code",
      text,
      user.id
    );

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("QR Code saved successfully!");
    }
  }
if (loading) {
  return <LoadingSpinner />;
}


  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        Generate QR Code
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl">
        <label className="block font-semibold mb-2">
          Enter Website URL or Text
        </label>

        <input
          type="text"
          placeholder="https://example.com"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border rounded-lg p-3"
        />

        <div className="flex gap-4 mt-6">
          <button
            onClick={() => setShowQR(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
          >
            Generate QR
          </button>

          <button
            onClick={handleSaveQR}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg"
          >
            Save QR
          </button>
        </div>

        {showQR && (
          <>
            <div
              ref={qrRef}
              className="mt-8 flex justify-center"
            >
              <QRCodeCanvas
                value={text || "https://example.com"}
                size={220}
              />
            </div>

            <div className="mt-6 flex justify-center">
              <button
                onClick={downloadQR}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
              >
                Download QR
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}