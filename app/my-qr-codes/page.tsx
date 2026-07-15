"use client";

import { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { getMyQRCodes, deleteQRCode } from "@/services/qr";
import useAuth from "@/hooks/useAuth";

interface QRCode {
  id: string;
  title: string;
  qr_text: string;
  created_at: string;
}

export default function MyQRCodesPage() {
  const loadingAuth = useAuth();

  const [qrCodes, setQrCodes] = useState<QRCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const qrRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    loadQRCodes();
  }, []);

  async function loadQRCodes() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await getMyQRCodes(user.id);

    if (!error && data) {
      setQrCodes(data);
    }

    setLoading(false);
  }

  async function handleDelete(id: string) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this QR Code?"
    );

    if (!confirmDelete) return;

    const { error } = await deleteQRCode(id);

    if (error) {
  toast.error(error.message);
  return;
}

    toast.success("QR Code deleted successfully!");

// Remove the deleted QR from the UI immediately
setQrCodes((prev) => prev.filter((qr) => qr.id !== id));
  }

  function downloadQR(id: string, title: string) {
    const canvas = qrRefs.current[id]?.querySelector("canvas");

    if (!canvas) {
  toast.error("QR Code not found.");
  return;
}

    const url = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = url;
    link.download = `${title}.png`;
    link.click();
  }

  if (loadingAuth || loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">Loading...</h2>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        My QR Codes
      </h1>

      <input
        type="text"
        placeholder="🔍 Search QR Codes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-6 p-3 border rounded-lg shadow-sm"
      />

      {qrCodes.filter(
        (qr) =>
          qr.title.toLowerCase().includes(search.toLowerCase()) ||
          qr.qr_text.toLowerCase().includes(search.toLowerCase())
      ).length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 flex flex-col items-center text-center">
  <div className="text-7xl mb-6">📄</div>

  <h2 className="text-3xl font-bold mb-3">
    No QR Codes Yet
  </h2>

  <p className="text-gray-500 mb-8 max-w-md">
    You haven't generated or saved any QR Codes yet.
    Create your first QR Code to see it here.
  </p>

  <a
    href="/generate"
    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
  >
    Generate Your First QR
  </a>
</div>
      ) : (
        <div className="grid gap-6">
          {qrCodes
            .filter(
              (qr) =>
                qr.title.toLowerCase().includes(search.toLowerCase()) ||
                qr.qr_text.toLowerCase().includes(search.toLowerCase())
            )
            .map((qr) => (
              <div
                key={qr.id}
                className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center"
              >
                <div className="flex items-center gap-8">
                  <div
                    ref={(el) => {
                      qrRefs.current[qr.id] = el;
                    }}
                  >
                    <QRCodeCanvas
                      value={qr.qr_text}
                      size={120}
                    />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">
                      {qr.title}
                    </h2>

                    <p className="mt-2 text-blue-600 break-all">
                      {qr.qr_text}
                    </p>

                    <p className="mt-3 text-gray-500">
                      {new Date(qr.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => downloadQR(qr.id, qr.title)}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg"
                  >
                    📥 Download
                  </button>

                  <button
                    onClick={() => handleDelete(qr.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </main>
  );
}