import places from "@/data/places.json";
import { getAllPosts } from "@/app/lib/blog";
import { isIndexable } from "@/app/lib/places";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://noglutenkorea.com";

export default function sitemap() {
  // Only expose published posts — "upcoming" stubs are thin content and are
  // also noindex'd at the page level (see app/blog/[slug]/page.js).
  const posts = getAllPosts().filter((p) => p.status === "published");

  // Build time stands in as a freshness signal for hand-authored static pages
  // rather than a hardcoded date that silently goes stale.
  const buildDate = new Date();

  const staticRoutes = [
    {
      url: `${base}/`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/places`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/guide`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/about`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/blog`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/contact`,
      lastModified: buildDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/terms`,
      lastModified: buildDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/privacy`,
      lastModified: buildDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // 매장 상세는 기본적으로 sitemap 에서 뺀다 — 페이지 레벨에서도 noindex 다
  // (app/place/[slug]/page.js 참조). 고유 내용을 채워 `indexable: true` 를 단
  // 매장만 넣는다(isIndexable — 페이지 robots 와 같은 기준).
  const placeRoutes = (Array.isArray(places) ? places : [])
    .filter((place) => place?.slug && isIndexable(place))
    .map((place) => ({
      url: `${base}/place/${place.slug}`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  const areaRoutes = ["seoul", "gyeonggi", "cheonan"].map((area) => ({
    url: `${base}/area/${area}`,
    lastModified: buildDate,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const blogRoutes = posts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.updated || post.date || buildDate),
    changeFrequency: "monthly",
    priority: post.pillar ? 0.95 : 0.85,
  }));

  return [...staticRoutes, ...areaRoutes, ...blogRoutes, ...placeRoutes];
}
