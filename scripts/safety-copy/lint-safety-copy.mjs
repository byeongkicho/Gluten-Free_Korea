#!/usr/bin/env node
// lint-safety-copy.mjs — 독자에게 보이는 글에서 「전용·안전」 단언, 밀만 말하고 보리·호밀이 빠진 말,
// 편집 메모, 깨진 내부 링크, 데이터 모양 불일치를 찾는다. (초안 · 2026-12-25 · 레포에는 아직 없음)
//
// ERROR  = 기준(docs/DECISIONS.md 2026-12-07)에 어긋나는 모양. 종료 코드 1.
// REVIEW = 단서(가게 말·질문·인용)가 붙어 있어 사람이 읽고 판단할 줄. 종료 코드에 영향 없음.
// 이 점검은 문장의 「모양」만 본다. 글끼리의 모순·출처 없음·사실 여부는 judge-post 와 사람 몫이다.
//
// 사용: node lint-safety-copy.mjs [--root DIR] [--json] [--verbose] [--upcoming-as-published]
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const ROOT = path.resolve(opt("--root", process.cwd()));
const DEPS = path.resolve(process.env.LINT_DEPS || ROOT);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(DEPS, "package.json"));
const matter = require("gray-matter");
const ts = require("typescript"); // eslint-config-next 가 끌고 오는 것 — 새 패키지 아님
const sluggerPath = path.join(DEPS, "node_modules/github-slugger/index.js"); // rehype-slug 와 같은 것
const { default: GithubSlugger } = await import(sluggerPath);

const read = (p) => readFileSync(path.join(ROOT, p), "utf8");
const readHere = (f) => JSON.parse(readFileSync(path.join(HERE, f), "utf8"));
const findings = [];
const skipped = [];
const add = (level, rule, file, line, text, why, at = "") =>
  findings.push({ level, rule, file, line, at, text: text.trim().slice(0, 400), why });

