# Cook ledger: Figma 웹UI 수정본

Copy this to `cook/ROUNDS.md` at the start of a run. Keep the header current. Add one round entry per round, newest at the bottom. Label every number as measured or eyeballed.

Started: 2026-12-19 17:17 UTC
Time: floor none | cap 1.5h (ends 18:47 UTC)
Bar: layout 99.9 | typography 99.9 | color 99.9 | components 99.9 | readability 99.9 | motion n/a
Calibration offset: [none yet] (from [user estimate, date])
Usage: [5h window], about 20% per hour, never 100%
Gate: stills approved [no] | final render [not started]
Best so far: round [N], `cook/stills/r[NN]/`, [commit or snapshot]

## Decisions

Made without asking, one line each.
- 17:17 no references: 원본 웹UI 화면을 before(왼쪽)로, 수정본을 after(오른쪽)로 비교, because 사용자가 참고 이미지를 주지 않음(기본값)
- 17:17 critic은 절대 품질(최상위 B2B SaaS 웹 대비)로 채점, because 참고 이미지 유사도는 측정 불가

## User feedback inbox

Exact words. Close an item only when a still or clip proves it.
- 17:17 "Figma 웹UI 수정본 다듬기로, 나머지는 기본값" | intake | done

---

## Round [NN]

Time: [start] to [end] | total elapsed [h]
Usage: [% of window at the end of the round, or "not readable"]
Focus: [shot and dimension], because [user feedback / lowest score / largest gap]

Changes:
- [what changed, where]

Stills: `cook/stills/r[NN]/` | Side by side: `cook/compare/r[NN]/`

Scores, eyeballed: critic median after calibration ([n] critics, [models or "same model"])

| Shot | Comp | Light | Color | Materials | Detail | Motion | vs last round |
|---|---|---|---|---|---|---|---|
| S01 | | | | | | | |
| S02 | | | | | | | |

Raw critic medians before calibration: [ ]
Own score (logged, never decides): [ ]

Measured (command and result):
- [color check S01: saturation delta [+/-0.00], brightness delta [+/-0.00]]
- [render: [N] s per frame at [resolution], [N] sub-frames]

Not checked this round:
- [what, and why]

Top gaps from critics:
1. [shot, region, what is wrong, what to change]
2. [ ]
3. [ ]

Progress note sent: [time]
Stop check: bar [no] | floor [no] | stills approved [no] | final checked [no] -> [next round / ship / stop at cap]
Next focus: [ ]

## Round 00 (baseline: 이전 세션 수정본 상태)

Time: 17:17 to 17:19 | total elapsed 0.0h
Usage: not readable
Focus: 기준 측정

Stills: `cook/stills/r00/` | Side by side: `cook/compare/r00/` (왼쪽 원본 웹UI, 오른쪽 수정본)

Scores, eyeballed: critic mean of 2 (opus general-purpose, sonnet), no calibration offset yet

| Shot | Layout | Type | Color | Components | Readability |
|---|---|---|---|---|---|
| S01 타임테이블 | 76 | 72 | 78 | 71 | 63 |
| S02 작업목록 | 76 | 75 | 81 | 76 | 72 |
| S03 진행보드 | 79 | 77 | 76 | 76 | 73 |
| S04 조직설정 | 75 | 74 | 78 | 67 | 69 |
| S05 마이페이지 | 72 | 74 | 81 | 73 | 76 |
| S06 온보딩 | 74 | 71 | 78 | 72 | 64 |
| S07 알림창 | 80 | 76 | 73 | 76 | 75 |
| S08 랜딩 | 82 | 80 | 85 | 82 | 75 |
| S09 작업등록 모달 | 70 | 73 | 76 | 72 | 67 |

Critic spread >10 on several cells (opus critic harsher by about 8-12). Both critics estimated px sizes from downscaled 1920→960 images, so "10-12px text" claims are invalid: measured sizes in Figma are 14-18px body, 32px titles (use_figma read, measured).

Top gaps from critics (verified against Figma before acting):
1. S01 시간축 라벨 순서 오류(09,10,12,1,2,11,3,3) - real, fixed in r01
2. S01 회색 블록 텍스트 손으로 자른 문자열("인덕션 설..", "09:00 - 11:0") - real
3. S07 알림 분류 색 의미 불일치(수락 완료 보라/파랑), 완료 보고 문구가 "취소되었습니다" - real
4. S05 카드 오른쪽 빈 공간, 이름 불일치(사이드바 오르빗 vs 입력 김운영) - real
5. S06 회색 박스 3중 중첩 - real
6. S03 지연 배지가 작업중과 같은 앰버 계열 - real
7. S09 모달 중앙 정렬 안 됨 - false (x=292, w=1337 → 정확히 중앙, measured)
8. S04 드롭다운 그림자 없음 - false (이미 drop shadow 있음, measured); 대신 행별 select x 불일치(196 vs 200) 발견 - real

