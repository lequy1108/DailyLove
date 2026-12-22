import { createClient } from "@supabase/supabase-js";
import { defaults, type Confession, type Photo, type PushSub, type Settings, type Slot } from "./types";
import { todayVN } from "./dates";

type NewPhoto = Pick<Photo, "caption" | "place" | "taken_on">;
export interface Store {
  demo: boolean;
  me(): Promise<Slot | null>;
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  token(): Promise<string | null>;
  saveSub(s: PushSub): Promise<void>;
  removeSub(endpoint: string): Promise<void>;
  getSettings(): Promise<Settings>;
  saveSettings(s: Settings): Promise<void>;
  photos(): Promise<Photo[]>;
  addPhoto(me: Slot, full: Blob, thumb: Blob, p: NewPhoto): Promise<void>;
  deletePhoto(p: Photo): Promise<void>;
  urls(p: Photo[], size: "full" | "thumb"): Promise<Record<string, string>>;
  confessions(): Promise<Confession[]>;
  confess(me: Slot, body: string, open_on: string | null): Promise<void>;
  judge(id: string, status: "forgiven" | "punished", punishment: string | null): Promise<void>;
}

const newest = (a: Photo, b: Photo) => b.taken_on.localeCompare(a.taken_on) || b.created_at.localeCompare(a.created_at);

function supabaseStore(url: string, key: string): Store {
  const db = createClient(url, key);
  const must = <T,>(r: { data: T; error: { message: string } | null }) => { if (r.error) throw new Error(r.error.message); return r.data; };
  const path = (p: Pick<Photo, "id" | "author">, size: string) => `${p.author}/${p.id}${size === "thumb" ? "_nho" : ""}.jpg`;
  return {
    demo: false,
    async me() {
      const { data: { session } } = await db.auth.getSession();
      if (!session) return null;
      const row = must(await db.from("members").select("slot").maybeSingle());
      if (!row) { await db.auth.signOut(); throw new Error("Tài khoản này chưa được thêm vào web."); }
      return row.slot as Slot;
    },
    async signIn(email, password) {
      const { error } = await db.auth.signInWithPassword({ email, password });
      if (error) throw new Error(error.code === "invalid_credentials" ? "Email hoặc mật khẩu chưa đúng." : error.message);
    },
    async signOut() { await db.auth.signOut(); },
    async token() { return (await db.auth.getSession()).data.session?.access_token ?? null; },
    async saveSub(s) { must(await db.from("push_subscriptions").delete().eq("endpoint", s.endpoint)); must(await db.from("push_subscriptions").insert(s)); },
    async removeSub(endpoint) { must(await db.from("push_subscriptions").delete().eq("endpoint", endpoint)); },
    async getSettings() { return { ...defaults, ...(must(await db.from("settings").select("data").single())!.data as object) }; },
    async saveSettings(s) { must(await db.from("settings").update({ data: s }).eq("id", 1)); },
    async photos() {
      const all: Photo[] = [];
      for (let i = 0; ; i += 1000) {
        const rows = must(await db.from("photos").select("*").order("id").range(i, i + 999)) as Photo[];
        all.push(...rows);
        if (rows.length < 1000) return all.sort(newest);
      }
    },
    async addPhoto(me, full, thumb, p) {
      const ref = { id: crypto.randomUUID(), author: me };
      const opt = { contentType: "image/jpeg", cacheControl: "31536000" };
      const files = [path(ref, "full"), path(ref, "thumb")];
      try {
        must(await db.storage.from("photos").upload(files[0], full, opt));
        must(await db.storage.from("photos").upload(files[1], thumb, opt));
        must(await db.from("photos").insert({ ...ref, ...p }));
      } catch (e) { await db.storage.from("photos").remove(files); throw e; }
    },
    async deletePhoto(p) {
      must(await db.storage.from("photos").remove([path(p, "full"), path(p, "thumb")]));
      must(await db.from("photos").delete().eq("id", p.id));
    },
    async urls(list, size) {
      if (!list.length) return {};
      const rows = must(await db.storage.from("photos").createSignedUrls(list.map((p) => path(p, size)), 21600))!;
      return Object.fromEntries(list.map((p, i) => [p.id, rows[i]?.signedUrl ?? ""]));
    },
    async confessions() { return must(await db.from("confessions").select("*").order("created_at", { ascending: false })) as Confession[]; },
    async confess(me, body, open_on) { must(await db.from("confessions").insert({ author: me, body, open_on })); },
    async judge(id, status, punishment) {
      const rows = must(await db.from("confessions").update({ status, punishment }).eq("id", id).select("id"))!;
      if (!rows.length) throw new Error("Lời này đã được phán xử rồi.");
    },
  };
}

// Chế độ dùng thử: dữ liệu chỉ nằm trong trình duyệt này (IndexedDB)
type Demo = { me: Slot | null; settings: Settings; photos: (Photo & { full: Blob; thumb: Blob })[]; confessions: Confession[] };
function demoStore(): Store {
  const open = () => new Promise<IDBDatabase>((ok, no) => {
    const r = indexedDB.open("hai-dua-dung-thu", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
  const read = async (): Promise<Demo> => {
    const d = await open();
    return new Promise((ok, no) => {
      const r = d.transaction("kv").objectStore("kv").get("db");
      r.onsuccess = () => { d.close(); ok(r.result ?? { me: null, settings: defaults, photos: [], confessions: [] }); };
      r.onerror = () => no(r.error);
    });
  };
  const edit = async (f: (x: Demo) => void) => {
    const x = await read(); f(x);
    const d = await open();
    await new Promise<void>((ok, no) => {
      const t = d.transaction("kv", "readwrite"); t.objectStore("kv").put(x, "db");
      t.oncomplete = () => { d.close(); ok(); }; t.onerror = () => no(t.error);
    });
  };
  const stamp = () => ({ id: crypto.randomUUID(), created_at: new Date().toISOString() });
  return {
    demo: true,
    me: async () => (await read()).me,
    signIn: (slot) => edit((x) => { x.me = slot as Slot; }),
    signOut: () => edit((x) => { x.me = null; }),
    token: async () => null, saveSub: async () => {}, removeSub: async () => {},
    getSettings: async () => ({ ...defaults, ...(await read()).settings }),
    saveSettings: (s) => edit((x) => { x.settings = s; }),
    photos: async () => (await read()).photos.sort(newest),
    addPhoto: (me, full, thumb, p) => edit((x) => { x.photos.push({ ...stamp(), author: me, ...p, full, thumb }); }),
    deletePhoto: (p) => edit((x) => { x.photos = x.photos.filter((y) => y.id !== p.id); }),
    urls: async (list, size) => {
      const ids = new Set(list.map((p) => p.id));
      return Object.fromEntries((await read()).photos.filter((p) => ids.has(p.id)).map((p) => [p.id, URL.createObjectURL(p[size])]));
    },
    confessions: async () => {
      const x = await read(), t = todayVN();
      return x.confessions.filter((c) => c.author === x.me || !c.open_on || c.open_on <= t).sort((a, b) => b.created_at.localeCompare(a.created_at));
    },
    confess: (me, body, open_on) => edit((x) => { x.confessions.push({ ...stamp(), author: me, body, open_on, status: "pending", punishment: null }); }),
    judge: (id, status, punishment) => edit((x) => { const c = x.confessions.find((y) => y.id === id); if (c) Object.assign(c, { status, punishment }); }),
  };
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const store: Store = url && key ? supabaseStore(url, key) : demoStore();
export const errorText = (e: unknown) => (e instanceof Error ? e.message : "Có lỗi rồi, bạn thử lại nhé.");
