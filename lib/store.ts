import type { CaseNote } from "./vu-an/types";
import { createClient } from "@supabase/supabase-js";
import { defaults, type Confession, type Focus, type SnowDrawing, type SnowPart, type SnowSlot, type Letter, type Photo, type PushSub, type Reply, type Settings, type Slot } from "./types";
import { todayVN } from "./dates";
import { HOUR, MAX_LUCKY, MINE, NEED, pot, tetSeason, type Couplet, type Lucky, type Wood } from "./tet";
import { HITS, MAX_GIFT, MINE_HITS, bdayAt, cakeFrom, other, type BdayWish, type CakeLook, type Party, type Pinata, type Present } from "./sinh-nhat";
import { birthday, type Bday } from "./dates";
import { valSeason, type Best, type Choco } from "./valentine";
import { MAX_WISH, midnight, newYear, type Wish } from "./nam-moi";

export type OaqGame = { id: string; first: Slot; moves: number[] };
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
  /** Các phiên tập trung trong 8 ngày gần nhất */
  focus(): Promise<Focus[]>;
  caseNotes(id: string): Promise<Partial<Record<Slot, CaseNote>>>;
  saveCase(me: Slot, id: string, n: CaseNote): Promise<void>;
  drawings(): Promise<SnowDrawing[]>;
  addDrawing(me: Slot, strokes: number[][]): Promise<void>;
  clearDrawings(me: Slot): Promise<void>;
  snowman(season: number): Promise<SnowPart[]>;
  addPart(me: Slot, season: number, slot: SnowSlot, look: number): Promise<void>;
  removePart(season: number, slot: SnowSlot): Promise<void>;
  addFocus(me: Slot, minutes: number): Promise<void>;
  /** Đèn trời của cả hai. Trước giao thừa, lời ước của người kia là null. */
  wishes(year: number): Promise<Wish[]>;
  addWish(me: Slot, body: string): Promise<void>;
  removeWish(id: string): Promise<void>;
  /** Lì xì của cả hai. Trước mùng 1, bao của người kia chỉ có vỏ. */
  lucky(year: number): Promise<Lucky[]>;
  addLucky(me: Slot, kind: "chuc" | "phieu", body: string): Promise<void>;
  removeLucky(id: string): Promise<void>;
  markLucky(id: string, used: boolean): Promise<void>;
  wood(year: number): Promise<Wood[]>;
  addWood(me: Slot): Promise<void>;
  game(): Promise<OaqGame | null>;
  newGame(first: Slot): Promise<void>;
  /** `seen`: số nước đi máy này đang thấy, để hai máy không đi đè lên nhau */
  moveGame(id: string, seen: number, mv: number): Promise<void>;
  couplets(year: number): Promise<Couplet[]>;
  addCouplet(me: Slot, body: string): Promise<void>;
  removeCouplet(me: Slot, year: number): Promise<void>;
  /** Chocolate của cả hai. Trước 14/2, viên của người kia chỉ biết nằm ở ngăn nào. */
  chocos(year: number): Promise<Choco[]>;
  addChoco(me: Slot, cell: number, look: number, body: string): Promise<void>;
  removeChoco(id: string): Promise<void>;
  eatChoco(id: string): Promise<void>;
  bests(year: number): Promise<Best[]>;
  saveBest(me: Slot, score: number): Promise<void>;
  /** Bánh, quà, điều ước, piñata của một mùa sinh nhật. Trước 0:00, người có sinh nhật chỉ nhận về rỗng. */
  party(who: Slot, year: number): Promise<Party>;
  saveCake(me: Slot, look: CakeLook): Promise<void>;
  addPresent(me: Slot, p: Pick<Present, "kind" | "body" | "photo" | "wrap">): Promise<void>;
  removePresent(id: string): Promise<void>;
  markPresent(id: string, used: boolean): Promise<void>;
  addBdayWish(me: Slot, body: string): Promise<void>;
  hitPinata(me: Slot, who: Slot, n: number): Promise<void>;
  photos(): Promise<Photo[]>;
  addPhoto(me: Slot, full: Blob, thumb: Blob, p: NewPhoto): Promise<void>;
  deletePhoto(p: Photo): Promise<void>;
  like(me: Slot, photo: string, on: boolean): Promise<void>;
  comments(photo: string): Promise<Reply[]>;
  comment(me: Slot, photo: string, body: string): Promise<void>;
  deleteComment(id: string): Promise<void>;
  urls(p: Photo[], size: "full" | "thumb"): Promise<Record<string, string>>;
  confessions(): Promise<Confession[]>;
  confess(me: Slot, body: string, open_on: string | null): Promise<void>;
  judge(id: string, status: "forgiven" | "punished", punishment: string | null): Promise<void>;
  letters(): Promise<Letter[]>;
  saveLetter(me: Slot, l: { id?: string; body: string; open_at: string }): Promise<void>;
  deleteLetter(id: string): Promise<void>;
  /** true nếu đây là lần đọc đầu tiên */
  readLetter(id: string): Promise<boolean>;
  replies(letter: string): Promise<Reply[]>;
  reply(me: Slot, letter: string, body: string): Promise<void>;
}

