# Design Review Results: Home Page (/)

**Review Date**: 2026-03-02  
**Route**: `/` (Landing Page)  
**Focus Areas**: Visual Design · Micro-interactions / Motion

---

## Summary

Channl의 랜딩 페이지는 독창적인 컬러 팔레트와 섹션별로 개성 있는 카드 레이아웃을 통해 시각적으로 매력적인 인상을 줍니다. 그러나 잘못된 페이지 `<title>`, 깨진 에셋, 비기능적인 네비게이션 링크 등 **출시 전 반드시 수정해야 할 심각한 문제**들이 다수 발견되었습니다. 또한 아코디언 전환 애니메이션 누락, 마퀴 정지 기능 부재 등 미세 인터랙션 측면에서도 개선이 필요합니다.

---

## Issues

| # | Issue | Criticality | Category | Location |
|---|-------|-------------|----------|----------|
| 1 | 페이지 `<title>`이 "Woofly – Give Your Dog the Best Care..."로 잘못 설정되어 있음. 브랜드가 "Channl"인데 완전히 다른 제품명이 표시됨 | 🔴 Critical | Visual Design | `index.html:7` |
| 2 | `dalmatian-sit.svg` 파일이 19바이트 짜리 빈 파일 — FeatureCardsSection 노란 카드에서 이미지 대신 alt 텍스트가 표시됨 | 🔴 Critical | Visual Design | `src/components/FeatureCardsSection.tsx:69-70`, `public/dalmatian-sit.svg` |
| 3 | 페이지에 **Footer(바닥글)가 전혀 없음** — Copyright 문구, Privacy Policy, Terms of Service 링크, 회사 정보 등 SaaS 제품의 신뢰성에 필수적인 요소들이 모두 누락됨 | 🟠 High | Visual Design | `src/App.tsx` |
| 4 | 네비게이션 링크 3개(Features, Pricing, Contact us)가 모두 `href="#"`으로 연결되어 있어 클릭해도 아무 동작도 하지 않음 — 해당 섹션으로의 스무스 스크롤이 없음 | 🟠 High | Visual Design | `src/components/Navbar.tsx:3, 33-39, 77-83` |
| 5 | Tailwind v3에 존재하지 않는 `font-700`, `font-800` 클래스가 사용됨 — 스타일 적용 안 됨. `font-bold`, `font-extrabold`로 교체 필요 | 🟠 High | Visual Design | `src/components/Navbar.tsx:26`, `src/components/NotificationStrip.tsx:19`, `src/components/NotificationCard.tsx:34` |
| 6 | FAQ 아코디언 토글 아이콘 방향이 UX 관례에 반함 — 열린 상태일 때 ↓(다운 화살표)를 보여주고, 닫힌 상태일 때 →(오른쪽 화살표)를 보여줌. 표준은 닫힘=↓, 열림=↑ | 🟠 High | Micro-interactions | `src/components/FAQSection.tsx:42-50` |
| 7 | Vite 기본 파비콘(`/vite.svg`)이 그대로 사용됨 — Channl 브랜드 파비콘으로 교체 필요 | 🟠 High | Visual Design | `index.html:5` |
| 8 | FAQ 아코디언의 열기/닫기 전환 애니메이션이 없음 — 콘텐츠가 순간적으로 나타나고 사라지는 UX 단절감 발생. `max-height` 또는 `grid-rows` 트랜지션 필요 | 🟡 Medium | Micro-interactions | `src/components/FAQSection.tsx:53-57` |
| 9 | 모바일 햄버거 메뉴 드롭다운에 열기/닫기 애니메이션이 없음 — `{menuOpen && <div>}` 패턴 사용으로 즉각적으로 나타남. 슬라이드다운 또는 페이드인 전환 추가 필요 | 🟡 Medium | Micro-interactions | `src/components/Navbar.tsx:73-94` |
| 10 | 마퀴(Marquee) 텍스트에 **hover 시 정지 기능**이 없음 — 마퀴 UX 표준은 마우스 오버 시 `animation-play-state: paused`를 적용해 사용자가 콘텐츠를 읽을 수 있도록 하는 것 | 🟡 Medium | Micro-interactions | `src/components/MarqueeTicker.tsx` |
| 11 | `OffsetButton` 컴포넌트가 10개 이상의 파일에 동일하게 복사·붙여넣기 되어 있음 — DRY 원칙 위반으로 스타일 변경 시 모든 파일을 개별 수정해야 함 | 🟡 Medium | Visual Design | `ProblemSection`, `ProblemCardsSection`, `SolutionSection`, `FeatureCardsSection`, `ProspectSection`, `LeadsSection`, `GlowUpSection`, `SkyCtaSection`, `FAQSection`, `ContactSection` |
| 12 | 모든 `<button>` 요소에 `type` 속성이 누락됨 — form 안의 버튼은 기본값이 `type="submit"`이므로 의도치 않은 폼 제출이 발생할 수 있음. 비제출 버튼은 `type="button"` 명시 필요 | 🟡 Medium | Visual Design | 전체 컴포넌트 (`Navbar.tsx`, `HeroSection.tsx`, `ProblemSection.tsx` 등) |
| 13 | SkyCtaSection 텍스트(`#2A1858` 다크 네이비)가 중간 보라 그라디언트 배경(`~#7B55C8`)에 표시되어 대비 비율 약 4.3:1 수준 — WCAG AA 기준(4.5:1)에 근접하게 미달 | 🟡 Medium | Visual Design | `src/components/SkyCtaSection.tsx:178-183` |
| 14 | CTA 버튼 텍스트가 일관되지 않음 — "Try free today", "Try For Free", "Try for free", "Try free for 14 days" 등 같은 의미의 버튼이 제각각 다른 문구와 대소문자로 표시됨 | ⚪ Low | Visual Design | `HeroSection.tsx:42`, `ProblemSection.tsx:72`, `SolutionSection.tsx:23`, `ProspectSection.tsx:101`, `LeadsSection.tsx:132`, `SkyCtaSection.tsx:141` |
| 15 | 매우 긴 스크롤 페이지임에도 불구하고 **스크롤-to-Top 버튼**이 없음 — 사용자가 페이지 상단으로 돌아가려면 처음부터 스크롤해야 함 | ⚪ Low | Visual Design | `src/App.tsx` |
| 16 | ProspectSection + LeadsSection의 `sticky top-0` 패럴랙스 스택에 시각적 힌트가 없음 — 다음 섹션이 있다는 것을 사용자가 인지하기 어려움. 스크롤 인디케이터 추가 고려 | ⚪ Low | Micro-interactions | `src/App.tsx:30-40` |