---

## Round 01

Time: 17:19 to 17:23 | total elapsed 0.1h
Usage: not readable
Focus: 데이터/문구 오류와 상태 색 의미(가장 낮은 readability 셀: S01, S06, S09)

Changes:
- 타임테이블 시간축 라벨 18개 프레임: 09:00~16:00 24시간제로 통일
- 좁은 일정 블록: 손으로 자른 텍스트 51개를 원문으로 복구 + 말줄임 처리, 제목이 상태 배지 밑으로 들어가던 7개 블록 폭 조정
- 접힌 대기함 레일: 세로로 쪼개진 "대/기/함" → 가로 "0건 / 대기함" (5개 프레임)
- 알림창: 분류 색 의미 통일(신규 배정 브랜드 보라, 일정 변경 앰버, 취소·거절 빨강, 수락 완료·완료 보고 초록) 56개, 시간 표기 "오후 3:15"/"10.01 오후 3:15"로 통일 24개, 완료 보고 문구 수정 8개
- 지연 배지: 보조 배지임을 드러내는 아웃라인 스타일(흰 바탕, 주황 테두리) 14개 인스턴스 (DS 원본 컴포넌트는 그대로)
- 마이페이지: 설정 열 너비 960px, 입력값 이름을 사이드바와 같은 "오르빗"으로
- 온보딩: 안쪽 회색 박스 제거(표면 3겹 → 2겹)
- 작업목록 페이지 표시 "15건 중 5건" → "25건 중 5건"(5페이지와 일치), 18개
- 조직설정 행별 직원유형 select x 위치 통일(11개 프레임)

Stills: `cook/stills/r01/` | Side by side: `cook/compare/r01/`
Scores (2-critic mean, A opus / B sonnet):

| Shot | layout | type | color | comp | read |
|---|---|---|---|---|---|
| S01 | 80 | 79 | 83 | 75 | 70 |
| S02 | 81 | 81 | 79 | 79 | 74 |
| S03 | 81 | 79 | 77 | 77 | 72 |
| S04 | 81 | 80 | 81 | 74 | 74 |
| S05 | 66 | 77 | 83 | 77 | 76 |
| S06 | 76 | 80 | 84 | 78 | 76 |
| S07 | 83 | 82 | 81 | 81 | 80 |
| S08 | 87 | 82 | 85 | 85 | 79 |
| S09 | 77 | 79 | 82 | 77 | 76 |

Delta vs r00: 대부분 +3~+8. S05 layout -6 (960px 열이 미완성으로 읽힘 → r02에서 되돌림).
Both critics agree weakest = 데이터 정합성(탭·KPI·패널 숫자 모순, 시간 블록과 라벨 불일치) and 화면 이름 불일치(타임 테이블/타임테이블, 알림창/알림함).
Not acting on: S08 '가치 제안 문구 추가'(새 카피 창작 = 기획 영역, 원본 의도 밖), 문서 아이콘 스타일(사용자 보류 항목).

---

## Round 02

Time: 17:25 to 17:30 | Focus: 데이터 정합성·명칭 통일 (두 비평가 공통 최약점)

Changes:
- 상태 용어를 디자이너 정책(등록/배정됨/작업전/작업중/완료/취소)으로 통일: 수락대기·배정 대기→배정됨, 수락됨→작업전, 작업완료→완료, 대기중→등록, 취소됨→취소 (63곳). "확정"은 실제 상태에 따라 뜻이 달라 유지
- 화면 이름 통일: "타임 테이블"→"타임테이블"(20), 페이지 제목 "알림창"→"알림함"(8) — 사이드바 메뉴명 기준
- 진행보드 숫자 정합: 24 = 등록1+배정됨2+작업전2+작업중8+완료10+거절1. KPI 완료 15→10, 탭 숫자 25곳, 전각 숫자 "８"→"8"
- 지연 배지: 빨강 아웃라인(작업중 주황과 분리), 진행보드에선 작업중 행 1개만 표시(KPI 지연 1과 일치), 완료 행의 지연 제거
- 배정됨 칩: 등록(회색)과 구분되는 파랑 (10개, 수정본 인스턴스 오버라이드, DS 원본 그대로)
- 타임테이블: 블록 시간 표기를 실제 위치에서 계산(10분 단위) — 18개 프레임. S01 현재선 09:50으로 이동해 작업중/작업전 상태와 일치. 기사 이름 다양화(108)
- 접힌 대기함 "0건"→"5건"(펼친 상태와 일치)
- 표 행 데이터 다양화: 고객·기사·시간·작업명·수정일 (529곳, 72개 열)
- 조직설정 필터 숫자를 실제 행에서 계산(7/7/0 — '직원' 필터 선택 상태와 일치)
- 마이페이지: 열 폭 원복(전체 폭), 인사말을 제목 아래 부제로 이동, 역할 배지 역할별 색(총 관리자 보라/직원 회색)
- 온보딩 CTA: 화살표를 라벨 뒤로, 건너뛰기 대비 상향

