// Algolab for Android: indices, watchlist, portfolio, news, rankings and futures signals from the Data connector.
const M = Modifier, { Normal, Medium, SemiBold, Bold } = FontWeight, middle = Alignment.CenterVertically, gap = Arrangement.spacedBy;
const P = (l, d) => ColorProvider(l, d);
// THEMES as on the iPhone: name vi, name en, accent light/dark, ground light, box light, ground dark, box dark, line light/dark.
const THEMES = [["Xanh navy", "Navy", "#1B4F8F", "#7DB2FF", "#EEF4FD", "#D1E0F7", "#060E1A", "#142235", "#C8D6E9", "#1E2F48"], ["Đỏ rượu", "Wine", "#A8122B", "#FF8A9C", "#FDF0F2", "#F7DCE0", "#1B090D", "#391A20", "#EEC8CE", "#49232A"],
  ["Than chì", "Graphite", "#3F454E", "#C9CED6", "#F2F3F5", "#E0E3E7", "#0C0D10", "#212226", "#D2D4D7", "#323438"], ["Xanh lá", "Green", "#1B6B34", "#5FD982", "#EFF8F0", "#D0EAD5", "#050F08", "#0F2515", "#C9DFCE", "#173720"],
  ["Đồng", "Bronze", "#7A4E22", "#E3B98B", "#FBF4EB", "#F1E1CB", "#130C08", "#2A1F16", "#E4D6C7", "#3D2F22"], ["Tím", "Violet", "#4A2C9A", "#C0ADFF", "#F3F0FD", "#E3DCF9", "#100B1F", "#251E3A", "#D5CDEB", "#332B4C"]];
const kit = i => { const t = THEMES[i] ?? THEMES[1]; return { ground: P(t[4], t[6]), box: P(t[5], t[7]), ink: P("#0E1726", "#F4F7FB"), soft: P("#5A5560", "#C2BCC4"), accent: P(t[2], t[3]), onAccent: P("#FFFFFF", t[6]),
  line: P(t[8], t[9]), up: P("#08702C", "#12DE62"), down: P("#C41010", "#FF5050"), flat: P("#6E5100", "#FFD24D"), wait: P("#9A9098", "#6E666C") }; };
let K = kit(1), EN = false;
const EN_WORDS = { "Theo dõi": "Watchlist", "Danh mục": "Portfolio", "Tin": "News", "Xếp hạng": "Rankings", "Cài đặt": "Settings", "Tin thị trường": "Market news", "Tin online": "Company news", "Báo cáo": "Reports",
  "Đổi: ": "Switch: ", "Thêm mã": "Add symbol", "Mục sau": "Next view", "Làm mới": "Refresh", "Tải": "Load", "Chạm lại": "Tap again", "Thêm lại": "Add again", "Xác nhận": "Confirm", "Bớt ": "Remove ", "Về VN-Index": "Back to VN-Index",
  ", đang xem": ", selected", ", đang xem biểu đồ": ", on the chart", ", xem biểu đồ": ", show chart", "Tổng kết": "Recap", "Chờ tín hiệu": "Waiting", "Ngoài": "Flat", "Luỹ kế ": "Cum. ", "Tỷ trọng ": "Weight ", " · Lãi/lỗ ": " · P/L ",
  "Chưa có mã": "No symbols", "Chạm + để thêm mã": "Tap + to add", "Đang tải": "Loading", "Chưa tải được": "Couldn't load", "Chưa có danh mục": "No portfolio", "Vĩ mô": "Macro", "Ngành": "Sector",
  "Giao diện": "Theme", "Ngôn ngữ": "Language", "Cập nhật": "Updates", "5 phút": "5 min", "Lượt gọi hôm nay": "Requests today", "Lượt gọi": "Requests", "TK": "acct", "tài khoản": "account", "Tài khoản": "Account", "Cảnh báo": "Alerts", "Mã không hợp lệ": "Not a symbol" };
