# Design Review: 한국어 줄바꿈 검토

**검토일**: 2026-03-02  
**대상**: `/` (홈 페이지 전체, 한국어 로케일)  
**Focus**: 한국어 줄바꿈 자연스러움

## 요약

전체 페이지를 한국어 로케일로 시각 검토한 결과, 총 5건의 줄바꿈 문제가 발견되었습니다.  
가장 심각한 문제는 한국어 음절 중간에서 단어가 쪼개지는 경우로, CSS 기본 `word-break` 설정이 한국어에 최적화되어 있지 않은 것이 근본 원인입니다.  
`word-break: keep-all`을 적용하면 2·3·5번 이슈를 일괄 해결할 수 있습니다.

---

## Issues

| # | 위치 | 현재 출력 | 문제 | 심각도 | 파일 |
|---|------|-----------|------|--------|------|
| 1 | ProspectSection — h2 헤드라인 | `모든 플랫폼에 딱 맞` ↵ `는 게시물` | **"맞는"이 음절 중간에서 분리** — "맞" / "는" 으로 쪼개짐 | 🔴 Critical | `ko.ts:89`, `ProspectSection.tsx:120` |
| 2 | GlowUpSection — Channl과 함께 소제목 | `오디언스를 성장시` ↵ `키는데 필요한 모든 것` | **"성장시키는"이 음절 중간에서 분리** | 🔴 Critical | `ko.ts:107`, `GlowUpSection.tsx:151` |
| 3 | FeatureCardsSection — card1 본문 | `캘린더 뷰, 대량 예` ↵ `약까지 —` | **"예약까지"가 음절 중간에서 분리** | 🟠 High | `ko.ts:78-79`, `FeatureCardsSection.tsx:52-53` |
| 4 | GlowUpSection — Channl 없이 소제목 | `기존 콘텐츠 관리` ↵ `방식` | "방식" 한 단어만 다음 줄로 고립 (orphan) | 🟡 Medium | `ko.ts:105`, `GlowUpSection.tsx:129` |
| 5 | GlowUpSection — with 항목 #1 | `게시물 몇 초 만` ↵ `에` | **"만에"가 분리** — "에"만 다음 줄로 | 🟡 Medium | `ko.ts:115`, `GlowUpSection.tsx:154` |

---

## Criticality Legend
- 🔴 **Critical**: 음절/형태소 중간에서 단어가 분리되어 가독성이 크게 손상됨
- 🟠 **High**: 눈에 띄는 줄바꿈 오류로 UX 품질 저하
- 🟡 **Medium**: 어색하지만 의미 전달에는 지장 없음

---

## 근본 원인

한국어 CSS 줄바꿈의 기본 동작(`word-break: normal`)은 음절 경계에서 자유롭게 분리합니다.  
한국어에서는 `word-break: keep-all`이 표준으로, 어절(띄어쓰기 단위) 중간에서의 분리를 막아줍니다.

---

## 권장 수정 방법

### 방법 A — 글로벌 CSS 적용 (권장, 이슈 2·3·5 일괄 해결)
`src/index.css`의 `.font-body` 또는 전체 body에 추가:
```css
:lang(ko) {
  word-break: keep-all;
}
```
또는 Tailwind 커스텀 클래스로:
```css
.break-keep { word-break: keep-all; }
```

### 방법 B — 이슈별 명시적 `\n` 수정

| 이슈 | 현재 값 | 수정 값 |
|------|---------|---------|
| #1 ProspectSection h2 | `'모든 플랫폼에 딱 맞는 게시물'` | `'모든 플랫폼에 딱 맞는\n게시물'` + `whitespace-pre-line` 추가 |
| #4 GlowUp withoutSubtext | `'크리에이터에게 확장이 불가능한 기존 콘텐츠 관리 방식'` | `'크리에이터에게 확장이\n불가능한 기존 콘텐츠 관리 방식'` |

---

## ✅ 정상으로 확인된 줄바꿈

| 섹션 | 텍스트 | 상태 |
|------|--------|------|
| HeroSection h1 | `링크 하나로` / `모든 플랫폼에 맞는` / `소셜 포스트 생성` | ✅ 자연스러움 |
| ProblemSection h2 | `매번 같은 콘텐츠를` / `플랫폼마다 다시 쓰느라` / `지치셨나요?` | ✅ 자연스러움 |
| ProblemSection cardTitle | `지루하고` / `시간만 빼앗기는 작업` | ✅ 자연스러움 |
| SolutionSection cardTitle | `더 똑똑한 AI,` / `더 넓은 도달` | ✅ 자연스러움 |
| LeadsSection h2 | `자동으로 예약하고` / `발행하세요` | ✅ 자연스러움 |
| SkyCTA headline | `콘텐츠 팀 없이도 콘텐츠 팀처럼 발행하세요.` | ✅ 한 줄 |

---

## Next Steps (우선순위)

1. 🔴 **즉시**: `word-break: keep-all` 글로벌 적용으로 이슈 2·3·5 해결
2. 🔴 **즉시**: `ko.ts:89` `prospect.headline`에 `\n` 추가 + `ProspectSection.tsx:120` h2에 `whitespace-pre-line` 추가
3. 🟡 **선택**: `ko.ts:105` `glowUp.withoutSubtext` 문구 단축 또는 `\n` 추가
