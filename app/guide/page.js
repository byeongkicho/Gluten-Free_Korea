import AffiliateBox from "@/app/components/AffiliateBox";
import {
  COUPANG_DISCLOSURE,
  COUPANG_FOOTNOTE,
  COUPANG_PRODUCTS,
} from "@/app/lib/affiliate";

const guideTitle = "Gluten-Free Safety Guide for Korea";
const guideDescription = "Learn essential gluten-free survival tips for Korea: hidden gluten in Korean food, key Korean phrases, and how to read a Korean ingredient label.";

export const metadata = {
  title: guideTitle,
  description: guideDescription,
  keywords: [
    "gluten free korea guide",
    "korea gluten free guide",
    "gluten free korean food",
    "korean gluten free phrases",
    "글루텐프리 한국 가이드",
    "한국 글루텐프리 가이드",
  ],
  alternates: { canonical: "/guide" },
  openGraph: {
    type: "article",
    url: "/guide",
    title: guideTitle,
    description: guideDescription,
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "Gluten-Free Korea Guide" }],
  },
  twitter: {
    card: "summary_large_image",
    title: guideTitle,
    description: guideDescription,
    images: ["/og-default.png"],
  },
};

import Image from "next/image";
import CopyButton from "@/app/components/CopyButton";

export default function GuidePage() {
  const guideJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guideTitle,
    description: guideDescription,
    inLanguage: ["en", "ko"],
    url: "https://noglutenkorea.com/guide",
    mainEntityOfPage: "https://noglutenkorea.com/guide",
    datePublished: "2026-03-09",
    dateModified: "2026-12-29",
    author: {
      "@type": "Organization",
      name: "No Gluten Korea",
      url: "https://noglutenkorea.com/about",
    },
    publisher: {
      "@type": "Organization",
      name: "No Gluten Korea",
    },
  };

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 sm:py-10 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd) }}
      />
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          <span className="lang-en">Safety Guide</span>
          <span className="lang-ko">안전 가이드</span>
        </h1>

        {/* Table of contents */}
        <nav className="mt-5 rounded-2xl border border-rim bg-surface p-4 sm:p-5" aria-label="Table of contents">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint">
            <span className="lang-en">On this page</span>
            <span className="lang-ko">목차</span>
          </p>
          <ol className="mt-2.5 space-y-1.5 text-sm">
            <li><a href="#checklist" className="text-muted transition-colors hover:text-fg"><span className="lang-en">Safety Checklist</span><span className="lang-ko">안전 체크리스트</span></a></li>
            <li><a href="#hidden-gluten" className="text-muted transition-colors hover:text-fg"><span className="lang-en">Hidden Gluten</span><span className="lang-ko">숨겨진 글루텐</span></a></li>
            <li><a href="#rice-bread" className="text-muted transition-colors hover:text-fg"><span className="lang-en">Rice Bread Warning</span><span className="lang-ko">쌀빵 주의</span></a></li>
            <li><a href="#phrases" className="text-muted transition-colors hover:text-fg"><span className="lang-en">Korean Phrases</span><span className="lang-ko">한국어 표현</span></a></li>
            <li><a href="#shopping" className="text-muted transition-colors hover:text-fg"><span className="lang-en">Shopping Guide</span><span className="lang-ko">쇼핑 가이드</span></a></li>
            <li><a href="#products" className="text-muted transition-colors hover:text-fg"><span className="lang-en">Recommended Products</span><span className="lang-ko">추천 제품</span></a></li>
          </ol>
        </nav>

        <div id="checklist" className="mt-6 scroll-mt-20 rounded-2xl border border-rim bg-surface p-5 sm:p-6">
          <ul className="space-y-3 text-sm leading-relaxed text-muted">
            <li>
              <span className="lang-en">
                Clearly ask whether wheat, barley, or rye is included.
              </span>
              <span className="lang-ko">밀, 보리, 호밀 포함 여부를 직원에게 명확히 확인하세요.</span>
            </li>
            <li>
              <span className="lang-en">
                Ask if fryers, oil, or prep tools are shared.
              </span>
              <span className="lang-ko">튀김기/기름/조리도구를 함께 쓰는지 반드시 물어보세요.</span>
            </li>
            <li>
              <span className="lang-en">
                If uncertain, choose dishes with simple ingredients.
              </span>
              <span className="lang-ko">확신이 없으면 원재료가 단순한 메뉴를 선택하세요.</span>
            </li>
            <li>
              <span className="lang-en">Reconfirm every visit, even at the same place.</span>
              <span className="lang-ko">같은 매장이라도 방문할 때마다 다시 확인하세요.</span>
            </li>
          </ul>
        </div>
        <section id="hidden-gluten" className="mt-5 scroll-mt-20 rounded-2xl border border-rim bg-surface p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-fg">
            <span className="lang-en">Hidden Gluten in Korean Food</span>
            <span className="lang-ko">한국 음식 속 숨겨진 글루텐</span>
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
            <li>
              <span className="lang-en">Soy sauce and gochujang often contain wheat; doenjang sometimes does</span>
              <span className="lang-ko">간장·고추장은 밀이 든 경우가 많고, 된장도 일부 들어 있음</span>
            </li>
            <li>
              <span className="lang-en">Fried foods — shared fryer oil is common</span>
              <span className="lang-ko">튀김류 — 같은 기름을 공유하는 경우가 많음</span>
            </li>
            <li>
              <span className="lang-en">Tteok (rice cakes) — usually rice-based, but confirm</span>
              <span className="lang-ko">떡 — 보통 쌀로 만들지만 반드시 확인</span>
            </li>
            <li>
              <span className="lang-en">Ramyeon broth — typically contains wheat</span>
              <span className="lang-ko">라면 육수 — 대부분 밀 함유</span>
            </li>
            <li>
              <span className="lang-en">Mandu — dumpling wrappers contain wheat flour</span>
              <span className="lang-ko">만두 — 만두피에 밀가루 함유</span>
            </li>
          </ul>
        </section>
        <section id="rice-bread" className="mt-5 scroll-mt-20 rounded-2xl border border-amber-rim bg-amber-bg p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-amber-fg">
            <span className="lang-en">⚠️ Rice Bread ≠ Gluten-Free</span>
            <span className="lang-ko">⚠️ 쌀빵 = 글루텐프리가 아닙니다</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-amber-fg">
            <span className="lang-en">
              In Korea, products sold as &apos;rice bread&apos; (쌀빵) are not always gluten-free.
              Some use a mix of rice flour and wheat flour (e.g. 90% rice, 10% wheat).
              Rice flour sold for baking can also have gluten mixed in, so &quot;no wheat flour&quot; is not the whole answer.
              Before you buy, check the label, or ask staff both questions: is there wheat flour in it, and does the rice flour have gluten in it?
            </span>
            <span className="lang-ko">
              한국에서 &apos;쌀빵&apos;으로 판매되는 제품이 항상 글루텐프리인 것은 아닙니다.
              쌀가루와 밀가루를 혼합해 만드는 경우가 있습니다 (예: 쌀가루 90% + 밀가루 10%).
              제빵용 쌀가루에는 글루텐을 섞은 제품(강력·중력 쌀가루)도 있어서, 밀가루가 없다는 말만으로는 알 수 없습니다.
              구매 전 라벨을 확인하거나, 직원에게 밀가루가 들어가는지와 글루텐이 들어간 쌀가루를 쓰는지를 함께 물어보세요.
            </span>
          </p>
        </section>
        <section id="phrases" className="mt-5 scroll-mt-20 rounded-2xl border border-rim bg-surface p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-fg">
            <span className="lang-en">Useful Korean Phrases</span>
            <span className="lang-ko">유용한 한국어 표현</span>
          </h2>
          <ul className="mt-4 space-y-4">
            <li className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-fg">밀가루 들어가나요?</p>
                <p className="text-xs text-muted">Does this contain wheat flour?</p>
              </div>
              <CopyButton text="밀가루 들어가나요?" ariaLabel="Copy phrase" className="mt-0.5" />
            </li>
            <li className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-fg">글루텐프리 메뉴 있나요?</p>
                <p className="text-xs text-muted">Do you have a gluten-free menu?</p>
              </div>
              <CopyButton text="글루텐프리 메뉴 있나요?" ariaLabel="Copy phrase" className="mt-0.5" />
            </li>
            <li className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-fg">밀, 보리, 호밀 없이 만들 수 있나요?</p>
                <p className="text-xs text-muted">Can you make it without wheat, barley, or rye?</p>
              </div>
              <CopyButton text="밀, 보리, 호밀 없이 만들 수 있나요?" ariaLabel="Copy phrase" className="mt-0.5" />
            </li>
            <li className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-fg">조리도구를 따로 써주실 수 있나요?</p>
                <p className="text-xs text-muted">Can you use separate utensils?</p>
              </div>
              <CopyButton text="조리도구를 따로 써주실 수 있나요?" ariaLabel="Copy phrase" className="mt-0.5" />
            </li>
          </ul>
        </section>
        <section id="shopping" className="mt-5 scroll-mt-20 rounded-2xl border border-rim bg-surface p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-fg">
            <span className="lang-en">Shopping Guide: Reading Korean Labels</span>
            <span className="lang-ko">쇼핑 가이드: 한국 식품 라벨 읽기</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            <span className="lang-en">
              Korean food labels list allergens at the end of the ingredients. Look for the allergen box — it says which of the major allergens are included.
            </span>
            <span className="lang-ko">
              한국 식품 라벨은 성분표 하단에 알레르기 유발물질을 표기합니다. 주요 알레르겐 포함 여부를 확인하세요.
            </span>
          </p>

          {/* Key words to find */}
          <div className="mt-4 rounded-xl border border-amber-rim bg-amber-bg p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-fg">
              <span className="lang-en">Look for these words on the label</span>
              <span className="lang-ko">라벨에서 이 단어를 찾으세요</span>
            </p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-bold text-amber-fg">밀 포함</p>
                  <p className="text-xs text-amber-fg/80">Contains wheat — AVOID</p>
                </div>
                <CopyButton text="밀 포함" ariaLabel="Copy" className="mt-0.5" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-bold text-amber-fg">밀</p>
                  <p className="text-xs text-amber-fg/80">Wheat</p>
                </div>
                <CopyButton text="밀" ariaLabel="Copy" className="mt-0.5" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-bold text-amber-fg">보리</p>
                  <p className="text-xs text-amber-fg/80">Barley</p>
                </div>
                <CopyButton text="보리" ariaLabel="Copy" className="mt-0.5" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-bold text-amber-fg">호밀</p>
                  <p className="text-xs text-amber-fg/80">Rye</p>
                </div>
                <CopyButton text="호밀" ariaLabel="Copy" className="mt-0.5" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-bold text-amber-fg">밀가루</p>
                  <p className="text-xs text-amber-fg/80">Wheat flour</p>
                </div>
                <CopyButton text="밀가루" ariaLabel="Copy" className="mt-0.5" />
              </div>
            </div>
          </div>

          {/* Label illustration */}
          <div className="mt-4 overflow-hidden rounded-xl border border-rim">
            <Image
              src="/images/guide/label-guide.png"
              alt="How to read a Korean food label: the allergen line must name wheat (밀) but not barley or rye, so read the whole ingredient list too"
              width={800}
              height={520}
              className="w-full"
            />
          </div>

          {/* How to read the label */}
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-faint">
              <span className="lang-en">How to check a product</span>
              <span className="lang-ko">제품 확인 방법</span>
            </p>
            <ol className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted">
              <li>
                <span className="lang-en">1. Flip the product — find the ingredients panel on the back or bottom</span>
                <span className="lang-ko">1. 제품을 뒤집어서 뒷면 또는 하단의 성분표를 찾으세요</span>
              </li>
              <li>
                <span className="lang-en">2. Look for the allergen line — usually at the end, starting with <strong className="text-fg">알레르기 유발물질</strong> or just listing allergens in a box</span>
                <span className="lang-ko">2. 성분표 마지막에 <strong className="text-fg">알레르기 유발물질</strong> 항목을 찾으세요</span>
              </li>
              <li>
                <span className="lang-en">3. If the allergen line says <strong className="text-fg">밀</strong> (wheat), stop there. If it does not, read the whole ingredient list for <strong className="text-fg">소맥</strong> (wheat), <strong className="text-fg">보리</strong> (barley), <strong className="text-fg">엿기름·맥아</strong> (malt) and <strong className="text-fg">호밀</strong> (rye) — barley and rye do not have to be on the allergen line</span>
                <span className="lang-ko">3. 알레르기 표시에 <strong className="text-fg">밀</strong>이 있으면 글루텐이 든 제품입니다. 없으면 원재료명 전체에서 <strong className="text-fg">소맥·보리·엿기름·맥아·호밀</strong>을 찾으세요. 보리와 호밀은 알레르기 표시 의무가 없습니다</span>
              </li>
              <li>
                <span className="lang-en">4. Watch out for <strong className="text-fg">이 제품은 밀을 사용한 제품과 같은 시설에서 제조</strong> — means cross-contamination risk</span>
                <span className="lang-ko">4. <strong className="text-fg">이 제품은 밀을 사용한 제품과 같은 시설에서 제조</strong> — 교차오염 위험을 의미합니다</span>
              </li>
            </ol>
          </div>

          {/* Shopping illustration */}
          <div className="mt-5 overflow-hidden rounded-xl border border-rim">
            <Image
              src="/images/guide/shopping-guide.png"
              alt="Convenience store guide: items that often show no wheat, barley or rye on the label, and items that usually contain wheat"
              width={800}
              height={480}
              className="w-full"
            />
          </div>

          {/* Convenience store safe picks */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-faint">
              <span className="lang-en">Convenience store — usually made without wheat (still read the label)</span>
              <span className="lang-ko">편의점 — 보통 밀이 들어가지 않는 것(라벨은 확인)</span>
            </p>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted">
              <li>
                <span className="lang-en"><strong className="text-fg">Plain rice (삼각김밥 with just rice + seaweed)</strong> — but check filling ingredients, many contain soy sauce</span>
                <span className="lang-ko"><strong className="text-fg">삼각김밥 (밥 + 김)</strong> — 단, 속재료에 간장이 들어가는 경우가 많으니 성분 확인</span>
              </li>
              <li>
                <span className="lang-en"><strong className="text-fg">Eggs, bananas, nuts, plain yogurt</strong> — check for flavouring and add-ins</span>
                <span className="lang-ko"><strong className="text-fg">삶은 계란, 바나나, 견과류, 플레인 요거트</strong> — 맛을 내거나 다른 재료를 섞은 제품은 원재료명 확인</span>
              </li>
              <li>
                <span className="lang-en"><strong className="text-fg">Rice cakes (떡)</strong> — usually rice-based, but always check the label</span>
                <span className="lang-ko"><strong className="text-fg">떡</strong> — 보통 쌀로 만들지만 라벨 확인 필수</span>
              </li>
              <li>
                <span className="lang-en"><strong className="text-fg">Corn chips (옥수수칩)</strong> — check label, some are GF</span>
                <span className="lang-ko"><strong className="text-fg">옥수수칩</strong> — 라벨 확인, 일부 글루텐프리</span>
              </li>
            </ul>
          </div>

          {/* Things to avoid */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-faint">
              <span className="lang-en">Common traps — avoid unless label-checked</span>
              <span className="lang-ko">자주 걸리는 함정 — 라벨 확인 전 피하세요</span>
            </p>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted">
              <li>
                <span className="lang-en"><strong className="text-fg">Cup noodles, ramyeon</strong> — almost always contain wheat</span>
                <span className="lang-ko"><strong className="text-fg">컵라면, 라면</strong> — 거의 대부분 밀 함유</span>
              </li>
              <li>
                <span className="lang-en"><strong className="text-fg">Bread, sandwiches, pastries</strong> — wheat-based</span>
                <span className="lang-ko"><strong className="text-fg">빵, 샌드위치, 페이스트리</strong> — 밀가루 기반</span>
              </li>
              <li>
                <span className="lang-en"><strong className="text-fg">Soy sauce based meals (도시락)</strong> — most lunchboxes use regular soy sauce</span>
                <span className="lang-ko"><strong className="text-fg">간장 양념 도시락</strong> — 대부분 일반 간장(밀 함유) 사용</span>
              </li>
              <li>
                <span className="lang-en"><strong className="text-fg">Flavored snacks</strong> — many contain wheat starch or soy sauce powder</span>
                <span className="lang-ko"><strong className="text-fg">맛 첨가 과자</strong> — 밀전분이나 간장분말 함유가 많음</span>
              </li>
            </ul>
          </div>
        </section>

        <AffiliateBox
          id="products"
          heading={{ en: "🛒 Recommended Products (Ad)", ko: "🛒 추천 제품 (광고)" }}
          disclosure={COUPANG_DISCLOSURE}
          footnote={COUPANG_FOOTNOTE}
          items={COUPANG_PRODUCTS}
          placement="guide"
        />

        <section className="mt-5 rounded-2xl border border-amber-rim bg-amber-bg p-5">
          <p className="text-sm text-amber-fg">
            <span className="lang-en">
              This guide is for general reference only. Menus and preparation methods
              change — always verify with restaurant staff on the day of your visit.
            </span>
            <span className="lang-ko">
              이 가이드는 일반적인 참고용입니다. 메뉴와 조리 방식은 달라질 수
              있으므로 방문 당일 반드시 직원에게 직접 확인하세요.
            </span>
          </p>
        </section>
      </div>
    </main>
  );
}