const t = w => EN ? EN_WORDS[w] ?? w : w;
const A = "https://algolab.vn/", TZ = "Asia/Ho_Chi_Minh", HOSTS = ["algolab.vn", "vietstock.vn", "cafef.vn", "fireant.vn", "nhadautu.vn", "vietnamfinance.vn", "nguoiquansat.vn"];
const VIEWS = [["watch", "Theo dõi", "star"], ["port", "Danh mục", "chart"], ["news", "Tin", "file"], ["rank", "Xếp hạng", "activity"], ["set", "Cài đặt", "settings"]];
const NEWS = ["Tin thị trường", "Tin online", "Báo cáo"], RANK = ["", "Bellatrix", "Kochab", "Polaris"], rankName = s => s.rk ? RANK[s.rk] : s.def?.m || t("Xếp hạng"), nextRank = s => { const n = (s.rk + 1) % 4; return n === 1 && s.def?.m === "Bellatrix" ? 2 : n; }, TOP = [["VN30F1M", "VN30F1M"], ["VNINDEX", "VN-Index"], ["VN30", "VN30"]];
const SECTOR = { rea: ["Bất động sản", "Real estate"], tec: ["Công nghệ", "Technology"], bas: ["Tài nguyên", "Basic resources"], ind: ["Công nghiệp", "Industrials"], foo: ["Thực phẩm", "Food"], che: ["Hóa chất", "Chemicals"], med: ["Truyền thông", "Media"], ban: ["Ngân hàng", "Banks"], fin: ["Chứng khoán", "Securities"], ins: ["Bảo hiểm", "Insurance"], ret: ["Bán lẻ", "Retail"], oil: ["Dầu khí", "Oil & gas"], uti: ["Tiện ích", "Utilities"], con: ["Xây dựng", "Construction"], hea: ["Y tế", "Health care"], tra: ["Du lịch", "Travel"], per: ["Hàng cá nhân", "Personal goods"], tel: ["Viễn thông", "Telecom"], aut: ["Ô tô", "Autos"] };
const aboutOf = a => a === "!m" ? t("Vĩ mô") : a?.startsWith("!s") ? (SECTOR[a.slice(2)] ? (EN ? "" : "Ngành ") + SECTOR[a.slice(2)][EN ? 1 : 0] : t("Ngành")) : a;
const BROKER = { SHIN: "Shinhan", YSVN: "Yuanta" };
// NUMBERS AND TIMES: 13.150, 1.650,67, ▲0,4% in Vietnamese; 13,150, 1,650.67 in English.
const NF = Object.fromEntries(["vi-VN", "en-US"].map(l => [l, [0, 1, 2].map(d => new Intl.NumberFormat(l, { minimumFractionDigits: d, maximumFractionDigits: d }))]));
let [F0, F1, F2] = NF["vi-VN"];
const setLook = s => { K = kit(s.theme ?? 1); EN = s.lang === "en"; [F0, F1, F2] = NF[EN ? "en-US" : "vi-VN"]; };
const isIdx = s => /^(VNINDEX|VN30|HNX|UPCOM|VN30F\w+)$/.test(s), nameOf = s => s === "VNINDEX" ? "VN-Index" : s;
const price = (s, p) => p == null ? "--" : (isIdx(s) ? F2 : F0).format(p);
const flatC = c => c == null || Math.abs(c) < 0.05, pct = c => c == null ? "" : (flatC(c) ? "" : c > 0 ? "▲" : "▼") + F1.format(Math.abs(c)) + "%";
const tone = c => flatC(c) ? K.flat : c > 0 ? K.up : K.down, num = v => (v < 10 ? F1 : F0).format(v);
const vol = n => n == null ? "" : n >= 1e6 ? num(n / 1e6) + (EN ? "M" : " tr") : F0.format(n), money = n => n == null ? "" : n >= 1e9 ? num(n / 1e9) + (EN ? "B" : " tỷ") : num(n / 1e6) + (EN ? "M" : " tr");
const fmt = o => new Intl.DateTimeFormat("vi-VN", { timeZone: TZ, ...o }), HM = fmt({ hour: "2-digit", minute: "2-digit", hour12: false }), DM = fmt({ day: "2-digit", month: "2-digit" });
const dayKey = t => new Date(t + 7 * 36e5).toISOString().slice(0, 10), when = (t, now) => !t ? "" : dayKey(t) === dayKey(now) ? HM.format(t) : DM.format(t);
const dm = d => typeof d === "string" && d.length >= 10 ? d.slice(8, 10) + "/" + d.slice(5, 7) : "";
const isOpen = now => { const d = new Date(now + 7 * 36e5), h = d.getUTCHours() + d.getUTCMinutes() / 60; return d.getUTCDay() > 0 && d.getUTCDay() < 6 && h >= 8.75 && h < 15.1; };
const ms = t => { const v = Date.parse(t); return isNaN(v) ? 0 : v; }, str = v => typeof v === "string" ? v : "", nb = v => typeof v === "number" && isFinite(v) ? v : null;
const safe = u => typeof u === "string" && HOSTS.some(h => u.startsWith("https://" + h + "/")) ? u : null;
// CONNECTOR. Every tool returns {status, data, meta}; tables come as {columns, rows}.
const seen = r => { if (!r.text) return r.data; try { return JSON.parse(r.text); } catch { return JSON.parse("[" + r.text.replace(/}\n{/g, "},{") + "]"); } };
let CALLS = 0, QUOTA = null;
const tally = ctx => { const s = ctx.state, d = dayKey(ctx.now); if (s.rq?.d !== d) s.rq = { d, n: 0 }; s.rq.n += CALLS; CALLS = 0; if (QUOTA && nb(QUOTA.used) != null) { s.rq.u = QUOTA.used; s.rq.l = nb(QUOTA.limit); } QUOTA = null; };
const call = async (tool, input) => { CALLS++; const v = seen(await connector.call(tool, input)); if (v?.meta?.quota) QUOTA = v.meta.quota; if (!v || typeof v !== "object" || (v.status !== "ok" && v.status !== "empty")) throw new Error(tool + " failed"); return v.data && typeof v.data === "object" ? v.data : {}; };
const clause = t => { if (t.length <= 84) return t; let n = -1; for (const w of [", ", " trong khi ", " bất chấp ", " giữa lúc ", " nhờ ", " sau khi ", " tạo động lực "]) n = Math.max(n, t.lastIndexOf(w, 84)); return n > 25 ? t.slice(0, n) : t; };
const rows = t => Array.isArray(t) ? t : t && Array.isArray(t.rows) && Array.isArray(t.columns) ? t.rows.map(r => Object.fromEntries(t.columns.map((c, i) => [c, r[i]]))) : [];
const uniq = a => [...new Set(a.filter(Boolean))];
const viewsOf = s => uniq(Object.values(s.v)), viewOf = ctx => ctx.state.v[ctx.size] ?? "watch", cycle = size => size === "large" ? VIEWS : VIEWS.filter(v => v[0] !== "news");
const symsOf = s => uniq(["VN30F1M", "VNINDEX", "VN30", s.pick, ...s.syms, ...s.port.map(p => p.s), ...(viewsOf(s).includes("rank") ? (s.rk === 0 ? s.def?.r : s.rk === 1 ? s.bel?.r : []) ?? [] : []), ...(viewsOf(s).includes("news") ? (s.nf === 1 ? s.co : s.nf === 2 ? s.rep : []).map(n => n.c) : [])].filter(x => /^[A-Z0-9]{3,10}$/.test(x))).slice(0, 50);
const JOBS = {
  wl: [120, "get_my_watchlist", s => ({}), (s, d) => { if (!Array.isArray(d.lists)) throw new Error("bad list"); const l = d.lists[0]; s.wl = str(l?.name) || "Mặc định"; s.syms = uniq(rows(l?.tickers).map(r => str(r.ticker))).slice(0, 60); }],
  pf: [30, "get_my_portfolio", s => ({}), (s, d) => { const x = d.detail, h = rows(x?.holdings).filter(r => str(r.ticker)).slice(0, 24), mv = h.reduce((a, r) => a + (nb(r.market_value) ?? 0), 0), sum = Array.isArray(d.portfolios) ? d.portfolios.find(p => p?.name === x?.name) : null;
    s.port = h.map(r => ({ s: r.ticker, w: mv > 0 ? (nb(r.market_value) ?? 0) / mv * 100 : null, pl: nb(r.pl_pct) })); s.pf = x ? { n: str(x.name), nav: mv + (nb(x.cash_vnd) ?? 0), pl: nb(sum?.pl_pct), u: safe(x.url) } : null; }],
  mkt: [20, "get_news", s => ({ kind: "expert", limit: 14 }), (s, d) => { if (!Array.isArray(d.items)) throw new Error("bad news"); s.mkt = d.items.filter(i => str(i.content)).slice(0, 14).map(i => { const at = ms(i.published_at), m = /TIÊU ĐỀ:\**\s*([^\n]+)/.exec(i.content), t = clause((m ? m[1] : i.content.split("\n")[0]).replace(/\*\*/g, "").trim().replace(/\.$/, "")), v = new Date(at + 7 * 36e5).toISOString(), p = (a, n = 2) => v.slice(a, a + n);
    return { t: t.slice(0, 220), at, rc: i.kind === "daily_recap", u: at ? A + "news/" + p(11) + "h" + p(14) + "m" + p(17) + "s-" + p(8) + "-" + p(5) + "-" + p(0, 4) : A + "news" }; }); }],
  co: [20, "get_news", s => ({ kind: "company", limit: 40 }), (s, d) => { if (!Array.isArray(d.items)) throw new Error("bad news"); s.co = d.items.filter(i => str(i.title)).slice(0, 30).map(i => { const c = str(i.ticker), t = i.title.startsWith(c + ": ") ? i.title.slice(c.length + 2) : i.title; return { c, t: t.slice(0, 220), at: ms(i.published_at), src: str(i.source), u: safe(i.url) ?? (c ? A + "ticker/" + c : A + "news") }; }); }],
  rep: [60, "get_research_reports", s => ({ limit: 30 }), (s, d) => { if (!Array.isArray(d.reports)) throw new Error("bad reports"); s.rep = d.reports.filter(r => str(r.title)).slice(0, 24).map(r => { const c = str(r.ticker), b = str(r.broker), sec = SECTOR[str(r.sector).slice(0, 3).toLowerCase()], t = c && r.title.startsWith(c + " — ") ? r.title.slice(c.length + 3) : c && r.title.startsWith(c + ": ") ? r.title.slice(c.length + 2) : r.title;
    return { c, a: c || (r.category === "macro" ? "!m" : sec ? "!s" + str(r.sector).slice(0, 3).toLowerCase() : r.category === "sector" ? "!s" : "!m"), b: BROKER[b] ?? b, t: t.slice(0, 220), d: str(r.published_at), u: safe(r.url) ?? (nb(r.id) ? A + "report-pdf/r/" + r.id + "?open=1" : A + "report") }; }); }],
  bel: [360, "call_function", s => ({ name: "get_stock_ideas", arguments: { lens: "quant", limit: 15, min_adtv: 0 } }), (s, d) => { const q = d.quant, t = rows(q?.top10).find(r => r.sessions === 20); if (!t) throw new Error("no board"); s.bel = { d: dm(str(q.date)), r: str(t.tickers).split(", ").filter(Boolean).slice(0, 10) }; }],
  def: [60, "call_function", s => ({ name: "get_stock_rank", arguments: { horizon: 20, limit: 10 } }), (s, d) => { const b = d.board, r = rows(d.rows); if (!b || !r.length) throw new Error("no board"); s.def = { m: str(b.model).replace(/^Chiến lược /, "").replace(/\s*\(.*\)\s*$/, "") || str(b.default_model), x: /mua giá mở cửa|mua ATO/.test(str(b.trade)) ? "ATO" : "ATC", d: dm(str(b.date)), hm: str(b.computed_at).slice(11, 16), r: r.map(x => str(x.symbol)).filter(Boolean).slice(0, 10) }; }],
  fut: [60, "call_function", s => ({ name: "get_derivatives_signals", arguments: { limit: 8 } }), (s, d) => { const r = rows(d.sessions); if (!r.length) throw new Error("no signals"); s.fut = Object.fromEntries(["Kochab", "Polaris"].map(m => [m, r.filter(x => x.model === m).slice(0, 4).map(x => { const q = str(x.position); return { d: dm(str(x.session)), q, p: q === "Long" ? nb(x.p_long_pct) : q === "Short" ? nb(x.p_short_pct) : Math.max(nb(x.p_long_pct) ?? 0, nb(x.p_short_pct) ?? 0) || null, g: nb(x.pnl_points), u: nb(x.cum_points), c: nb(x.vn30f1m_close) }; })])); }],
};
const chartJob = sym => [10, "get_price_history", s => ({ symbol: sym, interval: "5m", session: true }), (s, d) => { const b = rows(d.bars); if (!b.length) throw new Error("no bars"); s.ch = { s: sym, ref: nb(d.ref), b: b.map(x => { const [h, m] = str(x.t).split(":").map(Number); return [(h * 60 + m - 540) / 5, nb(x.o), nb(x.h), nb(x.l), nb(x.c), nb(x.v) ?? 0, x.wait ? 1 : 0]; }).filter(x => x[0] >= 0 && x[0] < 72 && x[4] != null) }; }];
const wantJobs = (ctx, all) => { const s = ctx.state, v = ctx.size ? [viewOf(ctx)] : viewsOf(s), k = []; if (v.includes("port")) k.push("pf"); if (v.includes("news")) k.push(["mkt", "co", "rep"][s.nf]); if (v.includes("rank")) k.push(["def", "bel", "fut", "fut"][s.rk]); return all ? k : k.filter(j => !(ctx.now - (s.read[j] ?? 0) < JOBS[j][0] * 6e4 * (isOpen(ctx.now) ? 1 : 4))); };
const run = async (ctx, list) => { const s = ctx.state, out = await Promise.allSettled(list.map(([k, [, tool, input, put]]) => call(tool, input(s)).then(d => { put(s, d); s.read[k] = ctx.now; }))), bad = out.filter(o => o.status === "rejected").map(o => o.reason); tally(ctx);
  if (bad.some(e => /changes things/.test(e?.message))) { s.byTap = true; return; } if (bad.length && bad.length === out.length) throw bad[0]; };
