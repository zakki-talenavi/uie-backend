import { createClient } from "@supabase/supabase-js";
import { logger } from "./logger";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

(async () => {
  try {
    const { data, error } = await supabase.from("users").select("id").limit(1);

    if (error) {
      logger.error("❌ Database connection failed: " + error.message);
    } else {
      logger.info("✅ Database connected successfully");
    }
  } catch (err: any) {
    logger.error("❌ Database init error: " + err.message);
  }
})();