const TAKEN = "Món này vừa có người đắp, hoặc hôm nay bạn đã đắp rồi.";
const FULL_LUCKY = `Mỗi người gói tối đa ${MAX_LUCKY} bao thôi nhé.`, SEALED = "Qua mùng 1 rồi nên không lấy lại được nữa.", CHANGED = "Bàn vừa đổi, bạn xem lại nhé.";
const HANDED = "Quà đã trao rồi nên không lấy lại được nữa.";
const BOXED = "Ngăn này có viên rồi.", GIVEN = "Tới 14/2 rồi nên không lấy viên ra được nữa.";
const FULL = `Mỗi người thả tối đa ${MAX_WISH} đèn thôi nhé.`, OPENED = "Đã qua giao thừa nên không lấy lại đèn được nữa.";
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
    async focus() { return must(await db.from("focus_sessions").select("id,author,minutes,done_at").gte("done_at", new Date(Date.now() - 8 * 864e5).toISOString())) as Focus[]; },
    async caseNotes(id) { const l = must(await db.from("case_notes").select("author,data").eq("case_id", id)) as { author: Slot; data: CaseNote }[]; return Object.fromEntries(l.map((r) => [r.author, r.data])); },
    async saveCase(me, id, n) { must(await db.from("case_notes").upsert({ case_id: id, author: me, data: n }, { onConflict: "case_id,author" })); },
    async drawings() { return must(await db.from("snow_drawings").select("id,author,strokes,created_at").gte("created_at", new Date(Date.now() - 24 * 36e5).toISOString()).order("created_at")) as SnowDrawing[]; },
    async addDrawing(me, strokes) { must(await db.from("snow_drawings").insert({ author: me, strokes })); await db.from("snow_drawings").delete().eq("author", me).lt("created_at", new Date(Date.now() - 48 * 36e5).toISOString()); },
    async clearDrawings(me) { must(await db.from("snow_drawings").delete().eq("author", me)); },
    async snowman(season) { return must(await db.from("snowman_parts").select("slot,look,author,day").eq("season", season).order("day")) as SnowPart[]; },
    async addPart(me, _season, slot, look) { const r = await db.from("snowman_parts").insert({ author: me, slot, look }); if (r.error?.code === "23505") throw new Error(TAKEN); must(r); },
    async removePart(season, slot) { must(await db.from("snowman_parts").delete().eq("season", season).eq("slot", slot)); },
    async wishes(year) {
      const [lights, mine] = await Promise.all([db.rpc("wish_lights", { y: year }), db.from("wishes").select("id,body").eq("year", year)]), words = new Map((must(mine) as { id: string; body: string }[]).map((w) => [w.id, w.body]));
      return (must(lights) as Omit<Wish, "body">[]).map((w) => ({ ...w, body: words.get(w.id) ?? null }));
    },
    async addWish(me, body) { const r = await db.from("wishes").insert({ author: me, body }); if (r.error?.code === "42501") throw new Error(FULL); must(r); },
    async removeWish(id) { if (!must(await db.from("wishes").delete().eq("id", id).select("id"))!.length) throw new Error(OPENED); },
    async lucky(year) {
      const [all, seen] = await Promise.all([db.rpc("lucky_list", { y: year }), db.from("lucky_money").select("id,kind,body").eq("year", year)]), open = new Map((must(seen) as Pick<Lucky, "id" | "kind" | "body">[]).map((l) => [l.id, l]));
      return (must(all) as Lucky[]).map((l) => ({ ...l, kind: open.get(l.id)?.kind ?? null, body: open.get(l.id)?.body ?? null }));
    },
    async addLucky(me, kind, body) { const r = await db.from("lucky_money").insert({ author: me, kind, body }); if (r.error?.code === "42501") throw new Error(FULL_LUCKY); must(r); },
    async removeLucky(id) { if (!must(await db.from("lucky_money").delete().eq("id", id).select("id"))!.length) throw new Error(SEALED); },
    async markLucky(id, used) { must(await db.rpc("lucky_mark", { lucky: id, used })); },
    async wood(year) { return must(await db.from("banh_wood").select("author,at").eq("year", year).order("at")) as Wood[]; },
    async addWood() { must(await db.rpc("add_wood")); },
    async game() { return must(await db.from("oaq_games").select("id,first,moves").order("created_at", { ascending: false }).limit(1).maybeSingle()) as OaqGame | null; },
    async newGame(first) { must(await db.from("oaq_games").insert({ first })); await db.from("oaq_games").delete().lt("created_at", new Date(Date.now() - 30 * 864e5).toISOString()); },
    async moveGame(id, seen, mv) { must(await db.rpc("oaq_move", { game: id, seen, mv })); },
    async party(who, year) {
      const [cake, gifts, wishes, pinata] = await Promise.all([db.from("bday_cakes").select("author,look").eq("who", who).eq("year", year).maybeSingle(), db.from("bday_gifts").select("id,who,author,kind,body,photo,wrap,opened_at,used_at").eq("who", who).eq("year", year).order("created_at"),
        db.from("bday_wishes").select("author,year,body").eq("author", who).gte("year", year - 1).lte("year", year), db.from("bday_pinata").select("a,b").eq("who", who).eq("year", year).maybeSingle()]);
      const k = must(cake) as { author: Slot; look: unknown } | null;
      return { cake: k && { author: k.author, look: cakeFrom(k.look) }, gifts: must(gifts) as Present[], wishes: must(wishes) as BdayWish[], pinata: (must(pinata) as Pinata | null) ?? { a: 0, b: 0 } };
    },
    async saveCake(_me, look) { must(await db.rpc("cake_save", { cake: look })); },
    async addPresent(_me, p) { must(await db.rpc("gift_add", { kind: p.kind, body: p.body, photo: p.photo, wrap: p.wrap })); },
    async removePresent(id) { if (!must(await db.from("bday_gifts").delete().eq("id", id).select("id"))!.length) throw new Error(HANDED); },
    async markPresent(id, used) { must(await db.rpc("gift_mark", { gift: id, used })); },
    async addBdayWish(_me, body) { must(await db.rpc("bday_wish", { body })); },
    async hitPinata(_me, who, n) { must(await db.rpc("pinata_hit", { target: who, n })); },
    async chocos(year) {
      const [all, seen] = await Promise.all([db.rpc("choco_list", { y: year }), db.from("chocolates").select("id,body").eq("year", year)]), words = new Map((must(seen) as { id: string; body: string }[]).map((k) => [k.id, k.body]));
      return (must(all) as Omit<Choco, "body">[]).map((k) => ({ ...k, body: words.get(k.id) ?? null }));
    },
    async addChoco(me, cell, look, body) { const r = await db.from("chocolates").insert({ author: me, cell, look, body }); if (r.error?.code === "23505") throw new Error(BOXED); must(r); },
    async removeChoco(id) { if (!must(await db.from("chocolates").delete().eq("id", id).select("id"))!.length) throw new Error(GIVEN); },
    async eatChoco(id) { must(await db.rpc("choco_eat", { piece: id })); },
    async bests(year) { return must(await db.from("cupid_scores").select("author,best").eq("year", year)) as Best[]; },
    async saveBest(_me, score) { must(await db.rpc("cupid_save", { score })); },
    async couplets(year) { return must(await db.from("khai_but").select("author,body,created_at").eq("year", year)) as Couplet[]; },
    async addCouplet(me, body) { must(await db.from("khai_but").insert({ author: me, body })); },
    async removeCouplet(me, year) { must(await db.from("khai_but").delete().eq("author", me).eq("year", year)); },
    async addFocus(me, minutes) { must(await db.from("focus_sessions").insert({ author: me, minutes })); },
    async photos() {
      const all: Photo[] = [];
      for (let i = 0; ; i += 1000) {
        const rows = must(await db.from("photos").select("*,photo_likes(author),photo_comments(count)").order("id").range(i, i + 999))!
          .map(({ photo_likes, photo_comments, ...p }) => ({ ...p, likes: photo_likes.map((l: { author: Slot }) => l.author), comments: photo_comments[0]?.count ?? 0 })) as Photo[];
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
    async like(me, photo, on) {
      if (on) must(await db.from("photo_likes").upsert({ photo_id: photo, author: me }, { ignoreDuplicates: true }));
      else must(await db.from("photo_likes").delete().eq("photo_id", photo).eq("author", me));
    },
    async comments(photo) { return must(await db.from("photo_comments").select("id,author,body,created_at").eq("photo_id", photo).order("created_at")) as Reply[]; },
    async comment(me, photo, body) { must(await db.from("photo_comments").insert({ photo_id: photo, author: me, body })); },
    async deleteComment(id) { must(await db.from("photo_comments").delete().eq("id", id)); },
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
    async letters() {
      const rows = must(await db.from("letters").select("id,author,body,open_at,read_at,created_at,letter_replies(count)").order("open_at", { ascending: false }))!;
      return rows.map(({ letter_replies, ...l }) => ({ ...l, replies: letter_replies[0]?.count ?? 0 })) as Letter[];
    },
    async replies(letter) { return must(await db.from("letter_replies").select("id,author,body,created_at").eq("letter_id", letter).order("created_at")) as Reply[]; },
    async reply(me, letter, body) { must(await db.from("letter_replies").insert({ letter_id: letter, author: me, body })); },
    async saveLetter(me, { id, body, open_at }) {
      const rows = must(id ? await db.from("letters").update({ body, open_at }).eq("id", id).select("id") : await db.from("letters").insert({ author: me, body, open_at }).select("id"))!;
      if (!rows.length) throw new Error("Thư đã tới giờ mở nên không sửa được nữa.");
    },
    async deleteLetter(id) { if (!must(await db.from("letters").delete().eq("id", id).select("id"))!.length) throw new Error("Thư đã tới giờ mở nên không bỏ được nữa."); },
    async readLetter(id) { return !!must(await db.rpc("read_letter", { letter: id })); },
  };
}