async function loadAll(ctx, force) {
  const s = ctx.state, now = ctx.now, open = isOpen(now), sym = s.pick || "VNINDEX", big = !ctx.size || ctx.size === "large", chartDue = big && (s.ch?.s !== sym || force || !(now - (s.read.ch ?? 0) < (open ? 10 : 240) * 6e4));
  if (s.byTap) return;
  const first = [...(!s.read.wl || force || now - s.read.wl > 120 * 6e4 ? [["wl", JOBS.wl]] : []), ...wantJobs(ctx, force).map(k => [k, JOBS[k]]), ...(chartDue ? [["ch", chartJob(sym)]] : [])];
  if (first.length) await run(ctx, first).catch(e => { if (!s.at || s.byTap) throw e; });
  if (s.byTap) return;
  if (open || force || !(now - (s.read.q ?? 0) < 60 * 6e4)) await run(ctx, [["q", QJOB]]);
  s.at = now;
}
const QJOB = [5, "get_quotes", s => ({ symbols: symsOf(s) }), (s, d) => { if (!Array.isArray(d.quotes)) throw new Error("bad quotes"); const keep = new Set(symsOf(s)), q = {};
    for (const x of d.quotes) if (keep.has(x?.symbol)) q[x.symbol] = [nb(x.price), nb(x.change_pct), nb(x.volume), nb(x.value), nb(x.pt_volume), nb(x.pt_value)]; s.q = q; }];
