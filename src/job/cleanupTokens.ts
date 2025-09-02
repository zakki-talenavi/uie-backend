import { logger } from "../shared/logger";
import { supabase } from "../shared/supabaseClient";

export async function cleanupTokens() {
  const { error } = await supabase
    .from("user_tokens")
    .delete()
    .lt("expires_at", new Date().toISOString()) // expired
    .eq("revoked", true); // revoked

  if (error) throw error;
  logger.info("Cleanup selesai: token expired + revoked dihapus");
}