// Chế độ dùng thử: dữ liệu chỉ nằm trong trình duyệt này (IndexedDB)
type Demo = { me: Slot | null; settings: Settings; photos: (Photo & { full: Blob; thumb: Blob })[]; confessions: Confession[]; letters?: Letter[]; replies?: (Reply & { letter: string })[]; comments?: (Reply & { photo: string })[]; cases?: Record<string, Partial<Record<Slot, CaseNote>>>; focus?: Focus[]; wishes?: (Wish & { year: number })[]; lucky?: (Lucky & { year: number })[]; wood?: (Wood & { year: number })[]; game?: OaqGame; couplets?: (Couplet & { year: number })[]; chocos?: (Choco & { year: number })[]; bests?: (Best & { year: number })[]; cakes?: { who: Slot; year: number; author: Slot; look: CakeLook; at: number }[]; presents?: (Present & { year: number; at: number })[]; bwishes?: (BdayWish & { at: number })[]; pinatas?: (Pinata & { who: Slot; year: number })[]; drawings?: SnowDrawing[]; snowman?: (SnowPart & { season: number })[] };
const bdayOf = (x: Demo, who: Slot): Bday => { const b = birthday({ ...x.settings, [who === "a" ? "birthdayB" : "birthdayA"]: "" }, todayVN()); if (!b) throw new Error("Chưa điền ngày sinh trong Cài đặt."); return b; };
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
  let last: Promise<unknown> = Promise.resolve(); // ghi lần lượt, để hai lần sửa sát nhau không đè lên nhau
  const edit = (f: (x: Demo) => void) => { const job = last.then(() => write(f)); last = job.catch(() => {}); return job; };
  const write = async (f: (x: Demo) => void) => {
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
    focus: async () => (await read()).focus ?? [],
    caseNotes: async (id) => ((await read()).cases ?? {})[id] ?? {},
    saveCase: (me, id, n) => edit((x) => { ((x.cases ??= {})[id] ??= {})[me] = n; }),
    drawings: async () => ((await read()).drawings ?? []).filter((d) => Date.parse(d.created_at) > Date.now() - 24 * 36e5),
    addDrawing: (me, strokes) => edit((x) => { (x.drawings ??= []).push({ ...stamp(), author: me, strokes }); }),
    clearDrawings: (me) => edit((x) => { x.drawings = x.drawings?.filter((d) => d.author !== me); }),
    snowman: async (season) => ((await read()).snowman ?? []).filter((p) => p.season === season),
    addPart: (me, season, slot, look) => edit((x) => { const l = (x.snowman ??= []), day = todayVN(); if (l.some((p) => p.season === season && (p.slot === slot || (p.author === me && p.day === day)))) throw new Error(TAKEN); l.push({ season, slot, look, author: me, day }); }),
    removePart: (season, slot) => edit((x) => { x.snowman = x.snowman?.filter((p) => p.season !== season || p.slot !== slot); }),
    wishes: async (year) => { const x = await read(); return (x.wishes ?? []).filter((w) => w.year === year).map((w) => ({ ...w, body: w.author === x.me || Date.now() >= midnight(year) ? w.body : null })); },
    addWish: (me, body) => edit((x) => { const l = (x.wishes ??= []), year = newYear(); if (l.filter((w) => w.author === me && w.year === year).length >= MAX_WISH) throw new Error(FULL); l.push({ ...stamp(), author: me, year, body }); }),
    removeWish: (id) => edit((x) => { x.wishes = x.wishes?.filter((w) => { if (w.id === id && Date.now() >= midnight(w.year)) throw new Error(OPENED); return w.id !== id; }); }),
    party: async (who, year) => { const x = await read(), see = (r: { author: Slot; at: number }) => r.author === x.me || Date.now() >= r.at, k = x.cakes?.find((c) => c.who === who && c.year === year); return { cake: k && see(k) ? { author: k.author, look: cakeFrom(k.look) } : null, gifts: (x.presents ?? []).filter((g) => g.who === who && g.year === year && see(g)), wishes: (x.bwishes ?? []).filter((w) => w.author === who && w.year >= year - 1 && w.year <= year && see(w)), pinata: x.pinatas?.find((p) => p.who === who && p.year === year) ?? { a: 0, b: 0 } }; },
    saveCake: (me, look) => edit((x) => { const b = bdayOf(x, other(me)), l = (x.cakes ??= []), i = l.findIndex((c) => c.who === b.who && c.year === b.year); if (i >= 0 && Date.now() >= l[i].at) throw new Error("Bánh đã bưng ra rồi, không sửa được nữa."); const row = { who: b.who, year: b.year, author: me, look, at: bdayAt(b) }; if (i >= 0) l[i] = row; else l.push(row); }),
    addPresent: (me, p) => edit((x) => { const b = bdayOf(x, other(me)), l = (x.presents ??= []); if (l.filter((g) => g.who === b.who && g.year === b.year).length >= MAX_GIFT) throw new Error("Đủ 6 hộp rồi."); l.push({ ...p, id: stamp().id, who: b.who, year: b.year, author: me, at: bdayAt(b), opened_at: null, used_at: null }); }),
    removePresent: (id) => edit((x) => { x.presents = x.presents?.filter((g) => { if (g.id === id && Date.now() >= g.at) throw new Error(HANDED); return g.id !== id; }); }),
    markPresent: (id, used) => edit((x) => { const g = x.presents?.find((y) => y.id === id), t = new Date().toISOString(); if (g) { g.opened_at ??= t; if (used) g.used_at ??= t; } }),
    addBdayWish: (me, body) => edit((x) => { const b = bdayOf(x, me), l = (x.bwishes ??= []); if (Date.now() < bdayAt(b)) throw new Error("Chưa tới sinh nhật bạn mà."); if (l.some((w) => w.author === me && w.year === b.year)) throw new Error("Năm nay bạn ước rồi."); l.push({ author: me, year: b.year, body, at: bdayAt(b) + 365 * 864e5 }); }),
    hitPinata: (me, who, n) => edit((x) => { const b = bdayOf(x, who), l = (x.pinatas ??= []); let p = l.find((y) => y.who === who && y.year === b.year); if (!p) l.push((p = { who, year: b.year, a: 0, b: 0 })); p[me] += Math.max(0, Math.min(n, HITS - p.a - p.b, MINE_HITS - p[me])); }),
    chocos: async (year) => { const x = await read(), open = Date.now() >= valSeason().at; return (x.chocos ?? []).filter((k) => k.year === year).sort((p, q) => p.cell - q.cell).map((k) => (k.author === x.me || open ? k : { ...k, look: null, body: null })); },
    addChoco: (me, cell, look, body) => edit((x) => { const l = (x.chocos ??= []), { year } = valSeason(); if (l.some((k) => k.author === me && k.year === year && k.cell === cell)) throw new Error(BOXED); l.push({ id: stamp().id, author: me, year, cell, look, body, eaten_at: null }); }),
    removeChoco: (id) => edit((x) => { if (Date.now() >= valSeason().at) throw new Error(GIVEN); x.chocos = x.chocos?.filter((k) => k.id !== id); }),
    eatChoco: (id) => edit((x) => { const k = x.chocos?.find((y) => y.id === id); if (k) k.eaten_at ??= new Date().toISOString(); }),
    bests: async (year) => ((await read()).bests ?? []).filter((b) => b.year === year),
    saveBest: (me, score) => edit((x) => { const l = (x.bests ??= []), { year } = valSeason(), b = l.find((y) => y.author === me && y.year === year); if (b) b.best = Math.max(b.best, score); else l.push({ author: me, year, best: score }); }),
    lucky: async (year) => { const x = await read(), open = Date.now() >= tetSeason().at; return (x.lucky ?? []).filter((l) => l.year === year).map((l) => (l.author === x.me || open ? l : { ...l, kind: null, body: null })); },
    addLucky: (me, kind, body) => edit((x) => { const l = (x.lucky ??= []), { year } = tetSeason(); if (l.filter((y) => y.author === me && y.year === year).length >= MAX_LUCKY) throw new Error(FULL_LUCKY); l.push({ ...stamp(), author: me, year, kind, body, opened_at: null, used_at: null }); }),
    removeLucky: (id) => edit((x) => { if (Date.now() >= tetSeason().at) throw new Error(SEALED); x.lucky = x.lucky?.filter((l) => l.id !== id); }),
    markLucky: (id, used) => edit((x) => { const l = x.lucky?.find((y) => y.id === id), t = new Date().toISOString(); if (l) { l.opened_at ??= t; if (used) l.used_at ??= t; } }),
    wood: async (year) => ((await read()).wood ?? []).filter((w) => w.year === year),
    addWood: (me) => edit((x) => {
      const { at, year } = tetSeason(), now = Date.now(), l = (x.wood ??= []), mine = l.filter((w) => w.year === year), p = pot(mine, now, at);
      if (now < at - 72 * HOUR) throw new Error("Chưa tới ngày nổi lửa."); if (now >= at) throw new Error("Giao thừa rồi, bánh đã vớt.");
      if (mine.length >= NEED) throw new Error("Đủ củi rồi, chỉ còn chờ bánh chín thôi."); if (p.left[me] >= MINE) throw new Error("Bạn đã bỏ đủ 3 thanh, chờ người kia thêm củi nhé.");
      l.push({ author: me, year, at: new Date(now).toISOString() });
    }),
    game: async () => (await read()).game ?? null,
    newGame: (first) => edit((x) => { x.game = { id: crypto.randomUUID(), first, moves: [] }; }),
    moveGame: (id, seen, mv) => edit((x) => { const g = x.game; if (!g || g.id !== id || g.moves.length !== seen) throw new Error(CHANGED); g.moves.push(mv); }),
    couplets: async (year) => ((await read()).couplets ?? []).filter((c) => c.year === year),
    addCouplet: (me, body) => edit((x) => { (x.couplets ??= []).push({ author: me, body, created_at: new Date().toISOString(), year: tetSeason().year }); }),
    removeCouplet: (me, year) => edit((x) => { x.couplets = x.couplets?.filter((c) => c.author !== me || c.year !== year); }),
    addFocus: (me, minutes) => edit((x) => { (x.focus ??= []).push({ id: crypto.randomUUID(), author: me, minutes, done_at: new Date().toISOString() }); }),
    photos: async () => { const x = await read(); return x.photos.map((p) => ({ ...p, likes: p.likes ?? [], comments: (x.comments ?? []).filter((c) => c.photo === p.id).length })).sort(newest); },
    like: (me, photo, on) => edit((x) => { const p = x.photos.find((y) => y.id === photo); if (p) p.likes = [...(p.likes ?? []).filter((y) => y !== me), ...(on ? [me] : [])]; }),
    comments: async (photo) => ((await read()).comments ?? []).filter((c) => c.photo === photo),
    comment: (me, photo, body) => edit((x) => { (x.comments ??= []).push({ ...stamp(), author: me, photo, body }); }),
    deleteComment: (id) => edit((x) => { x.comments = x.comments?.filter((c) => c.id !== id); }),
    addPhoto: (me, full, thumb, p) => edit((x) => { x.photos.push({ ...stamp(), author: me, ...p, likes: [], comments: 0, full, thumb }); }),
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
    letters: async () => { const x = await read(); return (x.letters ?? []).filter((l) => l.author === x.me || Date.parse(l.open_at) <= Date.now()).map((l) => ({ ...l, replies: (x.replies ?? []).filter((r) => r.letter === l.id).length })).sort((a, b) => Date.parse(b.open_at) - Date.parse(a.open_at)); },
    saveLetter: (me, { id, body, open_at }) => edit((x) => { const l = (x.letters ??= []).find((y) => y.id === id); if (l) Object.assign(l, { body, open_at }); else x.letters.push({ ...stamp(), author: me, body, open_at, read_at: null, replies: 0 }); }),
    replies: async (letter) => ((await read()).replies ?? []).filter((r) => r.letter === letter),
    reply: (me, letter, body) => edit((x) => { (x.replies ??= []).push({ ...stamp(), author: me, letter, body }); }),
    deleteLetter: (id) => edit((x) => { x.letters = x.letters?.filter((y) => y.id !== id); }),
    readLetter: async (id) => { await edit((x) => { const l = x.letters?.find((y) => y.id === id); if (l) l.read_at ??= new Date().toISOString(); }); return false; },
  };
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const store: Store = url && key ? supabaseStore(url, key) : demoStore();
export const errorText = (e: unknown) => (e instanceof Error ? e.message : "Có lỗi rồi, bạn thử lại nhé.");
