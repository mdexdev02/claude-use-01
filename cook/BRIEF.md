# Brief: 한성잇! 와이어프레임 v3 (개선안)

Target: Figma "와이어프레임 v2" 화면의 UX/UI 분석 → 유사 서비스 레퍼런스 → 원본은 그대로 두고 같은 파일에 새 페이지 "와이어프레임 v3 (개선안)"으로 최대한 깔끔한 개선 화면 제작. Stack: Figma (use_figma), 분석 문서는 Markdown.
References: cook/refs/ — O01.. = v2 원본 화면 캡처(UX 기준), R01.. = 유사 서비스 실제 화면(Mobbin 등). 원본 UX는 그대로, 마감 품질은 레퍼런스 수준, 스타일은 자체.
Bar (UI 매핑): layout, spacing 9/10, hierarchy, typography 9/10, components, consistency 9/10, color 9/10, UX 보존(흐름, 상태, 분기 누락 0) 100%.
Calibration offset: none yet.
Rules: v2 페이지는 읽기만. 브랜드 블루 + Pretendard 유지. 선, 박스 줄이고 여백으로 구분, 화면당 핵심 행동 1개. 일러스트는 3D 아트토이 버전 사용. Slop ban list 적용.
Scope: 핵심 흐름 대표 화면 — 온보딩(05–09) → 홈(13) → 진로 플래너/로드맵(14) → 트랙(15) → 강의 정보(16) → 교내 시설(17) → 한성잇 AI(18) → 내 계정(19–20). 데스크톱 1440×900.
Time: cap 4h. Started: 2026-12-19 11:55 UTC.
Deliverable: ① docs/ux-analysis.md ② 레퍼런스 목록 ③ Figma v3 페이지. 라운드마다 캡처 전달.
Permissions: Figma — 새 페이지에만 쓰기. git push — 작업 브랜치만. 외부 공개 없음.
User's words: "지금 올라와있는 페이지 ux랑 ui화면 분석해주고 우리 서비스와 비슷한 유사 레퍼런스 찾아줘 … 최대한 깔끔한 디자인으로 원본 유지하고 따로 개선 페이지 만들어줘 기존 페이지에 있던 ux도 참고해주고" / "엥 안만든거아냐?" → 기본값으로 진행.

Round 12 scope (2026-12-26): unslop nine passes and docs/design-system.md section 8 on the whole v4 page 265:909. User said to apply directly, so no question before editing. v2 and v3 pages stay untouched.

Round 110-111 scope (2026-12-27): finish all open fixes, rebuild the design system page from what the v4 screens use, delete unused parts the agent made, compare with the spec, walk every flow and fix duplicates. Parts the owner made stay. v1, v2 and v3 pages stay untouched.

Round 112-113 scope (2026-12-27): owner's list on v4 (planned credits, dropdown filters, syllabus popup, building card buttons, no dotted background, no error report link, modal line and lighter values), one style for all small parts and graphics, the teammate's recent comments, and a separate improved version on a new page "와이어프레임 v5 (개선안)". v4 keeps its flow. No questions during the run.