---

## Criticality Legend

- 🔴 **Critical**: 기능을 완전히 망가뜨리거나 브랜드 신뢰에 심각한 손상을 주는 문제
- 🟠 **High**: 사용자 경험이나 디자인 품질에 중대한 영향을 미치는 문제
- 🟡 **Medium**: 눈에 띄는 문제로 반드시 개선 필요
- ⚪ **Low**: 있으면 좋은 개선 사항

---

## Next Steps (우선순위 순)

```mermaid
flowchart TD
    A[🔴 Critical 즉시 수정] --> A1["index.html title → 'Channl' 로 변경"]
    A --> A2["dalmatian-sit.svg 파일 교체 (실제 SVG 삽입)"]

    B[🟠 High 다음 스프린트] --> B1["Footer 컴포넌트 신규 생성 (Copyright, Privacy, Terms)"]
    B --> B2["Navbar 링크에 id 기반 스무스 스크롤 구현"]
    B --> B3["font-700/font-800 → font-bold/font-extrabold 수정"]
    B --> B4["FAQ 아이콘 수정: 닫힘=↓, 열림=↑"]
    B --> B5["파비콘 교체 → Channl 브랜드 아이콘"]

    C[🟡 Medium 개선 작업] --> C1["FAQ 아코디언 height 트랜지션 추가"]
    C --> C2["모바일 메뉴 슬라이드다운 애니메이션"]
    C --> C3["Marquee hover pause 기능"]
    C --> C4["OffsetButton 공통 컴포넌트로 추출"]
    C --> C5["모든 button에 type 속성 추가"]
```
