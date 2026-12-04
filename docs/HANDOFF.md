# HANDOFF.md — 세션 간 컨텍스트 전달 문서

> 운영(콘텐츠·성장·인스타) SSOT는 `NoGlutenKorea/operations/` — 특히 `현황.md`(Now 대시보드).
> 이 문서는 세션 시작 시 "지금 어디까지 됐고 다음이 뭔지"만 빠르게 전달한다.
> 재개 전략 전체: `~/.claude/plans/noble-discovering-aho.md` (2026-07-24 승인).

## ▶ 방향 재설정 (2026-12-04 · Ki 「방치하고 있었다 → 방향 다시」 · /grill-me 2라운드)

- **12-04 실측 기준선(GA4 9-05~12-03):** 세션 6.2/일 · PV 10.1/일 · **검색 유입 2.7세션/일** · AI 어시스턴트 52세션(9.4%, chatgpt.com 51) · 쿠팡 클릭 90일 4건(GA4 맞춤 측정기준 0개라 `link_type` 미집계 — `linkDomain` 으로 셈) · IG 팔로워 121 · 30일 도달 25 · 가용성 100%(8-12~) · 발행 7 + 스텁 3 · 마지막 새 글 9-08. Search Console 조회 수단 없음(색인 수 미측정).
- 🔴 **AdSense = 8-27 재반려**(「You need to fix some issues」 · 8-18 재심사 결과 · 메일 **안 읽음** 상태였다) · 그 뒤 재신청 없음 · 광고 스크립트·`ads.txt` 는 라이브. 사유는 AdSense 「사이트」 페이지에만 있다(메일엔 없음).
- **Ki 결정(12-04 17:07):**
  - Q5 지표 = **검색 유입 2.7 → 13.5세션/일(×5, 28일 평균)**. AdSense 승인은 별도 이정표. 월 $100 은 이번 목표에서 뺌(×5 ≈ 월 1,500 PV → 광고 $2~8 추정 — 일반 RPM 범위, 실측 아님).
  - Q6 기한 = **최대한 빨리**(고정 날짜 없음) · 1/8 선행지표 점검(새 색인·새 페이지 수)은 유지.
  - Q7 병렬 묶음 = **A 소스 수집→매장 페이지 50%**(갱신·발굴·채운 곳부터 noindex 해제) · **B 새 글 30%**(스텁 3편부터 · `/guide`·celiac 근처 주제) · **C 디자인 20%** · **D 인스타 유지만**. ➕ **소스 수집에 S21 네이버 지도 앱 추가**(Ki).
  - Q8 소스 = 네이버·인스타·카카오에서 매장 정보 수집 + **현재 상태 감시: 주소 변경·폐업·메뉴 변경**(Ki 추가).
  - Q9 작업은 세션 병렬 · **Ki = 주 1회 30분 묶음 승인**(push·게시 한꺼번에) · 정확성 판정 9.5 유지.
  - Q10 **Search Console 연결**(Ki 가 읽기 전용 사용자 1명 추가) + GA4 맞춤 측정기준(제휴 클릭) 등록.
- **S21 사실(12-04 `~/bin/s21.py` 도움말):** adb ✗ — Comet Q KVM 으로 화면 사진·누르기만(Ki 12/4 「KVM 으로만」) · `hold <이름> [분]`(최대 15분)으로 쥐고 `S21_WHO=<이름>` · side 세션이 12/4 오후 사용 중 · S21 설정은 홈 몫(볼트 Comet Q 행). 네이버 지도 앱 설치 여부 미확인.
- **Search Console 에 추가할 계정:** `noglutenkorea-analytics@noglutenkorea.iam.gserviceaccount.com`(위키 `operations/GA4 자동화.md:19` — GA4 가 쓰는 서비스 계정 · `.env` 직독은 12-04 자동 권한 검사가 거부해 문서에서 찾음) → Ki 가 Search Console 「사용자 및 권한」에 제한(읽기) 권한으로 추가.
- S21 네이버 지도 앱: 볼트 [[Comet Q·서브폰 초기 설정 계획 2026-12]] 에 언급 없음 → 설치 여부는 화면으로 확인해야 한다(side 세션 사용 중이라 12-04 엔 안 봄).
- **Ki 결정 3라운드(12-04 17:11):**
  - Q11 **AdSense 재신청 = 조건 충족 즉시**(예상 1월): ①8-27 반려 사유 확인·수정(Ki 가 AdSense 「사이트」 페이지에서) ②매장 상세 10곳+ 채워 noindex 해제 ③스텁 3편 완성 + 새 글 2편.
  - Q12 **묶음 승인 = 토요일 10:00** · NGK 캘린더 반복 일정 생성(12-05 시작 · 첫 회 = Ki 설정 3건: AdSense 사유 · Search Console 사용자 추가 · GA4 맞춤 정의 2개).
  - Q13 **폐업·휴업 신호 = 그날 알림 + 「미확인」 내리는 변경만 따로 승인**(안전 방향) · 주소·메뉴 변경은 증거 붙여 토요일 묶음.
  - Q14 **상태 감시 = 주 1회 자동**(네이버 summary + 인스타 business_discovery · 바뀐 것만 알림) · 맥 정기 잡 — 등록 전 홈과 교차 확인(Orca 이사 중).
  - Q15 **S21 네이버 지도 앱 = 새 매장 발굴 전용**(「글루텐프리」 검색 → 장소 ID) · 주 2회 밤 · 1회 15분 이내 · 첫 사용 전 홈·side 에 시간대 알림 · 앱 없으면 설치는 홈에 요청.
  - Q16 **사용량: 병렬 서브에이전트 ≤3 · 5시간 사용률 70% 넘으면 멈춤 — 단 멈출 때 하던 작업은 반드시 저장**(Ki 조건: 로컬 커밋 또는 이 절·작업 파일에 체크포인트 → 다음에 이어서). 「하루 한 묶음」 제한은 **뺀다**(Ki 12-04 17:17 「추천대로」) → 사용률 70% 전까지는 하루 여러 묶음.
- ✅ **계획 1페이지 + 첫 주 배정 = `docs/PLAN-2026-12.md`**(12-04 17:4x · 운영 규칙·체크포인트 절 포함). ⏭ 첫 주 A-1·A-2부터(로컬) · 12/5 10:00 Ki 결정 2건(매장 「채움」 기준 · 고추장 스텁).

## ▶ 24곳 영업 신호 스냅샷 + 엑스에이크 이전 반영 (2026-11-23 23:4x · 홈 세션 위임 — Ki 「남은 사용량 각 세션에」)

- **스냅샷(읽기 전용 GET):** 네이버 `place/summary` 24/24 응답 + 인스타 `business_discovery` 핸들 있는 16곳. 저장 = `data/raw/status-snapshots/2026-11-23.json`(gitignored) · 스크립트 `sweep.py` 같은 폴더. 🔑 **첫 기준선이라 리뷰 증가분 판정은 아직 불가** — 다음 회차에 같은 스크립트로 다시 떠서 방문자·블로그 리뷰 증가분을 비교한다. 네이버 200·영업시간 = 영업 확인이 아니다.
- 🔴 **엑스에이크(x-ake) 매장 이전:** 같은 네이버 ID(1772964057)가 이제 `권광로196번길 57`(인계동 1116-5) · 우리 핀(수원천로 316)과 약 2.5km. 매장 인스타 10-11 「매장 이전후」 · 11-13 「이전 매장부터」 · 11-03 릴스 「📍수원시 인계동 1116-5 1층」 · 소개글 「인계동 효원공원 정문 맞은편」.
  - ✅ **작업 트리에 반영(미커밋):** `data/overrides.json` x-ake 에 `address` 추가 + `addressEn`·`lat`·`lng` 교체(네이버 좌표) → `build:places`(다른 매장은 `updatedAt` 날짜만 — 빌드가 늘 찍는 값 · 화면 노출 없음) · `validate:places` valid · `npm run build` rc=0 · 빌드된 `place/x-ake` 에 새 주소, 옛 주소 0건. `location`·설명문은 그대로(여전히 팔달구).
  - ✅ **11-24 09:34 Ki 「푸쉬」 → `add3a96` push · Deploy to Cloudflare Pages success · 라이브 `/place/x-ake` 새 주소·좌표 확인, 옛 주소 0건.** 위키 `entities/엑스에이크.md` 주소 칸은 「미확인」 그대로(위키 세션 몫).