const write = async (ctx, id, input) => { const s = ctx.state; try { CALLS++; const r = await connector.call("edit_watchlist", { ...input, list_name: s.wl || "Mặc định" }); s.armed = null; if (!r?.text && !r?.data) return false; const v = seen(r); if (v?.status && v.status !== "ok") throw new Error(v?.error?.message || "Không sửa được danh sách"); return true; } catch (e) { if (e.confirm) { s.armed = { id, until: ctx.now + 20000 }; return false; } s.armed = null; if (e.declined) return false; throw e; } finally { tally(ctx); } };

widget = {
  initialState: { v: {}, nf: 0, rk: 0, wl: "", syms: [], port: [], pf: null, mkt: [], co: [], rep: [], bel: null, def: null, fut: null, q: {}, ch: null, pick: null, armed: null, read: {}, at: 0, byTap: false, twoTaps: null, turn: 0, theme: 1, lang: "vi", rq: null },
  refreshMinutes: 5,
  leftOut: { small: ["go", "pick", "unpick", "remove", "refresh"], wide: ["go", "pick", "unpick", "remove"], tall: ["go", "pick", "unpick", "remove"] },
  async load(ctx) { await loadAll(ctx, false); },
  actions: {
    async go(ctx, a) { if (VIEWS.some(v => v[0] === a?.v)) ctx.state.v[ctx.size] = a.v; ctx.state.armed = null; await loadAll(ctx, false).catch(() => {}); },
    async next(ctx) { const s = ctx.state, L = cycle(ctx.size), i = L.findIndex(v => v[0] === viewOf(ctx)); s.v[ctx.size] = L[(i + 1) % L.length][0]; s.armed = null; await loadAll(ctx, false).catch(() => {}); },
    async sub(ctx) { const s = ctx.state, v = viewOf(ctx); if (v === "news") s.nf = (s.nf + 1) % 3; if (v === "rank") s.rk = nextRank(s); await loadAll(ctx, false).catch(() => {}); },
    async pick(ctx, a) { const s = ctx.state; if (!/^[A-Z0-9]{3,10}$/.test(a?.sym ?? "")) return; s.pick = a.sym === "VNINDEX" ? null : a.sym; s.armed = null; await loadAll(ctx, false).catch(() => {}); },
    async unpick(ctx) { ctx.state.pick = null; ctx.state.armed = null; await loadAll(ctx, false).catch(() => {}); },
    async refresh(ctx) { const s = ctx.state;
      if (s.byTap) { const L = [["wl", JOBS.wl], ...wantJobs(ctx, true).map(k => [k, JOBS[k]]), ["q", QJOB]], [key, [, tool, input, put]] = L[(s.turn ?? 0) % L.length];
        try { CALLS++; const r = await connector.call(tool, input(s)); tally(ctx); if (!r?.text && !r?.data) return; const v = seen(r); if (!v || (v.status !== "ok" && v.status !== "empty")) throw new Error(tool + " failed");
          if (s.twoTaps === tool && !s.armed) s.byTap = s.twoTaps = false; s.armed = null; put(s, v.data ?? {}); s.read[key] = s.at = ctx.now; s.turn = (s.turn ?? 0) + 1; }
        catch (e) { if (e.confirm) { s.twoTaps = tool; s.armed = { id: "load", until: ctx.now + 20000 }; } else if (!e.declined) throw e; } return; }
      await loadAll(ctx, true); },
    async add(ctx, a) { const s = ctx.state, sym = String(a?.text ?? "").trim().toUpperCase().replace(/\s+/g, "");
      if (!/^[A-Z0-9]{3,10}$/.test(sym)) throw new Error(t("Mã không hợp lệ")); if (s.syms.includes(sym)) return;
      if (await write(ctx, "add" + sym, { action: "add", tickers: [sym] })) { s.syms = [sym, ...s.syms]; s.v[ctx.size] = "watch"; } },
    theme(ctx) { ctx.state.theme = ((ctx.state.theme ?? 1) + 1) % THEMES.length; },
    lang(ctx) { ctx.state.lang = ctx.state.lang === "en" ? "vi" : "en"; },
    async remove(ctx, a) { const s = ctx.state, sym = a?.sym; if (!s.syms.includes(sym)) return;
      if (await write(ctx, "rm" + sym, { action: "remove", tickers: [sym] })) { s.syms = s.syms.filter(x => x !== sym); s.pick = null; } },
  },
  timeline(ctx) { const a = ctx.state.armed; return a && a.until > ctx.now ? [{ at: a.until, state: { armed: null } }] : []; },
  render(ctx) { return draw(ctx); },
};

