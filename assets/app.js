"use strict";
/* ============================================================
   NOMI LIST - 外部公開版フロントエンド
   - config.js に Supabase URL / anon key があれば本番モード
   - 空なら localStorage + サンプルデータのデモモード
   ============================================================ */

const CONFIG = window.NOMI_CONFIG || {};
const IS_LIVE = Boolean(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey) &&
  !new URLSearchParams(location.search).has("demo");

/* ---------- Icons (Material Symbols style SVG paths) ---------- */
const ICON_PATHS = {
  home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
  list: "M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z",
  event: "M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V8h14v11zM7 10h5v5H7z",
  add: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
  search: "M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z",
  store: "M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z",
  place: "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z",
  yen: "M11.8 10.9 2 3.5V2h3l7 5.6L19 2h3v1.5l-9.8 7.4V14H17v2h-4.8v6h-2.4v-6H5v-2h4.8z",
  tag: "M21.41 11.58l-9-9A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 .59 1.42l9 9a2 2 0 0 0 2.82 0l7-7a2 2 0 0 0 0-2.84zM6.5 8A1.5 1.5 0 1 1 8 6.5 1.5 1.5 0 0 1 6.5 8z",
  edit: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  delete: "M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
  arrowBack: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
  check: "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
  checkCircle: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8z",
  howToVote: "M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-9 14-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
  share: "M18 16.08a2.93 2.93 0 0 0-1.96.77L8.91 12.7a3.27 3.27 0 0 0 0-1.39l7.12-4.11A3 3 0 1 0 15 5c0 .24.04.48.1.69l-7.05 4.04a3 3 0 1 0 0 4.54l7.12 4.16c-.05.21-.08.43-.08.66a2.92 2.92 0 1 0 2.92-2.92z",
  contentCopy: "M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z",
  openInNew: "M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z",
  schedule: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z",
  group: "M18 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-6 0c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm6 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
  person: "M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-3.34 0-10 1.67-10 5v3h20v-3c0-3.33-6.66-5-10-5z",
  darkMode: "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.39 5.39 0 0 1-4.4 2.26 5.4 5.4 0 0 1-5.4-5.4c0-1.81 1.05-3.41 2.54-4.4C13.42 3.04 12.72 3 12 3z",
  lightMode: "M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7 1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm-1 16.95h2V19.5h-2v2.95zm-7.45-3.91 1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z",
  emojiEvents: "M19 5h-2V3H7v2H5a2 2 0 0 0-2 2v1a5 5 0 0 0 5 5 5.98 5.98 0 0 0 3 1.9V17H8v2h8v-2h-3v-2.1a5.98 5.98 0 0 0 3-1.9 5 5 0 0 0 5-5V7a2 2 0 0 0-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z",
  restaurant: "M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97L6.5 22h3l-.25-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8h3V2c-2.76 0-5.5 2.24-5.5 4z",
  link: "M3.9 12a3.1 3.1 0 0 1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7A3.1 3.1 0 0 1 3.9 12zM8 13h8v-2H8v2zm9-6h-4v1.9h4a3.1 3.1 0 0 1 0 6.2h-4V17h4a5 5 0 0 0 0-10z",
  autoFix: "M7.5 5.6 10 2 7.5 5.6zM17.3 7.2l2.7-1.9-1.6 3.2-1.1-1.3zM19.8 11.6l3.2-.5-2.5 2.1-.7-1.6zM4.6 7.2 3.5 8.5 1.9 5.3l2.7 1.9zM2.2 11.6l-.7 1.6L-.9 11.1l3.1.5zM12 8a7 7 0 0 0-7 7c0 1.9.8 3.7 2 5V19a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1c1.2-1.3 2-3.1 2-5a7 7 0 0 0-7-7z",
  info: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",
  logout: "M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8v-2H4V5z",
  chevronLeft: "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z",
  checkBox: "M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-9 14-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
  checkBoxBlank: "M19 5v14H5V5h14m0-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z",
  poll: "M5 9.2h3V19H5V9.2zM10.6 5h2.8v14h-2.8V5zm5.6 8H19v6h-2.8v-6z",
  payments: "M21 7H5a1 1 0 0 1 0-2h14V3H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zm-4 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z",
  expandMore: "M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6-1.41-1.41z",
  tune: "M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",
  close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  celebration: "M12 2l1.8 3.6L18 7l-3 3 .7 4.2L12 12.3l-3.7 1.9L9 10 6 7l4.2-1.4L12 2zM5 15a7 7 0 0 0 7 7 7 7 0 0 0 7-7h-3a4 4 0 0 1-8 0H5z"
};
function icon(name, cls) {
  return `<svg class="icon ${cls || ""}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${ICON_PATHS[name] || ICON_PATHS.info}"/></svg>`;
}

/* ---------- Utils ---------- */
const $ = (sel, el) => (el || document).querySelector(sel);
const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
// http/https 以外（javascript: 等）を弾く。href/src に入れるURLは必ず通す
function safeUrl(u) {
  try {
    const url = new URL(String(u || "").trim());
    return (url.protocol === "http:" || url.protocol === "https:") ? url.href : "";
  } catch (e) { return ""; }
}
function uid() {
  return (crypto.randomUUID ? crypto.randomUUID() :
    "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10));
}
function randomToken() {
  const a = new Uint8Array(18); crypto.getRandomValues(a);
  return Array.from(a, b => b.toString(16).padStart(2, "0")).join("");
}
function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso.length === 10 ? iso + "T00:00:00" : iso);
  if (isNaN(d)) return iso;
  const w = ["日", "月", "火", "水", "木", "金", "土"][d.getDay()];
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}（${w}）`;
}
function fmtDateTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return `${fmtDate(iso.slice(0, 10))} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function toLocalInput(iso) {
  if (!iso) return "";
  const d = new Date(iso); if (isNaN(d)) return "";
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
const STATUS = {
  draft: { label: "作成中", cls: "" },
  voting: { label: "投票受付中", cls: "voting" },
  closed: { label: "投票終了", cls: "closed" },
  decided: { label: "店舗決定", cls: "decided" },
  reserved: { label: "予約済み", cls: "reserved" },
  finished: { label: "終了", cls: "finished" }
};
function effectiveStatus(ev) {
  if (ev.status === "voting" && ev.deadline && new Date(ev.deadline) < new Date()) return "closed";
  return ev.status;
}
function statusChip(ev) {
  const s = STATUS[effectiveStatus(ev)] || STATUS.draft;
  return `<span class="chip status ${s.cls}">${s.label}</span>`;
}
const BUDGETS = ["〜2,000円", "2,000〜3,000円", "3,000〜4,000円", "4,000〜5,000円", "5,000〜7,000円", "7,000円〜"];
const GENRES = ["居酒屋", "焼き鳥", "海鮮", "焼肉", "イタリアン", "中華", "和食", "バー", "その他"];
const SOURCE_TYPES = [
  { key: "tabelog", label: "食べログ" },
  { key: "google_maps", label: "Googleマップ" },
  { key: "hotpepper", label: "ホットペッパー" },
  { key: "official", label: "公式サイト" },
  { key: "reservation", label: "予約ページ" },
  { key: "other", label: "その他リンク" }
];
function sourceLabel(key) {
  const s = SOURCE_TYPES.find(t => t.key === key);
  return s ? s.label : "リンク";
}
function detectSourceType(url) {
  try {
    const h = new URL(url).hostname;
    if (h.includes("tabelog")) return "tabelog";
    if (h.includes("google") || h.includes("goo.gl") || h.includes("maps.app")) return "google_maps";
    if (h.includes("hotpepper")) return "hotpepper";
  } catch (e) { /* ignore */ }
  return "official";
}
function hueFrom(str) {
  let h = 0; for (const c of String(str || "店")) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}
function thumbHtml(shop) {
  const img = safeUrl(shop.image_url);
  if (img) return `<img src="${esc(img)}" alt="" loading="lazy" onerror="this.outerHTML=window.__thumbFallback(this.dataset.name)" data-name="${esc(shop.shop_name)}">`;
  return thumbFallback(shop.shop_name);
}
function thumbFallback(name) {
  const h = hueFrom(name);
  return `<div class="thumb-fallback" style="background:linear-gradient(135deg,hsl(${h},45%,42%),hsl(${(h + 50) % 360},50%,30%))"><span class="initial">${esc((name || "店").slice(0, 1))}</span></div>`;
}
window.__thumbFallback = name => thumbFallback(name);
function tagsHtml(tags) {
  if (!tags || !tags.length) return "";
  return `<div class="chips">${tags.map(t => `<span class="chip tag">${esc(t)}</span>`).join("")}</div>`;
}
function parseTags(str) {
  return String(str || "").split(/[,、\s]+/).map(s => s.trim()).filter(Boolean).slice(0, 12);
}
let snackbarTimer = null;
function snack(msg) {
  const el = $("#snackbar");
  el.textContent = msg; el.classList.add("show"); el.setAttribute("aria-hidden", "false");
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(() => { el.classList.remove("show"); el.setAttribute("aria-hidden", "true"); }, 3200);
}
function confirmDialog(title, body, okLabel) {
  return new Promise(resolve => {
    const root = $("#dialog-root");
    root.innerHTML = `<div class="dialog-scrim"><div class="dialog" role="alertdialog" aria-modal="true">
      <h3>${esc(title)}</h3><p>${esc(body)}</p>
      <div class="actions">
        <button class="btn text" id="dlg-cancel">キャンセル</button>
        <button class="btn filled" id="dlg-ok">${esc(okLabel || "OK")}</button>
      </div></div></div>`;
    const close = v => { root.innerHTML = ""; resolve(v); };
    $("#dlg-cancel").onclick = () => close(false);
    $("#dlg-ok").onclick = () => close(true);
    $(".dialog-scrim").onclick = e => { if (e.target.classList.contains("dialog-scrim")) close(false); };
  });
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (_) {}
    ta.remove(); return ok;
  }
}
function publicUrl(token) {
  return location.origin + location.pathname + "?event=" + encodeURIComponent(token);
}
function lineShareUrl(text) {
  return "https://line.me/R/share?text=" + encodeURIComponent(text);
}

/* ============================================================
   データ層（デモ / Supabase 共通インターフェース）
   ============================================================ */