- **기록만(데이터 변경 ✗):** glunic·los-dias 인스타 `Invalid user id`(8-21과 같음 · 폐업 신호 아님) — Glunic 재게시 보류 유지 · ang-bear-bake 인스타 마지막 게시 7-24(4개월 휴면 · 네이버는 응답) · jihwaja 마지막 5-03 · minimize 네이버 빈 응답(이미 closed) · sunny-bread 네이버 = 써니하우스 마포 월드컵로12길 53(우리 핀과 1.3km · 이미 unverified — 위치·동일 매장·GF 셋 다 미확인 그대로, 판단은 Ki) · jihwaja·grain-seoul `address` 가 구 단위뿐(addressEn 은 있음).

## ▶ 인스타 사진 전수조사 + 게시 게이트 (2026-11-02 · Ki 지시 「잘리거나 안 이쁜 게 많다 → 전수조사·수정·검증 강화」)

- **전수(게시본 그대로):** Graph API `media_url` 13게시물·71장. 분명한 결함 8장 = Glunic(9/8) 2장 90° 누움 · 흰 여백 25~37% 4장(4/21·10/6 메뉴판) · 4월 메뉴판 좌우 잘림 2장. 중복 9장 = 4월 9게시물 전부 커버 원본을 2~3번째 장에 또 넣음(dHash 거리 11~26 · 다른 사진은 80 이상). 경미(Claude 1차) 13장. 그리드 3:4 = 1:1 커버 11개가 좌우 25% 잘리지만 상호는 13개 모두 남는다.
- **검토판(Ki 판정 저장):** https://claude.ai/artifact/69QYscg6whi6rP6a3kLfP3 — 판정 읽기 = `ArtifactData list` 컬렉션 `verdicts`(doc `p01-s1`·`p01-g` · `v` = ok|fix). 11-02 기준 판정 0건.
- **Ki 결정(11-02, 선택지로):** ①기존 게시물 = 「고칠 것」 판정 게시물 **전부 재게시**(좋아요 3~10·댓글 0~2 소실 감수) ②게이트 구현 ③메뉴판 = 흐린 배경.
- **게이트:** `scripts/ig-preview.mjs`(새) + `post-instagram.py` — `--dry-run` 이 보낼 이미지를 그대로 받아 여백·중복·크기 검사 → 시트 PNG(승인 코드는 시트 맨 위에만 · 터미널 ✗) → 실제 게시는 `--approve <시트 코드>` + 내용·이미지 대조 통과 때만. 절차 = `docs/RUNBOOK.md` 「인스타 게시」. 메뉴판 흐린 배경: Cloudinary `b_blurred` 는 영상 전용(사진 400) → 레이어로.
  - 독립 평가(별도 에이전트, 24곳 × 1:1·4:5 = 196장) 반영: 중복 기준 40 → 64(cafe-rebirths·모닐이네 v2 커버 쌍이 46 이라 빠졌다 · 다른 사진 최솟값 90) · 여백은 마주 보는 두 변의 작은 쪽(회색 배경 케이크 x-ake/04 19.8% 오탐 → 0) · 승인 코드를 터미널에서 뺌. 재시험: rebirths 중복 차단 · 흰 패딩 36.5% 차단 · 틀린 코드/내용 변경 차단 · 쿠촐로 10/6 구성 통과.
- **한계:** 커버를 원본에서 확대해 다시 자른 중복은 해시가 못 잡는다(실측 85) · 회전도 기계로 못 잡는다 → 시트를 사람이 본다.
- ✅ **게이트 밖 게시 경로 닫음(11-02 Ki 결정):** `~/scripts/instagram-upload.sh`(검사 없음) → `instagram-upload.sh.disabled` 로 이름만 변경(삭제 ✗) · 안내 4곳(`scripts/weekly-publish.sh` · 위키 `인스타그램 운영.md` · `빌드 스크립트.md`)을 게이트 절차로 교체.
- ⏭ **다음:** Ki 판정 → 재게시 목록 → 게시물마다 dry-run·시트·Ki 승인 → Ki 가 앱에서 옛 게시물 삭제 + 재게시(한 날에 몰리지 않게). 🔴 **IG 토큰 2026-11-10 만료** → 재게시 전 재인증.
  - 🔴 **재게시 = 11월 날짜의 「지금 추천」이 된다 → 11-02 Ki 결정:** 237 Pizza(9월 휴업 확정)·Glunic·BLU Seoul·Benir·Dark & Light(8/21 기록상 영업 미확인)는 **영업 확인 전엔 재게시 ✗ · 「고칠 것」 장만 Ki 가 앱에서 삭제**(원래 날짜 유지). 영업이 확인된 곳만 재게시. Glunic 은 2장짜리라 장 삭제가 안 되므로 영업 확인 뒤 재게시.
  - Glunic: Cloudinary `places/glunic/ig01`·`ig02`(9/8 업로드 · 1100×825)가 누운 채 저장돼 있다 → `a_-90` 으로 둘 다 바로 선다(11-02 시험). `places/glunic/cover` 는 없다(9/8 게시는 이 스크립트 경로가 아니었다).
