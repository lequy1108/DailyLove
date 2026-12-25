"use client";
import { useEffect } from "react";
import { ding, shoot } from "@/lib/scene";

const SKIP = ".roll,.case,a,button,input,textarea,select,label,summary,dialog,[popover],.card,.next,.mails,.hang li,.notice,.dock,.conf,form,[role=button]";
const COLORS = ["#ffdf69", "#ff6056", "#61f9d7", "#ffa855"];

/** Chạm vào cảnh Noel: người tuyết vẫy tay, cây rung, đèn kêu, nhà bật đèn, chỗ trống thì ném cầu tuyết. */
export function SnowPlay() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let hits = 0, at = 0, hatOff = false;
    const inside = (el: Element, x: number, y: number, trim = 0) => { const r = el.getBoundingClientRect(), t = r.width * trim; return r.width > 0 && x > r.left + t && x < r.right - t && y > r.top && y < r.bottom; };
    const snowman = (el: Element) => {
      const now = Date.now(); hits = now - at < 5000 ? hits + 1 : 1; at = now;
      el.querySelector(".sp-tay")?.animate([0, -34, 6, -34, 6, -20, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 1300, easing: "ease-in-out" });
      if (hits < 3 || hatOff) return; hits = 0; hatOff = true;
      const hat = el.querySelector(".sp-mu")!.animate([{ transform: "none" }, { transform: "translate(18px,-46px) rotate(24deg)", offset: 0.12 }, { transform: "translate(92px,214px) rotate(112deg)", offset: 0.34, easing: "ease-in" }, { transform: "translate(98px,214px) rotate(104deg)", offset: 0.62 }, { transform: "translate(40px,-60px) rotate(20deg)", offset: 0.86, easing: "ease-out" }, { transform: "none" }], { duration: 3200, easing: "ease-in-out" });
      hat.onfinish = () => { hatOff = false; };
    };
    const tree = (el: Element) => {
      el.querySelector(".sp-cay")?.animate([0, 3.2, -2.8, 2, -1.3, 0.6, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 900, easing: "ease-out" });
      const r = el.getBoundingClientRect(); shoot({ k: "rung", x: r.left, y: r.top, w: r.width, h: r.height });
      el.querySelectorAll("circle.d-blink").forEach((b) => b.setAttribute("fill", COLORS[(COLORS.indexOf(b.getAttribute("fill")!) + 1) % COLORS.length]));
    };
    const tap = (e: MouseEvent) => {
      const t = e.target as Element, x = e.clientX, y = e.clientY;
      if (e.button || !t.closest || t.closest(SKIP) || getSelection()?.toString()) return;
      let bulb: Element | null = null, near = 27;
      document.querySelectorAll("body>.garland [data-bong]").forEach((b) => { const r = b.getBoundingClientRect(), d = Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2); if (d < near) { near = d; bulb = b; } });
      if (bulb) { const b = bulb as Element; b.classList.toggle("off"); ding(Number(b.getAttribute("data-bong"))); b.animate([1, 1.45, 1].map((s) => ({ transform: `scale(${s})` })), { duration: 380, easing: "ease-out" }); return; }
      const hit = [...document.querySelectorAll("[data-cham]")].filter((el) => !el.closest("dialog")).reverse().filter((el) => inside(el, x, y, el.getAttribute("data-cham") === "cay" ? 0.18 : 0));
      // các nhà đứng sát nhau và quầng đèn trùm lên nhau: lấy nhà có cửa sổ hay cửa gần chỗ chạm nhất
      const away = (el: Element) => Math.min(...[...el.querySelectorAll(".win")].map((v) => { const r = v.getBoundingClientRect(); return Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2); }));
      const what = hit[0]?.getAttribute("data-cham") === "nha" ? hit.filter((el) => el.getAttribute("data-cham") === "nha").sort((p, q) => away(p) - away(q))[0] : hit[0], kind = what?.getAttribute("data-cham");
      if (kind === "nguoi") { shoot({ k: "bong", x, y }); setTimeout(() => snowman(what!), 380); }
      else if (kind === "cay") tree(what!);
      else if (kind === "nha") { what!.classList.toggle("tat"); ding(2); }
      else if (kind === "noel") { const r = what!.getBoundingClientRect(); shoot({ k: "qua", x: r.left + r.width * 0.2, y: r.top + r.height * 0.6 }); ding(5); }
      else shoot({ k: "bong", x, y });
    };
    document.addEventListener("click", tap); return () => document.removeEventListener("click", tap);
  }, []);
  return null;
}
