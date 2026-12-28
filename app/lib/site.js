// 브랜드 표기 단일 지점 — 접미사를 바꿀 땐 이 한 줄만 수정한다.
// (2026-08-13 사용자 결정: 도메인 noglutenkorea.com과 일치하는 "No Gluten Korea"로 통일)
export const SITE_NAME = "No Gluten Korea";

// Next 는 openGraph 를 통째로 덮어쓴다 — 페이지가 안 정하면 layout 의 홈 값(url "/")이,
// 일부만 정하면 이미지 없는 카드가 나간다. 정적 페이지는 이 한 함수로 다 채운다.
export function pageOpenGraph({ path, title, description }) {
  return {
    type: "website",
    url: path,
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
  };
}
