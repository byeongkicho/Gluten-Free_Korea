export const TYPE_MAP = {
  Restaurant: "음식점",
  Cafe: "카페",
  Bakery: "베이커리",
};

export const TAG_PRIORITY = [
  "Restaurant",
  "Cafe",
  "Bakery",
  "Pizza",
  "Bread",
  "Dessert",
];

export const TAG_MAP = {
  Restaurant: "음식점",
  Cafe: "카페",
  Bakery: "베이커리",
  Pizza: "피자",
  Bread: "빵",
  Dessert: "디저트",
  Italian: "이탈리안",
  Korean: "한식",
  "Fried Chicken": "치킨",
};

export function sortTags(tags) {
  if (!Array.isArray(tags)) return [];
  const priority = new Map(TAG_PRIORITY.map((tag, index) => [tag, index]));
  return [...tags].sort((a, b) => {
    const ai = priority.has(a) ? priority.get(a) : Number.MAX_SAFE_INTEGER;
    const bi = priority.has(b) ? priority.get(b) : Number.MAX_SAFE_INTEGER;
    if (ai !== bi) return ai - bi;
    return String(a).localeCompare(String(b));
  });
}

// 매장 운영 상태. 상세 페이지는 항상 남기되(외부 링크·기존 유입이 깨지지 않게)
// 목록·추천·지역 페이지에서는 빼서 방문을 유도하지 않는다.
//   closed     — 영업 종료가 확인된 곳
//   unverified — 위치·상호·글루텐프리 취급 여부 중 하나 이상이 미확인인 곳
// 판단 근거는 overrides.json 의 statusNote 에 기록한다.
export function isClosed(place) {
  return place?.status === "closed";
}

export function isUnverified(place) {
  return place?.status === "unverified";
}

export function listablePlaces(list) {
  return Array.isArray(list)
    ? list.filter((place) => !isClosed(place) && !isUnverified(place))
    : [];
}

// 매장 상세 색인. 2026-08-18 부터 전부 noindex 였다(템플릿 반복 = AdSense thin
// content 반려). 매장 고유 내용을 채운 곳만 overrides.json 에 `indexable: true`
// 를 달아 하나씩 되돌린다 — 판단은 매장마다 사람이 한다(임계값 자동화 ✗).
// 닫힘·미확인은 표시가 있어도 색인하지 않는다.
export function isIndexable(place) {
  return place?.indexable === true && !isClosed(place) && !isUnverified(place);
}

// 「매장에서 물었을 때 글루텐프리라고 들었다」 — 운영자가 실제로 가서 물어본 곳만.
// overrides.json 의 `askedInShop`(영문) · `askedInShop_ko` 가 있으면 참이다. 값은 문장 뒤
// 괄호에 들어가는 「날짜가 남은 기록」이다(방문 기간 · 기록한 달 · 현장 촬영한 달) —
// 물어본 날을 모르면 지어내지 않고 기록에 있는 일을 그대로 적는다.
// 안전 보증이 아니라 들은 사실의 기록이다. 예전 "Dedicated GF" 태그·배지를 대체한다
// (docs/DECISIONS.md 2026-12-07).
export function toldGlutenFreeInShop(place) {
  return typeof place?.askedInShop === "string" && place.askedInShop.trim() !== "";
}
