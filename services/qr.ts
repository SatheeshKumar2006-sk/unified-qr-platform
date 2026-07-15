import { supabase } from "@/lib/supabase";

export async function saveQRCode(
  title: string,
  qrText: string,
  userId: string
) {
  return await supabase.from("qr_codes").insert([
    {
      title,
      qr_text: qrText,
      user_id: userId,
    },
  ]);
}

export async function getMyQRCodes(userId: string) {
  return await supabase
    .from("qr_codes")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
}

export async function deleteQRCode(id: string) {
  return await supabase
    .from("qr_codes")
    .delete()
    .eq("id", id);
}