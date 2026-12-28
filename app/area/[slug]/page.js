import { notFound } from "next/navigation";
import places from "@/data/places.json";
import { listablePlaces } from "@/app/lib/places";
import { pageOpenGraph } from "@/app/lib/site";
import AreaContent from "./AreaContent";

const AREAS = {
  seoul: {
    nameEn: "Seoul",
    nameKo: "서울",
    descEn:
      "Gluten-free restaurants, cafes, and bakeries in Seoul, from Yongsan to Mapo — with dated notes on the places we have checked.",
    descKo:
      "서울의 글루텐프리 레스토랑, 카페, 베이커리. 용산부터 마포까지, 직접 확인한 곳은 무엇을 언제 확인했는지 적었습니다.",
  },
  gyeonggi: {
    nameEn: "Gyeonggi",
    nameKo: "경기",
    descEn:
      "Gluten-free dining options in the Gyeonggi Province area, including Seongnam, Pyeongtaek, and more.",
    descKo:
      "성남, 평택 등 경기도 지역의 글루텐프리 식당과 카페를 소개합니다.",
  },
  cheonan: {
    nameEn: "Cheonan",
    nameKo: "천안",
    descEn:
      "Gluten-free spots in Cheonan, South Chungcheong Province.",
    descKo:
      "충남 천안 지역의 글루텐프리 매장을 소개합니다.",
  },
};

function getAreaPlaces(areaKey) {
  const safePlaces = listablePlaces(places);
  return safePlaces.filter((p) => {
    const loc = (p.location || "").toLowerCase();
    return loc.startsWith(areaKey);
  });
}

export function generateStaticParams() {
  return Object.keys(AREAS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const area = AREAS[slug];
  if (!area) return { title: "Area Not Found" };

  const count = getAreaPlaces(slug).length;
  return {
    title: `Gluten-Free ${area.nameEn} — ${count} Places`,
    description: area.descEn,
    alternates: { canonical: `/area/${slug}` },
    openGraph: pageOpenGraph({
      path: `/area/${slug}`,
      title: `Gluten-Free ${area.nameEn}`,
      description: area.descEn,
    }),
  };
}

export default async function AreaPage({ params }) {
  const { slug } = await params;
  const area = AREAS[slug];
  if (!area) notFound();

  const areaPlaces = getAreaPlaces(slug);

  return <AreaContent area={area} areaPlaces={areaPlaces} />;
}
