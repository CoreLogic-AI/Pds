
import { createClient } from
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL =
  "https://dtstxaathkqqamppgxms.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable__KY22ZcHlsnLDy0JGYLc7A_-Xay_qaL";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