const DemoDB = (() => {
  const KEY = "nomi-list-demo-v1";
  function seed() {
    const now = new Date().toISOString();
    const shops = [
      { shop_name: "炭火焼鳥 とり源（サンプル）", budget: "3,000〜4,000円", area: "新宿", address: "東京都新宿区（サンプル住所）", genre: "焼き鳥",
        recommendation_short: "串が大きくて満足感あり。日本酒も豊富", recommendation_detail: "カウンター席が落ち着く。4〜6人の飲み会にちょうどいい広さ。予約は電話が確実。",
        tags: ["個室あり", "日本酒", "駅近"], image_url: "", sources: [{ source_type: "tabelog", source_url: "https://tabelog.com/", is_reservation_url: false }] },
      { shop_name: "海鮮酒場 うおや（サンプル）", budget: "4,000〜5,000円", area: "池袋", address: "東京都豊島区（サンプル住所）", genre: "海鮮",
        recommendation_short: "刺身盛り合わせのコスパがすごい", recommendation_detail: "旬の魚が安くてうまい。日本酒の飲み比べセットあり。大人数なら座敷が使える。",
        tags: ["刺身", "座敷", "コスパ"], image_url: "", sources: [{ source_type: "hotpepper", source_url: "https://www.hotpepper.jp/", is_reservation_url: true }] },
      { shop_name: "イタリアンバル ヴィーノ（サンプル）", budget: "4,000〜5,000円", area: "渋谷", address: "東京都渋谷区（サンプル住所）", genre: "イタリアン",
        recommendation_short: "ワイン飲み放題付きコースがお得", recommendation_detail: "おしゃれだけど堅苦しくない。女子会や合コンにも使いやすい雰囲気。",
        tags: ["ワイン", "おしゃれ", "飲み放題"], image_url: "", sources: [] },
      { shop_name: "大衆酒場 まる福（サンプル）", budget: "2,000〜3,000円", area: "新橋", address: "東京都港区（サンプル住所）", genre: "居酒屋",
        recommendation_short: "安くて早くてうまい、サラリーマンの味方", recommendation_detail: "ホッピーが進む。サクッと飲みたい日に最適。混むので19時前入店がおすすめ。",
        tags: ["安い", "ホッピー", "サク飲み"], image_url: "", sources: [] },
      { shop_name: "焼肉 牛蔵（サンプル）", budget: "5,000〜7,000円", area: "吉祥寺", address: "東京都武蔵野市（サンプル住所）", genre: "焼肉",
        recommendation_short: "タン塩が絶品。特別な日に", recommendation_detail: "予約必須の人気店。ライスと一緒にがっつりいきたい人向け。",
        tags: ["焼肉", "予約必須", "ご褒美"], image_url: "", sources: [{ source_type: "google_maps", source_url: "https://maps.google.com/", is_reservation_url: false }] },
      { shop_name: "中華酒場 龍門（サンプル）", budget: "3,000〜4,000円", area: "横浜", address: "神奈川県横浜市（サンプル住所）", genre: "中華",
        recommendation_short: "餃子と紹興酒の組み合わせが最高", recommendation_detail: "円卓があるので8人くらいでもOK。辛いもの好きにもおすすめ。",
        tags: ["餃子", "円卓", "大人数OK"], image_url: "", sources: [] }
    ].map(s => Object.assign({ id: uid(), is_sample: true, created_at: now, updated_at: now }, s));
    const evId = uid();
    const cand = shops.slice(0, 3).map(s => snapshotOf(s, evId));
    const participants = ["たろう", "はなこ", "じろう"].map(n => ({ id: uid(), event_id: evId, nickname: n, participant_token: "sample-" + n, created_at: now }));
    const votes = [
      { id: uid(), event_id: evId, participant_id: participants[0].id, event_shop_id: cand[0].id, created_at: now, updated_at: now },
      { id: uid(), event_id: evId, participant_id: participants[1].id, event_shop_id: cand[1].id, created_at: now, updated_at: now },
      { id: uid(), event_id: evId, participant_id: participants[2].id, event_shop_id: cand[0].id, created_at: now, updated_at: now }
    ];
    const d = new Date(); d.setDate(d.getDate() + 7);
    const events = [{
      id: evId, event_name: "来週の飲み会（サンプル）", event_date: d.toISOString().slice(0, 10),
      deadline: null, message: "みんな投票してね！金曜までに決めたいです", status: "voting",
      share_token: "sample-event-token", decided_event_shop_id: null, is_sample: true, created_at: now
    }];
    return { shops, events, event_shops: cand, participants, votes };
  }
  function snapshotOf(shop, eventId) {
    return {
      id: uid(), event_id: eventId, shop_id: shop.id,
      shop_name: shop.shop_name, image_url: shop.image_url || "", budget: shop.budget || "",
      address: shop.address || "", area: shop.area || "", genre: shop.genre || "",
      recommendation_short: shop.recommendation_short || "",
      recommendation_detail: shop.recommendation_detail || "",
      tags: (shop.tags || []).slice(), sources: JSON.parse(JSON.stringify(shop.sources || []))
    };
  }
  let db = null;
  function load() {
    if (db) return db;
    try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; }
    if (!db || !db.shops) { db = seed(); save(); }
    return db;
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(db)); }
  function decorateEvent(ev) {
    const d = load();
    const cands = d.event_shops.filter(c => c.event_id === ev.id).map(c => {
      const vs = d.votes.filter(v => v.event_shop_id === c.id);
      return Object.assign({}, c, {
        vote_count: vs.length,
        voters: vs.map(v => {
          const p = d.participants.find(x => x.id === v.participant_id);
          return p ? p.nickname : "（不明）";
        })
      });
    });
    return Object.assign({}, ev, {
      candidates: cands,
      participants_count: d.participants.filter(p => p.event_id === ev.id).length,
      vote_count: d.votes.filter(v => v.event_id === ev.id).length
    });
  }
  return {
    mode: "demo",
    async init() { load(); return { user: { id: "demo-user", name: "デモ幹事", email: "", avatar: "" } }; },
    async signIn() { snack("デモモードではログイン不要です"); },
    async signOut() { snack("デモモードです。config.js を設定すると本番モードになります"); },
    async listShops() { return load().shops.slice().sort((a, b) => b.created_at.localeCompare(a.created_at)); },
    async getShop(id) { return load().shops.find(s => s.id === id) || null; },
    async saveShop(shop) {
      const d = load(); const now = new Date().toISOString();
      if (shop.id) {
        const i = d.shops.findIndex(s => s.id === shop.id);
        if (i >= 0) d.shops[i] = Object.assign({}, d.shops[i], shop, { updated_at: now });
        save(); return d.shops[i];
      }
      const rec = Object.assign({}, shop, { id: uid(), is_sample: false, created_at: now, updated_at: now });
      d.shops.unshift(rec); save(); return rec;
    },
    async deleteShop(id) {
      const d = load(); d.shops = d.shops.filter(s => s.id !== id); save();
    },
    async listEvents() {
      return load().events.slice()
        .sort((a, b) => b.created_at.localeCompare(a.created_at)).map(decorateEvent);
    },
    async getEvent(id) {
      const ev = load().events.find(e => e.id === id);
      return ev ? decorateEvent(ev) : null;
    },
    async createEvent(data, shopIds) {
      const d = load();
      const ev = Object.assign({
        id: uid(), status: "voting", share_token: randomToken(),
        decided_event_shop_id: null, is_sample: false, created_at: new Date().toISOString()
      }, data);
      d.events.unshift(ev);
      shopIds.forEach(sid => {
        const shop = d.shops.find(s => s.id === sid);
        if (shop) d.event_shops.push(snapshotOf(shop, ev.id));
      });
      save(); return decorateEvent(ev);
    },
    async updateEvent(id, patch) {
      const d = load();
      const ev = d.events.find(e => e.id === id);
      if (ev) Object.assign(ev, patch);
      save(); return ev ? decorateEvent(ev) : null;
    },
    async deleteEvent(id) {
      const d = load();
      d.events = d.events.filter(e => e.id !== id);
      d.event_shops = d.event_shops.filter(c => c.event_id !== id);
      d.participants = d.participants.filter(p => p.event_id !== id);
      d.votes = d.votes.filter(v => v.event_id !== id);
      save();
    },
    async getPublicEvent(token, participantToken) {
      const d = load();
      const ev = d.events.find(e => e.share_token === token);
      if (!ev) return null;
      const out = decorateEvent(ev);
      const me = d.participants.find(p => p.event_id === ev.id && p.participant_token === participantToken);
      out.my_nickname = me ? me.nickname : "";
      const myVote = me ? d.votes.find(v => v.participant_id === me.id) : null;
      out.my_vote_event_shop_id = myVote ? myVote.event_shop_id : null;
      return out;
    },
    async castVote(token, nickname, participantToken, eventShopId) {
      const d = load();
      const ev = d.events.find(e => e.share_token === token);
      if (!ev) throw new Error("飲み会が見つかりません");
      if (effectiveStatus(ev) !== "voting") throw new Error("投票は終了しています");
      if (!d.event_shops.some(c => c.id === eventShopId && c.event_id === ev.id))
        throw new Error("候補店舗が見つかりません");
      let p = d.participants.find(x => x.event_id === ev.id && x.participant_token === participantToken);
      const now = new Date().toISOString();
      if (!p) {
        p = { id: uid(), event_id: ev.id, nickname, participant_token: participantToken, created_at: now };
        d.participants.push(p);
      } else { p.nickname = nickname; }
      const v = d.votes.find(x => x.participant_id === p.id && x.event_id === ev.id);
      if (v) { v.event_shop_id = eventShopId; v.updated_at = now; }
      else d.votes.push({ id: uid(), event_id: ev.id, participant_id: p.id, event_shop_id: eventShopId, created_at: now, updated_at: now });
      save();
      return this.getPublicEvent(token, participantToken);
    },
    async resetDemo() { localStorage.removeItem(KEY); db = null; load(); }
  };
})();