// DRAWING.
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 ? { lineHeight: size * 1.3 } : {}), ...more });
const heroSize = (v, room) => [34, 28, 20].find(s => String(v).length * 0.68 * s <= room * 0.9) ?? 17;
const iconBtn = (icon, says, onClick, on = false, size = 40) => on ? FilledIconButton(M.size(size), { onClick, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: K.accent, contentColor: K.onAccent }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }))
  : IconButton(M.size(size), { onClick }, Icon(icon, M.size(20), { tint: K.ink, contentDescription: says }));
const chip = (text, onClick, strong, w) => Button((w ? M.width(w) : M).height(32), { onClick, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: strong ? K.accent : K.box, contentColor: strong ? K.onAccent : K.ink }), contentPadding: PaddingValues({ horizontal: 12 }) }, say(text, 13, SemiBold, strong ? K.onAccent : K.ink));
const fits = (room, pitch, ctx) => Math.max(1, Math.floor(room / (pitch * Math.min(ctx.fontScale, 1.2)) + (ctx.fontScale > 1 ? 0.15 : 0)));

function draw(ctx) {
  setLook(ctx.state);
  const s = ctx.state, view = viewOf(ctx) === "news" && ctx.size !== "large" ? "watch" : viewOf(ctx), W = ctx.width, H = ctx.height, f = ctx.size, E = W < 150 || H < 130 ? 16 : 20, large = f === "large", flat = H < 160 && f === "wide";
  const Q = sym => s.q[sym] ?? [], pq = sym => price(sym, Q(sym)[0]) + (Q(sym)[0] == null ? "" : " (" + pct(Q(sym)[1]) + ")");
  const tapSym = sym => large && H >= 480 ? action("pick", { sym }) : openUrl(A + "ticker/" + sym);
  const one = f === "small" || (f === "wide" && H < 240), listW = large ? W - 32 : W - 2 * E, narrow = listW < 200, tiny = listW < 140, wideRow = !narrow, roomy = listW >= 260;
  const sub = view === "set" ? t("Cài đặt") : view === "news" ? t(NEWS[s.nf]) : view === "rank" ? (s.rk === 1 ? "Bellatrix" + (s.bel && !tiny ? " " + s.bel.d + (narrow ? "" : " ATO") : "") : s.rk === 0 ? rankName(s) + (s.def && !tiny ? " " + (roomy && listW >= 300 ? s.def.hm + " " : "") + s.def.d + (narrow ? "" : " " + s.def.x) : "") : RANK[s.rk]) : view === "port" ? (s.pf ? (narrow ? s.pf.n : s.pf.n + " · NAV " + money(s.pf.nav)) : t("Danh mục")) : t("Theo dõi") + (s.syms.length && !tiny ? " · " + s.syms.length : "");
  const armedAdd = s.armed?.id?.startsWith("add") && s.armed.until > ctx.now;
  // The title row: the view's name (a tap goes to the next view), and the view's own control.
  const extra = s.byTap ? Box(M.width(72), chip(t(s.armed?.id === "load" ? "Chạm lại" : "Tải"), action("refresh"), true))
    : view === "watch" ? iconBtn("add", t("Thêm mã"), action("add"), false, 32) : view === "news" || view === "rank" ? iconBtn("arrowsClockwise", t("Đổi: ") + (view === "news" ? t(NEWS[(s.nf + 1) % 3]) : rankName({ ...s, rk: nextRank(s) })), action("sub"), false, 32) : Spacer(M.size(32));
  const refresh = iconBtn("arrowClockwise", t("Làm mới"), action("refresh"), false, 32);
  const title = (more) => Row(M.fillMaxWidth().height(36), { verticalAlignment: middle, horizontalArrangement: gap(4) },
    Row(M.weight(1).height(36).clickable(action("next")), { verticalAlignment: middle, horizontalArrangement: gap(2) }, say(armedAdd ? t("Thêm lại") : sub, 15, SemiBold, K.ink, M.weight(1, false), { autoSize: TextAutoSize.StepBased({ minFontSize: 11, maxFontSize: 15 }) }), large || tiny ? null : Icon("caretRight", M.size(16), { tint: K.soft, contentDescription: t("Mục sau") })), extra, more);
  // ROWS. Each kind of item has its own row; a hairline under each but the last.
    const cell = (k, i, n, tap, ...kids) => Column(M.fillMaxWidth().fillParentMaxHeight(1 / k).then(tap ? M.clickable(tap.a ?? tap).then(tap.m ?? M) : M), Column(M.weight(1).fillMaxWidth(), { verticalArrangement: gap(4, Alignment.CenterVertically) }, kids), i < n - 1 ? HorizontalDivider({ thickness: 1, color: K.line }) : Spacer(M.height(1)));
  const line = (a, b, m = M) => Row(m.fillMaxWidth(), { verticalAlignment: middle, horizontalArrangement: gap(8) }, a, b);
  const seeing = sym => large ? M.semantics({ contentDescription: nameOf(sym) + " " + pq(sym) + t(s.pick === sym || (!s.pick && sym === "VNINDEX") ? ", đang xem biểu đồ" : ", xem biểu đồ") }) : M;
  const symRow = (sym, meta) => (k, i, n) => cell(k, i, n, { a: tapSym(sym), m: seeing(sym) }, one ? line(say(sym, 15, SemiBold, K.ink, M.weight(1)), say(wideRow ? pq(sym) : pct(Q(sym)[1]) || "--", 15, SemiBold, tone(Q(sym)[1]), M.padding({ end: 3 }))) : null, one ? null : line(say(sym, 15, SemiBold, K.ink, M.weight(1)), say(wideRow ? pq(sym) : pct(Q(sym)[1]) || "--", 15, SemiBold, tone(Q(sym)[1]), M.padding({ end: 3 }))),
    one ? null : say(wideRow ? meta : price(sym, Q(sym)[0]), 13, Normal, K.soft));
  const watchMeta = sym => { const [, , v, val, pv, pval] = Q(sym), all = pv > 0 || pval > 0; return v == null ? "" : EN ? (all ? "Total vol " : "Vol ") + vol(v + (pv ?? 0)) + " · " + (all ? "value " : "matched value ") + money((val ?? 0) + (pval ?? 0)) : (all ? "Tổng " : "") + "KL " + vol(v + (pv ?? 0)) + " · GT " + (all ? "" : "khớp ") + money((val ?? 0) + (pval ?? 0)); };
  const newsRow = (lead, leadSym, meta, text, url) => (k, i, n) => cell(k, i, n, openUrl(url),
    wideRow ? Row(M.fillMaxWidth(), { verticalAlignment: middle, horizontalArrangement: gap(6) }, say(lead, 13, Bold, K.accent), leadSym && roomy && Q(leadSym)[0] != null ? say(pq(leadSym), 13, Medium, tone(Q(leadSym)[1])) : null, say(meta, 13, Normal, K.soft, M.weight(1)))
      : Column(say(lead, 13, Bold, K.accent), say(meta, 13, Normal, K.soft)),
    say(text, 13, Normal, K.ink, M, { maxLines: tl }));
  let items = [], pitch = one ? 34 : 50, tl = 2, empty = t("Đang tải");
  if (view === "watch") { items = s.syms.map(x => [x, symRow(x, watchMeta(x))]); empty = t(s.at ? (tiny ? "Chưa có mã" : "Chạm + để thêm mã") : "Đang tải"); }
  if (view === "port") { items = s.port.map(p => [p.s, symRow(p.s, t("Tỷ trọng ") + (p.w == null ? "--" : F1.format(p.w) + "%") + t(" · Lãi/lỗ ") + (p.pl == null ? "--" : (p.pl > 0 ? "+" : p.pl < 0 ? "−" : "") + F1.format(Math.abs(p.pl)) + "%"))]); empty = t(s.read.pf ? "Chưa có danh mục" : "Đang tải"); }
  if (view === "news") { const L = [s.mkt, s.co, s.rep][s.nf], cpl = Math.max(8, Math.floor((listW - 4) / (13 * 0.56))); tl = Math.min(9, Math.max(2, ...L.map(x => Math.ceil(x.t.length * 1.12 / cpl)))); pitch = (tl + (wideRow ? 1 : 2)) * 17 + 16;
    items = L.map((x, j) => [j + (x.u ?? ""), s.nf === 0 ? newsRow(x.rc ? t("Tổng kết") : "AlgolabX", null, when(x.at, ctx.now), x.t, x.u) : s.nf === 1 ? newsRow(x.c, x.c, [x.src, when(x.at, ctx.now)].filter(Boolean).join(" · "), x.t, x.u) : newsRow(aboutOf(x.a), x.c, [x.b, dm(x.d)].filter(Boolean).join(" · "), x.t, x.u)]); }
  if (view === "rank" && s.rk < 2) { pitch = 34; const b = s.rk ? s.bel : s.def;
    items = (b?.r ?? []).map((x, j) => [x, (k, i, n) => cell(k, i, n, { a: tapSym(x), m: seeing(x) }, line(Row(M.weight(1), { verticalAlignment: middle, horizontalArrangement: gap(8) }, say(j + 1, 15, Normal, K.soft, M.width(22)), say(x, 15, SemiBold, K.ink)), tiny ? null : say(wideRow ? pq(x) : pct(Q(x)[1]) || "--", 15, SemiBold, tone(Q(x)[1]))))]); }
  if (view === "rank" && s.rk > 1) { const L = s.fut?.[RANK[s.rk]] ?? []; pitch = wideRow ? (one ? 34 : 50) : one ? 46 : 66;
    const pos = x => say((x.q ? t(x.q) : t("Chờ tín hiệu")) + (x.p ? " " + F0.format(x.p) + "%" : ""), 15, SemiBold, x.q === "Long" ? K.up : x.q === "Short" ? K.down : K.ink, M.weight(1)), pnl = x => say(x.g == null ? "" : (x.g > 0 ? "+" : x.g < 0 ? "−" : "") + F1.format(Math.abs(x.g)), 15, SemiBold, tone(x.g));
    items = L.map((x, j) => [x.d + j, (k, i, n) => cell(k, i, n, openUrl(A + "signal"), ...(wideRow ? [line(Row(M.weight(1), { verticalAlignment: middle, horizontalArrangement: gap(8) }, say(x.d, 15, Normal, K.soft), pos(x)), pnl(x)), one ? null : say((x.c && roomy ? "VN30F1M " + F1.format(x.c) + " · " : "") + t("Luỹ kế ") + (x.u == null ? "--" : F1.format(x.u)), 13, Normal, K.soft)]
      : [line(say(x.d, 13, Normal, K.soft, M.weight(1)), pnl(x)), pos(x), one ? null : say(t("Luỹ kế ") + (x.u == null ? "--" : F1.format(x.u)), 13, Normal, K.soft)]))]); }
  if (view === "set") { pitch = roomy ? 40 : 50; const rq = s.rq?.d === dayKey(ctx.now) ? s.rq : null, th = THEMES[s.theme ?? 1] ?? THEMES[1], fit = { autoSize: TextAutoSize.StepBased({ minFontSize: 11, maxFontSize: 15 }) };
    const S = [["theme", t("Giao diện"), th[EN ? 1 : 0], action("theme")], ["lang", t("Ngôn ngữ"), EN ? "English" : "Tiếng Việt", action("lang")], ["freq", t("Cập nhật"), t("5 phút"), null],
      ["rq", t("Lượt gọi"), F0.format(rq?.n ?? 0) + (rq?.u != null ? " · " + t("TK") + " " + F0.format(rq.u) + (rq.l && !narrow ? "/" + F0.format(rq.l) : "") : ""), null], ["acc", t("Tài khoản"), "algolab.vn", openUrl(A + "account")], ["pfl", t("Danh mục"), "algolab.vn", openUrl(A + "portfolio")], ["alr", t("Cảnh báo"), "algolab.vn", openUrl(A + "alerts")]];
    items = S.map(([key, label, val, tap]) => [key, (k, i, n) => cell(k, i, n, tap ?? openUrl(null), ...(!roomy ? [say(label, 13, Normal, K.soft), say(val, 15, SemiBold, tap ? K.accent : K.ink, M.padding({ end: 3 }), fit)]
      : [line(say(label, 15, SemiBold, K.ink, M.weight(1)), say(val, 15, Medium, tap ? K.accent : K.soft, M.padding({ end: 3 }), fit))]))]); }
  const list = room => { const k = Math.min(Math.max(items.length, 1), fits(room, pitch, ctx));
    return items.length ? LazyColumn(M.weight(1).fillMaxWidth(), itemsIndexed(items, { key: (i, x) => x[0] }, (i, x) => x[1](k, i, items.length)))
      : Box(M.weight(1).fillMaxWidth(), { contentAlignment: Alignment.CenterStart }, say(ctx.loadError && !s.at ? t("Chưa tải được") : empty, tiny ? 13 : 15, Normal, K.soft, M, { maxLines: 2 })); };
  // HEAD: the market. Large has the three quotes in a box; the others VN-Index as the hero.
  const cellQ = ([sym, name]) => Column(M.weight(1).clickable(tapSym(sym)).then(seeing(sym)), { verticalArrangement: gap(2) }, say(name, 13, Normal, K.soft), say(price(sym, Q(sym)[0]), 15, SemiBold, tone(Q(sym)[1]), M, { autoSize: TextAutoSize.StepBased({ minFontSize: 11, maxFontSize: 15 }) }), say(pct(Q(sym)[1]) || "--", 13, Medium, tone(Q(sym)[1])));
  const root = x => Surface({ color: K.ground, contentColor: K.ink }, x);
  if (large) {
    const tb = Math.min(40, Math.floor((W - 32) / 6));
    const tabs = Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.SpaceBetween, verticalAlignment: middle }, VIEWS.map(([v, n, ic]) => iconBtn(ic, t(n) + (view === v ? t(", đang xem") : ""), action("go", { v }), view === v, tb)), iconBtn("arrowClockwise", t("Làm mới"), action("refresh"), false, tb));
    const head = Row(M.fillMaxWidth().background(K.box, RoundedCornerShape(16)).padding({ horizontal: 14, vertical: 10 }), { horizontalArrangement: gap(10) }, (W >= 300 ? TOP : TOP.slice(1)).map(cellQ));
    const low = H < 400, strip = Row(M.fillMaxWidth().height(32), { verticalAlignment: middle, horizontalArrangement: gap(8) }, say("VN-Index", 13, Normal, K.soft), say(price("VNINDEX", Q("VNINDEX")[0]), 20, Bold, tone(Q("VNINDEX")[1]), M.weight(1, false), { autoSize: TextAutoSize.StepBased({ minFontSize: 15, maxFontSize: 20 }) }), say(pct(Q("VNINDEX")[1]) || "--", 13, Medium, tone(Q("VNINDEX")[1])));
    const room = H - 32 - (low ? 32 : 70) - 40 - 36 - 24, showChart = H >= 480 && s.ch;
    const chH = showChart ? Math.round(Math.max(120, Math.min(H * 0.3, room - 4 * pitch))) : 0;
    return root(Column(M.fillMaxSize().padding(16), { verticalArrangement: gap(8) }, low ? strip : head, tabs, showChart ? chart(ctx, chH) : null, title(null), list(room - chH)));
  }
  const v = Q("VNINDEX"), vt = price("VNINDEX", v[0]);
  const hero = (most, m = M) => say(vt, most, Bold, tone(v[1]), m, { autoSize: TextAutoSize.StepBased({ minFontSize: 12, maxFontSize: most }) });
  const second = sym => say(nameOf(sym) + (tiny ? "" : " " + price(sym, Q(sym)[0])) + " " + (pct(Q(sym)[1]) || "--"), 13, Medium, tone(Q(sym)[1]), M, { autoSize: TextAutoSize.StepBased({ minFontSize: 10, maxFontSize: 13 }) });
  const change = (size, m = M) => say(pct(v[1]) || "--", size, Medium, tone(v[1]), m);
  // Flat: three quotes side by side, VN-Index as the hero, hairlines between them.
  const mini = sym => Column(M.weight(1), { verticalArrangement: gap(2) }, say(nameOf(sym), 13, Normal, K.soft), say(price(sym, Q(sym)[0]), 15, SemiBold, tone(Q(sym)[1]), M, { autoSize: TextAutoSize.StepBased({ minFontSize: 11, maxFontSize: 15 }) }), say(pct(Q(sym)[1]) || "--", 13, Medium, tone(Q(sym)[1])));
  const rule = () => Box(M.width(1).height(40).background(K.line));
  if (flat) return root(Row(M.fillMaxSize().padding({ horizontal: E, vertical: 8 }), { verticalAlignment: middle, horizontalArrangement: gap(12) },
    Column(M.weight(1.3), { verticalArrangement: gap(2) }, say("VN-Index", 13, Normal, K.soft), hero(28), change(13)),
    W >= 250 ? [rule(), mini("VN30")] : null, W >= 340 ? [rule(), mini("VN30F1M")] : null, refresh));
  const pad = M.fillMaxSize().padding(E);
  if (f === "wide") return root(Column(pad, Row(M.fillMaxWidth().height(32), { verticalAlignment: middle, horizontalArrangement: gap(8) }, say("VN-Index", 13, Normal, K.soft), hero(20, M.weight(1, false)), change(13), W >= 340 ? Box(M.weight(1), { contentAlignment: Alignment.CenterEnd }, second("VN30")) : null),
    title(refresh), list(H - 2 * E - 68)));
  // Tall: the % sits on the hero's line (baseline); the hero and the % shrink to share the width.
  const chOf = sz => (pct(v[1]) || "--").length * 0.62 * sz + 8, chSz = heroSize(vt, W - 2 * E - chOf(15)) >= 20 ? 15 : 13;
  const hsRow = heroSize(vt, W - 2 * E - chOf(chSz));
  const heroLine = Row(M.fillMaxWidth(), { horizontalArrangement: gap(6) }, hero(hsRow, M.weight(1, false).alignByBaseline()), change(chSz, M.alignByBaseline()));
  const head = f === "tall" ? [Row(M.fillMaxWidth(), { verticalAlignment: middle }, say("VN-Index", 15, Normal, K.soft, M.weight(1)), refresh), heroLine, H >= 360 ? second("VN30") : null, H >= 360 ? second("VN30F1M") : null]
    : [Row(M.fillMaxWidth(), { verticalAlignment: middle, horizontalArrangement: gap(6) }, say("VN-Index", 13, Normal, K.soft, M.weight(1), { autoSize: TextAutoSize.StepBased({ minFontSize: 10, maxFontSize: 13 }) }), change(13)), hero(heroSize(vt, W - 2 * E))];
  const headH = f === "tall" ? 32 + hsRow * 1.2 + (H >= 360 ? 32 : 0) : 16 + heroSize(vt, W - 2 * E) * 1.2;
  if (f === "tall" && view === "news") return root(Column(pad, title(refresh), list(H - 2 * E - 36)));
  return root(Column(pad, ...head, title(null), list(H - 2 * E - 36 - headH)));
}
// The day's 5-minute candles from 9:00 to 15:00, with volume under them; grey while the market waits.
function chart(ctx, h) {
  const s = ctx.state, c = s.ch, sym = c.s, q = s.q[sym] ?? [], b = c.b, hi = Math.max(...b.map(x => x[2] ?? x[4]), c.ref ?? -Infinity), lo = Math.min(...b.map(x => x[3] ?? x[4]), c.ref ?? Infinity), span = hi - lo || 1, vmax = Math.max(1, ...b.map(x => x[5]));
  const y = v => 4 + (hi - v) / span * 70, picked = s.pick && s.pick === sym;
  const head = Row(M.fillMaxWidth().height(32), { verticalAlignment: middle, horizontalArrangement: gap(8) }, say(nameOf(sym), 15, SemiBold, K.ink), say(price(sym, q[0]) + " (" + (pct(q[1]) || "--") + ")", 15, SemiBold, tone(q[1]), M.weight(1)),
    picked && s.syms.includes(sym) ? chip(s.armed?.id === "rm" + sym ? t("Xác nhận") : t("Bớt ") + sym, action("remove", { sym }), false, 104) : null, picked ? IconButton(M.size(32), { onClick: action("unpick") }, Icon("x", M.size(20), { tint: K.ink, contentDescription: t("Về VN-Index") })) : null);
  const axis = Column(M.width(46).fillMaxHeight().padding({ bottom: (h - 32) * 0.22 }), { verticalArrangement: Arrangement.SpaceBetween }, [hi, (hi + lo) / 2, lo].map(v => say(F0.format(v), 11, Normal, K.soft)));
  const pic = Canvas(M.weight(1).fillMaxHeight().clickable(openUrl(A + "ticker/" + sym)).semantics({ contentDescription: nameOf(sym) + " " + price(sym, q[0]) + " " + (pct(q[1]) || "") }), { viewport: [72, 100], contentScale: ContentScale.FillBounds }, d => {
    if (c.ref != null) d.drawLine({ color: K.soft, start: Offset(0, y(c.ref)), end: Offset(72, y(c.ref)), strokeWidth: 1, pathEffect: PathEffect.dashPathEffect([4, 4]), alpha: 0.6 });
    for (const [i, o, hh, l, cl, v, w] of b) { const col = w ? K.wait : cl >= (o ?? cl) ? K.up : K.down;
      if (hh != null && l != null) d.drawLine({ color: col, start: Offset(i + 0.5, y(hh)), end: Offset(i + 0.5, y(l)), strokeWidth: 1 });
      d.drawRect({ color: col, topLeft: Offset(i + 0.15, Math.min(y(o ?? cl), y(cl))), size: Size(0.7, Math.max(0.8, Math.abs(y(o ?? cl) - y(cl)))) });
      if (v > 0) d.drawRect({ color: col, alpha: 0.55, topLeft: Offset(i + 0.15, 100 - 18 * v / vmax), size: Size(0.7, 18 * v / vmax) }); } });
  return Column(M.fillMaxWidth().height(h), head, Row(M.weight(1).fillMaxWidth(), { horizontalArrangement: gap(6) }, axis, pic));
}
