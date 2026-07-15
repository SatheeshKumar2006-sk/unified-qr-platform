import { supabase } from "@/lib/supabase";

export async function getDashboardStats(userId: string) {
  const { count, error } = await supabase
    .from("qr_codes")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("user_id", userId);

  return {
    totalQRCodes: count ?? 0,
    error,
  };
}