const SupabaseDB = (() => {
  let sb = null;
  function loadSdk() {
    return new Promise((resolve, reject) => {
      if (window.supabase) return resolve();
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
      s.onload = resolve; s.onerror = () => reject(new Error("Supabase SDKの読み込みに失敗しました"));
      document.head.appendChild(s);
    });
  }
  function mapShop(r) {
    return {
      id: r.id, shop_name: r.shop_name, image_url: r.image_url || "", budget: r.budget || "",
      address: r.address || "", area: r.area || "", genre: r.genre || "",
      recommendation_short: r.recommendation_short || "",
      recommendation_detail: r.recommendation_detail || "",
      tags: r.tags || [], is_sample: false, created_at: r.created_at,
      sources: (r.shop_sources || []).map(s => ({
        source_type: s.source_type, source_url: s.source_url, is_reservation_url: s.is_reservation_url
      }))
    };
  }
  function mapCandidate(r, votes, participants) {
    const vs = votes.filter(v => v.event_shop_id === r.id);
    return {
      id: r.id, event_id: r.event_id, shop_id: r.shop_id,
      shop_name: r.shop_name_snapshot, image_url: r.image_url_snapshot || "",
      budget: r.budget_snapshot || "", address: r.address_snapshot || "",
      area: r.area_snapshot || "", genre: r.genre_snapshot || "",
      recommendation_short: r.recommendation_snapshot || "",
      recommendation_detail: r.recommendation_detail_snapshot || "",
      tags: r.tags_snapshot || [], sources: r.sources_snapshot || [],
      vote_count: vs.length,
      voters: vs.map(v => {
        const p = participants.find(x => x.id === v.participant_id);
        return p ? p.nickname : "（不明）";
      })
    };
  }
  function mapEvent(r, votes, participants) {
    votes = votes || []; participants = participants || [];
    return {
      id: r.id, event_name: r.event_name, event_date: r.event_date, deadline: r.deadline,
      message: r.message || "", status: r.status, share_token: r.share_token,
      decided_event_shop_id: r.decided_event_shop_id, created_at: r.created_at, is_sample: false,
      candidates: (r.event_shops || []).map(c => mapCandidate(c, votes, participants)),
      participants_count: participants.filter(p => p.event_id === r.id).length,
      vote_count: votes.filter(v => v.event_id === r.id).length
    };
  }
  async function fetchVotesParticipants(eventIds) {
    if (!eventIds.length) return { votes: [], participants: [] };
    const [v, p] = await Promise.all([
      sb.from("votes").select("*").in("event_id", eventIds),
      sb.from("participants").select("*").in("event_id", eventIds)
    ]);
    if (v.error) throw v.error;
    if (p.error) throw p.error;
    return { votes: v.data || [], participants: p.data || [] };
  }
  return {
    mode: "live",
    async init() {
      await loadSdk();
      sb = window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey);
      // OAuthリダイレクト直後はセッション確立が非同期のため、明示的に交換・待機する
      const params = new URLSearchParams(location.search);
      const hashParams = new URLSearchParams(location.hash.replace(/^#\/?/, ""));
      window.__authError = params.get("error_description") || params.get("error") ||
        hashParams.get("error_description") || hashParams.get("error") || "";
      if (params.get("code")) {
        await sb.auth.exchangeCodeForSession(params.get("code")).catch(() => {});
        history.replaceState(null, "", location.pathname + location.hash);
      }
      let { data } = await sb.auth.getSession();
      if (!data.session && /access_token=|code=/.test(location.hash + location.search)) {
        data = await new Promise((resolve) => {
          const timer = setTimeout(async () => resolve((await sb.auth.getSession()).data), 4000);
          const { data: sub } = sb.auth.onAuthStateChange(async (_e, session) => {
            if (session) { clearTimeout(timer); sub.subscription.unsubscribe(); resolve({ session }); }
          });
        });
      }
      const u = data.session ? data.session.user : null;
      return { user: u ? {
        id: u.id,
        name: (u.user_metadata && (u.user_metadata.full_name || u.user_metadata.name)) || u.email,
        email: u.email,
        avatar: (u.user_metadata && u.user_metadata.avatar_url) || ""
      } : null };
    },
    async signIn() {
      const { error } = await sb.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: location.origin + location.pathname }
      });
      if (error) throw error;
    },
    async signOut() { await sb.auth.signOut(); location.hash = "#/"; location.reload(); },
    async listShops() {
      const { data, error } = await sb.from("shops")
        .select("*, shop_sources(*)").order("created_at", { ascending: false });
      if (error) throw error;
      return (data || []).map(mapShop);
    },
    async getShop(id) {
      const { data, error } = await sb.from("shops")
        .select("*, shop_sources(*)").eq("id", id).maybeSingle();
      if (error) throw error;
      return data ? mapShop(data) : null;
    },
    async saveShop(shop) {
      const { data: auth } = await sb.auth.getUser();
      const row = {
        user_id: auth.user.id, shop_name: shop.shop_name, image_url: shop.image_url || null,
        budget: shop.budget || null, address: shop.address || null, area: shop.area || null,
        genre: shop.genre || null, recommendation_short: shop.recommendation_short || null,
        recommendation_detail: shop.recommendation_detail || null, tags: shop.tags || []
      };
      let id = shop.id;
      if (id) {
        const { error } = await sb.from("shops").update(row).eq("id", id);
        if (error) throw error;
        await sb.from("shop_sources").delete().eq("shop_id", id);
      } else {
        const { data, error } = await sb.from("shops").insert(row).select("id").single();
        if (error) throw error;
        id = data.id;
      }
      const sources = (shop.sources || []).filter(s => s.source_url).map(s => ({
        shop_id: id, source_type: s.source_type, source_url: s.source_url,
        is_reservation_url: Boolean(s.is_reservation_url)
      }));
      if (sources.length) {
        const { error } = await sb.from("shop_sources").insert(sources);
        if (error) throw error;
      }
      return this.getShop(id);
    },
    async deleteShop(id) {
      const { error } = await sb.from("shops").delete().eq("id", id);
      if (error) throw error;
    },
    async listEvents() {
      const { data, error } = await sb.from("events")
        .select("*, event_shops:event_shops!event_shops_event_id_fkey(*)").order("created_at", { ascending: false });
      if (error) throw error;
      const rows = data || [];
      const { votes, participants } = await fetchVotesParticipants(rows.map(r => r.id));
      return rows.map(r => mapEvent(r, votes, participants));
    },
    async getEvent(id) {
      const { data, error } = await sb.from("events")
        .select("*, event_shops:event_shops!event_shops_event_id_fkey(*)").eq("id", id).maybeSingle();
      if (error) throw error;
      if (!data) return null;
      const { votes, participants } = await fetchVotesParticipants([id]);
      return mapEvent(data, votes, participants);
    },
    async createEvent(data, shopIds) {
      const { data: auth } = await sb.auth.getUser();
      const { data: ev, error } = await sb.from("events").insert({
        user_id: auth.user.id, event_name: data.event_name,
        event_date: data.event_date || null, deadline: data.deadline || null,
        message: data.message || null, status: "voting", share_token: randomToken()
      }).select("*").single();
      if (error) throw error;
      const { data: shops, error: e2 } = await sb.from("shops")
        .select("*, shop_sources(*)").in("id", shopIds);
      if (e2) throw e2;
      const snaps = (shops || []).map(s => {
        const m = mapShop(s);
        return {
          event_id: ev.id, shop_id: s.id, shop_name_snapshot: m.shop_name,
          image_url_snapshot: m.image_url || null, budget_snapshot: m.budget || null,
          address_snapshot: m.address || null, area_snapshot: m.area || null,
          genre_snapshot: m.genre || null,
          recommendation_snapshot: m.recommendation_short || null,
          recommendation_detail_snapshot: m.recommendation_detail || null,
          tags_snapshot: m.tags || [], sources_snapshot: m.sources || []
        };
      });
      if (snaps.length) {
        const { error: e3 } = await sb.from("event_shops").insert(snaps);
        if (e3) throw e3;
      }
      return this.getEvent(ev.id);
    },
    async updateEvent(id, patch) {
      const { error } = await sb.from("events").update(patch).eq("id", id);
      if (error) throw error;
      return this.getEvent(id);
    },
    async deleteEvent(id) {
      const { error } = await sb.from("events").delete().eq("id", id);
      if (error) throw error;
    },
    async getPublicEvent(token, participantToken) {
      const { data, error } = await sb.rpc("get_public_event", {
        p_share_token: token, p_participant_token: participantToken || null
      });
      if (error) throw error;
      return data || null;
    },
    async castVote(token, nickname, participantToken, eventShopId) {
      const { data, error } = await sb.rpc("cast_vote", {
        p_share_token: token, p_nickname: nickname,
        p_participant_token: participantToken, p_event_shop_id: eventShopId
      });
      if (error) throw new Error(error.message || "投票に失敗しました");
      return data;
    }
  };
})();

const DB = IS_LIVE ? SupabaseDB : DemoDB;

/* ============================================================
   UI
   ============================================================ */
const state = {
  user: null,
  shops: [],
  events: [],
  draft: null,          // 飲み会作成ウィザード
  shopFilter: { q: "", genre: [], area: [], budget: [], tag: [] },
  pickFilter: { q: "", genre: [], area: [], budget: [], tag: [] },
  eventQuery: ""
};

function applyTheme() {
  const saved = localStorage.getItem("nomi-theme");
  const dark = saved ? saved === "dark" :
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}
function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("nomi-theme", next);
  applyTheme(); render();
}

