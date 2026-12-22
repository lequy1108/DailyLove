import { createClient } from "@supabase/supabase-js";
export const dynamic = "force-dynamic";
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return Response.json({ ok: true, demo: true });
  const { error } = await createClient(url, key).rpc("ping");
  return Response.json({ ok: !error }, { status: error ? 500 : 200 });
}
