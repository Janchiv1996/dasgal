// Edge function "dasgal-account". The app calls it from js/data/online.js
//   join   { code, email, password, name }   makes a student account in the class of the code
//   reset  { code, email, password }         new password, with a one-time code from the teacher
// Errors are single words; the texts for students are in content/text.js (login.errors)
import { createClient } from "npm:@supabase/supabase-js@2.121.0";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const no = (error: string, status = 400) => reply(status, { error });
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false, autoRefreshToken: false } });

// after a quiet night the first question to the database can hang: ask something harmless until it answers
async function wake() {
  for (const ms of [3000, 5000, 8000, 10000]) {
    const { error } = await db.from("dg_classes").select("id").limit(1).abortSignal(AbortSignal.timeout(ms));
    if (!error) return;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return no("server", 405);
  try {
    const b = await req.json().catch(() => ({}));
    const email = String(b.email ?? "").trim().toLowerCase(), password = String(b.password ?? ""), name = String(b.name ?? "").trim().slice(0, 60);
    const code = String(b.code ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) return no("email");
    if (password.length < 8 || password.length > 72) return no("password");
    if (!code) return no("code");
    await wake();

    if (b.action === "join") {
      if (!name) return no("name");
      const cls = await db.from("dg_classes").select("id").eq("code", code).eq("code_open", true).maybeSingle();
      if (cls.error) throw cls.error;
      if (!cls.data) return no("code", 403);
      const made = await db.auth.admin.createUser({ email, password, email_confirm: true });
      if (made.error || !made.data.user) {
        const why = (made.error as { code?: string } | null)?.code;
        return why === "email_exists" ? no("used") : why === "weak_password" ? no("password") : no("server", 500);
      }
      const row = await db.from("dg_students").insert({ id: made.data.user.id, name, class: cls.data.id });
      if (row.error) { await db.auth.admin.deleteUser(made.data.user.id); throw row.error; }
      return reply(200, { ok: true });
    }
    if (b.action === "reset") {
      const who = await db.rpc("dg_use_reset", { p_code: code, p_email: email });
      if (who.error) throw who.error;
      if (!who.data) return no("code", 403);
      const up = await db.auth.admin.updateUserById(who.data, { password });
      return up.error ? no("password") : reply(200, { ok: true });
    }
    return no("server");
  } catch (e) { console.error(e); return no("server", 500); }
});