Stills: `cook/stills/r02/` | Side by side: `cook/compare/r02/`
Scores (A opus / B sonnet, mean):

| Shot | layout | type | color | comp | read |
|---|---|---|---|---|---|
| S01 | 71 | 71 | 73 | 65 | 65 |
| S02 | 71 | 74 | 75 | 72 | 73 |
| S03 | 75 | 76 | 75 | 71 | 76 |
| S04 | 71 | 74 | 75 | 66 | 71 |
| S05 | 71 | 76 | 76 | 71 | 76 |
| S06 | 69 | 72 | 73 | 67 | 66 |
| S07 | 71 | 75 | 72 | 69 | 72 |
| S08 | 77 | 79 | 79 | 78 | 76 |
| S09 | 70 | 74 | 74 | 67 | 71 |

Calibration note: critic B moved +0~+6 vs r01 on most shots; critic A (fresh opus) scored 12-20 lower than r01's opus on the same-or-better screens (S08 was untouched and dropped 86→68). That gap is critic variance, not regression. Real new findings taken into r03: weekday 10.21=수 (fixed), hour labels centered between lines (ambiguous axis), table rows not time-sorted, notification 12h vs 24h format, login copy 카카오-only with Apple button, KPI '진행중' vs tab '작업중'.
Known/deferred: 작업목록 배너 "대기함이 비었어요"(빈 상태 디자인으로 보고 유지), 문서 아이콘(사용자 보류).

---

## Round 03

Time: 17:33 to 17:38 | Focus: 두 비평가 r02 실측 지적 중 사실 확인된 것

Changes:
- 날짜 통일: 2026.10.21은 수요일 → "(토)"를 "(수)"로 19곳, 진행보드 "2026년 12월 18일 (오늘)"을 "2026년 10월 21일 (오늘)"로 5곳 (한 화면 세트 = 같은 '오늘')
- 타임테이블 시간축: 라벨을 칸 가운데에서 시각선 왼쪽 정렬로(09:00 글자 = 09:00 선) 67개
- 진행보드·작업목록 시간 열을 오름차순으로 정렬(45)
- 알림함: 24시간제로 통일(15:15 등, 24곳), '어제' 항목 날짜 10.01→10.20, 시각을 서로 다르게, 읽지 않은 2건만 연보라 바탕 + 메시지 굵게
- KPI "진행중"→"작업중"(탭·칩과 같은 용어, 5)
- 새 작업 등록 모달: 채워진 삼각형 캐럿 33개 → 다른 화면과 같은 선형 꺾쇠, 헤더 오른쪽 닫기(X) 4개
- 타임테이블 배정됨 칩 파랑(다른 화면과 같은 색) 7, 작업목록 배너 "대기함이 비었어요"→"대기 5건 · 거절 1건"(같은 화면에 거절 행이 있어 모순 제거)
- 로그인: "카카오 계정으로"→"소셜 계정으로"(Apple 버튼 공존), 안내 박스 본문 회색 118→88로 대비 상향
- 자체 오류 수정: 알림 연보라 바탕이 읽은 2건에도 들어간 것 되돌림

Stills: `cook/stills/r03/` | Side by side: `cook/compare/r03/`
Scores (A opus / B sonnet, mean):

| Shot | layout | type | color | comp | read |
|---|---|---|---|---|---|
| S01 | 75 | 74 | 77 | 70 | 70 |
| S02 | 71 | 74 | 75 | 73 | 76 |
| S03 | 77 | 78 | 75 | 74 | 79 |
| S04 | 75 | 75 | 74 | 68 | 74 |
| S05 | 73 | 76 | 78 | 74 | 78 |
| S06 | 73 | 74 | 76 | 72 | 70 |
| S07 | 74 | 77 | 74 | 73 | 77 |
| S08 | 82 | 81 | 82 | 79 | 79 |
| S09 | 72 | 72 | 76 | 70 | 72 |