function avatarButton() {
  if (!state.user) return "";
  return `<button class="avatar-btn" id="btn-account" aria-label="アカウント">
    <span class="avatar">${safeUrl(state.user.avatar) ? `<img src="${esc(safeUrl(state.user.avatar))}" alt="">` : esc((state.user.name || "?").slice(0, 1))}</span>
  </button>`;
}
function bindAccount() {
  const btn = $("#btn-account");
  if (!btn) return;
  btn.onclick = async () => {
    const dark = document.documentElement.dataset.theme === "dark";
    const action = await accountSheet(dark);
    if (action === "theme") toggleTheme();
    if (action === "logout") {
      if (!IS_LIVE) { snack("デモモードです（ログイン不要）"); return; }
      if (await confirmDialog("ログアウトしますか？", "MY LISTや飲み会の管理には再ログインが必要です。", "ログアウト")) {
        await DB.signOut();
      }
    }
  };
}
function accountSheet(dark) {
  return new Promise(resolve => {
    const wrap = document.createElement("div");
    wrap.className = "dialog-scrim";
    wrap.innerHTML = `<div class="dialog" role="dialog" aria-modal="true">
      <h3>${esc(state.user ? state.user.name || "アカウント" : "アカウント")}</h3>
      <div class="link-list">
        <button class="link-item" data-act="theme">${icon(dark ? "lightMode" : "darkMode")}<span>${dark ? "ライトモード" : "ダークモード"}</span></button>
        ${IS_LIVE ? `<button class="link-item" data-act="logout">${icon("logout")}<span>ログアウト</span></button>` : ""}
      </div>
      <div class="actions"><button class="btn text" data-act="">閉じる</button></div>
    </div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener("click", e => {
      const b = e.target.closest("[data-act]");
      if (e.target === wrap || b) { wrap.remove(); resolve(b ? b.dataset.act : ""); }
    });
  });
}
// Gmail式: 検索バー（アバター入り）をスクロールで隠し、上スクロールで戻す
let lastScrollY = 0;
function bindHideOnScroll() {
  lastScrollY = window.scrollY;
  window.onscroll = () => {
    const bar = $(".app-search-wrap");
    if (!bar) return;
    const y = window.scrollY;
    if (y > 120 && y > lastScrollY + 4) bar.classList.add("hidden-bar");
    else if (y < lastScrollY - 4 || y < 60) bar.classList.remove("hidden-bar");
    lastScrollY = y;
  };
}
function shell(activeTab, content, opts) {
  opts = opts || {};
  const isPublic = Boolean(opts.public);
  const nav = isPublic ? "" : `
    <nav class="bottom-nav" aria-label="メインナビゲーション">
      <a href="#/" class="${activeTab === "home" ? "active" : ""}"><span class="nav-icon">${icon("home")}</span>HOME</a>
      <a href="#/shops" class="${activeTab === "shops" ? "active" : ""}"><span class="nav-icon">${icon("store")}</span>MY LIST</a>
    </nav>`;
  $("#app").innerHTML = `
    <main class="${isPublic ? "no-nav" : ""}">${content}</main>
    ${opts.fab || ""}
    ${nav}`;
  if (!content.includes("wizard-dialog")) state.wizardOpen = false;
  document.body.classList.toggle("modal-open", content.includes("wizard-dialog"));
  bindAccount();
  bindHideOnScroll();
  if (state.keepScrollOnce) { state.keepScrollOnce = false; }
  else if (!opts.keepScroll) window.scrollTo(0, 0);
}
function pageHead(href, title, extra) {
  return `<div class="page-head">
    <a class="back-link" href="${href}" aria-label="戻る">${icon("chevronLeft")}</a>
    <h1>${esc(title)}</h1>${extra || ""}
  </div>`;
}
function shopCard(shop, opts) {
  opts = opts || {};
  const inner = `
    <div class="thumb">${thumbHtml(shop)}</div>
    <div class="card-body">
      <div class="row"><h3>${esc(shop.shop_name)}</h3>${shop.is_sample ? '<span class="sample-note">サンプル</span>' : ""}</div>
      <div class="row wrap">
        ${shop.budget ? `<span class="budget">${esc(shop.budget)}</span>` : ""}
        ${shop.genre ? `<span class="muted">${esc(shop.genre)}</span>` : ""}
        ${shop.area ? `<span class="muted">${icon("place", "sm")} ${esc(shop.area)}</span>` : ""}
      </div>
      ${shop.recommendation_short ? `<p class="rec">${esc(shop.recommendation_short)}</p>` : ""}
      ${tagsHtml(shop.tags)}
    </div>`;
  if (opts.selectable) {
    return `<div class="card shop-card selectable ${opts.selected ? "selected" : ""}" data-select-shop="${esc(shop.id)}" role="checkbox" aria-checked="${Boolean(opts.selected)}" tabindex="0">
      <span class="check">${icon(opts.selected ? "check" : "add")}</span>${inner}</div>`;
  }
  return `<a class="card shop-card" href="#/shops/${esc(shop.id)}">${inner}</a>`;
}

function shopRow(shop, selected) {
  const meta = [shop.budget, shop.genre, shop.area].filter(Boolean).join(" ・ ");
  return `<div class="shop-row ${selected ? "selected" : ""}" data-select-shop="${esc(shop.id)}" role="checkbox" aria-checked="${Boolean(selected)}" tabindex="0">
    <span class="shop-row-thumb">${thumbHtml(shop)}</span>
    <span class="shop-row-main">
      <span class="shop-row-name">${esc(shop.shop_name)}</span>
      <span class="shop-row-meta">${esc(meta)}</span>
    </span>
    ${icon(selected ? "checkBox" : "checkBoxBlank", "shop-row-check")}
  </div>`;
}
function candidateCard(c, opts) {
  opts = opts || {};
  const total = opts.total || 0;
  const pct = total ? Math.round(c.vote_count / total * 100) : 0;
  return `<div class="card shop-card">
    <div class="thumb">${thumbHtml(c)}</div>
    <div class="card-body">
      <div class="row wrap"><h3>${esc(c.shop_name)}</h3>
        ${opts.isWinner ? `<span class="winner-badge">${icon("emojiEvents")} 最多得票</span>` : ""}
        ${opts.isDecided ? `<span class="winner-badge">${icon("celebration")} 決定</span>` : ""}
      </div>
      <div class="row wrap">
        ${c.budget ? `<span class="budget">${esc(c.budget)}</span>` : ""}
        ${c.genre ? `<span class="muted">${esc(c.genre)}</span>` : ""}
        ${c.area ? `<span class="muted">${icon("place", "sm")} ${esc(c.area)}</span>` : ""}
      </div>
      ${c.recommendation_short ? `<p class="rec">${esc(c.recommendation_short)}</p>` : ""}
      ${tagsHtml(c.tags)}
      ${opts.showVotes ? `
        <div class="progress" aria-hidden="true"><div style="width:${pct}%"></div></div>
        <div class="row"><span class="vote-count">${c.vote_count}票</span><span class="muted">${pct}%</span>
        ${c.voters && c.voters.length ? `<span class="muted">（${c.voters.map(esc).join("、")}）</span>` : ""}</div>` : ""}
      ${opts.footer || ""}
    </div>
  </div>`;
}

function eventCard(ev) {
  return `<a class="card event-card" href="#/events/${esc(ev.id)}">
    <div class="row wrap"><h3>${esc(ev.event_name)}</h3>${ev.is_sample ? '<span class="sample-note">サンプル</span>' : ""}<div class="spacer"></div>${statusChip(ev)}</div>
    <div class="meta-line">
      ${ev.event_date ? `<span class="row">${icon("event", "sm")} ${fmtDate(ev.event_date)}</span>` : ""}
      <span class="row">${icon("store", "sm")} 候補${ev.candidates.length}店</span>
      <span class="row">${icon("poll", "sm")} ${ev.vote_count}票</span>
      <span class="row">${icon("group", "sm")} ${ev.participants_count}人</span>
      ${ev.deadline ? `<span class="row">${icon("schedule", "sm")} 締切 ${fmtDateTime(ev.deadline)}</span>` : ""}
    </div>
  </a>`;
}

const FILTER_DEFS = [
  { key: "genre", label: "ジャンル" }, { key: "area", label: "エリア" },
  { key: "budget", label: "予算" }, { key: "tag", label: "タグ" }
];
function filterValues(shops, key) {
  if (key === "tag") return [...new Set(shops.flatMap(s => s.tags || []))];
  return [...new Set(shops.map(s => s[key]).filter(Boolean))];
}
function activeFilterCount(filter) {
  return FILTER_DEFS.reduce((n, d) => n + filter[d.key].length, 0);
}
function filterBar(filter, shops, idPrefix, opts) {
  opts = opts || {};
  const groups = FILTER_DEFS
    .map(d => ({ ...d, values: filterValues(shops, d.key) }))
    .filter(g => g.values.length);
  const count = activeFilterCount(filter);
  return `
    <div class="app-search-wrap">
      <div class="search-bar">${icon("search")}
        <input type="search" id="${idPrefix}-q" placeholder="${opts.placeholder || "店名・エリア・タグで検索"}" value="${esc(filter.q)}" aria-label="検索">
        ${opts.avatar ? avatarButton() : ""}
      </div>
      <div class="filter-row">
        ${groups.map(g => `
          <button type="button" class="chip filter-chip ${filter[g.key].length ? "selected" : ""}" data-open-filter="${idPrefix}:${g.key}">
            ${esc(g.label)}${filter[g.key].length ? ` ${filter[g.key].length}` : ""}${icon("expandMore")}
          </button>`).join("")}
        ${count ? `<button type="button" class="chip filter-chip clear" data-clear-filters="${idPrefix}">${icon("close")}クリア</button>` : ""}
      </div>
    </div>`;
}
function applyFilter(shops, filter) {
  const q = filter.q.trim().toLowerCase();
  return shops.filter(s => {
    if (filter.genre.length && !filter.genre.includes(s.genre)) return false;
    if (filter.area.length && !filter.area.includes(s.area)) return false;
    if (filter.budget.length && !filter.budget.includes(s.budget)) return false;
    if (filter.tag.length && !filter.tag.some(t => (s.tags || []).includes(t))) return false;
    if (q) {
      const hay = [s.shop_name, s.area, s.genre, s.recommendation_short, (s.tags || []).join(" ")]
        .join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
// プルダウンチップから開くチェックボックスメニュー（OKで確定・複数選択）
function closeFilterMenu() {
  const m = $(".filter-menu"); if (m) m.remove();
  document.removeEventListener("click", filterMenuOutside, true);
}
function filterMenuOutside(e) {
  if (!e.target.closest(".filter-menu") && !e.target.closest("[data-open-filter]")) closeFilterMenu();
}
function bindFilter(filter, shops, idPrefix, rerender) {
  const input = $("#" + idPrefix + "-q");
  if (input) input.addEventListener("input", () => {
    filter.q = input.value;
    const pos = input.selectionStart;
    rerender();
    const again = $("#" + idPrefix + "-q");
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  });
  $$("[data-open-filter]").forEach(btn => btn.onclick = () => {
    const [prefix, key] = btn.dataset.openFilter.split(":");
    if (prefix !== idPrefix) return;
    const wasOpen = $(".filter-menu") && $(".filter-menu").dataset.key === key;
    closeFilterMenu();
    if (wasOpen) return;
    const values = filterValues(shops, key);
    let selected = [...filter[key]];
    const menu = document.createElement("div");
    menu.className = "filter-menu"; menu.dataset.key = key;
    menu.setAttribute("role", "menu");
    const draw = () => {
      const prevList = menu.querySelector(".filter-menu-list");
      const prevTop = prevList ? prevList.scrollTop : 0;
      menu.innerHTML = `<div class="filter-menu-list">` + values.map(v => `
        <button type="button" class="filter-menu-item ${selected.includes(v) ? "checked" : ""}" data-val="${esc(v)}" role="menuitemcheckbox" aria-checked="${selected.includes(v)}">
          ${icon(selected.includes(v) ? "checkBox" : "checkBoxBlank")}<span>${esc(v)}</span>
        </button>`).join("") + `</div>
        <div class="filter-menu-foot">
          <button type="button" class="btn text clear-text" data-act="clear" ${selected.length ? "" : "disabled"}>クリア</button>
          <div class="spacer"></div>
          <button type="button" class="btn text" data-act="cancel">キャンセル</button>
          <button type="button" class="btn text" data-act="ok">OK</button>
        </div>`;
      const list = menu.querySelector(".filter-menu-list");
      if (list) list.scrollTop = prevTop;
    };
    draw();
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect();
    menu.style.maxHeight = Math.min(360, Math.max(180, window.innerHeight - r.bottom - 18)) + "px";
    menu.style.top = (r.bottom + 6) + "px";
    menu.style.left = Math.max(8, Math.min(r.left, window.innerWidth - menu.offsetWidth - 8)) + "px";
    document.addEventListener("click", filterMenuOutside, true);
    menu.addEventListener("click", e => {
      const item = e.target.closest("[data-val]");
      if (item) {
        const v = item.dataset.val;
        selected = selected.includes(v) ? selected.filter(x => x !== v) : [...selected, v];
        draw(); return;
      }
      const b = e.target.closest("[data-act]");
      if (!b) return;
      if (b.dataset.act === "clear") { selected = []; draw(); return; }
      closeFilterMenu();
      if (b.dataset.act === "ok") {
        filter[key] = selected;
        const y = window.scrollY;
        const body = $(".wizard-body"); const bt = body ? body.scrollTop : 0;
        state.keepScrollOnce = true;
        Promise.resolve(rerender()).then(() => {
          const restore = () => {
            window.scrollTo(0, y);
            const again = $(".wizard-body"); if (again) again.scrollTop = bt;
          };
          requestAnimationFrame(restore);
          setTimeout(restore, 80);
          setTimeout(restore, 250);
        });
      }
    });
  });
  $$("[data-clear-filters]").forEach(btn => btn.onclick = () => {
    if (btn.dataset.clearFilters !== idPrefix) return;
    FILTER_DEFS.forEach(d => filter[d.key] = []);
    closeFilterMenu();
    const y = window.scrollY;
    state.keepScrollOnce = true;
    Promise.resolve(rerender()).then(() => window.scrollTo(0, y));
  });
  bindAccount();
}
function emptyState(iconName, title, body, actionHtml) {
  return `<div class="empty">${icon(iconName)}<h3>${esc(title)}</h3><p>${esc(body)}</p>${actionHtml || ""}</div>`;
}

/* ---------- Views: Login / Home ---------- */
function viewLogin() {
  shell("home", `
    <div class="login-wrap">
      <img class="logo-img" src="assets/icon.svg" alt="">
      <h1 class="display">NOMI LIST</h1>
      <p class="lead">お気に入りのお店をストックして、<br>みんなで次のお店を決める。</p>
      <p class="muted mb">MY LISTと飲み会の管理には、幹事のGoogleログインが必要です。<br>投票する参加者はログイン不要です。</p>
      ${window.__authError ? `<p class="muted mb" style="color:var(--md-error,#f2b8b5)">ログインエラー: ${esc(window.__authError)}</p>` : ""}
      <button class="btn filled block" id="btn-login">${icon("person")} Googleでログイン</button>
    </div>`);
  $("#btn-login").onclick = async () => {
    try { await DB.signIn(); } catch (e) { snack("ログインに失敗しました: " + e.message); }
  };
}

async function viewHome() {
  const events = await DB.listEvents();
  state.events = events;
  const q = state.eventQuery.trim().toLowerCase();
  const shown = q ? events.filter(e => e.event_name.toLowerCase().includes(q)) : events;
  shell("home", `
    <div class="app-search-wrap">
      <div class="search-bar">${icon("search")}
        <input type="search" id="event-q" placeholder="飲み会を検索" value="${esc(state.eventQuery)}" aria-label="飲み会検索">
        ${avatarButton()}
      </div>
    </div>
    ${shown.length ? `<div style="display:grid;gap:12px">${shown.map(eventCard).join("")}</div>`
      : emptyState("event", q ? "見つかりません" : "まだ飲み会がありません",
          q ? "検索条件を変えてみてください。" : "右下の「飲み会」から候補を選んで、LINEで共有しましょう。")}
    ${!IS_LIVE ? `<hr class="divider"><button class="btn text" id="btn-reset-demo">${icon("delete")} デモをリセット</button>` : ""}
  `, { fab: `<button class="fab" id="fab-new-event">${icon("add")} 飲み会</button>` });
  $("#fab-new-event").onclick = () => { state.draft = null; location.hash = "#/events/new"; };
  const input = $("#event-q");
  input.addEventListener("input", () => {
    state.eventQuery = input.value;
    const pos = input.selectionStart;
    viewHome().then(() => {
      const again = $("#event-q");
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
  });
  const reset = $("#btn-reset-demo");
  if (reset) reset.onclick = async () => {
    if (await confirmDialog("デモデータをリセットしますか？", "サンプルデータに戻ります。追加した店舗や飲み会は消えます。", "リセット")) {
      await DB.resetDemo(); snack("デモデータをリセットしました"); render();
    }
  };
}async function viewShops() {
  state.shops = await DB.listShops();
  const filtered = applyFilter(state.shops, state.shopFilter);
  shell("shops", `
    ${filterBar(state.shopFilter, state.shops, "shop", { avatar: true })}
    ${filtered.length ? `<div class="shop-grid">${filtered.map(s => shopCard(s)).join("")}</div>`
      : emptyState("store", "店舗が見つかりません", state.shops.length ? "絞り込み条件を変えてみてください。" : "気になるお店を登録して、飲み会の候補にしましょう。",
          `<a class="btn filled mt" href="#/shops/new">${icon("add")} 店舗を追加</a>`)}
  `, { fab: `<a class="fab" href="#/shops/new">${icon("add")} 店舗</a>` });
  bindFilter(state.shopFilter, state.shops, "shop", viewShops);
}function sourceLinksHtml(sources) {
  const list = (sources || []).filter(s => safeUrl(s.source_url));
  if (!list.length) return "";
  return `<h3 class="title">外部リンク</h3><div class="link-list">
    ${list.map(s => `<a class="link-item" href="${esc(safeUrl(s.source_url))}" target="_blank" rel="noopener noreferrer">
      ${icon(s.is_reservation_url || s.source_type === "reservation" ? "event" : "link")}
      <span>${esc(sourceLabel(s.source_type))}${s.is_reservation_url ? "（予約）" : ""}</span>
      <span class="spacer"></span>${icon("openInNew", "sm")}</a>`).join("")}
  </div>`;
}

async function viewShopDetail(id) {
  const shop = await DB.getShop(id);
  if (!shop) { shell("shops", emptyState("info", "店舗が見つかりません", "削除された可能性があります。")); return; }
  shell("shops", `
    ${pageHead("#/shops", shop.shop_name, shop.is_sample ? '<span class="sample-note">サンプル</span>' : "")}
    <div class="hero">${thumbHtml(shop)}</div>
    <div class="meta-line" style="font-size:14px">
      ${shop.budget ? `<span class="row">${icon("payments", "sm")} ${esc(shop.budget)}</span>` : ""}
      ${shop.genre ? `<span class="row">${icon("restaurant", "sm")} ${esc(shop.genre)}</span>` : ""}
      ${shop.area ? `<span class="row">${icon("place", "sm")} ${esc(shop.area)}</span>` : ""}
    </div>
    ${shop.address ? `<p class="muted">${esc(shop.address)}</p>` : ""}
    ${shop.recommendation_short ? `<h3 class="title">一言おすすめ</h3><p>${esc(shop.recommendation_short)}</p>` : ""}
    ${shop.tags && shop.tags.length ? `<h3 class="title">タグ</h3>${tagsHtml(shop.tags)}` : ""}
    ${sourceLinksHtml(shop.sources)}
    <div class="action-bar">
      <a class="btn tonal" href="#/shops/${esc(shop.id)}/edit">${icon("edit")} 編集</a>
      <button class="btn danger" id="btn-delete-shop">${icon("delete")} 削除</button>
    </div>
    <p class="muted mt">※ 作成済みの飲み会の候補はスナップショット保存のため、ここで編集・削除しても影響しません。</p>
  `);
  $("#btn-delete-shop").onclick = async () => {
    if (await confirmDialog("店舗を削除しますか？", `「${shop.shop_name}」をMY LISTから削除します。作成済みの飲み会候補には影響しません。`, "削除")) {
      await DB.deleteShop(shop.id); snack("店舗を削除しました"); location.hash = "#/shops";
    }
  };
}

function shopFormHtml(shop) {
  shop = shop || {};
  const src = type => {
    const s = (shop.sources || []).find(x => x.source_type === type);
    return s ? s.source_url : "";
  };
  const opt = (v, cur) => `<option value="${esc(v)}" ${v === cur ? "selected" : ""}>${esc(v)}</option>`;
  return `
    <div class="card flat"><div class="card-body">
      <h3 class="title" style="margin-top:0">URLから自動入力</h3>
      <div class="field">
        <label for="f-source-url">店舗ページURL（食べログ / Googleマップ / ホットペッパー / 公式サイトなど）</label>
        <input type="url" id="f-source-url" placeholder="https://..." inputmode="url">
        <p class="hint">取得できる範囲で店名・画像などを自動入力します。取得できない場合は手動で入力してください。</p>
      </div>
      <button type="button" class="btn tonal" id="btn-autofill">${icon("autoFix")} URLから取得</button>
      <p class="muted" id="autofill-status"></p>
    </div></div>
    <form id="shop-form" class="mt">
      <div class="field"><label for="f-name">店名 *</label>
        <input type="text" id="f-name" required value="${esc(shop.shop_name || "")}" placeholder="例：炭火焼鳥 とり源"></div>
      <div class="field"><label for="f-image">画像URL</label>
        <input type="url" id="f-image" value="${esc(shop.image_url || "")}" placeholder="https://...（空欄でもOK）"></div>
      <div class="field-row">
        <div class="field"><label for="f-budget">予算（1人あたり）</label>
          <select id="f-budget"><option value="">未設定</option>${BUDGETS.map(b => opt(b, shop.budget)).join("")}</select></div>
        <div class="field"><label for="f-genre">ジャンル</label>
          <select id="f-genre"><option value="">未設定</option>${GENRES.map(g => opt(g, shop.genre)).join("")}</select></div>
      </div>
      <div class="field-row">
        <div class="field"><label for="f-area">エリア</label>
          <input type="text" id="f-area" value="${esc(shop.area || "")}" placeholder="例：新宿"></div>
        <div class="field"><label for="f-address">住所</label>
          <input type="text" id="f-address" value="${esc(shop.address || "")}" placeholder="例：東京都新宿区..."></div>
      </div>
      <div class="field"><label for="f-rec-short">一言おすすめ理由</label>
        <input type="text" id="f-rec-short" value="${esc(shop.recommendation_short || "")}" placeholder="例：串が大きくて満足感あり" maxlength="80"></div>
      <div class="field"><label for="f-tags">タグ（カンマ区切り）</label>
        <input type="text" id="f-tags" value="${esc((shop.tags || []).join(", "))}" placeholder="例：個室あり, 日本酒, 駅近"></div>
      <h3 class="title">外部リンク</h3>
      ${SOURCE_TYPES.map(t => `
        <div class="field"><label for="f-src-${t.key}">${t.label}URL</label>
          <input type="url" id="f-src-${t.key}" value="${esc(src(t.key))}" placeholder="https://..."></div>`).join("")}
      <div class="action-bar">
        <button type="button" class="btn outlined" id="btn-cancel">キャンセル</button>
        <button type="submit" class="btn filled">${icon("check")} 保存する</button>
      </div>
    </form>`;
}

async function autofillFromUrl(url) {
  // 1) GoogleマップURLはURL自体から店名を取る
  const gmaps = url.match(/google\.[^/]+\/maps\/place\/([^/@]+)/) ||
                url.match(/[?&]q=([^&]+)/);
  if (/google\.[^/]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/.test(url) && gmaps) {
    return { shop_name: decodeURIComponent(gmaps[1].replace(/\+/g, " ")).trim() };
  }
  // 2) メタ情報取得サービス経由（CORS回避）。店名・画像・説明を取得する
  let info = {};
  try {
    const res = await fetch("https://api.microlink.io?screenshot=true&url=" + encodeURIComponent(url));
    const json = await res.json();
    const d = (json && json.data) || {};
    info = {
      shop_name: cleanShopTitle(d.title || ""),
      // 店舗画像がなければページのスクリーンショットをサムネイルにする
      image_url: (d.image && d.image.url) || (d.screenshot && d.screenshot.url) || "",
      description: d.description || ""
    };
  } catch (e) { /* 次の手段へ */ }
  // 3) 直接取得（OpenGraph）で補完
  if (!info.shop_name || !info.image_url) {
    try {
      const res = await fetch(url, { mode: "cors", credentials: "omit" });
      if (res.ok) {
        const doc = new DOMParser().parseFromString(await res.text(), "text/html");
        const meta = prop => {
          const el = doc.querySelector(`meta[property="${prop}"], meta[name="${prop}"]`);
          return el ? (el.getAttribute("content") || "").trim() : "";
        };
        info.shop_name = info.shop_name || cleanShopTitle(meta("og:title") || doc.title || "");
        info.image_url = info.image_url || meta("og:image");
        info.description = info.description || meta("og:description");
      }
    } catch (e) { /* 手動入力へ */ }
  }
  // 食べログ等の説明文「店名 (エリア/ジャンル)の店舗情報は…」から分解
  const m = (info.description || "").match(/^(.+?)\s*[(（]([^/／)）]+)[/／]([^)）]+)[)）]/);
  if (m) {
    if (!info.shop_name || /^\d+$/.test(info.shop_name)) info.shop_name = m[1].trim();
    info.area = m[2].trim();
    info.genre = guessGenre(m[3]);
  }
  if (/^\d+$/.test(info.shop_name || "")) info.shop_name = "";
  info.budget = guessBudget(info.description || "");
  info.recommendation_short = (info.description || "").slice(0, 80);
  return info;
}

function cleanShopTitle(title) {
  return (title || "")
    .replace(/\s*[(（][^)）]*[)）]\s*$/, "")
    .split(/[|｜]/)[0]
    .replace(/\s*[-–—]\s*(食べログ|ホットペッパーグルメ|ぐるなび|Retty|公式サイト).*$/, "")
    .trim();
}

function guessGenre(text) {
  const t = text || "";
  const rules = [
    [/焼き鳥|焼鳥|串焼/, "焼き鳥"], [/焼肉|ホルモン/, "焼肉"],
    [/寿司|海鮮|魚介|刺身/, "海鮮"], [/イタリアン|ピザ|パスタ/, "イタリアン"],
    [/中華|餃子|ラーメン/, "中華"], [/バー|BAR|ダイニングバー/, "バー"],
    [/居酒屋|酒場|バル/, "居酒屋"], [/和食|割烹|懐石|そば|うどん/, "和食"]
  ];
  for (const [re, g] of rules) if (re.test(t)) return g;
  return "";
}

function guessBudget(text) {
  const m = (text || "").match(/[￥¥]([\d,]+)\s*[〜~\-–]\s*[￥¥]?([\d,]+)/);
  if (!m) return "";
  const avg = (parseInt(m[1].replace(/,/g, ""), 10) + parseInt(m[2].replace(/,/g, ""), 10)) / 2;
  if (avg <= 2000) return "〜2,000円";
  if (avg <= 3000) return "2,000〜3,000円";
  if (avg <= 4000) return "3,000〜4,000円";
  if (avg <= 5000) return "4,000〜5,000円";
  if (avg <= 7000) return "5,000〜7,000円";
  return "7,000円〜";
}

async function viewShopForm(id) {
  let shop = id ? await DB.getShop(id) : null;
  // ?import=<base64url JSON> で外部（Muse等）から入力済みフォームを開ける
  if (!id && !shop) {
    const imp = new URLSearchParams(location.search).get("import");
    if (imp) {
      try {
        const json = decodeURIComponent(escape(atob(imp.replace(/-/g, "+").replace(/_/g, "/"))));
        shop = JSON.parse(json);
        history.replaceState(null, "", location.pathname + location.hash);
      } catch (e) { /* 無視 */ }
    }
  }
  if (id && !shop) { shell("shops", emptyState("info", "店舗が見つかりません", "")); return; }
  shell("shops", `
    ${pageHead(id ? "#/shops/" + esc(id) : "#/shops", id ? "店舗を編集" : "店舗を追加")}
    ${shopFormHtml(shop)}
  `);
  $("#btn-cancel").onclick = () => { location.hash = id ? "#/shops/" + id : "#/shops"; };
  $("#btn-autofill").onclick = async () => {
    const url = $("#f-source-url").value.trim();
    const status = $("#autofill-status");
    if (!url) { snack("URLを入力してください"); return; }
    const type = detectSourceType(url);
    const linkField = $("#f-src-" + type);
    if (linkField && !linkField.value) linkField.value = url;
    status.textContent = "取得中...";
    try {
      const info = await autofillFromUrl(url);
      if (info.shop_name && !$("#f-name").value) $("#f-name").value = info.shop_name;
      if (info.image_url && !$("#f-image").value) $("#f-image").value = info.image_url;
      if (info.recommendation_short && !$("#f-rec-short").value) $("#f-rec-short").value = info.recommendation_short;
      if (info.area && !$("#f-area").value) $("#f-area").value = info.area;
      if (info.genre && !$("#f-genre").value) $("#f-genre").value = info.genre;
      if (info.budget && !$("#f-budget").value) $("#f-budget").value = info.budget;
      status.textContent = info.shop_name
        ? "取得できました。内容を確認して、足りない項目を補ってください。"
        : "ページ情報が取得できませんでした。手動で入力してください（リンクURLは保存されます）。";
    } catch (e) {
      status.textContent = "このサイトからは情報を取得できませんでした。手動で入力してください（リンクURLは保存されます）。";
    }
  };
  $("#shop-form").onsubmit = async e => {
    e.preventDefault();
    const sources = SOURCE_TYPES.map(t => ({
      source_type: t.key,
      source_url: $("#f-src-" + t.key).value.trim(),
      is_reservation_url: t.key === "reservation"
    })).filter(s => s.source_url);
    if (sources.some(s => !safeUrl(s.source_url)) ||
        ($("#f-image").value.trim() && !safeUrl($("#f-image").value))) {
      snack("URLは http:// または https:// で始まるものだけ保存できます"); return;
    }
    const data = {
      id: id || undefined,
      shop_name: $("#f-name").value.trim(),
      image_url: $("#f-image").value.trim(),
      budget: $("#f-budget").value,
      genre: $("#f-genre").value,
      area: $("#f-area").value.trim(),
      address: $("#f-address").value.trim(),
      recommendation_short: $("#f-rec-short").value.trim(),
      recommendation_detail: (shop && shop.recommendation_detail) || "",
      tags: parseTags($("#f-tags").value),
      sources
    };
    if (!data.shop_name) { snack("店名を入力してください"); return; }
    try {
      const saved = await DB.saveShop(data);
      snack(id ? "店舗を更新しました" : "MY LISTに追加しました");
      location.hash = "#/shops/" + saved.id;
    } catch (err) { snack("保存に失敗しました: " + err.message); }
  };
}

/* ---------- Views: Events ---------- */
function shareBlock(ev, opts) {
  opts = opts || {};
  const url = publicUrl(ev.share_token);
  const decided = ev.candidates.find(c => c.id === ev.decided_event_shop_id);
  const text = decided && opts.decided
    ? `【${ev.event_name}】お店が決まりました！\n${decided.shop_name}${ev.event_date ? "\n開催日: " + fmtDate(ev.event_date) : ""}\n${url}`
    : `【${ev.event_name}】飲み会のお店投票をお願いします！${ev.event_date ? "\n開催日: " + fmtDate(ev.event_date) : ""}${ev.deadline ? "\n投票締切: " + fmtDateTime(ev.deadline) : ""}\n候補を見て投票してね（ログイン不要）\n${url}`;
  return `
    <h3 class="title">${opts.decided ? "決定をLINEで共有" : "参加者に共有"}</h3>
    <div class="share-url"><code>${esc(url)}</code>
      <button class="icon-btn" id="btn-copy-url" aria-label="URLをコピー">${icon("contentCopy")}</button></div>
    <a class="btn line block" href="${esc(lineShareUrl(text))}" target="_blank" rel="noopener noreferrer">${icon("share")} LINEで共有</a>
    <p class="muted mt">参加者はログイン不要で、ニックネームを入れて1人1票投票できます（投票の変更も可能）。</p>
    <script type="application/json" id="share-text">${JSON.stringify(text).replace(/</g, "\\u003c")}<\/script>`;
}
function bindShare(ev) {
  const btn = $("#btn-copy-url");
  if (btn) btn.onclick = async () => {
    snack(await copyText(publicUrl(ev.share_token)) ? "URLをコピーしました" : "コピーに失敗しました");
  };
}

async function viewEventDetail(id) {
  const ev = await DB.getEvent(id);
  if (!ev) { shell("home", emptyState("info", "飲み会が見つかりません", "")); return; }
  const st = effectiveStatus(ev);
  const maxVotes = Math.max(0, ...ev.candidates.map(c => c.vote_count));
  shell("home", `
    ${pageHead("#/", ev.event_name, (ev.is_sample ? '<span class="sample-note">サンプル</span>' : "") + statusChip(ev))}
    <div class="meta-line" style="font-size:14px">
      ${ev.event_date ? `<span class="row">${icon("event", "sm")} ${fmtDate(ev.event_date)}</span>` : ""}
      ${ev.deadline ? `<span class="row">${icon("schedule", "sm")} 投票締切 ${fmtDateTime(ev.deadline)}</span>` : ""}
      <span class="row">${icon("group", "sm")} 参加者 ${ev.participants_count}人</span>
      <span class="row">${icon("poll", "sm")} ${ev.vote_count}票</span>
    </div>
    ${ev.message ? `<p>${esc(ev.message).replace(/\n/g, "<br>")}</p>` : ""}
    <h2 class="title">候補店舗（${ev.candidates.length}店）</h2>
    <div class="shop-grid">
      ${ev.candidates.map(c => candidateCard(c, {
        showVotes: true, total: ev.vote_count,
        isWinner: maxVotes > 0 && c.vote_count === maxVotes,
        isDecided: ev.decided_event_shop_id === c.id
      })).join("")}
    </div>
    <div class="action-bar">
      ${st === "voting" ? `<button class="btn outlined" id="btn-close-vote">締め切る</button>` : ""}
      ${st === "closed" && !ev.decided_event_shop_id ? `<button class="btn outlined" id="btn-reopen-vote">投票を再開</button>` : ""}
      <a class="btn filled" href="#/events/${esc(ev.id)}/result">${icon("poll")} 結果を見る</a>
    </div>
    ${shareBlock(ev)}
    <div class="delete-row">
      <button class="btn outlined danger-outline" id="btn-delete-event">${icon("delete")} 飲み会を削除</button>
    </div>
  `);
  bindShare(ev);
  const close = $("#btn-close-vote");
  if (close) close.onclick = async () => {
    await DB.updateEvent(ev.id, { status: "closed" }); snack("投票を締め切りました"); render();
  };
  const reopen = $("#btn-reopen-vote");
  if (reopen) reopen.onclick = async () => {
    await DB.updateEvent(ev.id, { status: "voting", deadline: null }); snack("投票を再開しました"); render();
  };
  $("#btn-delete-event").onclick = async () => {
    if (await confirmDialog("飲み会を削除しますか？", `「${ev.event_name}」と投票データを削除します。`, "削除")) {
      await DB.deleteEvent(ev.id); snack("飲み会を削除しました"); location.hash = "#/";
    }
  };
}

async function viewResult(id) {
  const ev = await DB.getEvent(id);
  if (!ev) { shell("home", emptyState("info", "飲み会が見つかりません", "")); return; }
  const sorted = ev.candidates.slice().sort((a, b) => b.vote_count - a.vote_count);
  const maxVotes = Math.max(0, ...ev.candidates.map(c => c.vote_count));
  const decided = ev.candidates.find(c => c.id === ev.decided_event_shop_id);
  const reservation = decided ? (decided.sources || []).find(s => (s.is_reservation_url || s.source_type === "reservation") && safeUrl(s.source_url)) : null;
  shell("home", `
    ${pageHead("#/events/" + esc(ev.id), "投票結果", statusChip(ev))}
    <p class="lead">${esc(ev.event_name)} ／ 投票者 ${ev.participants_count}人・${ev.vote_count}票</p>
    ${decided ? `<div class="card flat mb"><div class="card-body">
      <div class="row wrap"><span class="winner-badge">${icon("celebration")} 決定店舗</span><h3 style="margin:0">${esc(decided.shop_name)}</h3></div>
      <div class="meta-line">${decided.budget ? `<span>${esc(decided.budget)}</span>` : ""}${decided.area ? `<span>${esc(decided.area)}</span>` : ""}</div>
      ${sourceLinksHtml(decided.sources)}
      <div class="action-bar">
        ${ev.status !== "finished" ? `<button class="btn outlined" id="btn-finish">終了する</button>` : ""}
        ${ev.status === "decided" ? `<button class="btn tonal" id="btn-reserved">${icon("check")} 予約済み</button>` : ""}
        ${reservation ? `<a class="btn filled" href="${esc(safeUrl(reservation.source_url))}" target="_blank" rel="noopener noreferrer">${icon("event")} 予約ページへ</a>` : ""}
      </div>
    </div></div>
    ${shareBlock(ev, { decided: true })}` : ""}
    <h2 class="title">得票順</h2>
    <div style="display:grid;gap:16px">
      ${sorted.map(c => candidateCard(c, {
        showVotes: true, total: ev.vote_count,
        isWinner: maxVotes > 0 && c.vote_count === maxVotes,
        isDecided: ev.decided_event_shop_id === c.id,
        footer: ev.decided_event_shop_id === c.id ? "" :
          `<button class="btn ${c.vote_count === maxVotes && maxVotes > 0 ? "filled" : "tonal"} block mt" data-decide="${esc(c.id)}">${icon("checkCircle")} この店に決定</button>`
      })).join("")}
    </div>
    <p class="muted mt">同票の場合も、幹事が最終決定できます。</p>
  `);
  bindShare(ev);
  $$("[data-decide]").forEach(btn => btn.onclick = async () => {
    const cand = ev.candidates.find(c => c.id === btn.dataset.decide);
    if (await confirmDialog("この店に決定しますか？", `「${cand.shop_name}」に決定し、投票を終了します。`, "決定する")) {
      await DB.updateEvent(ev.id, { status: "decided", decided_event_shop_id: cand.id });
      snack("店舗を決定しました"); render();
    }
  });
  const reserved = $("#btn-reserved");
  if (reserved) reserved.onclick = async () => {
    await DB.updateEvent(ev.id, { status: "reserved" }); snack("予約済みにしました"); render();
  };
  const finish = $("#btn-finish");
  if (finish) finish.onclick = async () => {
    if (await confirmDialog("終了するしますか？", "ステータスが「終了」になります。", "終了する")) {
      await DB.updateEvent(ev.id, { status: "finished" }); snack("終了するしました"); render();
    }
  };
}

/* ---------- Wizard: Create event ---------- */
function newDraft() {
  return { step: 1, event_name: "", event_date: "", deadline: "", message: "", selected: [] };
}
function stepperHtml(step) {
  const labels = ["飲み会情報", "候補選択", "確認"];
  return `<div class="stepper">${labels.map((l, i) =>
    `<div class="step ${step >= i + 1 ? "done" : ""}"><div class="bar"></div>${i + 1}. ${l}</div>`).join("")}</div>`;
}
function wizardShell(step, title, body, footer) {
  shell("home", `
    <div class="wizard-scrim">
      <div class="wizard-dialog ${state.wizardOpen ? "" : "animate-in"}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="wizard-head">
          <a class="icon-btn" href="#/" aria-label="閉じる">${icon("close")}</a>
          <h2>${esc(title)}</h2><div class="spacer"></div>
          <span class="muted">${step} / 3</span>
        </div>
        ${stepperHtml(step)}
        <div class="wizard-body">${body}</div>
        <div class="wizard-foot">${footer}</div>
      </div>
    </div>`, { keepScroll: true });
  state.wizardOpen = true;
}
async function viewCreateEvent() {
  if (!state.draft) state.draft = newDraft();
  const d = state.draft;
  state.shops = await DB.listShops();

  if (d.step === 1) {
    wizardShell(1, "飲み会を作成", `
      <form id="event-form">
        <div class="field"><label for="e-name">飲み会名 *</label>
          <input type="text" id="e-name" required value="${esc(d.event_name)}" placeholder="例：6月度 部署飲み会"></div>
        <div class="field-row">
          <div class="field"><label for="e-date">開催予定日（任意）</label>
            <input type="date" id="e-date" value="${esc(d.event_date)}"></div>
          <div class="field"><label for="e-deadline">投票締切（任意）</label>
            <input type="datetime-local" id="e-deadline" value="${esc(d.deadline ? toLocalInput(d.deadline) : "")}"></div>
        </div>
        <div class="field"><label for="e-message">幹事からのメッセージ（任意）</label>
          <textarea id="e-message" placeholder="例：みんな投票してね！金曜までに決めたいです">${esc(d.message)}</textarea></div>
      </form>`,
      `<a class="btn outlined" href="#/">キャンセル</a>
       <button type="button" class="btn filled" id="btn-step1-next">次へ</button>`);
    $("#btn-step1-next").onclick = () => $("#event-form").requestSubmit();
    $("#event-form").onsubmit = e => {
      e.preventDefault();
      d.event_name = $("#e-name").value.trim();
      if (!d.event_name) { snack("飲み会名を入力してください"); return; }
      d.event_date = $("#e-date").value;
      const dl = $("#e-deadline").value;
      d.deadline = dl ? new Date(dl).toISOString() : "";
      d.message = $("#e-message").value.trim();
      d.step = 2; render();
    };
    return;
  }

  if (d.step === 2) {
    const filtered = applyFilter(state.shops, state.pickFilter);
    wizardShell(2, "候補店舗を選択", `
      <p class="lead">MY LISTから候補を選んでください（選択中：<strong>${d.selected.length}店</strong>）</p>
      ${filterBar(state.pickFilter, state.shops, "pick")}
      ${state.shops.length === 0
        ? emptyState("store", "MY LISTが空です", "まず店舗を登録しましょう。",
            `<a class="btn filled mt" href="#/shops/new">${icon("add")} 店舗を追加</a>`)
        : filtered.length
          ? `<div class="shop-rows">${filtered.map(s => shopRow(s, d.selected.includes(s.id))).join("")}</div>`
          : emptyState("search", "店舗が見つかりません", "絞り込み条件を変えてみてください。")}
      <p class="mt"><a href="#/shops/new">${icon("add", "sm")} 新しい店舗を登録する</a></p>`,
      `<button class="btn outlined" id="btn-back1">戻る</button>
       <button class="btn filled" id="btn-to-confirm" ${d.selected.length ? "" : "disabled"}>確認へ（${d.selected.length}店）</button>`);
    bindFilter(state.pickFilter, state.shops, "pick", viewCreateEvent);
    $$("[data-select-shop]").forEach(el => {
      const toggle = () => {
        const id = el.dataset.selectShop;
        d.selected = d.selected.includes(id) ? d.selected.filter(x => x !== id) : [...d.selected, id];
        const body = $(".wizard-body");
        const top = body ? body.scrollTop : 0;
        Promise.resolve(render()).then(() => {
          const again = $(".wizard-body");
          if (again) again.scrollTop = top;
        });
      };
      el.onclick = toggle;
      el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } };
    });
    $("#btn-back1").onclick = () => { d.step = 1; render(); };
    $("#btn-to-confirm").onclick = () => { d.step = 3; render(); };
    return;
  }

  // step 3: confirm
  const chosen = state.shops.filter(s => d.selected.includes(s.id));
  wizardShell(3, "候補リストの確認", `
    <div class="card flat mb"><div class="card-body">
      <h3 style="margin:0">${esc(d.event_name)}</h3>
      <div class="meta-line">
        ${d.event_date ? `<span class="row">${icon("event", "sm")} ${fmtDate(d.event_date)}</span>` : ""}
        ${d.deadline ? `<span class="row">${icon("schedule", "sm")} 締切 ${fmtDateTime(d.deadline)}</span>` : ""}
      </div>
      ${d.message ? `<p class="small">${esc(d.message)}</p>` : ""}
      <p class="muted">作成すると専用URLが発行され、投票受付が始まります。</p>
    </div></div>
    <div class="shop-rows">${chosen.map(s => shopRow(s, true)).join("")}</div>`,
    `<button class="btn outlined" id="btn-back2">選び直す</button>
     <button class="btn filled" id="btn-create">${icon("check")} 作成する</button>`);
  $("#btn-back2").onclick = () => { d.step = 2; render(); };
  $("#btn-create").onclick = async () => {
    try {
      const ev = await DB.createEvent({
        event_name: d.event_name,
        event_date: d.event_date || null,
        deadline: d.deadline || null,
        message: d.message
      }, d.selected);
      state.draft = null;
      snack("飲み会を作成しました。URLをLINEで共有しましょう");
      location.replace("#/events/" + ev.id);
    } catch (err) { snack("作成に失敗しました: " + err.message); }
  };
}

/* ---------- Public event (login-free voting) ---------- */
function participantTokenFor(shareToken) {
  const key = "nomi-participant-" + shareToken;
  let t = localStorage.getItem(key);
  if (!t) { t = randomToken(); localStorage.setItem(key, t); }
  return t;
}
async function viewPublic(shareToken) {
  const pToken = participantTokenFor(shareToken);
  let ev = null;
  try { ev = await DB.getPublicEvent(shareToken, pToken); }
  catch (e) { /* handled below */ }
  if (!ev) {
    shell("home", emptyState("info", "飲み会が見つかりません",
      "URLが正しいか確認してください。リンクの有効期限が切れている場合もあります。"), { public: true });
    return;
  }
  const st = effectiveStatus(ev);
  const canVote = st === "voting";
  const maxVotes = Math.max(0, ...ev.candidates.map(c => c.vote_count));
  const decided = ev.candidates.find(c => c.id === ev.decided_event_shop_id);
  const savedNickname = ev.my_nickname || localStorage.getItem("nomi-nickname") || "";
  shell("home", `
    <p class="muted" style="margin-top:12px">飲み会のお店投票</p>
    <div class="row wrap"><h1 class="display" style="margin:0">${esc(ev.event_name)}</h1>${statusChip(ev)}</div>
    <div class="meta-line" style="font-size:14px">
      ${ev.event_date ? `<span class="row">${icon("event", "sm")} 開催日 ${fmtDate(ev.event_date)}</span>` : ""}
      ${ev.deadline ? `<span class="row">${icon("schedule", "sm")} 投票締切 ${fmtDateTime(ev.deadline)}</span>` : ""}
      <span class="row">${icon("group", "sm")} 投票者 ${ev.participants_count}人</span>
    </div>
    ${ev.message ? `<div class="card flat mb"><div class="card-body"><p style="margin:0">${esc(ev.message).replace(/\n/g, "<br>")}</p></div></div>` : ""}
    ${decided ? `<div class="card mb"><div class="card-body">
        <div class="row wrap"><span class="winner-badge">${icon("celebration")} お店が決まりました</span>
        <h3 style="margin:0">${esc(decided.shop_name)}</h3></div>
        ${sourceLinksHtml(decided.sources)}
      </div></div>` : ""}
    ${canVote ? `
      <div class="field"><label for="v-nickname">ニックネーム（投票に表示されます）</label>
        <input type="text" id="v-nickname" value="${esc(savedNickname)}" placeholder="例：たろう" maxlength="30"></div>
      <p class="muted">${ev.my_vote_event_shop_id ? "投票済みです。別の店を選ぶと投票を変更できます。" : "行きたいお店を選んで投票してください（1人1票）。"}</p>`
      : `<p class="muted">${st === "closed" ? "投票は終了しました。結果はこちらです。" : "現在の投票結果です。"}</p>`}
    <div style="display:grid;gap:16px" class="mt">
      ${ev.candidates.map(c => candidateCard(c, {
        showVotes: true, total: ev.vote_count,
        isWinner: maxVotes > 0 && c.vote_count === maxVotes,
        isDecided: ev.decided_event_shop_id === c.id,
        footer: `
          ${sourceLinksHtml(c.sources)}
          ${canVote ? `<button class="btn ${ev.my_vote_event_shop_id === c.id ? "selected" : "filled"} block mt" data-vote="${esc(c.id)}">
            ${icon(ev.my_vote_event_shop_id === c.id ? "checkCircle" : "howToVote")}
            ${ev.my_vote_event_shop_id === c.id ? "投票中（この店）" : "この店に投票"}</button>` : ""}`
      })).join("")}
    </div>
    <p class="muted mt" style="text-align:center">NOMI LIST｜お気に入りのお店から、次の飲み会を決めよう</p>
  `, { public: true });
  $$("[data-vote]").forEach(btn => btn.onclick = async () => {
    const nickname = ($("#v-nickname").value || "").trim();
    if (!nickname) { snack("ニックネームを入力してください"); $("#v-nickname").focus(); return; }
    localStorage.setItem("nomi-nickname", nickname);
    btn.disabled = true;
    try {
      await DB.castVote(shareToken, nickname, pToken, btn.dataset.vote);
      snack("投票しました");
      render();
    } catch (e) {
      snack(e.message || "投票に失敗しました");
      btn.disabled = false;
    }
  });
}

/* ---------- Bulk import (?importmany=) ---------- */
async function viewImportMany(encoded) {
  let shops = [];
  try {
    const json = decodeURIComponent(escape(atob(encoded.replace(/-/g, "+").replace(/_/g, "/"))));
    shops = JSON.parse(json);
    if (!Array.isArray(shops)) shops = [];
  } catch (e) { shops = []; }
  const existing = await DB.listShops().catch(() => []);
  const existingNames = new Set(existing.map(s => s.shop_name));
  const fresh = shops.filter(s => s && s.shop_name && !existingNames.has(s.shop_name));
  const dupes = shops.filter(s => s && s.shop_name && existingNames.has(s.shop_name));
  shell("shops", `
    ${pageHead("#/shops", "まとめて登録")}
    <p class="muted">${fresh.length}件をMY LISTに登録します${dupes.length ? `（登録済みの${dupes.length}件はスキップ）` : ""}。</p>
    <div style="display:grid;gap:8px" class="mt">
      ${fresh.map(s => `<div class="card" style="padding:12px 16px"><strong>${esc(s.shop_name)}</strong>
        <div class="muted">${esc([s.area, s.genre, s.budget].filter(Boolean).join(" ・ "))}</div></div>`).join("")}
    </div>
    <div class="mt" style="display:flex;justify-content:flex-end;gap:8px">
      <button class="btn text" id="btn-import-cancel">キャンセル</button>
      <button class="btn filled" id="btn-import-many" ${fresh.length ? "" : "disabled"}>${fresh.length}件を登録する</button>
    </div>
  `);
  $("#btn-import-cancel").onclick = () => { history.replaceState(null, "", location.pathname + "#/shops"); render(); };
  const btn = $("#btn-import-many");
  if (btn) btn.onclick = async () => {
    btn.disabled = true;
    btn.textContent = "登録中...";
    let done = 0, failed = 0;
    for (const s of fresh) {
      try {
        await DB.saveShop({
          shop_name: s.shop_name, image_url: safeUrl(s.image_url), budget: s.budget || "",
          genre: s.genre || "", area: s.area || "", address: s.address || "",
          recommendation_short: s.recommendation_short || "", tags: s.tags || [],
          sources: (s.sources || []).map(x => ({
            source_type: x.source_type, source_url: safeUrl(x.source_url || x.url),
            is_reservation_url: x.source_type === "reservation"
          })).filter(x => x.source_url)
        });
        done++;
      } catch (e) { failed++; }
    }
    history.replaceState(null, "", location.pathname + "#/shops");
    snack(failed ? `${done}件登録、${failed}件失敗しました` : `${done}件をMY LISTに登録しました`);
    render();
  };
}

async function viewImportFile(name) {
  if (!/^[a-z0-9-]+$/.test(name)) { shell("shops", emptyState("info", "リンクが正しくありません", "")); return; }
  try {
    const res = await fetch("imports/" + name + ".json");
    if (!res.ok) throw new Error("not found");
    const shops = await res.json();
    const enc = btoa(unescape(encodeURIComponent(JSON.stringify(shops))))
      .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    await viewImportMany(enc);
  } catch (e) {
    shell("shops", emptyState("info", "読み込めませんでした", "時間をおいて再読み込みしてください。"));
  }
}

/* ---------- Router ---------- */
async function render() {
  const params = new URLSearchParams(location.search);
  const publicToken = params.get("event");
  try {
    if (publicToken) { await viewPublic(publicToken); return; }
    if (IS_LIVE && !state.user) { viewLogin(); return; }
    const importMany = params.get("importmany");
    if (importMany) { await viewImportMany(importMany); return; }
    const importFile = params.get("importfile");
    if (importFile) { await viewImportFile(importFile); return; }
    const hash = location.hash.replace(/^#/, "") || "/";
    const parts = hash.split("/").filter(Boolean);
    if (parts.length === 0) return await viewHome();
    if (parts[0] === "shops") {
      if (parts.length === 1) return await viewShops();
      if (parts[1] === "new") return await viewShopForm(null);
      if (parts.length === 2) return await viewShopDetail(parts[1]);
      if (parts.length === 3 && parts[2] === "edit") return await viewShopForm(parts[1]);
    }
    if (parts[0] === "events") {
      if (parts.length === 1) return await viewHome();
      if (parts[1] === "new") return await viewCreateEvent();
      if (parts.length === 2) return await viewEventDetail(parts[1]);
      if (parts.length === 3 && parts[2] === "result") return await viewResult(parts[1]);
    }
    return await viewHome();
  } catch (e) {
    console.error(e);
    shell("home", emptyState("info", "エラーが発生しました",
      (e && e.message) || "時間をおいて再読み込みしてください。"),
      { public: Boolean(publicToken) });
  }
}

(async function init() {
  applyTheme();
  try {
    const { user } = await DB.init();
    state.user = user;
  } catch (e) {
    console.error(e);
    snack("初期化に失敗しました: " + e.message);
  }
  window.addEventListener("hashchange", render);
  await render();
})();