- **11-02 22시 2차 검토판 게시(같은 URL · 컬렉션 `verdicts2` · doc `r-p01-s1`·`r-p01-g`·`r-p02-cap`·`d-p03`):** Ki 「1차 걸린 장 대충 맞다 → 다 고치고 다시 검토」. 고친 안 = 4:5(원본 3:4 라 잘림 25 → 6%) · 커버는 슬라이드에 없는 사진으로 새로(`generate-cover-v2`) · 메뉴판·가로 사진은 흐린 배경 · 중복·흐린 장 뺌 · p02 캡션 끊긴 문장 1곳(「유명하고 내부에서 .」 → 「유명합니다.」) 고침안. 자동 검사 전부 통과.
  - 🔴 **Ki 결정(11-02, 선택지):** 네이버 사진이 든 카페 페퍼(p07)·쿠촐로 4월(p09 · 10/6 사이트에서 뺀 와인 셀러·룸 + 2025 옛 메뉴판)·FEEKE(p10)는 **재게시 ✗**(위키 `콘텐츠 현황` 「naver = 인스타 게시 부적합」). p07·p09 는 걸린 장만 앱 삭제, FEEKE 는 그대로.
  - **재게시 5건** = p01 Rebirths · p02 모닐이네 4월 · p06 Grain · p12 쿠촐로 10월 · p13 모닐이네 10월 (+ p11 Glunic 고친 안 보류 — 영업·사진 출처 미확인). **앱 삭제 6건(큰 번호부터)** = p03 4·2 · p04 5·4·2 · p05 3 · p08 8·7·5·2 · p07 2 · p09 7·6·2(🔴11-03 Ki: GF 각주 메뉴판 4·5 는 남기고 네이버 사진 6·7 을 지움).
  - **11-03 Ki 「너가 검토해줘」 → 적대평가 2라운드**(별도 에이전트 · 보고서 = 세션 scratchpad `adv-review-ig-repost-r1.md`·`-r2.md`, 세션 한정). 반영: 🔴p06 커버·캡션 「신촌」 → 「연희동」(8/15 `631436e` 주소 정정을 되살릴 뻔) · p12 캡션 「이제(now) 적혀 있다」 삭제(2025 메뉴판에도 같은 각주) · p12 점심 메뉴판 = 원본 4032px 에서 반쪽 2장(각주 6 → 14px) · p13 츄로스·파니니 원본에서 다시 · p02 2025 메뉴판 뺌 + GF 고추장·「GF 인증 간장」 쪽지 장(IMG_6458) 넣음 · 앱 삭제 「큰 번호부터」 안내. 기록만: Glunic 커버가 「GLUTEN FREE」 가림·캡션 「전부 쌀가루」 과장(보류 건) · p09 남는 메뉴판 각주 5px · CUCCIOLO 로고가 두 장에 갈림 · Grain 메뉴판 Wi-Fi 비번 · 237 Pizza 휴업 안내 없음.
  - 산출물(영구): `data/instagram-covers/repost-2611/`(gitignore · `out/pXX/NN.jpg` = 검토판과 같은 바이트 · `plan.json` = 장마다 Cloudinary 변환 URL 또는 업로드할 새 이름 · **`captions/pXX.txt` = 게시용 최종 캡션** · `capfix.json` = 원게시본에서 바꾼 줄 · `build.py`·`render.mjs`·`cropf.mjs` 재생성 도구 · `captions_ig.json` = 원게시 캡션). 커버 = `data/instagram-covers/<slug>-cover-v2-2026-11-pXX.jpg`.
  - ✅ `post-instagram.py` `--cover <이름>`·`--caption <파일>` 추가 + 승인 기록 폴더를 커버 이름으로 나눔(같은 slug 의 두 게시물이 서로의 승인을 덮지 않게) — 커밋 `0a53612`(push 됨). 시험(11-03): 없는 커버 → 멈춤 · 기존 이미지 + `--caption` dry-run 통과(시험 승인 기록은 지움).
  - ✅ 11-03 01시 **Cloudinary 새 이름 10개 업로드**(Ki 이름 승인 · overwrite:false · 덮어쓴 것 0 · 게시 변환본 = `out/` dHash 0, 10/10) → **정식 dry-run 5건 통과**(게이트가 받은 이미지 = 검토판 dHash 0 · 시트 5장 직접 확인). 명령·시트 경로 = 세션 scratchpad `ig/fix/dry/pXX.log`(세션 한정) · 시트·승인 기록 = `$TMPDIR/ig-preview/<slug>--cover-2611-pXX/`(p13 은 `monil2-house/`). 승인 코드는 시트에만 있다(문서에 적지 말 것).
  - ✅ **11-04 11:03·11:04 ①② 게시**(Ki 「올려」) — Rebirths [`DfTVs5bATLb`](https://www.instagram.com/p/DfTVs5bATLb/) 3장 · 모닐이네 4월 [`DfTV3pzgQn6`](https://www.instagram.com/p/DfTV3pzgQn6/) 6장. Graph API 로 게시본을 받아 검토본과 dHash 0·1080×1350·캡션 일치 확인 + 9장 직접 봄. 11/3 에 「올려」가 없어 하루씩 밀림 → 캘린더 이동(③④ 11/5 · ⑤ 11/6). Ki 몫: 옛 [`DW2qsscjzNv`](https://www.instagram.com/p/DW2qsscjzNv/)·[`DW2q5Htkvmo`](https://www.instagram.com/p/DW2q5Htkvmo/) 삭제 + 앱 장 삭제 6건.
  - ⏭ **Ki 게시 승인(11-03, 선택지): 하루 2건 · Ki 가 그날 「올려」 하면** — ~~11/3~~ ✅①②(11/4) · 11/5 ③p06 Grain ④p12 쿠촐로 10월 · 11/6 ⑤p13 모닐이네 10월(원래 순서 → 10월이 맨 위). 검증 = 세션 scratchpad `ig/fixtools/verify_post.py <media_id> <pXX>`(세션 한정 — 없으면 Graph API children 을 받아 `out/pXX` 와 대조). 명령 = 각 dry-run 이 출력한 줄 + `--approve <시트 코드>`. 올린 뒤 Ki 가 앱에서 그 옛 게시물 삭제 + 앱 삭제 6건(큰 번호부터). `$TMPDIR` 승인 기록이 사라졌으면 dry-run 다시(코드 바뀜 → 시트 다시 확인). 🔴 IG 토큰 11-10 만료. 끝나면 폰 그리드 캡처 1장 = 완료 조건.
  - 🔴 **11-10 08:10 실측(Graph API):** 11/5~ 「올려」가 없어 **③④⑤ 미게시**. 옛 Rebirths `DW2qsscjzNv`·모닐이네 4월 `DW2q5Htkvmo` 그대로(그리드에 두 번씩) · 앱 장 삭제 6건 안 됨(장 수 237 Pizza 4 · BLU 9 · D&L 7 · Benir 8 · 페퍼 5 · 쿠촐로 4월 7 그대로). **토큰 = `debug_token` 의 `data_access_expires_at` 2026-11-10 16:05**(USER·PAGE 둘 다 `expires_at` 0 = 무기한 · 앱 `Noglutenkorea_upload`). 그 뒤 게시가 막히는지는 미확인(8/12 엔 44일 지난 상태에서도 조회 정상 — `scripts/healthcheck.mjs` 주석). 갱신 = Graph API Explorer 에서 그 앱으로 Generate Access Token(재로그인)만 — 8/12 도 그렇게 했고 creds 파일은 3/31 그대로인데 +90일 됐다. 토큰 복사·시크릿 교체 불필요. ✅ **11-10 10:34 Ki 재로그인 → USER·PAGE 둘 다 데이터 접근 2027-02-08 10:34**(debug_token · 권한 24개 그대로 · `instagram_content_publish` 있음 · creds 파일 3/31 그대로) · 다음 재로그인 = NGK 캘린더 2027-02-01. ✅ **10:45 Ki 가 웹에서 옛 `DW2qsscjzNv`·`DW2q5Htkvmo` 삭제**(API 확인 · 게시물 통째 삭제는 웹에서 됨) · 장 삭제 14장은 아직. ✅ **10:47·10:49 ③ Grain [`DfiwuOPjwLI`](https://www.instagram.com/p/DfiwuOPjwLI/) ④ 쿠촐로 10월 [`Dfiw6O-j-Us`](https://www.instagram.com/p/Dfiw6O-j-Us/) 게시**(Ki 「올려줘 검증하고」) — 검증 = `data/instagram-covers/repost-2611/verify_post.py <media_id> <pXX>`(저장소 gitignore 폴더 · 9장 dHash 0~2·1080×1350·캡션 일치 · 띠 이미지 `verify_pXX.jpg` 직접 봄). 🔴 11:05 Ki 가 웹에서 옛 Grain 대신 **새 Grain `DfiwuOPjwLI` 를 지움**(최근 삭제됨에서 못 찾음) → ✅ 11:14 같은 승인 코드로 재게시 [`DfizxsUD_VQ`](https://www.instagram.com/p/DfizxsUD_VQ/)(검증 PASS · 승인 기록은 1회용이 아니다). 지운 것은 최근 삭제됨에 30일 — 되살리면 중복. ✅ 11:16 옛 Grain `DW2rSIhjU5T`·쿠촐로 10월 `DeI2RcmD4aP` 삭제 확인(API · 새 ①~④ 그대로). 장 단위 삭제는 API 로 안 된다(공식 레퍼런스 「Individually deleting media within a carousel is not supported」) → Ki 결정(11-10 선택지) 「앱에서 장 삭제」 · 안내 페이지(지금 장 사진·번호·이유·링크) = https://claude.ai/artifact/CPp141tDvjei75YUzmYFcn . 🟡 **11-16 15:19 API: ⑤ 미게시 · 장 14장 그대로**(11/11 「올려」 없음) → NGK 캘린더 11/17 12:00. 남은 것: Ki 장 14장 삭제 · ⑤(Ki 「올려」 → `monil2-house` 승인 기록 · 검증 = `verify_post.py <id> p13`) → 옛 모닐이네 10월 `DeswO1Kjzc0` 링크로 삭제 → 그리드 캡처. 승인 기록 3건(`grain-seoul--cover-2611-p06`·`cucciolo-seoul--cover-2611-p12`·`monil2-house`)은 `$TMPDIR` 에 남아 있음. 세션 scratchpad 파일은 11-09 00:00 에 전부 지워짐(`verify_post.py` 없음 → children 을 받아 `data/instagram-covers/repost-2611/out/pXX` 와 dHash 대조). 캘린더: 11/10 14:00 「토큰 16:05 만료 — ③④⑤ 올려 또는 재인증」(체크리스트에 Ki 몫 전부). ✅ **11-17 11:48 Ki 결정: 장 14장 삭제 안 함** — 「보니까 지울만한게 없다. 커버는 썸네일 있으니 썸네일 안 붙어 있는 버전도 있을 법하고, 크게 확대해 흐리다는데 괜찮아 이 정도면, 네이버 사진도 그냥 써」(안내 페이지를 보고 판단). 🔴 11-16 밤 맥 재부팅으로 `$TMPDIR/ig-preview/` 승인 기록이 지워짐 → 11-17 11:3x `monil2-house` dry-run 다시 돌려 시트 직접 봄(4장 1080×1350 · 3:4 그리드에서 이름 안 잘림). 남은 것: ⑤(Ki 「올려」 → `verify_post.py <id> p13`) → 옛 모닐이네 10월 `DeswO1Kjzc0` 링크로 삭제 → 그리드 캡처. 캘린더 NGK 11/17 12:00 제목·체크리스트에서 장 삭제 뺌. ✅ **11-17 12:4x Ki 가 옛 모닐이네 10월 `DeswO1Kjzc0` 삭제**(API 확인 · 게시물 13→12 · ①~④ 그대로) — ⑤ 게시 전에 지워져 그리드에 모닐이네 10월 공백. ✅ **11-17 12:45 ⑤ 모닐이네 10월 게시** [`Df0_uvrD_eg`](https://www.instagram.com/p/Df0_uvrD_eg/)(media 17960767626017417 · Ki 선택지 「지금 올려」 · 11:3x 다시 만든 승인 시트) — `verify_post.py` PASS(4장 dHash 0 · 1080×1350 · 캡션 일치 · 띠 `verify_p13.jpg` 직접 봄) · 로그 `post_p13.log`. **재게시 ①~⑤ 끝 · 게시물 13개.** ✅ **12:5x 그리드 확인**(Ki 「너가봐봐」 → 게시물 13개의 첫 장을 API 로 받아 3:4 가운데 잘라 재현 · ①~⑤ 커버의 「Gluten-Free in Seoul」·가게 이름 안 잘림 · 폰 화면 자체는 아님). **인스타 재게시 루프 닫힘.** ✅ 위키 `3127aa0` push 12:5x(Ki 「올려」). 남은 것: Glunic 은 영업 확인 뒤 재게시(보류 그대로).
  - 📌 **11-20 홈 전달(카카오맵):** 237 Pizza 최근 리뷰 2026-07-09 ★1 「still closed」 · 전화·메뉴 정보 없음. 사이트는 9/8(`9bec9bf`)부터 `status=unverified`(휴업 중 · 목록·추천·지역 제외 · 상세는 경고)로 이미 반영 → **변경 없음** · 재게시 ✗ 유지. 폐업 확정 근거는 아님(확정은 전화).

## ▶ 모닐이네 10-19 재방문 반영 + 인스타 v2 첫 게시 (2026-10-20 · Ki 지시)

- Ki 10-19 점심 방문(직촬 7장 13:16 · GPS 10~12m). 사이트: 방문 6회 · 10월 점심 메뉴 · 좌석 2줄 + 사진 4장(`7ad374c`) · restaurants-seoul 판정 1회 PASS(10/9.5 · 9.5/9.5) · 라이브 확인("Six visits", 옛 문구 0건).
- 인스타 [`DeswO1Kjzc0`](https://www.instagram.com/p/DeswO1Kjzc0/) — 4:5 · 커버 v2(훅 "Gluten-Free in Seoul" + 배지·상호) · 「Before you go」 정보 카드. 도구 `3bf7ea0`(`generate-cover-v2.mjs` · `post-instagram.py --ratio 4:5 --slides`). 절차·근거 = 위키 `operations/인스타그램 운영.md` §v2 양식. 독립 평가 6.5 → 7.8 · **9.5 는 새 사진이 있어야 한다**(다음 방문 촬영 목록은 그 문서).
- **Ki 판단 대기:** ①장소 `note`/`note_ko` 의 "Celiac-friendly / 셀리악 친화"가 details 의 "운영자 설명" 헷지보다 강하다 ②`content/blog/celiac-travel-korea-guide.md:131` 한국어 상호 「모닐2하우스」 → 네이버 등록명 「모닐이네하우스」(글 수정 = 재판정) ③계정 개선(주 1회 · 릴스 · 가이드형 캐러셀) — 10-20 평가 대화.
- 원본: `public/images/NoGlutenSeoul_Assets/모닐이네/2026-10/`(gitignore · 하위 폴더라 optimize-images 번호가 안 밀린다) · IG 슬라이드·카드 문구·옛 cover = `data/instagram-covers/`(gitignore). 사진첩 DB 조회는 Ki 가 명시적으로 요청했을 때만 권한 검사를 통과했다(10-19 거부 · 10-20 통과).

## ▶ Grafana 「Healthcheck pipeline stale」 오탐 (2026-10-12 · 홈 경유 Ki 지시) — ✅ 10-22 임계 12h 적용 · ✅ 10-27 효과 확인 → 닫힘

- ✅ **10-27 효과 확인 → 닫힘.** Grafana 알림 메일(발신 `grafana@bronzedeck1580.grafana.net` · 휴지통·스팸 포함 검색) 마지막 = 10/20 06:09 KST(응답시간 RESOLVED), 그 뒤 0통 — 같은 검색이 10/19 알림 4통은 잡는다. 적용 뒤(10/22 17시~10/27 08:54 KST) 헬스체크 32회 · 실패 0 · 최대 간격 7.0h · 6h 초과 2회(옛 임계였으면 2번 울렸을 것) · 12h 초과 0회.

- ✅ **10-22 16:58 임계 6h → 12h 적용.** Ki 승인(AskUserQuestion 「전부 진행」 — 파일 7곳·plan·apply 를 이름으로 댐) → `alerts.tf` 3곳 + `grafana-alerts.json` 4곳 → `plan` = `grafana_rule_group.health` 1건(summary·name·params만) → `apply` → 재`plan` No changes · API GET 실물 = title `(>12h)` · params `[43200]` · noData/execErr `Alerting` 유지. 저장한 plan 파일(토큰 평문 포함)은 적용 직후 삭제.
  - 적용 전 실측(10-22): 크론 이동 뒤 61회 · 6h 초과 6회 · 12h 초과 0회 · 최대 9.9h. Grafana 알림 메일은 10/17 이후 10/19 하루뿐(FIRING 2·RESOLVED 2) — 「하루 약 4통」은 10/12 기준이었고 10/20 이후 간격은 최대 5.7h.
  - 홈 `local.gmail.grafana-sort` 는 발신자로 거르고 제목은 FIRING↔RESOLVED 짝 맞추기에만 쓴다 → 제목 `(>12h)` 변경에 안 깨진다(적용 시점 열린 FIRING 없음).
  - **대가:** 파이프라인이 진짜로 멈춰도 12h 뒤에야 안다. 하루 24회 해상도 되찾기(외부 프로브·`workflow_dispatch`)는 **10-22 Ki 결정: 지금은 안 한다**(SLO.md §5). 효과 판정 = 10-27(위).

- **원인:** 크론은 시간당인데 GitHub 실제 실행이 하루 **5.3회**(10/5~11 · 8/17 주 23.9회에서 감소). 매일 두 구간(10:30→17:20, 17:20→01:00 KST)이 6시간을 넘는다. 실행은 전부 성공 — 장애 아님. 표·수치 = `docs/SLO.md` §5 「2026-10-12 재측정」.
- ✅ **크론 `0 * * * *` → `17 * * * *`** (`7e21de9`). ⏳ **10/15 이후 판정:** `gh run list --workflow healthcheck.yml --limit 200 --json createdAt` 로 하루 실행 횟수가 회복됐나. 정각이 아닌 `50 14` 크론도 3.5~7시간 늦게 돌므로 **회복 안 될 수 있다** → 그때는 외부 트리거(`workflow_dispatch`).
- ~~🔴 **임계 6h → 12h 는 미적용.**~~ → 10-22 적용(위). 경위: Ki 승인(10-12 09:34 「진행해」)은 받았으나 `terraform/alerts.tf` 의 `name`·`params` 수정이 자동 권한 검사(`Modify Shared Resources`)에 거부됐다. 우회하지 않고 되돌림. **남은 일:** `alerts.tf` 3곳(`name` → `(>12h)` · `params` `[21600]` → `[43200]` · summary `임계 12h`) + `monitoring/grafana-alerts.json` 4곳(`_thresholds.staleness_seconds`·title·params·summary) → `cd terraform && TF_VAR_grafana_auth=<.env.local GRAFANA_PROVISION_TOKEN> terraform plan`(변경이 `grafana_rule_group.health` 1건인지) → `apply` → `SLO.md` §4 표·§5 「남은 조치」 고치기.
- **10-13 22:13 중간값**(`gh run list --limit 40`): 크론 이동 뒤 실행 10/12 18:14 · 10/13 04:06·07:15·10:22·18:26 — 하루 횟수 회복 없음. 간격 9h50m·9h52m 로 종전 최대 9.6h 를 넘었다 → 12h 임계의 여유는 약 2시간. 정식 판정은 10/15 이후. 이 대화 재개 = `claude --resume 5a320ebd-2c59-4b49-a360-38fde25f86e7`(10-13 macOS 업데이트 재부팅 전 저장).
- **10-19 판정(회복 안 됨):** `gh run list --limit 120` — 크론 이동 뒤 하루 4~8회(10/13~18 평균 6.2 · 이동 전 5.3). 10/13 이후 6h 초과 간격 5회 · 12h 초과 0회 · 최대 9.9h · 실패 1회(원인 미확인). → 분 이동으로는 안 된다. 알림을 멈추는 길은 **임계 12h 적용(Ki 몫 — 권한)**, 수집 해상도를 되찾는 길은 외부 트리거/프로브(Ki 결정).
- **실물 확인(읽기 전용 GET, 10-12):** 규칙 6개 · stale 규칙 = 임계 21600 · `for` 0s · 평가 300s. **Terraform 은 5개만 관리** — `ngk-ig-dormant`(그룹 `ngk-operations`)는 `grafana-alerts.json` 에만 있다(`631436e`). 알림 정책은 루트 하나 · 반복 간격 미설정(기본 4시간) → 8/15~18 dormant 메일이 4시간마다 온 이유. 게시가 없으면 11월 초 재발.
- 손대지 않은 것: `README.md:78·90` "runs it hourly" — 10/15 판정 뒤 사실에 맞춰 정리.
- ⚠️ 로컬 `eval-runner` 7/8(`harness-001` freshness 선재 이슈 — 아래 10-06 B급 ①). `npm run build`·`eval-runner` 가 `data/places.json` 의 `updatedAt` 24곳을 오늘 날짜로 바꾼다 → 커밋하지 말고 `git checkout -- data/places.json`.

## ▶ 쿠촐로 재방문 (2026-10-04 점심) — 운영자 보고 10-06 · 사진 대기

**Ki 확인 사실(10-06):** 런치 메뉴는 이번이 처음 · 먹은 것 = **트러플 파스타(GF 면으로 변경)** + **스테이크앤프라이** · 감자튀김은 **주방 확인 후 글루텐프리 가능** 답변 · 디저트 메뉴판에 **GF 표시 있음**(사진만, 먹지 않음) · 아내(NCGS) 이상 없음 — 셀리악 기준은 모름 · ❌ **GF 면 재료·따로 삶는지는 묻지 않음** → 글에 "확인 안 함"으로 명시할 것. 가격·영수증 미확인.
**사진:** 사진첩 DB(`Photos.sqlite` 복사본 조회)에서 10-04 **13:37~14:11 쿠촐로 20~29m** 이내 15장 + 12:26·12:45 근접 2장 + 14:44~14:57 60~100m 13장 확인(UUID 목록 = scratchpad, 세션 한정). 🔴 **원본 내보내기(Photos AppleScript)는 샌드박스 해제가 필요해 자동 권한 검사가 거부** → Ki 가 Photos 앱에서 직접 내보내기(파일 ▸ 내보내기 ▸ 수정되지 않은 원본) 또는 권한 판단.
**✅ 10-06 반영:** Ki 승인(옵션 2)으로 `.claude/settings.local.json` 에 **Photos 내보내기 명령 한 형태만** 허용 + 샌드박스 제외(`osascript -e 'tell application "Photos" to export *`) → 원본 32장(IMG_1708~1739) 수령. 직접 열어 확인한 1차 자료: 메뉴판 각주 **「글루텐프리 파스타면 변경 필요 시에 말씀 부탁드립니다」** · 트러플 파스타 35(원래 노른자 타야린 생면) · 스테이크앤프라이 75/99 · **같은 메뉴판에 피시앤칩스**(튀김기 공유 미확인) · 디저트 **Glutenfree Cheesecake 10**. 제외: 1708 설화수 진열장 · **1709 인물 사진(동의 없이 게시 ✗)**.
- 쿠촐로 `visits`·`details`(6줄, 미확인 3가지 명시) + 방문 배지. restaurants 단락 보강 + 글 끝 10월 변경 이력 + 튀김옷 뜻풀이·FEEKE(창원) 산수·홍대입구역·지화자 확인월 → **판정 9.5/9.5 PASS (3롤)** → **운영자 예외 해제**(`gate-overrides.json` 비움). 발행 7편 전원 판정 PASS.
- ✅ **10-06 Ki "다해줘" → 전부 집행.** push(`c373db1`·`b6ba689`) · **사진 교체** `237982a`(직촬 4장 `*-2026-10` 업로드 · 네이버 wine-cellar/private-room + 2025 옛 메뉴판 제외 · check-images 79/79 · 라이브 확인) · **IG 게시** [`DeI2RcmD4aP`](https://www.instagram.com/p/DeI2RcmD4aP/) 2026-10-06 12:44 — 캐러셀 4장(커버 트러플 파스타·스테이크·런치 메뉴판·디저트 메뉴판) + EN/KO 캡션 1,147자 · 해시태그 12. Ki 게시 승인 후 집행, Graph API 로 게시본 4장 직접 열어 확인.
- 🔧 `post-instagram.py`: "menu" 이미지 변환이 `w_1080,h_1080`(크롭 모드 없음 = 양변 스케일로 **찌그러짐**)이었다 → `c_pad,b_white`(`61eecde`). 쿠촐로 `cover` 신규 업로드(1080 정사각, 직접 확인).
- ⚠️ `data/captions/` 는 **gitignore** — 쿠촐로 옛 캡션을 덮어썼고 git 이력은 없다. 원문은 위키 `entities/CUCCIOLO SEOUL.md` 「인스타 캡션」에 남아 있다.
- 🔐 `.claude/settings.local.json` 에 Photos 내보내기 허용 1줄 + 샌드박스 제외 1줄(Ki 승인, 10-06). 백업 = 세션 scratchpad.

## ▶ 10-06 정리 (홈 ki-f5 경유 Ki 지시 — A급만 · 로컬 커밋 · push ✗)

- **HANDOFF 463 → 131줄.** 07-24~09-08 완료 섹션을 `docs/archive/HANDOFF-2026-07-to-09.md` 로 **원문 그대로** 이동, 열린 항목은 아래 「📌 열린 항목」으로 승계.
- **`eval-runner.sh`: 실패 사유·`OVERRIDE:` 줄을 로그에 출력.** 지금까지 단계 출력을 임시 파일에 버려 CI 로그에 ❌만 찍히고 이유가 없었다(9-07~ 빨강을 아무도 못 읽은 이유의 일부).
- 확인만: lint 0건 · 죽은 코드 없음(미사용 `CUGFGuide`·`GFProductSearch` = `/shop` 보류 자산, 고아 스크립트 3개 = IG 수동 도구).
- **B급(Ki 판단):** ①**CI freshness 는 구조적으로 실패할 수 없다** — `eval.yml` 이 `checkout@v4` 기본 `fetch-depth: 1` 이라 모든 파일의 마지막 커밋일 = HEAD. 깊이를 늘리면 즉시 빨강 + 기준선 갱신 순환 문제를 같이 풀어야 한다 ②`package.json` `"type":"module"` 경고(judge 실행마다) — 빌드 의미가 바뀔 수 있어 보류 ③볼트 `05_Business/.../GlutenFree_Korea/` 정리 후보(아래) ④위키 `NoGlutenKorea/entities` 낡음(x-ake "미등록·주소 미확인" 등 4-06 상태) — 위키 세션 몫 ⑤**소재: 이도곰탕 계동점**(종로구 계동길 33-8) 10-05 Ki 일행 곰탕+밥 1회 실식 문제없음 — **성분 확인 아님**, 쌀면곰탕은 안 시킴 = 미검증. 게시 여부 Ki.
- 볼트 후보(삭제 ✗, 목록만): 「Gluten-Free Korea 리팩터링 노트」(3월 아이디어 — 지도·다크모드·복사·지역필터 대부분 구현됨 → 보관 처리 후보) · 「GF인스타그램 및 식당별 정보」(**사이트에 없는 운영자 정보**: 237 사장 본인 셀리악 응급실 경험 · 모닐이네 쌈장 튜브·인스타 일일 메뉴 공지 → 모닐이네 details 재료) · MOC 의 네이처빌 쌀국수(gf-products.json 미등재) · `매장 사진/benji 카페 (2026-04-02)` 3장(**places 에 없는 매장**) · 엑스에이크 네이버 클리핑(위키 raw 와 중복).
- 볼트 백로그 #19(법령 정정 분리 배포)는 **사실상 해소** — 9-07 분리 커밋·push·라이브 확인(9-27), 4편 9-28 전원 PASS. 홈이 닫을 수 있게 보고함.

## ▶ 다음 세션 시작점 (2026-09-27)

**9/08 배포 4건 — 전부 push·라이브:** ①`0b36eb9` 앙베어베이크 **Dedicated GF**(운영자 확인 · 전 메뉴 GF) ②`9bec9bf` 237 **미확인 → 확인된 휴업** + 제보 요청 문구(목록 노출 21) ③`ece1d7a` **`gluten-free-restaurants-seoul` 발행**(색인 6→7편, 판정 9.5/7 FAIL을 운영자 판단으로 발행) ④IG 글루닉 게시 `DdAXUWUCYBL`.

**열린 것 (볼트 열린 루프에서 이관, 9-27):**
- 🟡 **IG `DdAXUWUCYBL` 해시태그 누락 — Ki 가 앱에서.** Graph API 로는 게시 후 캡션 수정 불가.
- 🔴 **미해결 major — 방법론(별건):** `restaurants-seoul` 판사 지적 *"증거 기반이 NCGS 1인이라 '대부분 셀리악에게도 통한다'를 그 방법으로 세울 수 없다."* 채점 3회에서 major 가 이 하나로 수렴. **문장이 아니라 사이트의 검증 방법 자체**라 글 수정으로 안 닫힌다.

### ✅ 9-27 재채점 — 4 PASS / 2 FAIL (8-27은 2/4)

🔑 **아래 9-07 섹션의 "FAIL 4편 blocking은 전부 experience major"는 오독이었다.** 8-27 판정 원본을 열어보니 `phrases`·`labels`·`hidden`은 **accuracy-safety 9**로 떨어졌고 experience가 걸린 seo 축은 9.5로 통과했다 — 운영자 입력이 필요 없는, 무출처 항목들이었다. `butter`만 seo 8.5.

**1차 출처로 닫은 것:** 한식간장/양조간장 원료 = 한국소비자원 「간장 제품류 안전실태조사」(2020-12, `clik.nanet.go.kr` PDF, 식품유형 정의표 + 한식간장 "콩과 소금, 물" · 양조간장 "대두, 탈지대두, 소맥") · 당면 = 오뚜기 공식 칼럼(`otoki.com/pr/column-detail?idx=14`, 옛날당면 100% 고구마전분 · 녹두당면 감자+녹두 전분) · 포카칩 어니언 `밀` = **오리지널과 같은 오리온 페이지**에 둘 다 있다. 법령 개정 stamp·GIG 수정일(2021-02). 재롤이 새로 잡은 것도 반영: `labels` **귀리 누락**(무 글루텐 조항엔 있는데 본문엔 0회), `phrases` 빵집 **공용 오븐·집게·분진**, `butter` 변경이력을 글 끝으로(첫 107단어를 막고 있었다).
⚠️ **못 찾은 것:** 카레 루 원재료 — 오뚜기몰도 이미지로만 싣는다(minor로 둠). **쌀빵 재라벨 일화** — 메일에 쌀비 「글루텐프리 쌀식빵」 3-15·4-14 두 번 주문(이름 동일) · 담뿍빵집 4-01. **어느 판매처가 이름을 바꿨는지 기록이 말해주지 않아** 붙이지 않았다.

| 글 | 8-27 | 9-27 |
|---|---|---|
| `hidden-gluten` | 9.5 / 9 ❌ | **10 / 9.5** ✅ |
| `celiac` | 9.5 / 9.5 | **10 / 9.5** ✅ |
| `butter-tteok` | 8.5 / 9.5 ❌ | 9 → **9.5 / 9.5** ✅ (2롤) |
| `snacks` | 10 / 9.5 | 해시 일치 — 재채점 안 함 ✅ |
| `phrases` | 9.5 / 9 ❌ | 9.5 / **9** ❌ — major 0, minor 4 |
| `labels` | 9.5 / 9 ❌ | **9** / 9.5 ❌ — 축이 뒤집혔다(experience major: 쌀과자 일화에 제품·점포·월 없음) |

**▶ 남은 2편:** 롤마다 떨어지는 축이 바뀐다 = 마진 0(판사 운영지식 ⑩). 싼 것부터: `phrases` minor — 간장 자료가 6년 전임을 본문에 명시 · "로마자 시도 시 직원이 못 알아듣는다"류 일반화에 관찰 표시. `labels`의 experience major는 **쌀과자 일화**라 운영자 판단(편의점 구매라 결제 기록이 가게명만 준다 → 제품 특정 불가 → 규칙 문장화가 방침이지만 1인칭 신호가 더 줄 수 있다).
🔴 **운영자 확인 필요 — `butter-tteok` 일화와 기록이 어긋난다:** 본문 *"Every cafe we've bought this from … same counters, same trays"*·"카운터에서 산 6,000원"인데 9-05에 회수된 기록은 **배달의민족 배달 4건(2026-05~07)뿐**이다. 판사 major도 여기(카페명·동네·월). 매장 방문 구매가 실제로 있었는지 Ki 답이 먼저.

**9-28 추가 (운영자 답):** ①push ✅ `173db6e` 배포 success. ②`butter-tteok` — **매장 구매도 있었다**(Ki 확인) → "same counters, same trays" 문장은 사실, 유지. 배민 4건과 병행. ③`labels` 쌀과자 일화 — **기억 없음** → 방침대로 규칙 문장으로 교체. 이어 재롤이 잡은 **포카칩 오리지널 공유 라인 경고**(같은 브랜드가 밀 맛을 만든다 → 같은 제조시설 줄 확인) · 양조간장 카테고리에 소비자원 출처 추가. `labels` 판정 2롤 = 9.5/9 → **9/9.5** (major 0, minor만) — 여기서 멈춤. 남은 싼 것: 변경이력을 글 끝으로(butter 는 이걸로 통과) · FAQ 1 길이(~200단어) · '국제 기준' Codex 출처.

🔴 **Harness Eval 이 9-07 부터 5연속 실패였다 — HANDOFF 는 "CI 🟢"라고 적고 있었다.** `content-001`(발행글 전부 현재 해시 PASS 판정) 게이트. 9-07 해시 불일치로 시작 → 지금은 `phrases`·`labels` FAIL + **`restaurants-seoul` 이 FAIL(9.5/7)인 채 운영자 결정으로 발행**돼 있어 **두 편이 PASS 해도 계속 빨갛다.** Deploy 는 별개 워크플로라 막지 않는다(= 빨간 게 일상이 되면 진짜 회귀를 못 본다). ▶ **운영자 설계 판단:** (a)운영자 승인 발행을 게이트가 인정하는 override 기록 도입 (b)NCGS 방법론 해결 전까지 restaurants-seoul 제외 (c)그대로 둠.

### ✅ 9-28 오후 — content-001 게이트 복구 (운영자 승인 (a)안)
- **`eval/gate-overrides.json` 신설** — FAIL 판정을 운영자가 승인해 발행한 경우만, **판정 해시 = 현재 글 해시 = 예외 해시**일 때 통과. 판정 기록은 손대지 않는다(FAIL·findings 그대로). 통과 시 `OVERRIDE:` 줄이 매번 찍힌다. 음성 테스트 3종(해시 불일치·사유 공란·글 1바이트 수정) 전부 막힘 확인. DECISIONS 2026-09-28.
- 첫 적용 = `restaurants-seoul`(9.5/7, NCGS 방법론 major — 별건으로 열려 있음).
- `phrases` **9.5/9.5 PASS**(로마자 일반화에 관찰 표시 · 간장 자료 2020년 명시) · `labels` **9.5/9.5 PASS**(변경이력 글 끝으로). → **발행 7편 = 판정 PASS 6 + 운영자 예외 1.**
- ⚠️ 로컬 `freshness`는 여전히 빨갛다(8-25부터의 선재 이슈, CI에선 통과) — 이번 범위 밖.

### ✅ 9-29 — 매장 페이지 두껍게: 구조 + 샘플 1곳 (모닐이네)
- 새 필드 `visits`·`details`(+`_ko`) → "What we found" 섹션 · **발행글이 `/place/<slug>` 로 링크한 글 자동 목록**("Featured in our guides", 8곳 즉시 적용) · 잠자던 `verified:"visited"` 배지 첫 점등. DECISIONS 9-29.
- 🔑 **`details` 는 이미 발행·판정된 문장만** 옮긴다(모닐이네 6줄 = restaurants·celiac·hidden·butter 에서). 확인된 게 없는 매장은 섹션을 비운다.
- 🔑 **방문 월은 파일 날짜로 못 뽑는다** — `mdls` 생성일은 복사일이다(쿠촐로 파일 2026-03 vs 실제 2025-07). 방문 월 정본 = restaurants-seoul 글(사진첩 GPS 기준).
- 🔴 모닐이네 `note_ko` 가 "…내부에서  ." 로 잘려 라이브에 나가 있었다 → 수정(`f1dd469`). 24곳 전수 검사 1건.
- ⚠️ **x-ake·FEEKE·Vegetus 사진 5장씩은 네이버에서 내려받은 것**(`025bda0`) — 우리 사진 아님, 저작권. 운영자 판단 대기(급하지 않음).
- 📅 **10-04(일) 13:30 쿠촐로 재방문(Ki·아내)** — NGK 캘린더에 체크리스트(GF 면 재료·따로 삶는지·생선 밀가루·메뉴판/영수증 직촬). 다녀오면 사진·메모로 쿠촐로 "What we found" + restaurants 단락(재채점) + IG 초안. **메뉴판·와인셀러·프라이빗룸 사진은 네이버 것 → 직촬로 교체.** 그 전엔 쿠촐로 확장 보류.
- ▶ 다음: 방문 월 확인된 곳부터 확장 — cucciolo(2025-07) · grain(2026-01·03) · 6day(2025-11) · ssal-tongdak(월 미기록). 문장 원천 = restaurants-seoul 해당 단락.
- ⚠️ 로컬 스크린샷: `npx playwright screenshot` 은 캐시 브라우저 버전 불일치로 실패 → `chromium_headless_shell-1217` 을 `executablePath` 로 지정하면 된다.

**▶ 순서 (운영자 승인 9-27):** ①정리 ✅ → ②FAIL 4편 ✅(4→0, 9-28) → ③매장페이지 두껍게 / 베이커리 스텁. ⏸️ **고추장 레시피 = 보류**(9-28 Ki: *"너무 막막하다"*) — 다시 꺼내지 말고 Ki 가 열 때까지 둔다.

## 📌 열린 항목 (2026-10-06 아카이브에서 승계 — 원문·근거는 `docs/archive/HANDOFF-2026-07-to-09.md`)

**SEO·수익**
- 🔴 **매장 상세 24곳 = `noindex, follow` + sitemap 제외 상태**(8-18, AdSense "low value" 대응 — 색인 37p 중 24p가 템플릿 반복물이었다). **고유 콘텐츠가 충분해지면 둘 다 되돌린다**(코드 주석에 사유). 9-29 "What we found" 보강이 그 경로다 → 몇 곳이 채워지면 매장별로 index 복원을 판단.
- AdSense 재심사(8-18 신청) 결과 미기록. 재반려 시 남은 원인 = 발행 글 절대량.
- AI 노출 검증 대기(8-25 robots 개방): ChatGPT·Perplexity 직접 질의 + GA4 "AI Assistant" 추이. ⚠️ `Google-Extended` 차단이 AI Overviews 에 영향 주는지 1차 확인 실패 — Gemini 노출을 목표로 하면 이 줄부터.
- 스텁 2편: `korean-bbq-gluten-free-guide`(118w) · `gluten-free-bakeries-cafes-seoul`(126w). 보류 = 커머셜 인텐트 글 `gluten free korean pantry`(`~/.claude/plans/1-frolicking-starlight.md`).

**매장 데이터**
- 영업 점검 잔여(8-21): 인스타 없는 8곳(237·blu-seoul·benir·francois·dark-and-light·rami-scone·6day-chicken·cucciolo)은 전화 확인 → `verified: "called"`. glunic·los-dias 는 `business_discovery` 조회 실패(⚠️ 폐업 신호 아님). 매장 IG 휴면(>60일) 알림 자동화 미착수.
- sunny-bread 복원 조건 = 상수/용산 동일 매장 여부 + GF 취급 확인(방문·전화).
- ⚠️ x-ake·FEEKE·Vegetus 사진 = 네이버 다운로드(`025bda0`) — 우리 사진 아님. **8-18 IG 메모의 "X-AKE 커버 후보"도 이 네이버 사진이다** → 게시 전 판단 필요.

**콘텐츠 잔여**
- 판사 반론 미해결(8-27): 로마자 제거 → 핵심 **용어**(밀떡 등)의 검색·발화 가능성. 운영자 방침 우선이라 유지 중(memory `feedback_show_dont_pronounce`).
- butter-tteok `<!-- IMG -->` 슬롯 비어 있음(사진 대기). 글별 minor 는 `eval/judgments/<slug>.json` findings 가 정본.
- 운영자 확인 대기: Cafe Lab 통화(2025 여름) 미사용 소재.

**인스타**
- 다음 게시는 커버 큐레이션부터(절차 = 아카이브 8-18 「📸」: 전수 육안 확인 → 1080 cover → 크롭 확인 → 운영자 승인 → 게시). 캡션 도시 태그 버그는 고쳤으나 **평택 건은 서울 태그로 이미 게시됨(4/8)**.
- `DdAXUWUCYBL` 해시태그 누락 — Ki 가 앱에서.

## 현재 상태

- **마지막 업데이트:** 2026-12-04 17:32
- **작업자:** Claude Code
- **마지막 커밋:** `315dd33` docs(plan): 첫 주 A-1·A-2 체크포인트 + 12/5 push 승인 항목
- **브랜치:** main
- **CI:** 🟢 **Harness Eval 9-28부터 8연속 success**(마지막 10-22 `1476152` · 9-07~9-27 실패는 9-28 `gate-overrides` 도입으로 복구 — 상단 9-28) · Deploy 🟢(마지막 10-22) — 10-27 `gh run list` 확인. ⚠️ 단 **로컬 `eval-runner`는 7/8** — `harness-001` freshness가 선재 이슈로 빨갛고, **CI는 임계값 5.0 회귀 판정이라 이걸 잡지 않는다**. 이전 기록 8/8 — content-001 포함 전원 녹색 (5편 PASS). baseline 갱신됨(`content-001,1,1`), 이제부터 회귀 감지가 실제로 작동한다
- **✅ 이미지 79/79 resolve** (`node scripts/check-images.mjs live`, 08-20 확인) — "알려진 이슈"에 남아 있던 **cafe-pepper 404 4건은 08-07 `c53196b`로 이미 해소된 스테일 항목**이었다(원인은 `build_places`가 `.jpg` 원본까지 스캔해 없는 Cloudinary id를 만든 것, 83→79 참조). 목록에서 제거함. "IG 토큰 만료 추정"도 08-12 재인증(2026-11-10까지)으로 해소 → 제거.
- **🔧 post-commit 훅이 두 층에서 고장나 있었다 (08-20 수정)** — ①**명령 매칭**: `grep -q "^git commit"`이 **가장 흔한 `git add … && git commit …` 형태를 통째로 놓쳤다.** 08-07 이후 훅은 사실상 거의 돌지 않았다 → 부분 일치로 완화(오탐 최대 피해 = 필드 세 줄 갱신). ②**앵커 결번**: 세 필드 중 `- **마지막 커밋:**` 라인이 문서에 아예 없어 갱신 대상이 없었다 → 라인 신설. **08-07에 "조용히 exit 0 하지 말고 stderr로 알리게" 고친 설계는 제대로 작동했다 — 실패한 건 알림을 읽는 쪽이었고, 그나마도 ①때문에 경고조차 뜨지 않았다.** ⚠️ 이 훅은 커밋 직후 문서를 고치므로 **워킹트리를 항상 한 스텝 dirty하게 남긴다**(다음 커밋에 딸려가는 것이 정상 동작).
- **⚠️ 빌드 노이즈:** `npm run build`가 `data/places.json`의 `updatedAt` 24건을 빌드 시각으로 갱신한다(내용 무변경). 커밋 전 `git checkout data/places.json`으로 걷어낼 것
- **healthcheck 잔여 경고 1건:** `Data: addressEn — 1 place` = **sunny-bread**. 🔴 이 매장은 주소만 빠진 게 아니라 **상호(우리 데이터 `Sunnyhouse` vs 실제 브랜드 써니브레드)·동네(한남 vs 후암)·영업 상태가 전부 미확인**이다. HappyCow에 `CLOSED: Sunny House`와 `Sunny Bread - Huam`이 별도로 존재 = 이전 정황. 공식 사이트는 네이버 modoo 서비스 종료(2025-06-26)로 소멸, 네이버 플레이스·HappyCow는 봇 차단 → 웹으로는 확정 불가. **237에 이은 두 번째 상태 불명 매장.** 위키에 게시 금지 표시함. ▶ 운영자 확인 필요
- **🔍 구조적 관찰:** 24개 매장의 **영업 상태를 아무도 검증하지 않는다.** healthcheck는 URL 200만 보고, 매장이 실제로 장사하는지는 안 본다. 한 세션에서 2건(237 휴업·sunny-bread 이전 의심)이 나온 걸 보면 더 있을 가능성이 높다. 24곳 일괄 점검이 필요한 시점
- **참고:** CLAUDE.md의 "next-on-pages 빌드 시 `output: 'export'` 필요" 노트는 현행 next.config.mjs와 불일치(스테일) — 실제 config엔 없음, pages:build 정상 동작 확인됨(08-13)
- **점수 진단(2026-07-24, 별도 전문가 평가):** 웹 5.3/10, PM 4.3/10 — "자산 품질은 7, 운영 규율은 3.5". 갭은 대부분 *이미 시작한 것의 완성*.

## 🎯 북극성 목표 (2026-07-30 설정) — 월 $100+ (6개월 내)

프로젝트 goal = **월 $100+ 수익** (목표 유지, ETA 정직하게 6~9개월). 여행자·집밥 균형. **병목=트래픽**(~10 PV/day). **로드맵 v2 = 3-에이전트 평가(전략·PM·적대적 회의론)로 6.5~7.0→전원 9.5/10까지 개선.** 전체: `~/.claude/plans/noble-discovering-aho.md` "💰 목표: 월 $100" 섹션. 메모리: `project_goal_100_month`.
- **핵심 전략(v2):** ① $100은 **stretch(P25~P35)**, 6개월 성공=P50 $40~70+수익 증명(이탈 방지 재정의). ② **AdSense 분리**(재반려 가정, upside only). ③ 여행 **보험(SafetyWing/Genki) 리드 채널**($10~25, 셀리악 fit) > 호텔 > eSIM. ④ 제품은 **iHerb(5~10%)+쿠팡**, **Amazon 보류**(180일 3판매 종료 규칙). ⑤ **M3 결정 게이트**(오가닉 ≥50/day·인덱싱 ≥8·클릭볼륨 → Plan B 분기). ⑥ **비-SEO 헤지**(Pinterest·이메일·IG, 콘텐츠 세션에 얹어 무추가 시간). ⑦ 커머셜 인텐트 글(best eSIM·pantry kit·GF hotels).
- ✅ **쿠팡 4개 링크 `rel="sponsored"` 추가** (07-30, M1 위생) — `app/guide/page.js`.
- ✅ **`AffiliateBox` 컴포넌트 신설 + 쿠팡 클릭 추적** (07-31, M1) — `app/components/AffiliateBox.js`(client, rel=sponsored·이중언어·고지·`trackEvent(link_type:affiliate)`). /guide 쿠팡 블록을 이 컴포넌트로 리팩터 → **기존엔 추적 0이던 제휴 클릭이 이제 GA4로 측정**(KPI 공백 해소). iHerb/SafetyWing/Airalo 링크는 이 패턴에 items만 추가하면 됨.
- **수익화 다음(제가 가능):** 이메일 opt-in(서비스 선택 필요 — Buttondown/ConvertKit 무료). **운영자 필요(가입):** SafetyWing/Genki·Airalo·iHerb → 링크/ID 주면 AffiliateBox items로 삽입. **최우선은 여전히 콘텐츠(트래픽).**

## 미완료 / 다음에 할 작업 (P1 리밸런싱 — 요리·식재료 우선)

목표 운영 모델: **주 4~6시간, 주 1회 90분 세션 = 배포된 1개 산출물.** 절대 커밋/push 없이 세션 종료 금지.

| 우선순위 | 작업 | 비고 |
|----------|------|------|
| 1 | **#2 레스토랑 초안 재프레이밍 발행** ("personally tested" 제거 → curated/티어) + **237 폐업/이전 확인 후 데이터 정리** | 초안은 `content/blog/gluten-free-restaurants-seoul.md`(현 upcoming) |
| 2 | 요리/식재료 스텁 완성 (주 1편): ~~reading-korean-food-labels~~ ✅(07-30) · ~~convenience-store-snacks~~ ✅(07-31) → **다음: gochujang(이모님 레시피 확보 후) 또는 커머셜 인텐트 글**(best eSIM·pantry kit) | 위키 `concepts/`로 write-ready |
| 3 | **`/shop` 도구 연결** (P2→승격, 반나절): CU 가이드 플래그십 + HACCP 보조, disclaimer 전면, 이미지 hotlink 처리 | 컴포넌트 이미 완성 |
| ~~4~~ | ~~이모님 수제 고추장 레시피 캡처~~ ⏸️ **보류(9-28 Ki)** — 막막하다. Ki 가 열 때까지 제안 목록에서 뺀다 | #9 |
| 5 | 포지셔닝 재구성 — 홈/nav ✅완료(07-29). **잔여: About 카피 3축 리프레이밍**, IG 토큰 갱신+백로그, 커뮤니티 시딩 | 콘텐츠 쌓인 뒤 |
| ~~6~~ | ~~배포 후 PSI 모바일 재측정~~ ✅완료(07-29): LCP 9.4→1.7s, orange→green (위 참조) | — |

## P2 (트래픽 100 PV/day 도달 후 — park)

- GF 제품검색 `/products` (11MB 데이터 슬리밍 후) — crown jewel, 지금은 커밋만 됨/미연결
- 인텐트 기반 수익화(제휴)로 AdSense 대체. AdSense는 Auto Ads 켜둔 채 KPI를 인덱싱 페이지·오가닉 세션으로.

## 알려진 이슈

- About 페이지: EN 개인 서사 있음, KO 미번역 (3편 발행 후 선별 번역 예정)
- ~~🔸 `<title>` 접미사 중복~~ → ✅ 이미 해소(12-04 빌드 확인: `SITE_NAME` = 「No Gluten Korea」, 글 제목 51~65자). 남은 것: 홈 `<title>` 77자(「No Gluten Korea \| Gluten-Free Living in Korea — Cooking, Ingredients & Dining」) — SERP 잘림 후보.
- 🔸 **블로그 글에 이미지 0** — 스낵/라벨 글은 실사 있으면 스니펫·신뢰도 상승 (버터떡 사진과 함께 처리)

## 컨텍스트 노트

- 매장 24개, 위키 50페이지, 인스타 9건 게시(04-21 중단)
- push = 자동 배포 (`.github/workflows/deploy.yml` → Cloudflare Pages `noglutenkorea`)
- 도메인 noglutenkorea.com (구 gluten-free-korea.pages.dev 폐기)
- 재개 전략·개선안·평가: `~/.claude/plans/noble-discovering-aho.md`
- 블로그 9편 시리즈 계획: `NoGlutenKorea/operations/블로그 시리즈 계획.md` (단어 수 목표 1,200~1,500으로 하향)