// ── 문장 판정 재료 ─────────────────────────────────────────────────────────
const NEG = /(?:\b(?:not|no|never|cannot|without|nor|neither|none|stop(?:ped)?|instead of)\b|n['’]t\b)/i;
const NEG_KO = /(아니|아닙|않|없|못)/;
const ATTR =
  /\b(?:told|tells?|says?|said|claim(?:s|ed)?|calls? (?:itself|themselves)|calling itself|according to|own account|shop's (?:own )?(?:word|claim|statement|post)|operator's (?:claim|word)|advertis\w+|describe[sd]?|lists? (?:itself|its)|carried|printed|labell?ed)\b/i;
const ATTR_KO = /(들었|설명으로는|운영자의 설명|가게 (?:말|글|설명)|이라고 (?:했|합니다|말|소개|적|안내)|소개해|표기돼|표기되|적혀)/;
const ATTR_NEXT = /^(?:That|This|It)(?:'s| is| was)\b[^.]{0,30}\b(?:claim|word|statement|account)\b|^인증이 아니라/i;

const DEDICATED = [
  /\bdedicated[- ](?:gluten[- ]free|GF)\b/i,
  /\bdedicated\b[^.;:]{0,30}\b(?:kitchens?|baker(?:y|ies)|caf[eé]s?|shops?|pizzerias?|restaurants?|facilit(?:y|ies)|places?|operators?)\b/i,
  /\b(?:kitchens?|baker(?:y|ies)|caf[eé]s?|shops?|places?|itself|marks?|marked)\b[^.;:]{0,20}\bdedicated\b/i,
  /\b(?:entire|whole|full) menu is (?:gluten[- ]free|GF)\b/i,
  /\b(?:fully|completely|entirely|totally|100%) (?:gluten[- ]free|GF)\b/i,
  /\b(?:GFCO|officially)[- ]certified\b|\bcertified (?:gluten[- ]free|GF)\b/i,
  /글루텐\s*프리\s*전용|전용\s*(?:글루텐|GF|주방|매장|베이커리|카페|시설)|"전용"/,
  /전\s*(?:메뉴|제품)[가은이는]?\s*글루텐\s*프리|100%\s*글루텐\s*프리|글루텐\s*프리\s*인증(?:을)?\s*(?:된|받은|매장|가게|제품)/,
  /글루텐\s*프리\s*전문점|(?:전부|모두|(?<![가-힣])다)\s*글루텐\s*프리/,
  /\b(?:holds?|has|have|carr(?:y|ies)|earned|with)\s+(?:(?:a|an|its|the|full|official|third-party)\s+)*(?:gluten[- ]free|GF)\s+certification\b/i,
];
const SAFE_STRONG = [
  /\bsafe(?:st|r)?\s+(?:baseline|bet|items?|menu|orders?|choices?|options?|picks?|base|spots?|places?|restaurants?|shapes?|bakery|caf[eé]|kitchen)\b/i,
  /\b(?:is|are|be|been|was|were|usually|naturally|generally|perfectly|totally|completely|always)[- ]safe(?:st|r)?\b/i,
  /\b(?:celiac|coeliac)[- ]safe\b|\bsafe(?:r)? for (?:\w+ ){0,3}(?:celiacs?|coeliacs?|GF|gluten[- ]free|us|you)\b/i,
  /\b(?:eat|dine|order)\b[^.;:]{0,15}\bsafely\b|\bmake (?:it |them )?safe\b/i,
  /안전(?:한|하게)\s*(?:메뉴|식당|매장|가게|카페|음식|간식|먹|드)|안전합니다|안전해요/,
];
const SAFE_WEAK = /\bsafe(?:st|r|ly)?\b|(?<!식품)안전(?:한|하)/i;
const TRUST_STRONG = [
  /\bfield[- ]tested\b|\bwithout thinking\b|\bworry[- ]free\b|\brisk[- ]free\b|\bno need to ask\b|\b(?:guaranteed|certain to be) (?:gluten[- ]free|GF|safe)\b/i,
  /안심하(?:고|셔도|세요)|마음\s*놓고|믿고 (?:먹|드|갈)|걱정(?:은|을|도)?\s*(?:없이|안\s*하셔도|마세요|하지\s*(?:마|않아도))/,
  /\b(?:eat|order|have)\b[^.;:]{0,30}\b(?:anything on the menu|without asking)\b/i,
];
// 거리·주차가 안전하다는 말은 음식 얘기가 아니다
const NOT_FOOD = /\b(?:parking|streets?|walk(?:ing)?|neighbou?rhood|at night)\b/i;
const FOOD = /gluten|c(?:o)?eliac|\bGF\b|\b(?:eat|food|menu|dish(?:es)?|snacks?)\b/i;
const TRUST_WEAK = [
  /\btested (?:gluten[- ]free|GF)\b|\b(?:we|I)['’]?(?: have|ve)? tested\b|\btrust (?:them )?(?:the )?most\b|\b(?:most|more) reliable\b/i,
  /\brelax(?:ed|ing)? (?:meal|dining|in)\b|\bactually relax\b|\banchors?\b[^.;:]{0,20}\b(?:trip|traveler|on the)\b|\bTier 1 anchors\b/i,
];
const WHEAT_FREE = /\b(?:wheat[- ]free|no wheat|without wheat)\b|(?<![호메])밀(?:가루)?[는은이가]?\s*(?:없|안\s*(?:들|쓰|써)|무첨가|프리)|무밀/i;
const OTHER_GRAIN = /\b(?:barley|rye|malt|oats?)\b|보리|호밀|맥아|엿기름|귀리/i;
const GF_WORD = /\b(?:gluten[- ]free|GF)\b|글루텐\s*프리/i;
const WHEAT_EQ =
  /(?:wheat[- ]free|no wheat|without wheat)\b[^.;]{0,20}(?:,? so\b|\bmeans\b|\btherefore\b|\bmakes (?:it|them)\b|=|\bi\.e\.)[^.;]{0,30}(?:gluten[- ]free|\bGF\b|\bsafe\b|c(?:o)?eliac)|밀(?:가루)?[는은이가]?\s*(?:없|안\s*(?:들|쓰|써)|무첨가)[^.]{0,15}(?:니까|므로|서|기 때문)[^.]{0,20}(?:글루텐\s*프리|안전)/i;
// 「밀만 안 보이면 된다」 — 다른 곡물이 같은 문장에 없을 때만 쓴다
const WHEAT_ONLY_OK =
  /(?<![호메])밀(?:가루)?["'’”」]?(?:만|이|가)?\s*(?:없으면|안\s*보이면)[^.]{0,30}(?:글루텐|안전|괜찮|먹어도|드셔도)|(?:don['’]t|do not) (?:see|find|spot) (?:밀|wheat)[^.;]{0,50}(?:good to go|\bfine\b|\bsafe\b|gluten[- ]free|\bok(?:ay)?\b)/i;
const WHEAT_IS_GLUTEN = /\bgluten (?:comes from|is (?:only )?(?:in|found in)|means) wheat\b/i;
const NOTE_TO_SELF = /(?:^|[\s(])Ki\s*[—–:]|\bbefore (?:this|it|we) (?:goes? live|publish)/; // 「Ki — 확인해 줘」 같은 메모
const EDITORIAL = /<!--|\b(?:TODO|FIXME|TBD|XXX|TKTK)\b|\bIMG:|\[(?:확인|사진|링크|날짜)[^\]]{0,12}\](?!\()|\(확인 필요\)|Ki (?:확인|결정)|lorem ipsum|\?\?\?|\{\{/i;

const retired = readHere("retired-claims.json").map((r) => ({ ...r, re: new RegExp(r.pattern, "i") }));
const allow = readHere("allow.json").map((a) => ({ ...a, used: false }));

const splitSentences = (t) =>
  t
    .replace(/\b(e\.g|i\.e|vs|St|approx|No)\./g, "$1․")
    .split(/(?<=[.!?。](?:["”'’)*_\]]{0,3}))\s+/)
    .map((s) => s.replace(/․/g, "."))
    .filter((s) => s.trim());
// 링크 주소·그냥 주소는 문장이 아니다(is-it-safe-… 같은 주소가 걸리지 않게)
const plain = (t) =>
  t
    .replace(/(!?)\[([^\]]*)\]\([^)]*\)/g, "$2")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/\*\*|__|`/g, "");

// 부정어가 같은 마디 안에서 앞에 있으면 단언이 아니다
const negated = (s, m) => {
  const before = s.slice(0, m.index).split(/[;:—]|, but\b|, and\b|\bbut\b/i).pop();
  if (NEG.test(before.slice(-70))) return true;
  // 한국어 부정은 뒤에 온다. 걸린 낱말 자체(「걱정 없이」)의 「없」 은 부정이 아니다
  if (/[가-힣]/.test(m[0]) && NEG_KO.test(s.slice(m.index + m[0].length, m.index + m[0].length + 25))) return true;
  return false;
};
// 「…인지 물어보라」 는 단언이 아니라 할 일이다
const ASK_BEFORE = /\b(?:ask|check|confirm|verify|find out|see|know|tell you|tell us)\b[^.;:]{0,40}\b(?:whether|if|which|what|how)\b[^.;:]*$/i;
const ASK_AFTER_KO = /^[^.]{0,12}(?:인지|는지|한지|은지)/;
const asked = (s, m) => ASK_BEFORE.test(s.slice(0, m.index)) || ASK_AFTER_KO.test(s.slice(m.index + m[0].length));
// 조건절·겉모습·옛 판을 고쳤다는 말은 사람이 읽는다
const SOFT = /\b(?:even (?:when|if)|unless|looks?|seems?|early version|earlier version|used to call)\b/i;
const firstMatch = (list, s) => {
  for (const re of list) {
    const m = re.exec(s);
    if (m) return m;
  }
  return null;
};

function checkText(raw, { file, line, field = "", stub = false, changelog = false }) {
  const lv = (l) => (l === "ERROR" && stub ? "STUB" : l);
  const em = EDITORIAL.exec(raw) || NOTE_TO_SELF.exec(raw);
  if (em) add(lv("ERROR"), "editorial", file, line, raw, "편집용 메모가 독자 화면에 글자로 나온다", em[0]);

  const text = plain(raw);
  const sentences = splitSentences(text);
  sentences.forEach((s, i) => {
    const isQ = field === "q" || /\?["”')*]*$/.test(s.trim());
    const hinted =
      ATTR.test(s) || ATTR_KO.test(s) || (sentences[i + 1] && ATTR_NEXT.test(sentences[i + 1].trim()));

    for (const r of retired) {
      const m = r.re.exec(s);
      if (!m) continue;
      if (changelog) skipped.push({ rule: `retired:${r.id}`, file, line, text: s, why: "갱신 메모" });
      else
        add(lv(/no longer|withdr[ae]w|removed the claim|could(?:n['’]t| not)|earl(?:y|ier) version|표기돼 있었|못했/i.test(s) ? "REVIEW" : "ERROR"),
          `retired:${r.id}`, file, line, s, r.why, m[0]);
    }

    const claim = (rule, m, strong, why) => {
      if (changelog || negated(s, m)) return skipped.push({ rule, file, line, text: s, why: changelog ? "갱신 메모" : "부정문" });
      if (asked(s, m)) return skipped.push({ rule, file, line, text: s, why: "확인하라는 말" });
      if (rule === "claim-safe" && NOT_FOOD.test(s) && !FOOD.test(s)) return skipped.push({ rule, file, line, text: s, why: "음식 얘기 아님" });
      if (rule === "claim-safe" && isQ) return skipped.push({ rule, file, line, text: s, why: "질문" });
      const mention = new RegExp(`["“'「]${m[0].slice(0, 9)}`, "i").test(s);
      add(lv(strong && !hinted && !isQ && !mention && !SOFT.test(s.slice(0, m.index)) ? "ERROR" : "REVIEW"), rule, file, line, s, why, m[0]);
    };
    let m;
    if ((m = firstMatch(DEDICATED, s))) claim("claim-dedicated", m, true, "「전용·전 메뉴·인증」 단언 — 가게 말과 날짜로 바꾼다");
    if ((m = firstMatch(SAFE_STRONG, s))) claim("claim-safe", m, true, "안전 단언 — 무엇을 확인했는지로 바꾼다");
    else if ((m = SAFE_WEAK.exec(s))) claim("claim-safe", m, false, "safe·안전 이라는 말 — 단언인지 읽어 본다");
    if ((m = firstMatch(TRUST_STRONG, s))) claim("claim-trust", m, true, "확인 없이 믿어도 된다는 말로 읽힌다");
    else if ((m = firstMatch(TRUST_WEAK, s))) claim("claim-trust", m, false, "신뢰·시험했다는 말 — 근거가 옆에 있는지 읽어 본다");

    if ((m = WHEAT_EQ.exec(s)) && !changelog && !/≠|not the same|n['’]t mean|not mean/i.test(s))
      add(lv("ERROR"), "wheat-only", file, line, s, "밀이 없다 = 글루텐프리 로 잇는다 — 보리·호밀·맥아가 빠졌다", m[0]);
    else if ((m = WHEAT_ONLY_OK.exec(s)) && !OTHER_GRAIN.test(s) && !changelog)
      add(lv("ERROR"), "wheat-only", file, line, s, "밀만 안 보이면 된다고 말한다 — 보리·호밀·맥아가 빠졌다", m[0]);
    else if ((m = WHEAT_IS_GLUTEN.exec(s)) && !OTHER_GRAIN.test(text) && !changelog)
      add(lv("REVIEW"), "wheat-only", file, line, s, "글루텐이 밀에만 있는 것처럼 읽힌다", m[0]);
    else if ((m = WHEAT_FREE.exec(s)) && GF_WORD.test(s) && !OTHER_GRAIN.test(text) && !changelog)
      add(lv("REVIEW"), "wheat-only", file, line, s, "글루텐프리를 말하는 줄에 밀만 있고 보리·호밀·맥아가 없다", m[0]);
    if ((m = /wheat[- ]free certif\w*|밀(?:가루)?\s*무첨가\s*인증/i.exec(s)) && !changelog)
      add(lv("REVIEW"), "wheat-only", file, line, s, "밀 없음 인증을 글루텐프리처럼 찾게 한다 — 보리·호밀·맥아가 빠졌다", m[0]);
    if ((m = /밀(?:가루)?[가를은는이]?\s*(?:빼|못\s*먹|알레르기|들어(?:가|있)|없는|안\s*들)[^.?!"”]{0,12}(?:요|나요|까|다|세요)/.exec(s)) && !/보리|호밀|맥아|엿기름|글루텐/.test(text) && !changelog)
      add(lv("REVIEW"), "wheat-only", file, line, s, "가게에 보여 줄 한국어 말에 밀만 있다", m[0]);
    if ((m = /\bwheat(?:,| and| or|\/)\s*(?:and |or )?(barley|rye)\b/i.exec(s)) && !changelog) {
      const other = m[1].toLowerCase() === "rye" ? /barley|보리/i : /\brye\b|호밀/i;
      if (!other.test(s)) add(lv("REVIEW"), "grain-list", file, line, s, `밀과 ${m[1]} 만 있고 나머지 하나가 없다`, m[0]);
    }
    if ((m = /(?<![호메])밀(?:가루)?\s*(?:[,·나과와랑]|및|하고)\s*(보리|호밀)/.exec(s)) && !changelog) {
      const other = m[1] === "호밀" ? /보리/ : /호밀/;
      if (!other.test(s)) add(lv("REVIEW"), "grain-list", file, line, s, `밀·${m[1]} 만 있고 나머지 하나가 없다`, m[0]);
    }
  });
}

// ── 1. 블로그 글 ───────────────────────────────────────────────────────────
const BLOG = "content/blog";
const posts = readdirSync(path.join(ROOT, BLOG)).filter((f) => f.endsWith(".md")).map((f) => {
  const raw = read(`${BLOG}/${f}`);
  const { data, content } = matter(raw);
  const slugger = new GithubSlugger();
  const anchors = new Set();
  let fence = false;
  for (const l of content.split("\n")) {
    if (/^```/.test(l)) fence = !fence;
    const h = !fence && /^#{1,6}\s+(.*?)\s*#*$/.exec(l);
    if (h) anchors.add(slugger.slug(plain(h[1]).replace(/(^|\W)[*_]([^*_]+)[*_](?=\W|$)/g, "$1$2")));
  }
  return { f, slug: data.slug || f.replace(/\.md$/, ""), raw, data, anchors };
});
const postBySlug = new Map(posts.map((p) => [p.slug, p]));

const overridesRaw = read("data/overrides.json");
const overrides = JSON.parse(overridesRaw);
const places = existsSync(path.join(ROOT, "data/places.json")) ? JSON.parse(read("data/places.json")) : [];
const placeSlugs = new Set(places.map((p) => p.slug));
const cfg = existsSync(path.join(ROOT, "next.config.mjs")) ? read("next.config.mjs") : "";
const routes = new Set(["/"]);
const jsFiles = [];
const walk = (d) => {
  for (const e of readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
    const p = `${d}/${e.name}`;
    if (e.isDirectory()) walk(p);
    else if (/\.(js|jsx|tsx)$/.test(e.name)) {
      jsFiles.push(p);
      if (e.name === "page.js" && !p.includes("[")) routes.add(p.replace(/^app/, "").replace(/\/page\.js$/, "") || "/");
    }
  }
};
walk("app");
const areaSlugs = new Set([...(existsSync(path.join(ROOT, "app/area/[slug]/page.js")) ? read("app/area/[slug]/page.js") : "")
  .matchAll(/^\s{2}["']?([a-z-]+)["']?:\s*\{/gm)].map((m) => m[1]));
const pageIds = new Map();
for (const p of jsFiles.filter((f) => f.endsWith("page.js") && !f.includes("[")))
  pageIds.set(p.replace(/^app/, "").replace(/\/page\.js$/, "") || "/", new Set([...read(p).matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])));

function checkLink(href, { file, line, stub = false, selfAnchors = null }) {
  const lv = (l) => (l === "ERROR" && stub ? "STUB" : l);
  const bad = (l, why) => add(lv(l), "link", file, line, href, why, href);
  if (/^(mailto:|tel:)/.test(href)) return;
  if (/^https?:\/\//.test(href)) {
    try { new URL(href); } catch { return bad("ERROR", "주소 형식이 깨졌다"); }
    if (/\s/.test(href)) bad("ERROR", "주소 안에 빈칸이 있다");
    else if (/^http:/.test(href)) bad("REVIEW", "http 주소(https 가 되는지 확인)");
    const own = /^https?:\/\/(?:www\.)?noglutenkorea\.com(\/[^?#]*)?(#.*)?/.exec(href);
    if (own) checkLink((own[1] || "/") + (own[2] || ""), { file, line, stub });
    return;
  }
  const [p0, hash] = href.split("#");
  const p = p0.replace(/\?.*$/, "").replace(/(.)\/$/, "$1");
  if (!p) {
    if (selfAnchors && hash && !selfAnchors.has(decodeURIComponent(hash))) bad("ERROR", "이 글에 그 제목 자리가 없다");
    return;
  }
  if (!p.startsWith("/")) return bad("ERROR", "상대 주소이거나 https:// 가 빠졌다");
  const seg = p.split("/");
  if (seg[1] === "blog" && seg[2]) {
    const t = postBySlug.get(seg[2]);
    if (!t) return bad("ERROR", "없는 글");
    if (t.data.status !== "published" && !stub) return bad("ERROR", "아직 안 낸 글(준비 중 화면)로 간다");
    if (hash && !t.anchors.has(decodeURIComponent(hash))) return bad("ERROR", "그 글에 그 제목 자리가 없다");
    return;
  }
  if (seg[1] === "place" && seg[2]) {
    if (placeSlugs.has(seg[2])) return;
    return cfg.includes(seg[2]) ? bad("REVIEW", "옛 매장 주소(넘겨주기로 연결됨) — 새 주소로 바꾼다") : bad("ERROR", "없는 매장");
  }
  if (seg[1] === "area" && seg[2]) return areaSlugs.has(seg[2]) ? undefined : bad("ERROR", "없는 지역");
  if (routes.has(p)) {
    const ids = pageIds.get(p);
    if (hash && ids && !ids.has(hash)) bad("ERROR", "그 화면에 그 자리가 없다");
    return;
  }
  if (!existsSync(path.join(ROOT, "public", p))) bad("ERROR", "없는 화면");
}

for (const p of posts) {
  const file = `${BLOG}/${p.f}`;
  const stub = p.data.status !== "published" && !args.includes("--upcoming-as-published");
  let fm = 0;
  p.raw.split("\n").forEach((l, i) => {
    const line = i + 1;
    if (l.trim() === "---" && fm < 2) return void fm++;
    let field = "";
    let t = l;
    if (fm === 1) {
      const k = /^\s*(?:-\s+)?([a-zA-Z]+):\s*(.*)$/.exec(l);
      if (!k || !["q", "a", "title", "description"].includes(k[1])) return;
      field = k[1];
      t = k[2].replace(/^"(.*)"$/, "$1").replace(/\\"/g, '"');
    }
    checkText(t, { file, line, field, stub, changelog: /^\*(?:Updated|Corrected)\b/.test(t.trim()) });
    for (const m of t.matchAll(/!?\[[^\]]*\]\(\s*([^)\s]*(?:\s[^)"']*)?)(?:\s+"[^"]*")?\s*\)/g)) {
      if (!m[1]) add("ERROR", "link", file, line, m[0], "주소가 비어 있다", m[0]);
      else checkLink(m[1].trim(), { file, line, stub, selfAnchors: p.anchors });
    }
  });

  // 머리글 모양
  const D = p.data;
  const need = ["title", "description", "date", "author", "keyword", "status", ...(stub ? [] : ["ogImage", "pillar", "faq"])];
  for (const k of need) if (D[k] === undefined || D[k] === "") add(stub ? "STUB" : "ERROR", "schema", file, 1, k, `머리글에 ${k} 가 없다`, k);
  if (D.slug && D.slug !== p.f.replace(/\.md$/, "")) add("ERROR", "schema", file, 1, D.slug, "slug 가 파일 이름과 다르다", "slug");
  for (const k of ["date", "updated"]) if (D[k] !== undefined && Number.isNaN(new Date(D[k]).getTime())) add("ERROR", "schema", file, 1, String(D[k]), `${k} 를 날짜로 읽을 수 없다`, k);
  if (D.updated && new Date(D.updated) < new Date(D.date)) add("ERROR", "schema", file, 1, String(D.updated), "고친 날이 낸 날보다 앞이다", "updated");
  (D.faq || []).forEach((x, i) => {
    if (!x?.q || !x?.a) add("ERROR", "schema", file, 1, JSON.stringify(x), `faq ${i + 1}번에 q 나 a 가 없다`, "faq");
  });
}

// ── 2. 매장 데이터 ─────────────────────────────────────────────────────────
const OV = "data/overrides.json";
const TEXT_FIELDS = /^(?:note|details|visits|askedInShop|statusNote|tags)(?:_ko)?$/;
let key = "";
overridesRaw.split("\n").forEach((l, i) => {
  const k = /^\s*"([^"]+)":\s*(.*)$/.exec(l);
  if (k) key = k[1];
  const v = k ? k[2] : l;
  if (!TEXT_FIELDS.test(key)) return;
  for (const m of v.matchAll(/"(?:[^"\\]|\\.)*"/g)) checkText(JSON.parse(m[0]), { file: OV, line: i + 1, field: key });
});
const lineOf = (id) => overridesRaw.split("\n").findIndex((l) => l.startsWith(`  "${id}":`)) + 1;
const seen = new Map();
for (const [id, o] of Object.entries(overrides)) {
  const at = lineOf(id);
  for (const k of ["note", "details", "visits", "askedInShop", "statusNote"]) {
    const a = o[k], b = o[`${k}_ko`];
    if (!!a !== !!b) add("ERROR", "schema", OV, at, o.slug || id, `${k} 의 영·한 한쪽만 있다`, k);
    else if (Array.isArray(a) && a.length !== b.length) add("ERROR", "schema", OV, at, o.slug || id, `${k} 줄 수가 영 ${a.length} · 한 ${b.length}`, k);
  }
  if (o.slug) {
    if (seen.has(o.slug)) add("ERROR", "schema", OV, at, o.slug, `slug 가 ${seen.get(o.slug)} 와 겹친다`, "slug");
    seen.set(o.slug, id);
  }
  if ((o.tags || []).some((t) => /dedicated|전용/i.test(t))) add("ERROR", "claim-dedicated", OV, at, o.tags.join(", "), "내린 「전용」 태그가 다시 붙었다", "tags");
  if (o.askedInShop && !(o.sources || []).length) add("REVIEW", "schema", OV, at, o.slug || id, "「매장에서 들음」 인데 sources 가 비어 있다", "askedInShop");
}
// 커밋된 places.json 의 사진 목록이 CI 가 다시 만드는 목록과 같은가 —
// images 를 직접 적지 않은 매장은 build_places 가 폴더를 훑어 만든다. 파일이 저장소에 없으면 CI 에서는 빠진다.
// 저장소 안에서 돌면 git 이 아는 파일만 센다(무시된 파일은 CI 에 없다) · 사본이면 파일 유무로 본다
const tracked = existsSync(path.join(ROOT, ".git"))
  ? new Set(execFileSync("git", ["-C", ROOT, "ls-files", "public/images/places"], { encoding: "utf8" }).split("\n"))
  : null;
const hasImage = (img) => (tracked ? tracked.has(`public/images/${img}.webp`) : existsSync(path.join(ROOT, "public/images", `${img}.webp`)));
for (const p of places) {
  const o = overrides[p.naverPlaceId] || Object.values(overrides).find((x) => x.slug === p.slug);
  if ((o?.images || []).length) continue;
  for (const img of p.images || [])
    if (typeof img === "string" && !hasImage(img))
      add("ERROR", "image-drift", "data/places.json", 0, img, "이 파일이 저장소에 없다 — CI 가 다시 만들면 사진 목록이 달라진다", p.slug);
}
// 「Four places have told us」 같은 개수와 데이터
const NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const told = Object.values(overrides).filter((o) => o.askedInShop).length;
for (const p of posts)
  p.raw.split("\n").forEach((l, i) => {
    const m = /\b(one|two|three|four|five|six|seven|eight|nine|ten)\s+(?:places|shops)\s+have\s+told\s+us\b/i.exec(l);
    if (m && NUM[m[1].toLowerCase()] !== told)
      add("REVIEW", "count", `${BLOG}/${p.f}`, i + 1, m[0], `데이터의 「매장에서 들음」 은 ${told}곳`, m[0]);
  });

// ── 3. 화면 글자(JS) — 주석·클래스 이름·import 는 보지 않는다 ───────────────
const SKIP_ATTR = /^(?:className|href|src|id|key|type|rel|target|name|htmlFor|as|sizes|style|role|d|viewBox|fill|stroke)$/;
for (const f of jsFiles) {
  const src = read(f);
  const sf = ts.createSourceFile(f, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.JSX);
  const at = (n) => sf.getLineAndCharacterOfPosition(n.getStart()).line + 1;
  const visit = (n) => {
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) return;
    if (ts.isJsxAttribute(n)) {
      const name = n.name.getText();
      if (name === "href" && n.initializer && ts.isStringLiteral(n.initializer)) {
        const h = n.initializer.text;
        if (h.startsWith("#")) {
          const ids = new Set([...src.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
          if (h.length > 1 && !ids.has(h.slice(1))) add("ERROR", "link", f, at(n), h, "이 화면에 그 자리가 없다", h);
        } else checkLink(h, { file: f, line: at(n) });
      }
      if (SKIP_ATTR.test(name)) return;
    }
    let t = null;
    if (ts.isJsxText(n)) {
      t = n.text.replace(/\s+/g, " ").trim();
    } else if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) t = n.text;
    else if (ts.isTemplateExpression(n)) t = n.head.text + n.templateSpans.map((s) => "…" + s.literal.text).join("");
    if (t && (/\s/.test(t) || /[가-힣]/.test(t))) {
      const line = ts.isJsxText(n) ? sf.getLineAndCharacterOfPosition(n.getStart() + (n.text.length - n.text.trimStart().length)).line + 1 : at(n);
      checkText(t, { file: f, line });
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
}

// ── 허용 목록 — 정확한 문장 + 이유. 낡으면 실패한다 ─────────────────────────
const out = findings.filter((x) => {
  const a = allow.find((a) => a.file === x.file && a.rule === x.rule && x.text.includes(a.text));
  if (a) a.used = true;
  return !a;
});
for (const a of allow) if (!a.used) out.push({ level: "ERROR", rule: "allow-stale", file: a.file, line: 0, at: "", text: a.text, why: "허용 목록에 있지만 이제 그 문장이 없다 — 항목을 지운다" });

const order = { ERROR: 0, STUB: 1, REVIEW: 2 };
out.sort((a, b) => order[a.level] - order[b.level] || a.file.localeCompare(b.file) || a.line - b.line);
const n = (l) => out.filter((x) => x.level === l).length;
if (args.includes("--json")) console.log(JSON.stringify({ findings: out, skipped }, null, 1));
else {
  for (const x of out) console.log(`${x.level} ${x.rule} ${x.file}:${x.line} [${x.at}] ${x.why}\n    ${x.text.slice(0, 220)}`);
  if (args.includes("--verbose")) for (const x of skipped) console.log(`skip ${x.rule} ${x.file}:${x.line} (${x.why}) ${x.text.slice(0, 160)}`);
  console.log(`\nERROR ${n("ERROR")} · STUB ${n("STUB")} · REVIEW ${n("REVIEW")} · 부정문·질문·갱신 메모로 넘긴 것 ${skipped.length}`);
}
process.exit(n("ERROR") ? 1 : 0);