Delta vs r02: +1~+6 (A up 2-10, B flat ±2). Plateau on polish-level fixes.
Post-score tweaks (not re-scored): 온보딩·조직설정 프레임의 연회색(118~155) 본문/표 머리글/각주 → 88 (123곳; 조직설정 프레임은 이름에 '유형'이 들어가 함께 적용됨 — 대비 상향이라 유지), 작업목록 "25건"→"24건"(진행보드 총 24와 일치, 5페이지 유지).

## Stop check (17:40, 1.1h left)
Bar 99.9 not met (best cell 82). Both critics' remaining top gaps are now structural, not polish: KPI 카드 구조, 표 열 폭·최대 너비 체계, 버튼/필터/칩 컴포넌트 체계 통합, 온보딩 스텝 표시·일러스트, 모달 2단 균형, 행 수(5→15~20). These change the designer's layout/IA and the DesignSystem — outside "원본 유지 + 수정본에서 통일·가독성 수정" scope without the user's say. Decision: stop the loop here and gate on user approval of the stills (Cook rule: no final deliverable before approval). Structural items handed to the user as an optional next round.

---

## Round 04 (user: "한다고" → 구조 변경 라운드 진행으로 해석)

Time: 17:42 to 18:10 | Focus: r03 비평가 공통 구조 지적

Changes:
- 진행보드 KPI 카드 20개: 숫자를 라벨 바로 아래 왼쪽 정렬(대각선 빈 공간 제거), 총 작업 카드를 검정→중립 회색(가장 덜 행동적인 지표가 가장 튀던 문제), 지연>0이면 연빨강 카드 + 빨강 숫자
- 진행보드 표 열 재배치(4개 프레임): 고객 573→600, 작업 727→810, 시간 1170→1230, 담당 기사 1725→1500 — 작업↔시간 450px 공백 축소
- 지연 칩: 아웃라인 → 다른 칩과 같은 채움형(연빨강), 14개
- 작업목록: 페이지네이션을 화면 바닥 → 표 바로 아래 20px로. 배너 숫자 진하게(SemiBold, #444)
- 온보딩 CTA: 알약+원형 화살표 → 앱 공통 사각 버튼(radius 8)+뒤 화살표
- 알림함: 읽지 않은 2건에 보라 점(분류 라벨 옆)
- Tried and reverted: 작업목록 5→10행. 첫 두 프레임이 다른 레이아웃이라 표가 프레임(1080)을 넘침(1363) → 되돌리고 페이지네이션 위치만 조정. 같은 화면의 상세/모달 프레임 13개도 5행이라 일관성 유지가 우선.
- Not done (designer input needed): 온보딩 스텝 표시 "3 / N" — 파일에 2·3단계만 있어 전체 단계 수 불명. DS 버튼·필터 컴포넌트 통합 — DesignSystem 페이지 수정 금지 규칙.

Stills: `cook/stills/r04/` | Side by side: `cook/compare/r04/`
Scores (A opus / B sonnet, mean):

| Shot | layout | type | color | comp | read |
|---|---|---|---|---|---|
| S01 | 73 | 70 | 73 | 67 | 66 |
| S02 | 71 | 72 | 76 | 73 | 75 |
| S03 | 77 | 75 | 73 | 73 | 76 |
| S04 | 72 | 73 | 72 | 65 | 71 |
| S05 | 70 | 73 | 76 | 72 | 76 |
| S06 | 67 | 70 | 72 | 65 | 65 |
| S07 | 72 | 74 | 73 | 68 | 73 |
| S08 | 77 | 76 | 77 | 77 | 75 |
| S09 | 72 | 72 | 76 | 67 | 72 |

Delta vs r03: -5~+2 (flat within critic noise; S08/S09 untouched this round yet moved -2~-5, so noise ≈ ±5).
Post-score fix: 읽지 않음 점 위치(라벨 상자가 넓어 행 중간에 떠 있던 것) → 시각 바로 왼쪽. S07 still refreshed.

## Stop (18:13, cap 18:47)
Two consecutive rounds flat within noise (r03→r04). Remaining critic asks need: DesignSystem component changes (버튼 높이·필터·칩 체계), product decisions (행 수/페이지 크기, 온보딩 총 단계, 로그아웃 중복 제거, 표 열 추가), or new content (로그인 가치 제안, 일러스트). Stopping and gating on the user.
