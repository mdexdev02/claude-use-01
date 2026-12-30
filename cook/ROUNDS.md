Started: 2026-12-19 11:55 UTC
Time: cap 4h
Bar (UI, per screen, critic median 0-10): layout/spacing 9 | hierarchy/type 9 | components/consistency 9 | color 9 | UX preservation 10
Calibration offset: none yet (no user estimate)
Usage: about 20% per hour, never 100%
Gate: stills approved [no] | final deliverable: Figma page "와이어프레임 v3 (개선안)" (already live in file; nothing to render)
Best so far: round 2, `cook/stills/r02/`

## Decisions

- 11:55 사용자 "엥 안만든거아냐?" → 인테이크 기본값 전부 채택.
- 11:57 Mobbin search_screens는 유료 플랜 필요 → WebSearch + 공개 웹사이트 1440 캡처(R01 toss, R02 circles, R03 duolingo, R04 linear)로 대체.
- 11:59 v2 화면은 #2855E5 + Pretendard를 실제로 씀(파일의 brand/blue #004AA1 변수, Noto 텍스트 스타일은 거의 미사용) → v3는 화면에 보이는 #2855E5/Pretendard를 기준으로 새 컬렉션 `한성잇 v3`·스타일 `v3/` 생성. 기존 변수·스타일은 수정 안 함.
- 12:00 상단바 제거, 로고·프로필을 사이드바로 → 세로 74px 확보.
- 12:05 AI 출처 카드에 임의 날짜("2026.03 개정")를 넣었다가 삭제: 확인 안 된 사실을 화면에 넣지 않기.
- 12:09 플래너 기본 화면은 정지 상태, 드래그는 별도 상태 프레임으로 분리(원본 UX의 드래그 상태 보존).
- 12:09 강의 상세 버튼은 원본대로 "진로 플래너 열기" 유지.

## User feedback inbox

- 12:50 (planner screenshot): "위에 요소끼리의 간격이 맞았으면 좋겠는데. 왼쪽 바, 가운데 학년 학기별 박스 랑 오른쪽 박스 간에 위에 거리가 맞았으면 좋겟고 선택한 과목안에 몇학점인지 있는 박스 색이 선택한 과목 박스색과 차이가 안나. 선택한 과목 박스 색 옅게 해주고 페이지 전체 백그라운드 색 그냥 화이트로 해줘 나머지 요소들은 배경색과 구분될 수 잇게 해줘 글고 왼쪽에 본인 상상부기 캐릭터랑 정보는 좀 더 칸이 줄어들면 좋을 것 같은데 그리고 바에서 가독성이 떨어져. 너무 나열돼서 뭘 봐야할지 모르겟어 구글 독스에서 쓰는 방식으로 가지치기처럼 큰 카테고리만 처음에 보여주고 선택하면 하위 요소들 선택할 수 있는 방식으로 수정" → addressed in round 8.

---

## Round 1 (12:06)
Focus: build core 4 screens (13 홈, 14 플래너, 16 강의, 18-1 AI) + tokens/components.
Measured (use_figma, all nodes): font sizes 26→7 (home), 19→6 (planner); text-style binding 0%→99%; variable-bound fills 1%→100%; stroked nodes home 28→3, planner 141→1. Home height 2145→1910.
Critic (1 fresh agent): home 7/7/6/6/7, planner 6/7/6/7/4, course 8/8/7/8/7, AI 7/8/8/8/9.
Top defects: planner lost 1학년 1학기 column; eyebrow labels; frozen drag state; quick links collapsed; 5-color chips; heatmap loud; chart no y-axis; course button label changed; AI header misaligned.
Self score: not decisive.

## Round 2 (12:12)
Fixes: 4 semester columns incl. 1-1 restored + semester chips (wrap); separate drag-state frame; eyebrows removed (meta inline); week strip one track; chips neutral except state; heatmap light ramp; y-axis 0/2/4시간; KPI "내역 보기"; schedule footer "다음 수업까지"; advisor CTA secondary + 다음 상담; sidebar: "2학년" + 6 inline quick links + 전체 12; nav padding 10→8; course: eyebrow→meta, header fill removed, search button→Enter, label "진로 플래너 열기"; AI: header aligned 760 column, "+ 새 대화", neutral source card.
Critic: pending.
Critic r2 (fresh agent): home 6/6/6/6/7, planner 7/7/6/7/8, drag 6/7/5/7/8, course 7/8/7/8/8, AI 7/8/8/8/9.
Note: one r2 course edit script errored and Figma rolled the whole script back, so the course eyebrow was still there in the r2 stills. It was re-applied in r3.

## Round 3 (12:20)
Fixes: progress bars bound to real ratios (68/130 = 52%, 8/10 = 80%, XP 40%), selected day tinted instead of solid, chart legend 3 distinct tones, heatmap legend light→dark, footer boxes changed to plain rows with a hairline, the "다음 상담" eyebrow removed, advisor/history set 1:1 and equal height, "맨 위로" restored; sidebar shortcuts now the original 8 (e-Class 종정시 비교과 진로·취업 공지사항 공간예약 학술정보관 학교 홈) + 전체 12; planner meta on one line (chip + "3학점 · 1학기"), empty groups plain "없음", panel hugs and has the hint "학기로 끌어 놓아 보세요", 학기 추가 primary, drag ghost not covering label, pending "0 + 3학점"; course list chevrons removed, row rules removed, eyebrow merged into meta; AI thread bottom-aligned, chips borderless, eyebrow removed.
New screens: 17 교내 시설 (map cloned from v2 Kakao tiles), 19 마이페이지, 20 설정, 01 로그인 (split, 원화 crop), 05 학적·트랙 확인.
Critic: pending.
Critic r3 (fresh agent): home 7/7/6/6/7, planner 8/8/7/8/8, drag 7/8/7/8/8, course 7/8/7/7/7, AI 6/8/6/5/9 (black chips), facility 7/8/7/8/8, mypage 6/7/6/8/9, settings 1/1/1/-/0 (empty render).

## Round 4 (12:21)
Fixes: global paint repair (134/1837 bound paints had a black base → reset to the variable's resolved color); settings content HUG (was fixed 10px tall); home chart rebuilt from hourly data (18.5h, Fri 4.17h, 34px/h); heatmap weekday labels; learning footer link; sidebar fixed 900; AI speaker label removed; course cards hug + 전공필수 chip primary; AI column left-aligned; planner subtitle removed, panel items as bg cards, drop zone stroke inside; facility fits 900 + scroll hint; mypage segmented tabs, 학적 merged into profile.
Critic r4 (fresh agent, L/H/C/Col/UX): home 6/7/6/7/8, planner 7/7/6/8/7, drag 7/7/7/8/8, course 8/8/7/8/7, AI 6/8/7/8/9, facility 7/8/7/8/9, mypage 6/6/5/8/7, settings 6/8/8/8/9, login 7/8/7/8/9, academic 8/8/8/8/8.
Banned patterns: none. Bars and charts match their numbers (measured in r4).
Top defects: sidebar ends at y=900 on the 1994px home; chart legend has 3 series but bars show 2; mypage avatar has a white rectangle + profile repeats the sidebar; AI 290px dead space above the thread + "새 대화" at x=1056; settings logout loose + header misaligned; empty semester reads as blank; drag ghost has no lift; course list chevrons + 검색 button lost, section codes all blue; academic "정보가 다른가요?" turned gray; the shortcut grid is the busiest element on every screen.
Next focus (r5): sidebar full height + quieter shortcuts, mypage, AI, settings, planner empty slot + drag lift.

## Round 5 (12:40)
Fixes: new token color/primary-mid #7E9CF2, so the chart's online-lecture segments and legend dot are a third tone (4 segments recolored); sidebar shortcuts box removed and turned into a 3-column text-link grid with fixed 58px columns, "전체 12 ›" in the header row; home sidebar wrapped in a full-height white column (1994px) so no gray strip; mypage avatar clipped in a circle with a hairline, level box and stat tiles unboxed, XP hint "할 일을 끝내면 XP가 올라요 · 다음 레벨까지 60 XP"; settings header width 720, logout moved into the 계정 group as a row; AI column centered, thread top-aligned; academic labels text-2, "정보가 다른가요?" back to blue; course list chevrons restored, "검색" secondary button restored, section codes text-1; planner empty semester gets a dashed drop slot (redundant "없음" rows hidden), drag ghost shadow + 2° tilt, totals "15학점 (+3)"; login crop widened (bubble and body fit).
After stills: course list card stretched to the detail card height (563 = 563).
Critic r5 (fresh agent, L/H/C/Col/UX): home 7/7/7/7/7, planner 7/7/6/7/6, drag 7/7/6/7/7, course 8/7/7/8/7, AI 6/7/7/7/7, facility 7/7/7/7/7, mypage 5/7/6/7/8, settings 5/6/7/7/8, login 6/7/6/6/8, academic 7/6/6/8/8.
Measured by critic: credits 52.2% for 68/130, lectures 79.9% for 8/10, sidebar XP 40%; mypage XP 37.7% (wrong); chart sum about 18.6h.
Top defects: login crop shows UI text and a strip of a second panel (r5 widening brought it back); planner empty categories lost their drop targets and the slot text says "이번 학기" on the wrong column; mypage 40% empty + XP bar short; settings 720 column leaves 380px empty and section titles too weak; facility scroll hint under unclipped list; AI 270px gap above the composer.

## Round 6 (12:35)
Fixes: login hero is now the whole mascot (bugi full image, FIT) on the soft-blue panel instead of a crop of another screen, so no stray UI text, no second-panel strip and no beige; academic logo 22px Bold to match login; facility scroll hint removed (list is not clipped); mypage XP bar = 0.4 × track (117/292), credits stat gets a 68/130 bar and the 누적 비교과 stat a "졸업 기준 달성" chip, matching home; settings header and content fill 1096, section titles use v3/Title; planner: every empty category (비교과, 자격증, 2학년 2학기 all three) is a dashed "여기에 끌어 놓기" target again, the separate slot with the wrong "이번 학기" text is removed; drag frame gets the same targets and loses the "없음" label above the ghost.
Stills r06: S1 and S4 unchanged from r05 (copied).
Critic r6 (fresh agent, L/H/C/Col/UX): home 7/7/7/8/6.5, planner 6.5/7/7/8/7, drag 7/7/7.5/8/8, course 7.5/7.5/7/8/8, AI 6.5/6.5/7/8/7.5, facility 7/7/6.5/7/7.5, mypage 5.5/7/7/8/7.5, settings 6/7/7.5/8/8, login 7.5/7.5/7.5/7.5/8.5, academic 7/6.5/7.5/8/8.5. Averages 7.0–7.7, none at 9.
Top defects: heatmap said 214 days but showed 241 active cells and left 12/8, 12/11 and today empty while the chart says Fri was the top day; Fri bar above the "4시간" label (axis labels were at 0/2.5/5h positions); planner "이번 학기" badge on 2학년 1학기 (the original has no such badge, I added it, and it was wrong); semester columns had no container (the original did); settings toggles about 1000px from labels; mypage 40% empty.

## Round 7 (12:45)
Fixes: heatmap week 12.7–12.13 now follows the chart (Tue 0.5, Wed 0.5, Thu 0.3, Fri 0.78, Sat 0.3, Sun 0.14), today (Mon 12/14) 0.5, the rest of this week shown as empty outlines (future); label recomputed from cells: "248일 활동" (counted in Figma). Chart axis 0/3시간/6시간 with bars rescaled to 170/6 px per hour (sum 18.39h after rounding against 18.5h, Fri 4.17h below the top line). Wrong "이번 학기" chip removed from both planner frames. Semester columns restored as white containers (radius 16, padding 10/14), item cards now bg-filled inside them; drag ghost moved 16px down so "여기에 놓기" stays readable.
Critic: not run for r7 (stopping here for user review).
Stop check: bar 9/10 not met (critic medians about 7–7.7 at r6). Time floor: capped job, cap not reached. User approval of stills: not received. Run paused for user feedback.

## Round 8 (12:55) user feedback
Fixes (planner + sidebar component, all screens):
- Tops aligned at y=104: sidebar profile card, semester columns (semesters paddingTop 20→0) and 항목 추가 panel (measured in Figma: 104/104/104). Sidebar paddingTop 48 so the logo's center sits on the page title's center (62).
- Planner page background white; semester columns and panel tinted color/bg so they separate from the page; course cards inside columns and panel list items now white, so the gray 전공선택/학점 chip separates from the card; panel search white, tab track color/line. Sidebar gets a 1px right border.
- Profile card compacted 102→80px: 32px avatar, XP bar + "40/100" on one row (bar fill 0.4 × 94 = 38).
- Sidebar nav is a collapsible tree (Google Docs style): 홈, 로드맵 ▸, 탐색 ▸, 한성잇 AI, 학교 바로가기 ▸, then 마이페이지/설정 at the bottom. The group holding the current page is open (chevron down, label SemiBold) with indented children on a guide line; other groups closed. Planner/drag: 로드맵 open; course/facility: 탐색 open; home/AI/mypage/settings: all closed.
Gotcha: nodes hidden in the main component do not show up in instances through the API, so the component keeps everything visible and each instance hides what is collapsed; the open chevron uses opacity 0 in the main component.
Other screens keep the gray page background (user asked about this page); pending a decision on rolling white out to all screens.

## Round 9 (13:00) user feedback
- User: "학기 추가 버튼은 플러스 아이콘이 들어가게 해줘. 그리고 계획한 학점과 현재 학점 이 잘 안들어와 위치와 폰트크기 수정"
- Button component set gets a BOOLEAN property `icon` (default off) that shows a leading plus icon (18px, tinted per variant: white / primary / text-2). 학기 추가 turns it on in both planner frames.
- Credits header rebuilt as two stats next to the button: caption label (12, text-3) above a 22 Bold number + "학점": "계획한 학점 12 학점" | divider | "졸업 기준 130 학점". Drag state: "15 학점 +3" (+3 in primary). Header kept at 44px so the tops stay at 104 (measured).

## Round 10 (13:05) user feedback
- User: "학점 정보위치가 너무 이상해"
- Credit info moved out of the right-side header (next to the button) into the title row, right after "진로 플래너", following the same title + meta pattern as 강의 정보: "계획한 학점 12 / 130학점" (12 in 18 Bold primary, the rest 15 Medium text-2) + a 96px progress bar (9px = 12/130). Drag state: "15 +3 / 130학점", fill 11px. The button stands alone on the right. Header still 44px, tops still at 104.

## Round 11 (13:10) user feedback
- User: "다른 화면들도 배경 화이트로 통일해줘"
- Rule, same as the planner: page = color/surface (white); cards = color/bg (light gray); items inside cards (list rows, inputs, active segment) = color/surface; neutral chip = color/line so it still separates from a white item; segmented-control tracks = color/line with a white active tab; off toggle track = color/line.
- Applied by swapping surface and bg bindings on every non-text, non-instance node of home, course, AI, facility, mypage, settings and academic (swaps: 139 / 7 / 9 / 9 / 9 / 7 / 2). Home sidebar column kept white and given the 1px right border over its full 1994px height (column width 248 = sidebar, so the two borders overlap).
- Fixed after stills: 4 segmented controls had come out inverted (white track, gray active tab); settings "주간 학습 리포트" off toggle had become invisible.
- Not changed: login (right side already white, left mascot panel stays soft blue), opening flow 06–09 (kept as original), planner (done in r8).
- Critic: not run for r11 (colour-only change, checked by eye on the stills).

## Round 12 (13:30) user feedback
- User: "그냥 요소마다 회색을 까는게 아니라 연회색 라인 처리로 가잦"
- Every gray-filled container (color/bg) on the v3 screens is now white (color/surface) with a 1px color/line border inside: 34 cards (home 10, planner/drag columns + panel, course, AI, facility, mypage, settings, academic card, sidebar profile card in the component) and 15 small elements (header link buttons, 새 대화, 알림, filters, AI suggestion chips, formula/source boxes, composer, login inputs, 맨 위로).
- Items that sat white on a gray card got the same 1px line so they still separate: planner course cards and list items, panel search, mypage track rows, facility search, AI source chip (28 nodes). Heatmap empty cells (111) use color/line as a fill since 15px squares cannot carry a border.
- Toggle knobs and checkboxes back to white.
- Gotcha: frames had strokesIncludedInLayout on, so the new border took 1px per side out of the content (planner card meta cut to "1학7", home grew to 2008px). Turned off on 113 frames; home back to 1994, planner text fits.
- Kept as gray fill on purpose: segmented-control tracks (selected tab must stand out) and the neutral chip (a 20px label).
- Critic: not run (style change, checked on all 10 stills).

## Round 13 (13:50) user feedback + "AI look" review
- User: "플래너에서 학점 부분에 프로세스 바 없애줘. /cook 나머지 다 디자인 검토 해줘 ai티 절대 안나도록 하고 지난주보다 몇시간 증가햇는지 뜨는거도 초록색인데 이거 도 정보 중요도가 높진 않으니까 최대한 튀는거 줄여"
- Planner + drag: credit progress bar next to "계획한 학점 12 / 130학점" removed.
- Home: green chip "지난주보다 2시간 ↑" replaced by plain Label text "지난주보다 2시간 늘었어요" in text-3, baseline-aligned with 18시간 30분.
- Fresh-context critic (r12 stills, "AI look" only) scored AI-ness 4–7/10 and polish 5–7.5/10; main tell: every status in its own tinted pill. Applied:
  - 37 chips replaced by text: status in text-3 (종료, 비교과, 수강 완료, 상담 완료, 졸업 기준 달성), 미수강 in text-2, only "다음 수업"/"예정" in primary. Planner course-type tags merged into the meta line ("전공선택 · 3학점", the repeated "· 1학기" dropped). Course/facility/mypage tags plain text-3.
  - 6 gray segmented controls (home 할 일, 학습 진도, planner/drag panel, mypage, facility) turned into underline tabs: no fill, 1px line baseline, active tab text-1 with 2px text-1 underline.
  - Duplicate progress bars removed: home 총 취득 학점, home 학습 진도, mypage 취득 학점 (sidebar XP and mypage level bar kept).
  - Red "이번 주 남은 강의 2개" and red 로그아웃 to text-2.
  - Removed redundancy: 맨 위로 button, AI composer "한성대학교 자료 기반" chip (subtitle and footer already say it), "미래관을 지도에 표시했어요", settings "마이페이지 >" and mypage "설정 >" header buttons (sidebar has both), academic "1 / 3" (stepper shows it), 13 row chevrons in course/facility lists (row click opens the right panel).
  - Facility header links borderless; course active filters outlined (blue text, no fill); mypage track rows flat with one hairline divider; academic track values text-1; settings column 720px so toggles sit next to their labels.
- Not changed (UX or content from v2): schedule/lecture data on home, onboarding 이전 button, settings captions, planner drop targets, login split layout.
Critic r13 (fresh agent, a = looks hand-designed / b = polish): home 6/7, planner 5.5/6, drag 5.5/5.5, course 7/7.5, AI 6.5/6.5, facility 6/6.5, mypage 5/5.5, settings 6/7, login 5/7, academic 6/7. Up from r12 (a: 4–7).
Critic claims checked and rejected: AI send button is already bottom-right (misread); Kakao map tiles are the original asset (kept).

## Round 14 (14:05) critic fixes
- One page grid on every screen (measured in Figma): main padding 40 / 48 / 48, header 44px with centered content, so titles sit at the same y as the sidebar logo (center 62) and content runs 296 → 1392 everywhere. Planner was 288 → 1408, facility title was 16px higher.
- Secondary button (component, so every instance): light-blue pill → white with 1px color/line border and text-1 label (검색, 상담 신청하기, 이용 안내, 이전, A분반 수업계획서 보기). One blue filled button per view.
- color/text-3 #8A93A6 → #6B7385 (contrast on white about 3.2:1 → 4.8:1, computed from WCAG luminance) so captions, axis labels and statuses pass AA.
- Course: table row A highlight → color/bg so only the selected course in the list is blue.
- Academic: hairline between each label/value row (46px rows).
- Mypage: profile card and right column now end at the same y (372px each).
- Drag: header shows "15 / 130학점"; the +3 stays only in the column header.
- Not changed: planner drop targets (UX from the original), facility map, login split layout.

## v4 Round 1 (14:00) user request: redesign as v4 from the trend analysis
- User: "아냐 이거 기반으로 다시 디자인 해줄래? 버전 4로" (이거 = docs/ux-analysis.md 7절, 2026–27 트렌드)
- Decision: v3 page cloned to a new page "와이어프레임 v4 (트렌드 반영)" (265:909); v2 and v3 untouched. Clone left most instances pointing at v3 components, so the Sidebar was re-made as v4/Sidebar and every sidebar/button/chip instance relinked to the v4 copies (icons stay shared with v3). Shared variables were not edited; two new ones added (aqua, aqua-soft) and one new text style (v4/Display).
- Trust and control: AI answer leads with the student's own number (평점 3.62 → TOEIC 476점, 1,200 − 3.62×200), shows "내 성적 정보로 계산했어요 · 동기화 시각 · 사용 안 함", groups 2 sources with revision dates, adds accuracy feedback and a 학사운영팀 handoff; redundant "내 평점 기준으로 계산해 줘" follow-up removed. Settings gets an "한성잇 AI와 내 정보" card (2 toggles + source list). Home and mypage show the sync time.
- Data consistency: home CS courses replaced by business-track courses (마케팅관리, 재무관리, 조직행동론, 경영통계, 국제경영; 공학관 → 진리관; advisor 기업경영트랙).
- Mascot moments only: planner empty semester (부기 + "아직 비어 있어요"), mypage "부기 한마디" nudge with one action (플래너에서 담기).
- Friendly Boldness: all page titles v4/Display ExtraBold 32/40.
- Aqua (#0E9384, 3.8:1 on white, computed) used for one meaning, 달성: home 누적 비교과 check, mypage checklist checks, nudge background (aqua-soft).
- Mypage rebuilt: two cards (내 트랙, 학점·비교과) → one "졸업까지 남은 것" checklist (6 rows, both columns end at 372).
- Accessibility: heatmap legend with hour ranges, one hover tooltip example, login ID input in focus state (2px primary + 3px primary-weak ring), password 보기 toggle.
- Not changed: course, facility, academic (title style only), drag state.
Critic v4r1 (fresh agent, a = hand-made / b = polish, new version): home 7/7, planner 7/7, AI 7.5/7, mypage 7.5/7.5, settings 7/6.5, login 7.5/8; all better than or equal to v3 (r13 range was a 5–7).

## v4 Round 2 (14:10) critic fixes
- AI: data-use line is now plain text (blue label + grey sync time) with a right-aligned "내 성적 사용 안 함" text button, no pill. Feedback buttons borderless so only follow-up questions are pills. Send button moved to the bottom-right of the composer (the critic was right this time; it sat bottom-left).
- Home: heatmap tooltip moved beside the hovered cell so month labels stay visible.
- Settings: two columns (알림 + 계정 | AI와 내 정보), back to 900px. Off toggle track is now text-3 (was line, about 1.2:1 against white per critic).
- Mypage: nudge banner on primary-soft with an aqua check in a white circle (mascot no longer repeated three times; aqua kept off large surfaces).
- Planner: an empty semester shows one dashed drop area (180px) with 부기 and a two-line message; per-category drop zones only appear while dragging (drag-state screen unchanged).
- Rejected: equal-height dead space on home (v3 layout, not part of the trend brief), raising "미수강" to a warning colour (r13 decision to keep statuses quiet), 11px text claims (text is Caption 12; the critic saw scaled images).
- v4 change-notes frame (269:958) updated to match.
- Critic: not re-run after round 2.

## v4 Round 3 (14:15) user feedback
- User: "/cook 다 오류 수정하고 다듬어줘 더 가독성 좋게. 탭마다 기능 옆에 뭔 기능인지 설명하는 것같이 불필요한 정보는 빼고"
- Removed feature-explaining / repeated text (23 nodes): AI subtitle "한성대학교 공식 자료로 답해요", "이렇게 계산했어요", "답변의 모든 숫자는…", GPA example line, "답변이 정확했나요?", "도움이 됐어요"; home advisor sentence; facility description sentence; course footnote; settings toggle descriptions (kept only "30일 뒤 자동 삭제" and "34개 문서 · 12월 1일 갱신" as facts); planner panel "교과목 목록 / 학기로 끌어 놓아 보세요" (also on drag); empty-semester second line; login intro line and terms footnote; academic "종합정보시스템에서 불러온 정보예요."; mypage duplicate 학교/트랙 rows and "할 일을 끝내면 XP가 올라요".
- Shortened: home header to "2026년 2학기 · 15주차"; AI data line to "내 성적 기준 · 12월 14일 09:00 동기화 · 끄기" (link next to the text, not far right); "틀린 곳 알리기"; checklist header "2027년 2월 졸업 기준"; settings label "AI에 내 성적 사용".
- Errors fixed: header-to-content gap 20 vs 24 → 24 on every screen; facility/planner/drag bodies ended at 855–860 → 852 (48 bottom margin); facility map card was clipped at the bottom (right column 751 in a 744 body) → column and map fill; home had an empty 34px "맨 위로" wrapper and 64px bottom padding → page 1886 tall with 48 bottom; facility "공학관 B 층별 안내" → "2곳" like the others; course "8 *" + footnote → "8" with a "학년 제한" caption, row kept at 46; settings rows all 56 so both cards are 256; mypage profile card stretched to 372 with content centred.
Critic v4r3 (fresh agent, readability / polish out of 10): home 6/5, planner 7/6, drag 7/6, course 7/6, AI 7/6, facility 6/6, mypage 7/6, settings 8/7, login 8/7, academic 7/6.

## v4 Round 4 (16:50) critic fixes, same user request
- Data made consistent for one 2학년 student (checked with Python's calendar): 학번 2024… → 2025…; 졸업 "2027년 2월" → "2029년 2월" (AI answer, mypage); home lecture dates 12.11(목)→(금), 12.10(수)→(목); 학습 진도 week "12.8 – 12.14" → "15주차 · 12.14 – 12.20" (due dates 12.18/12.19 sit inside it); weekly chart is a rolling window, so its label is now "최근 7일" and the bars were redrawn to sum to 18시간 30분 at the axis scale (3h = 67px: 2.5/3/2/4.17/3/2.33/1.5h), Friday stays the longest and today (월) is short; 회계원리 is 전공기초 everywhere; "그룹스터디룸" → "그룹스터디실"; "1트랙" → "제1트랙" like the academic screen.
- Planner now plans the future: columns 3학년 1학기 … 4학년 2학기, intro courses swapped for upper-level ones (마케팅조사론, 경영과학, 경영전략, 브랜드관리, 투자론, 비즈니스 영어), header "계획한 학점 12 / 남은 62학점" (matches mypage 62학점 남음). Drag state no longer pre-counts the drop (12, column "0학점", no "(+3)"). "자격증 · 1학기" → issuer "대한상공회의소". Empty-state wording unified to "여기에 끌어 놓기".
- Removed (18 more text nodes): home "수업 2 · 비교과 1", "내역 보기", to-do type labels, "이번 주 남은 강의 2개", "상담 완료" ×2, footer shortened to "전체 보기"; course "2026학년도 2학기" (the filter chip says it) and the detail subtitle that repeated the list row; AI disclaimer under the composer and "근거 2개" → "근거"; facility tag "학습" and "전체 시설 목록"; mypage "다음 레벨까지 60 XP", "한성대학교 ·", nudge title (one line kept); login tagline second line; academic "학교 한성대학교" row.
- Home 할 일 no longer repeats 오늘 일정 classes: 장학금 신청서 제출 16:30, 마케팅관리 과제 제출 17:00, 재무관리 팀 과제 회의 18:00, 도서 반납 (done). Times in text-2 instead of blue. Schedule status "비교과" → "예정".
- Layout: course 분반 cell fixed at 56 so row 8 lines up (was 12px left); selected row A uses the same tint as the selected course; AI header spans the page so the title starts at 296 like every other screen, composer is one 56px row (was 96) capped at 760; home cards in a row stretch to equal height, empty spacers removed, page 1886 → 1818; heatmap months start over the first column, tooltip sits under the hovered cell with a pointer, level-1 opacity 0.14 → 0.24 (was close to "없음"); settings 계정 rows 50 → 56 so both cards keep a 60px rhythm; card titles on settings and facility use the same style as home (16 instead of 20); mypage/academic track labels Label 13; academic track values no longer bold, progress shows 3/3 for the last step; login password filled so the active 로그인 button is a valid state; facility list adds 진리관 and 탐구관 (used on home and course), list scrolls inside the card.
- Rejected: Kakao map tile labels and POIs (original asset); raising every 12px caption (text-3 #6B7385 is 4.76:1 on white, computed, passes AA); 4px taller rule on the highlighted schedule item (all three rules are 3×40 in Figma, measured); right column empty under settings AI card (two equal cards on top read better than a stretched one).
- Notes frame 269:958 updated (data consistency line, new "가독성 정리 (r3–r4)" item).
- Critic: not re-run after round 4.

## v4 Round 5 (2026-12-23) user request: career roadmap screen
- User: "진로 로드맵은 개정 디자인에 없어?" → "만들어". v3/v4 had the sidebar item but no screen (v2 only, 3766px wide map).
- New frame 303:957 "14-1 진로 로드맵 · v4", built from the v4 planner frame so the sidebar, header grid and spacing match; sidebar active item moved to 진로 로드맵.
- Fits 1440×900: track tabs (same pattern as mypage tabs), header "이수한 학점 24 / 39학점", 4 year columns × 2 semester cards (232px each, 36px course rows).
- States, one each: past semesters "이수" (grey course names), current 2학년 2학기 "수강 중" (primary border, same courses as home), "계획" chip only on courses already in the planner (마케팅조사론, 경영과학, 소비자행동론, 경영전략), "전필" tag for required courses. No legend or explanatory text.
- Data check: completed track courses 8 × 3학점 = 24 (matches mypage 24 / 39학점).
- Critic: not run.

## v4 Round 6 (2026-12-23) user feedback: same format as the planner
- User: "플래너랑 로드맵이랑 형식을 똑같이 가져가려해 플래너 틀에 맞게 만들어봐"
- Frame 303:957 (year grid) removed; rebuilt as 305:1036 from the planner frame and its own column/group/item nodes (cloned, not redrawn): semester column 186px, head "학기 + 학점", groups 수강 과목 / 비교과 / 자격증 with counts, item cards with name + "구분 · 학점" or issuer.
- Roadmap-only differences, kept to one each: no grip icon and no drop targets (read-only); "이수" / "수강 중" next to the semester name; 2학년 2학기 column has a primary border; "계획" chip on items already in the planner (3학년 1학기 마케팅조사론·경영과학·취업 역량 특강·컴퓨터활용능력 1급, 3학년 2학기 소비자행동론·선배 멘토링, 4학년 1학기 경영전략); 전공필수 shows in the item's sub line instead of a separate tag.
- 8 semesters × 186px + 7 × 12px = 1,572px > 1,096px content width, so the board scrolls sideways (5 columns plus part of the 6th visible) with a semester jump row under it; the planner's "학기 추가" button slot holds the track switch.
- Long names broken at word boundaries (Korean otherwise breaks mid-word in a 142px text box).
- Critic: not run.

## v4 Round 7 (2026-12-26) user request: all v2 screens in v4, planner and roadmap merged, design system
- User: "와이어 프레임 버전 2에 나온 화면 구조도랑 각 섹션별로 화면들 전부 반영해서 트랜드 반영한 버전 4 디자인으로 변경해줘. 버전 2랑 똑같이 섹션에 정리해. … 로드맵이랑 플래너는 합친 버전으로 해줘." and "각 잡은 여백이랑 디자인 시스템 가이드를 만들어야해. … 디자인 시스템을 만들어줘"
- v2 sections cloned to the v4 page with the same names and layout, then restyled. The eight finished v4 screens replaced their v2 counterparts. v2 and v3 pages not edited (v3 shares the text styles, so it shows the new style names).
- Merged 14 진로 로드맵: one board holds 이수 / 수강 중 / 계획 / 추천 cards; adding opens a side panel; the credit figure opens graduation requirements. Pre-merge screens kept in a 보관 section.
- Tokens: 15 named text styles, 10 spacing and 5 radius steps bound across the page. Coverage measured by script: text 14,795/15,275, spacing 12,701/13,118 (auto-layout only), radius 4,834/6,337.
- Guide section with four boards; its wording was corrected after measuring the home and roadmap frames (card gap is 24, not 16; title to content is 24, not 20).
- Fixes from the visual check: 34 off-centre shortcut icons, overlays 17-01 and 13-T-P now show the screen behind them, 13-L last card width, missing "공지 목록" title on 15-5, broken footer link alignment on 14-5, 106 blank icon glyphs, grey fills on add buttons and the neutral chip replaced by a line, progress bars hidden in the roadmap state sheet.
- Known gaps: v2 sample data still differed between some screens (fixed in Round 8); most v2 cross-section prototype links are gone (sidebar and structure map work as navigation); 달성 / 오류 chips and aqua text are below 4.5:1; inputs, tabs and popups are not components yet.
- Critic: not run.

## v4 Round 8 (2026-12-26) user request: same sample courses on every screen
- User: "예시 과목부터 화면마다 똑같이 맞춰줘."
- One timetable, taken from the home screen and the roadmap's 2학년 2학기: 마케팅관리 월·수 09:00 진리관 302호, 재무관리 월·수 13:00 405호, 조직행동론 화·목 10:30 301호, 경영통계 화·목 14:00 407호, 글로벌시대 경영학 프리캡스톤 금 13:00 403호.
- 309 texts replaced in the first pass (자료구조, 웹 프로그래밍, 데이터베이스, 운영체제, 컴퓨터 네트워크 and their assignments), plus layer names. Only 14-1M-6 keeps them: it shows the 모바일소프트웨어 track.
- Counts and dates that depend on the courses: assignments 4/6 → 4/8 on home, 13-L and P13-9 (the week view lists 4 still due); 13-L gained the two missing rows and its bars now match the numbers; wrong weekdays on 13-L and the wrong week number on 13-T-W-1 fixed; home 내일 2 → 1; 모레 list is now 12.16; the weekly popup lists every item of each day; P13-2B moved to 화요일, P13-2D is now 조직행동론 사례 과제.
- Roadmap: S14.1, S14.2, S14.3 and P14-15 use the board's courses and term totals; the second 재무관리 on track 2 (3학년 1학기) removed and 경제학원론 marked as planned, so 계획한 학점 stays 6; remaining required courses use names that exist on the board; mypage track 2 is 18 / 39 (was 12 / 39).
- Check: rescan found 0 old names outside 14-1M-6, and 76 of 76 "course (room)" labels match the timetable.
- Still different: 데이터통계분석과 비즈니스 is on the roadmap but not on the timetable (5 of 6 current courses are); home's to-do card and the TO-DO screens list different non-course items for 12.14; mypage 교양 필수 18 / 18 vs 교양필수 11 / 13 on the graduation screens; home's longest study day is 4시간 10분 but the P13-7 table says 225분; S14.2 and S14.3 show only some of a term's courses.
- Critic: not run. Click links not tested by hand.

## v4 Round 9 (2026-12-26) design system page, responsive auto-layout, prototype
- User: design system page with Foundation and Component sections, everything auto-layout and componentised, 4px spacing, 24px icons, icon kind changeable from the panel, pill segmented control back on the roadmap panel, clickable prototype.
- Decisions: "시네마틱" read as 시맨틱 (semantic colours). Component section has six cards (the three asked for plus navigation, input, misc). Sidebar master stays on the v4 page because prototype links only reach frames on the same page. Track and semester selectors became the same pill; My page keeps underline tabs.
- Done: components on page 382:7151; v4 page has 10,508 auto-layout frames (40 with content still placed by coordinates) and 3,848 instances; gaps and radii 0 off-grid; 458 paddings rounded; home to-do set converted (64 rows, 64 interactions kept); roadmap board now fills, so the side panel stays visible at 1280.
- Prototype: 1,039 navigate, 894 overlay, 369 URL actions, 0 broken targets, 4 starting points, 210 of 213 frames reachable (unreached: colour legend, 05-1, 구조도).
- Not linked, no screen exists: home bell, 학기 추가, 학점 상세 접기, step-10 alarm choice. Popups have no dimmed background or outside-click close (read-only in the API).
- Unslop audit (signs list, 9,053 visible texts): 0 emoji, 0 exclamation marks, 0 hype copy, gradients only under the opening pictures. Removed 13 decorative 01-08 badges on 15-2 and 15-3. Left as suggestions: greeting headline on 18, slightly negative tracking (-1%) on small text.
- Width test on temporary copies: 37 main screens at 1280, a few at 1920. Tablet and mobile not designed.
- Critic: not run. Prototype links checked by script, not clicked by hand.

## v4 Round 10 (2026-12-26) user feedback: modal component not applied
- User: "아니 모달 컴포넌트 적용 안됐잖아"
- Cause: 67 facility and building popups (17-04 to 17-66, 17-B1 to B4) were still plain frames, and the other 54 had the Modal inside a wrapper frame, so clicking a popup selected a frame.
- Done: Modal variants 시설 676 and 건물 1152 added; Modal Row set added (274 rows in use); 67 popups rebuilt, 54 unwrapped; 121 of 121 popups are now top-level Modal instances. 900 links moved to the new popups, 0 broken targets. Two drawn previews on S01 replaced with instances.
- Decision: the "아래로 스크롤해 더 보기" hint is gone; the list shows half of the next row instead.
- Not changed: two dropdown menus on 14-1M-2 and 14-1M-3 (menus, not modals); list rows inside some of the 54 popups are not components.
- User: study the web designs on the 헤루 page and add to the design notes. Result in docs/design-system.md section 8. All frames there are 1440 wide, so the breakpoint table is a proposal, not a reading.
- Critic: not run. Links checked by script, not clicked by hand.

## v4 Round 11 (2026-12-26) user feedback: modal buttons too large, restyle to the references
- User: "이거 레퍼런스 모달 스타일 다 학습하고 이런 레이아웃으로 디자인 수정해줘. 지금 모달은 버튼이 너무 크고 어색해." (3 images)
- Taken from the references, layout only: header, body and footer split by full-width hairlines, small title, buttons as wide as their label, cancel far left and action far right, compact inputs and rows, no lines in a plain confirm. Colours, texts and brand not taken; primary stays blue.
- Modal set: 확인 480 to 400, 정보 and 입력 544 to 480, title 20 to 16, buttons 48 filling the width to 40 hugging the label, padding 32 to 20.
- Popups: inputs, tabs and semester cells to 40, option rows to 44. Choice lists where every row was pale blue now mark only the selected row. P16-11 and P16-12 use the real button area instead of a drawn one.
- Two buttons that had no link got one: P14-14 직접 추가 opens P14-2, P16-10 전체 강의 보기 closes the popup.
- Check by script on 131 Modal instances: 139 of 139 footer buttons 40 high, 0 wrapped labels, 0 icons in the wrong colour, 0 off-grid paddings, 0 overlaps, 0 footer buttons without a click action. All popup sections viewed as images.
- Decision: on P16-7 the first row (가나다순) is shown as selected; before, both rows looked selected.
- Critic: not run. Links not clicked by hand.

## v4 Round 12 (2026-12-26) unslop and learned layout rules on the whole v4 page, prototype gaps, modals inside screens
- User: "버전 4 페이지 /unslop /cook 적용시켜, 그리고 아까 학습한 디자인 스타일도 적용시켜줘", "프로토타입 왜 연결 안되어있어?", "로그인 화면에 온보딩 화면에서 모달 왜 컴포넌트 적용안되어있어?"
- Unslop level: light slop, so polish mode. Existing brand, palette and features kept.
- Direction. Product: one place for a Hansung student to see credits, classes and campus facilities. Character: exact, calm, friendly. World: timetable, transcript, campus map. Moments: the turtle (login, opening, collection), the study chart on home, the campus map. Signature: "how much is left" is always written as a number with its unit.
- Audit, main findings: greeting headline and logo tile on the AI screen, 286 blue category tags, 106 blue data texts, page titles at 32 ExtraBold, grey segmented controls, helper sentences beside features, equal things at different sizes, coloured calendar blocks, a developer placeholder on the notice screens.
- Changed: titles 28 Bold; tags outlined; data texts ink; segmented control outlined; AI, my page, settings, tracks, certification, notices, facility search and learning progress relaid; 14 helper sentences hidden; roadmap groups count added and suggested items apart.
- Modals inside screens: 20 more became Modal instances (10 onboarding, 4 on S01, 13-T-P, 17-01, 17-03A, 17-03B, 2 samples). A shadow scan of the screen sections leaves only 355:6767 and 355:7128, which are dropdown menus.
- Prototype: cause of "not connected" was that a popup left the rest of the screen looking active while only its X answered, plus buttons with no action. Popups now dim the page and close on an outside click. New popups P13-10 (bell) and P14-23 (add term). 91 buttons that only stored a value now also move or close. 213 frames reachable, 0 broken targets.
- Clicked in the real player this round: login to consent to welcome to school check to opening, bell, open and close popups, AI suggestion, notice rows, facility search open and close, search result X, credit detail fold and unfold, my page row, add term. Other links checked by script only.
- Critics (2, fresh context, 18 screens, before the last fixes): A composition 6.5, spacing 6, colour 6.5, type 7, copy 6.5; B clarity 7, consistency 6, readability 6.5. Not scored again after the fixes, and below the 9 bar.
- Fixed from the critics: cropped turtle, empty notice panel, card widths, search background, filter chips, calendar colours, graduation tags (now credits left), certification stats, Sunday dot, 3.5 vs 3.62 grade average.
- Dropped in onboarding: small wordmark, step counters that contradicted each other, loading dots on S03-1.
- Owner edit seen during the round: titles on home, TO-DO weeks and learning progress set to 16 SemiBold from an outside style. Left as is. The home title was overwritten once and put back with the same size and weight in Pretendard Variable, because the plain Pretendard font is not available to the tool.
- Still open: home to-dos and the 12.22 meeting are not on the month view; "연구동" vs "연구관" needs the real name; "틀린 곳 알리기" has no screen; picking a term in P14-23 closes the popup but adds no column; weak contrast on some 12px labels; no tablet or mobile.

## v4 Round 13 (2026-12-26) smaller type for the web, page titles 16
- User: "ㅇㅇ 내가 바꾼거임 고쳐줘. 그리고 전체적으로 좀 폰트 사이즈가 웹사이트 치고 큰것 같아." So 16 SemiBold is the page title size everywhere.
- Scale: 32/28/24/22/20/18/16/15/14/13/12 became 28/24/20/18/16/15/14/13/12. 28 only on the illustrated opening, 24 only on the weekly study figure. 12 stays the smallest.
- Title/Medium merged into Title/Small. Modal titles stay 16.
- v3 kept as it was: its texts now use copies named v3/..., 658 texts compared before and after the copy, 0 moved. v2 uses only Label/Small (3 texts), whose value did not change.
- Title position lined up: 64 from the top, or 104 under a back link at 56, after the owner's edited screens.
- Fixed after looking: settings rows 64 high, opening captions centred, modal title with a tag no longer wraps, professor table column aligned, to-do form buttons 48.
- Correction to Round 12: "0 broken targets" missed 5 back links covered by a dead click on their text (15-2, 15-3, 15-4, 15-5, 17-02), and 15-1 had no back link at all. Fixed.
- Left alone: the owner's own work on 13-T-W-1 (black chip, new controls), which was changing during this round.

## v4 Round 14 (2026-12-26) line height 110%
- User: "폰트 행간을 모두 110%로 변경"
- All v4 text styles and all texts without a style on the v4 screens and the design system page are at 110%.
- Label/Small was shared with 3 texts on v2, so the old one is now v2/Label/Small (13/18) and v4 uses a new Label/Small. v2 and v3 kept their values.
- Kept the height of 750 controls (chips, tabs, menu rows, tags) that would have shrunk with the text. Moved 611 freely placed texts down 1 to 5 px to their old visual centre. 41 frames no longer cut the corner of their text.
- Modal title with a tag was stored at a fixed width again, now hugs its text in the component and in every instance.
- 10 chips on the last-week screen used the static "Pretendard" font, changed to "Pretendard Variable" to be able to set the line height.
- Left as is: archive sections, the owner's loose samples on the page.
- Check: scan of every text on the v4 screens at 110%, 0 cut off, 0 overlapping.

## v4 Round 15 (2026-12-26) selection colour of chips
- User: asked whether sub-choices should be tinted primary or black ("너무 남발하는것 같아서"), saw other services, then approved the rule: place = pale blue, one-line filter = black fill, form choice = black outline, main button = solid primary.
- Filter Chip set reworked: 쓰임 필터/입력 x 상태 기본/선택, plus an optional count. The solid blue variant is gone; the 30 chips that used it on v4 now use the outline.
- Moved to black fill: 25 TO-DO filter chips (now component instances), 17 roadmap term rows, tabs in 5 popups, facility search chips, credit history filter on 14-5A/B/C (its box removed).
- Prototype fix: in the to-do forms the 과제 chip stayed selected when another category was pressed. 212 category chips in 53 rows now follow the category variable.
- Found by clicking, then fixed: hidden forms in the registration popup were wider than the popup, so input text was cut on the left. Facility search had no selected look on 전체.
- Clicked in the real player: TO-DO filter 과제, popup category 비교과, page category 수업 and 직접 추가, facility search opening state. Other chips checked by script and by image only.
- Left as is: the owner's chips on 13-T-W-1 (#000000, ours is #172033), their loose modal 528:25208 apart from its form chips.
- Still open: 부족한 요건 on 14-5A/B/C has no click action; the preview card on 13-T-A keeps showing 과제 when the category changes; home has two solid blue buttons (할 일 추가, 상담 신청하기).
- Critic: not run.

## v4 Round 16 (2026-12-26) selected chips back to pale blue
- User, with a screenshot of the earlier registration form: "걍 이것처럼 다시 전처럼 바꿔줘".
- Filter Chip selected look (filter and form) is pale blue with blue text again; unselected text is dark again. Popup tabs and facility search returned too, hidden states included.
- Kept from Round 15: one chip component, only the pressed chip is selected, form width fix, 32px filter height.
- Checked: scan of v4 found no selected chip component in black and no overflow; the two roadmap exports differ from the Round 14 exports by 0 pixels; clicked 수업 and 비교과 in the popup and 과제 in the TO-DO filter in the real player.
- Left as is: the owner's own black chips on the home section, and the frames they were adding during this round.
- Critic: not run.

## v4 Round 17 (2026-12-26) learning progress: tabs, then a new preferred style
- User: showing online lectures and assignments together is confusing; remove the status bar at the top, put a tab bar above and only the matching items below.
- 13-L is now online lectures only and the new 13-L-1 (549:13653) is assignments only. The summary card with two bars and the heading 과목별 진도 are gone. Courses with something left come first.
- Then the user sent four dashboard screenshots: "난 이런 디자인스타일을 무척 선호해", asked to learn them, update the md file, use the style first from now on, and apply it to the page just made.
- Learned rules are in docs/design-system.md section 9. Added variable radius/24 and text style Number/Display (28 Light).
- Applied to both screens: grey cards without outline, white rows, thin numbers, tick rulers, one blue gradient card for the nearest deadline, pill tabs.
- Fixed on the way: secondary text on the grey card was 4.4:1, now text-2.
- Checked: both tabs clicked in the real player, no text overflow, counts add up to 8/10 and 4/8.
- Left as is: on home the 전체 보기 link in the progress card has an inner link to the school portal, so it may not reach 13-L; the home tab for assignments does not change the list.
- Critic: not run.

## v4 Round 18 (2026-12-26) learning progress: accordion cards
- User: make it easier to read; first show only which course it is and which week of the term this is, expand a card for details, and show progress more simply.
- New components Course Card (559:1617: 급함/남음/완료 × 접힘/펼침) and Study Item (559:1446) on the design system page, section 학습 진도.
- 13-L and 13-L-1 now list five full-width cards. Closed: course, room, 15주차 / 15주, "1강 남음" or 완료. The tick ruler and the large count are gone. The most urgent course starts open.
- 15 weeks comes from the syllabus plan already in the file (총 15주); this week is 15 on home.
- The owner had changed the 13-L title (20) and tabs (underline) by hand; kept, and mirrored on 13-L-1. Their tab count 4/6 did not match the eight assignments listed, so it is 4/8.
- Bug found by clicking: an opened card carried its state and colour to the same course on the other tab. Fixed with separate layer names, clicked again: pass.
- Critic: not run.

## v4 Round 19 (2026-12-26) second study of the 헤루 page, then learning progress as a table
- User: study the web design on the 헤루 page again, properly, and put it at the top of the references for future work.
- Opened all 25 screens and popups at 60 to 100% size. New section 8-9 in docs/design-system.md (share of white, grey, black and colour per screen, how parts look, why it looks the way it does) and a new section 0 with the order of references: 헤루 for structure, the dashboards for mood.
- Then the user sent a learning analytics screenshot: "이 레이아웃 참고해서 다시 만들어줘". Only the layout was used: summary with one bar, filter band, table.
- New components Course Row (569:1576, 진행 없음/절반/전부 × 접힘/펼침) and Progress Summary (569:1611). 13-L and 13-L-1 use them; Course Card stays in the library, unused.
- Filter chips 전체/남음/완료 work through the variable collection "13-L · 학습 진도 필터". The choice is kept when changing tabs.
- The owner's title and tab row were left as they were.
- Clicked in the real player: 남음 and 완료 on lectures, back to 전체, opening and closing rows, both tab directions, filter kept across tabs: pass. The other chips on the assignment screen were not clicked one by one.
- Critic: not run.

## v4 Round 20 (2026-12-26) font styles, one cell per item, course cards with a colour strip
- User: the font styles are in Noto Sans KR, change them to Pretendard Variable. Changed the six old shared styles (H1, H2, H3, Body x2, Caption). 488 texts on v1 follow; 2559 v1 texts without a style keep Noto Sans KR, so v1 now mixes both. v2 and v3 do not use these styles and did not change.
- v4: no Noto Sans KR left. Two 학습 진도 titles use Headline/Large, four week titles on the TO-DO screens use Title/Large.
- User: lectures are counted, so split the bar into cells instead of a percentage. Progress Summary now has 10 and 8 cells, the small bars in the rows have one cell per item. The percentage is gone.
- User, with a screenshot of a list with colour strips: tell the courses apart like this. Course Row is now a separate card with a strip: blue on pale blue for the nearest deadline (new property 임박), dark for left, grey for done.
- Found by looking at the render, then fixed: the new variants had lost their text links, so 마케팅관리 showed as 경영통계; empty cells on the pale blue card showed as filled.
- Checked: every row text equals its property, filled cells equal the counts, all three filters, opening and closing and the tab links in the real player: pass.
- Left as is: the owner made the 전체 chip on 13-L black by hand; the other chips are pale blue when selected.
- Critic: not run.

## v4 Round 21 (2026-12-26) missing requirements screen
- User, with a screenshot of the school portal's credit table: use this layout, not its design, for the page in the graduation roadmap that shows what is still missing.
- New screen 14-5D: general education on the left, majors on the right, two course and credit pairs per row, only the gaps coloured. Numbers match 14-5A/B/C: 20/31, 24/39, 18/39, 68/130.
- General education course and area names come from the portal screenshot. Which of them is missing is sample data chosen to fit 11/13, 9/15 and 3 of 4 areas.
- First render had 13 red cells. Subtotals are plain bold now, 8 red cells are left.
- 부족한 요건 on 14-5B and 14-5C opens the screen, back goes to 14-5A: clicked in the player, pass. 14-5A has no such button now, the owner is reworking it, so it was not touched.
- New components: Credit Cell (3), Credit Course (2) in a new card 이수 현황.
- Critic: not run.

## v4 Round 22 (2026-12-26) table levels on the missing requirements screen, logout icons
- The owner reworked the 교양필수 table by hand (table title, small column header, 16 inset, whole pair filled dark) and asked for the same everywhere. Applied to 배분이수, 자율선택, 트랙별 학점 and 남은 전공지정 과목. The components carry the dark fill now.
- In the owner's table only the columns were lined up (학점 header over its numbers, 소계 number) and the hand-made dark pair is a component instance again.
- The owner had changed three values in the major table to the portal notation, 24 / (39). The rest of that table follows. The general education tables keep 2 / 2.
- New logout icon in the Icon set (42). It replaces the owner's temporary icon at the top right of 17 교내 시설 and the loose copy of 14-5A. Both open the logout popup: clicked in the player, pass.
- Critic: not run.

## v4 Round 23 (2026-12-26) one notation for credits
- The owner chose "24 / 39학점, 8 / 10강". Every credit on 14-5D is now done / required with the unit and no brackets, including the three values the owner had put in brackets.
- Credit cells widened to 72 so the unit fits. Measured: every text is narrower than its cell; no bracketed count is left on the v4 page.
- Critic: not run.

## v4 Round 24 (2026-12-26) card heads on the missing requirements screen
- The owner found the head vague, above all the red tag "11학점 필요". It looked like a button or an error, sat far from "20 / 31학점", and could be read as "11 credits are required".
- Now plain text at the right: "20 / 31학점" grey, "11학점 남음" SemiBold. Same for 전공. "남음" is the word the other screens already use.
- 14-5A still has the red "필요" tags: the owner is reworking that screen, left alone.
- Critic: not run.

## v4 Round 25 (2026-12-26) remaining credits on 14-5A
- With the owner's yes: the red tags "62학점 필요" and "11학점 필요" on 14-5A and its loose copy are now text, "62학점 남음" and "11학점 남음" (14 SemiBold).
- The line under 교양 lost its second "11학점 남음". Nothing else on the owner's screen was changed. No "학점 필요" is left on the v4 page (searched).
- Critic: not run.

## v4 Round 26 (2026-12-26) "필요" everywhere, one name for unmet requirements
- The owner prefers "11학점 필요" to "11학점 남음". All 18 texts on the v4 page changed (14-5A and its copy, 14-5B, 14-5C, 14-5D, S14.1, P14-7, P14-8, 19). Searched after: 0 left.
- The owner keeps "미완료" for 교양. 총학점 was "진행 중" with a pale blue bar although it is unmet as well: now "미완료" with the same grey bar and text, on both 14-5A frames.
- Critic: not run.

## v4 Round 27 (2026-12-26) credit unit on the remaining screens
- With the owner's yes for S14.1, and because they show the same numbers, also on 14-3, 14-3A, 14-3B and the popups P14-7, P14-8, P14-9: 27 credit counts got the unit ("24 / 39학점"), one stray space removed ("68 / 130학점").
- Left as they are: XP (40/100), page numbers of notices (2 / 3), assignment counts.
- Measured on those seven frames: no credit text wraps or passes its box.
- Seen, not changed: the same requirement is called 전공지정, 전공필수, 전공지정 필수 and 전공지정(필수) on different screens.
- Critic: not run.

## v4 Round 28 (2026-12-26) one name for the designated major requirement
- With the owner's yes: 전공필수, 전공지정 필수 and 전공지정(필수) are now all 전공지정, the name on the school portal. 140 texts including hidden ones inside instances, layer names too. Searched after: 0 left.
- One sentence needed a new particle (15-3, "전공지정과 교양필수 수업은 제외돼요"). It sums up a school notice: the wording of the original notice was not checked.
- "N과목 남음" became "N과목 필요", following the owner's rule from Round 26.
- Checked by eye: 14-1, 14-5B, 15-3, 16, P14-7. No changed text wraps.
- Critic: not run.

## v4 Round 29 (2026-12-26) roadmap board back to the drag-and-drop form
- The owner sent the earlier planner drag screen and asked for the career roadmap in that form, improved. 16 screens reworked, 3 added (14-0 and 14-1-0 past semesters, 14-E after the drop).
- Removed from the board: dashed recommendation cards with the blue plus (180 instances), "추천 N" counts, the blue outline of the current semester, 4 of 8 semester chips. The course panel now lists six courses, four of them former recommendations with their semester as text ("3학년 1학기 권장"). The other recommended courses are no longer drawn on any roadmap screen.
- Every future semester has the same three groups, with a dashed slot when empty. New component Semester Slot (2). The panel uses underline tabs and Item Card instances.
- Column 186: four columns fill the board beside a panel, five plus the add-semester button fill the full width.
- Left out from the owner's picture: the line "학기로 끌어 놓아 보세요", because the slots already say it. Completed and current courses have no grip.
- Checked in the player: slot opens the panel, card click opens the semester popup, real drag to the drag state, drop to 14-E, year chips 1 and 2 to 3, scroll to 3학년 inside the board. Pass. Measured on 19 screens: no text wider than its box, no text without a style.
- Known: the selected year chip does not follow when the board scrolls; the 비교과 and 자격증 tabs of the panel have no screen; S14.1 to S14.3 still show the old form.
- Critic: not run.

## v4 Round 30 (2026-12-26) panel tabs and the S14 state sheets
- With the owner's yes: new screens 14-A1 (extracurricular tab) and 14-A2 (certificate tab). The course panel now lists 12 courses, so every former recommendation is visible again.
- 268 links written: tabs between the three screens, empty slots to the matching tab, planned cards to the semester popup, list cards to the add popup.
- S14.1, S14.2 and S14.3 now use clones of the real board columns, panels, dragged card and Toast instead of old hand-made boxes. The sample course is 브랜드관리 into 4학년 2학기, the same as in 14-D and 14-E.
- Period summary on S14.3 corrected from the board (six of ten cells had wrong counts).
- Dropped: the old variable-driven drag simulation on S14.2, because 14-A to 14-E already play it, and the per-group add buttons, which the board no longer has. Their popups now open from the group names on S14.1.
- Player checks: tabs in both directions and the year chip pass. Scan of the three sheets: no text wider than its box, no text without a style, no dead link. S14.x links were not clicked in the player.
- Known: S14.1 shows fold arrows, the board itself has none.
- Critic: not run on these sheets.

## v4 Round 31 (2026-12-26) home with the top menu: order, emphasis, line charts
- The owner asked for a review of hierarchy, necessity, emphasis and style, and for charts in the feel of a reference photo (thin line, large light number, one bright stretch between two dots, dashed target line). Only the owner's copy with the top menu was changed.
- Order is now by urgency: today, this week, accumulated numbers, advising. Before, credits sat above today's schedule.
- Removed: status words repeated beside the schedule, the footer line under it, the week number in every lecture row, the sentence repeating the chart, blue dots on every weekday, the solid blue button at the bottom, about 250 blue heat map cells.
- Bars and heat map became thin lines. Weekly and yearly lines share the same daily sums. Friday was 4h10 on the card and 3h45 in the popup: the popup's value is used, its rows add up to 18h30.
- The bell opened nothing useful (navigation without a target): it now opens the notification popup.
- Critic (one fresh reader, before / after, first version): hierarchy 5 / 7, readability 7 / 7, necessity 5 / 6, emphasis 5 / 6.5, not dated 5 / 6.5, charts 5 / 5.5. Fixed after it: one week that differed between the charts, a second highlighted stretch that was not the highest, unlabelled average, cramped labels, next class too quiet. Not scored again.
- Seen, not changed: study time of today (3h15) is long for 10:20 in the morning; the student is 김한성 here and 한성인 elsewhere, and the professor is also 김한성; this copy has no add button for to-dos.
- The link to learning progress did not move at the first click test: an inner link to the portal covered it. Removed, clicked again, moves now.
- Seen, not changed: assignments are 4 / 6 here and 4/8개 on 13-L.
- Player checks, pass: bell, weekly study popup, next class popup, link to learning progress.

## v4 Round 32 (2026-12-26) counts in the tabs of the home progress card
- The owner found "온라인 수강 8 / 10강" and "과제 제출 4 / 6" awkward: name and count had the same size and colour and read as one phrase. The owner had started a grey count chip beside the name; that idea is now finished on both tabs.
- Name 14, chip 20 high with the count at 12 (was 10). The chip of the tab that is not selected is lighter.
- Assignments corrected to 4 / 8개: the list on 13-L-1 adds up to 4 of 8.
- Seen, not changed: the tabs on 13-L and 13-L-1 mix chip and plain text; the assignment tab on the home card has no list yet.
- Critic: not run.

## v4 Round 33 (2026-12-26) graduation status beside the accumulated points
- The owner found the grey chip "졸업 기준 달성" odd: it looked like a disabled button, and "1,532 / 800점" is a fraction above its own limit.
- Now "1,532점" and one plain line with a blue check, "졸업 기준 800점 충족", on the baseline of the unit.
- Shortened after the owner's next message to "졸업기준 충족".
- The owner has moved the numbers back above the week strip and given the yearly chart a gradient fill: both kept.
- Critic: not run.

## v4 Round 34 (2026-12-26) course cards: the two styles merged
- The owner sent both card sets and asked for a mix. From the table row: aligned columns, one cell per lecture, dark strip. From the card: tonal surfaces, one blue gradient card, white items inside.
- Three states now differ by surface as well: blue (nearest deadline), grey with a dark strip (left to do), white with a line (done). Radius 16 outside, 8 inside.
- Changed in the Course Row set, so both progress screens (13-L, 13-L-1) follow. No text or count on them was changed. The former row is kept as "Course Row 이전 (1번)", Course Card is untouched.
- Player checks: opening another course, closing the blue one, opening a finished course on the assignment tab.
- Seen, not changed: the filter chips and tab counts still differ between the two screens.
- Critic: not run.

## v4 Round 35 (2026-12-26) course cards on one surface, a new home layout
- The owner rejected Round 34: no unity, information not visible. Cause: three card surfaces in one list, the same week number leading every row, one fact told three times (count, bar, tag).
- Course Row now has one white surface. Course name first, week column hidden, dates and results aligned with the columns, thin strip and text weight carry the state, no tags.
- Both progress screens share filters, tab counts and head. This replaced the owner's small tab count on 13-L with the home version.
- The owner also found the home layout dull. A separate proposal was added beside it: next class and a day line large, to-do beside it, other rows 736 + 360. The owner's home is unchanged.
- Player checks pass: next class popup, link to learning progress, opening a second course on the assignment tab.
- Critic: not run.

## v4 Round 36 (2026-12-26) credits left to plan on the roadmap
- Source: the owner's technical specification. Its first done criterion is that a newcomer adds one course and sees the remaining credits change. The board showed only the credits of one track.
- A credit row now sits under the title on 19 board screens: 130 - 68 earned - 18 in progress - 18 planned = 26 left to add. The in-progress and planned numbers are the sums of both track boards (12 + 6 each).
- Drag state: 26 to 23, plan 18 to 21, semester 0 to 3. Semesters where the course is not offered are faded and state the reason. After the drop the toast has an undo action.
- New parts: Credit Summary set, a blocked state in Semester Slot, an undo switch in Toast.
- The offering term used for 브랜드관리 is an example, not checked against the curriculum.
- Seen, not changed: two courses are counted in both tracks, the specification allows one; the semester popup lets a student pick any semester without a reason; the state guides show no credit row.
- Player checks: drop, undo, opening and closing the requirement panel from the credit row.
- Critic: not run.

## v4 Round 37 (2026-12-26) roadmap header: controls next to what they change
- The owner: the selector at the top right looks awkward, think about hierarchy and layout. /cook /unslop.
- Audit: a 50 high outlined pill and a 48 high solid button outweighed the 16 title and the key number; own tracks and the browser for other tracks shared one control; the selector was far from both the board and the credits it changes; two rows of pale blue pills competed.
- Now: title and one 40 high button, then the total, then one control row on the board. The switch holds only the two own tracks, each with its earned credits. Other tracks is a plain text button. Year links lost the pale blue fill. 21 screens.
- New parts: Track Switch, Track Segment, Other Track Button, a jump style in Filter Chip. Credit Summary lost its track part.
- The names dropped the words 제1트랙 and 제2트랙. The order still shows it.
- 14-3A showed the credits of the first track while the second was selected: now correct.
- While other tracks are being browsed the board still shows the own track, so the own track stays selected. Pressing the button again closes the panel.
- Critic (one fresh reader, before / after, first version): hierarchy 5.5 / 7, grouping 4.5 / 7.5, spacing 6 / 6.5, calm 6 / 6.5, clarity 5.5 / 6. Below the bar of 9. Fixed after it: missing word 이수, year links jumping when a panel opens, two blue items in one row, the requirement link far from its figures. Not scored again.
- Known, from the critic: the credit row counts both tracks (in progress 18), the board shows one (12), and nothing on the screen says so.
- Player checks, pass: both tracks, other tracks open and close, first year, requirement panel, add button. The fourth year link only scrolls and showed no visible move, because the board already fits. The remaining links were read from the file, not clicked.
- Seen, not changed: the requirement panel on 14-2 has a grey search field and two sample chips (Ethereum, Arbitrum) that this work did not add.

## v4 Round 38 (2026-12-26) my page rebuilt from the owner's older layout, in the home style
- The owner sent the two older my page screens: use this layout again, in the current home style, and think about what matters.
- Kept from it: title with a settings button, two tabs, full width stacked cards, collection before level. Kept the sidebar, because the picture has it and every other screen uses it; the new home has a top menu.
- Academic record: one grey key card (68 credits, 62 needed, two activity figures), my tracks 712 beside other requirements 360, then student details. The profile card is gone, since the sidebar already shows it.
- Collection: five stages without boxes, the current one wider on pale blue. Level card with the home ruler, 5 XP per tick. The earning rules are now on the page, not only in the popup.
- The add link used to ask for a term before any course was chosen. It now opens the roadmap with the add panel.
- One extra screen shows the same collection with the 3D pictures the owner placed under this section. The source file is not changed; faint haze was removed from copies.
- Checked in the player: both tabs, settings, first track, add link, XP rules popup. Other links were read from the file, not clicked. No critic was run.

## v4 Round 39 (2026-12-26) 3D mascot everywhere in the app
- The owner approved the 3D version. The collection screen, the growth popup and the profile picture now use one 3D set. The comparison screen from Round 38 was removed.
- Profile: full body and a cut out head were both tried and looked wrong at 32px. Final is head and shoulders on pale blue. It lives in the shared sidebar, so 59 instances follow it. The home top bar uses the same picture.
- Popup stage names now match the screen (it said 부화, 크로스백 and so on).
- Found on the way: on the home ruler the first class started at 08:45 and its name was cut. Moved to its real time, 09:00 to 10:15.
- Left in 2D: the login picture (the 3D source is about 430px high, too small there), the growth spec sheet S13.1, and the owner's loose copies.
- Checked in the player: collection tab and growth popup. The home and the other screens were checked as renders or read from the file. No critic was run.

## v4 Round 40 (2026-12-26) planner and roadmap split again, learning progress rebuilt, 16px icons
- The owner asked for the version 2 planning layout and its information as is, in a refined look. The merged board of Rounds 30 to 37 is replaced: planner and roadmap are separate screens. The credit row went with it, because version 2 has none.
- Planner: three semester columns, add panel, drag and drop states, period summary. Blocks fold. Cards carry small outlined tags, after the owner's reference.
- Roadmap: a horizontal path of eight semesters joined by dashed lines, fold per semester and block, semester chips, requirement panel, a window for other tracks under its button. One extra frame shows the full four years unfolded.
- All screens now share the top bar and the left menu.
- Learning progress was called unreadable. It now starts with what is left, then the courses to do, then the finished ones.
- Added: track list filter tabs with a sort line, counselling timeline on home, course type tags. Day tabs moved to the top of the timetable card.
- Icons went from 24 to 16 with a 1.3 line. Press areas are kept: icons pressed on their own sit in a 24 frame. Version 3 was restored to its own sizes.
- Found by clicking: an opened course listed the same lecture twice as not taken. Its rows now have their own text, from the values used before the rebuild.
- Player checks, pass: planner fold, tabs, close, drag, drop, summary and back; roadmap chip, other track window to an example track, requirement panel open and close; three college tabs, own tracks, sort; learning progress tabs and rows; home day popup.
- Link audit: 6,996 links. Nine have no destination, all on icons in the owner's own loose copies.
- Not checked: screens after the last height fix on the track list were seen as a render only. Not every link was clicked.
- Seen, not changed: the requirement panel still has a grey search field and two sample chips (Ethereum, Arbitrum) the owner placed. 14-5A is being reworked by the owner and still has the old menu.
- Critic: not run.

## v4 Round 41 (2026-12-26) one look for both roadmaps, add panel, to-do screens unified
- To-do: the owner named which part to take from which screen. All views now share one item row, one day tab strip and one chip row.
- Career roadmap: the credit status card moved to the top. Other tracks are a text link to a list screen, no longer a filter window. The requirement panel became an add panel: search, pick kinds, chips, then drag a card into a semester. Built for both tracks.
- Graduation roadmap: same three top rows as the career roadmap.
- The owner then picked the bordered board of 14-1-2 as the design and asked for a grey chip on elective courses. Applied to every career and graduation roadmap: grey head band, no blue dot, solid grey connector, blue chip for required courses, grey chip for the rest. Chip colours are the owner's own.
- Graduation cards and tables use the same box. The fold button of the credit table is now a chevron in the head. A grey chip vanished on the grey head, so the met state is white there.
- Owner's own versions of 14-1 (dot grid) and 14-5A are kept as copies outside the sections.
- Fixed on the way: hidden day lists were 22px narrower, which pushed titles off the left line when opened.
- Player checks, pass: day tabs, category chip, checking an item, previous and next week, month view, add and cancel; add panel search, chips, drag and drop on both tracks; other track list and back; four graduation tabs; fold and unfold on 14-5B; semester chip and sideways scroll on 14-1 and 14-1-2.
- Link audit on the roadmap, graduation and to-do screens: 1,479 links, none without a destination.
- Known gap: an item checked in place turns grey but does not get the strike-through in the player. Items that were already finished do show it.
- Not checked: the fold arrows on graduation requirement cards have no action. Not every link was clicked.
- Critic: not run.

## v4 Round 42 (2026-12-26) learning progress: both totals at the top, named fold control

- Owner's question: what is behind the arrow on the right, and the top should show how many lectures and assignments are left.
- The two totals were split over two tabs. One summary (new component Study Summary) now sits above the tabs on both screens: 2 lectures left, 4 assignments left, each with its cells. The count chips on the tabs repeated those numbers and are hidden.
- The bare arrow now has a name: 강의 목록 or 과제 목록. The week moved to the title line.
- The first lecture card had been detached and could not open. It is a working row again; the owner's red for the nearest deadline and the blue button are kept.
- Progress cells had two thicknesses (8 and 4) between row states. All 4 now.
- Player checks, pass: open the first lecture card, switch to the assignment tab, open and close 마케팅관리, open 재무관리 and scroll.
- Not clicked: 제출하기 and 강의 듣기 (they leave for the school site), the finished rows.
- Critic: not run.

## v4 Round 43 (2026-12-26) learning progress: no fold, one row per item

- Owner on the named arrow of Round 42: "도대체 이게 뭐야. 이거 내리면 뭐가잇음". Naming the arrow did not help.
- The fold hid one or two items per course, among them an unfinished assignment (마케팅관리 과제 4). The fold is gone. Every lecture and assignment is its own row, sorted by deadline, so "4개" at the top matches four rows.
- New component Study Task Row (급함, 남음, 완료). Progress Row is kept as an earlier shape.
- Corrected: 경영통계 said 2일 남음 for 12.18 while another item on the same date said 4일. Both say 4일 now.
- Player checks, pass: switching both tabs, scrolling both screens to the end.
- Not clicked: 제출하기 and 강의 듣기 (they open the school site).
- Critic: not run.

## v4 Round 44 (2026-12-26) month calendar rows, view names, five assignment states

- Owner drew the event style on 12.1: colour bar, name, time. Applied to all 47 events as the new component Calendar Event. 12.1 held two sample rows of 조직행동론; the second is 경영통계 14:00 again.
- Owner: "년간 월로 되어있더라 고쳐". The menu said 주, 월, 년 while the button said 주간, 월간, 연간. All six to-do screens now use the same names. 연간 opened the year screen correctly from both the week and the month screen before this change.
- Owner asked for five assignment states. Added as sections with counts. Late, closed and hidden rows are sample data from earlier weeks, so the week total stays 4 of 8.
- Corrected: Round 43 had renamed today's assignment to 과제 3, which was already finished on 12.7. It is 과제 제출 again.
- Player checks, pass: hide a closed assignment (hidden count 1 to 2), show a hidden one again (closed count 1 to 2), open the month menu.
- Not clicked: 늦게 제출 (opens the school site), the renamed menu entries on the other five screens.
- Critic: not run.

## v4 Round 45 (2026-12-26) owner's learning design applied, lecture states, roadmap spacing, past and coming semesters

- Owner edited the online lecture screen and asked for that design. It is now the Study Summary component and is used on every learning progress screen: white card with a line, no divider, thin cells, "8강 / 10강" at the right.
- Corrected in the owner's version: the card said 2 assignments left and 8 of 10, the assignment list has 4 left of 8. It says 4 now. The owner's version is kept in the Figma history.
- New screen 13-L-2: online lectures by the same five states as assignments. Late, closed and hidden rows are sample data and stay out of the week total.
- Owner: the status card on the roadmap felt cramped next to other screens. Padding 14/24 to 24/32, name to number 4 to 12, card height 76 to 107, gap between rows 16 to 20. Applied to 15 roadmap screens. Two tabs on the graduation roadmap were 38 high and touched the outline; all are 32 now.
- Semesters: past is a grey card, current has a blue line and blue head, planned is white. Each also carries a word, so colour is not the only sign. 111 semester cards updated.
- Selecting an item: pale blue row, blue name. Course rows did not select at first because each also opened the school site. That link was removed from 458 rows; the same page is still behind 교육과정 원문 at the top.
- Corrected: 교육과정 원문 on the first-track screens opened the second track's page. The other-track screen now opens the page named in its own source line.
- Player checks, pass: select and unselect a course in a past semester, select in the current and a planned one, select on the second track, fold past and current semesters, both track tabs, two graduation tabs, hide and show again on 13-L-2, home to 13-L-2 and between both learning tabs.
- Not clicked: 늦게 듣기 (opens the school site), item selection on the add-item screens. The school site refused an automated look, so the two curriculum addresses were not confirmed by reading the pages.
- Open: the add-item example drops 진로 탐색 워크숍 into 1학년 2학기, which now reads as a past semester.
- Critic: not run.

## v4 Round 46 (2026-12-26) add-item example in a coming semester, one name for 전공지정, blue selected chips

- Owner said yes to three questions: move the example, 숨김 means hidden by the student (already built that way), one name for the required major.
- The add-item example now drops into 3학년 1학기 on both tracks. The board on all eight add-item screens opens at the current and next semester; past semesters are reached by scrolling left.
- 전필 is now 전지 on the roadmaps. The tag 전공필수 on home and learning progress is 전공지정. The archived roadmap copy keeps its old wording. 트랙필수 on the 모바일소프트웨어 screen is the school page's own word and stays.
- Owner sent the grey chips 비교과 and 자격증 and a pale blue chip: use the second colour for the selected ones. The component Selected Chip now has the same fill and text colours as the other selected chips. All 24 instances follow, 8 of them hidden.
- Fixed on the way: the ruler jumped to the top of the board, and the dragged card sat 975 px outside the board after the shift.
- Critic: not run.
- Player checks, pass: 항목 추가 opens at the current semester, drag to the slot and drop on both tracks, search opens and closes, the panel closes.
- Not clicked: item selection on the shifted boards, the semester chips under them.

## v4 Round 47 (2026-12-26) late submission is a state of handed-in work

- Owner: remove the check in front of 제출; "늦게 제출" stood on an assignment that was not handed in, which is wrong; the chip lacks urgency.
- The words sat on a button of the overdue row and read as a state. The button is 제출하기 now. New row state 늦게 제출 in Study Task Row: handed in after the deadline, white text on solid red. Sample: 조직행동론 토론 보고서. Handed in stays at 4 and the week total at 4 of 8.
- Same reason on the lecture screen: 늦게 듣기 on an unheard lecture is 강의 듣기 now.
- The check icon is gone from finished lectures too, since they use the same row. The home card keeps its own check.
- White on this red measures about 3.9 to 1, a little under the 4.5 target for small text.
- Critic: not run.
- Owner on the home consultation card: show the hour too. A time now sits under each date, level with the title. 15:00, 14:00 and 11:00 are sample values; no other screen carried a time for them. Two older home copies outside the sections were left alone.
- Player checks, pass: scroll the assignment screen, switch from lectures to assignments.
- Not clicked: 제출하기 on the overdue row, the home card (no link changed).

## v4 Rounds 48 to 58 (2026-12-27) folder tabs, header, sidebar, roadmap, AI, graduation tables

- 48: owner sent a folder-tab picture for the track switch. The selected track opens into the board below it.
- 49: header layout from a site picture. The middle menu it brought was removed again in Round 62.
- 50 and 56: grey sidebar with groups, a tree and a white selected row. The level and profile left the sidebar and live on 마이페이지.
- 51: learning progress laid out like a dashboard picture with a deadline calendar. Replaced in Round 65.
- 52: career roadmap as grey columns with white cards, semester chips above the board. The connector lines between semesters are gone.
- 53: AI chat with a conversation list, a greeting, four question cards and one input. Conversation names are samples.
- 54: finished credits on the graduation roadmap are blue.
- 55: graduation tables felt dated. Boxes, grey heads and chips are gone, only lines are left.
- 57: 학년 제한 in the class table is a one-line chip.
- 58: owner saw missing buttons and cut cards on 13-L. The file and a fresh player were intact, so it was put down to a half-updated window. That reading was too weak: the owner saw it again in Round 65.
- Critic: not run.

## v4 Rounds 59 to 62 (2026-12-27) login and onboarding, link panel, card colour, header

- 59: login and every step screen use the 3D pictures already in the file, no generation. Four island screens share one card. The egg screens had lost their links; they run through again.
- 60: "전체 보기" opened a second window with overlapping links. It is gone. One rounded side panel holds 21 links in three groups.
- 61: timetable card got a sky-blue blur.
- 62: middle menu removed from the header because it repeated the sidebar.
- Player checks, pass: login to the 2nd-year island, link panel open and close, sidebar links, graduation tabs.
- There is no picture made for the 1st-year island; it shows the shore picture enlarged.
- Critic: not run.

## v4 Rounds 63 to 66 (2026-12-27) header right side, primary blue, one study card, pill credits

- 63: header right side is bell, 부기 picture with name in normal text colour, log out at the far right.
- 64: outline removed from the selected sidebar row (33 leftovers too). Timetable card moved from sky to pale primary blue. Login and onboarding were searched for 2D art; none is left in the flow.
- My own mistake fixed: a clipping setting from Round 59 cut the dark layer behind every window. It is back.
- 65: owner saw overlapping rows on 13-L again and called the two lists different designs. The old row component and the calendar are deleted. A new component, Study Card, is used for every state of lectures and assignments; only its background colour changes. Tabs are pills. No calendar: each card already carries its deadline.
- The overlap was never reproduced here, so the cause is not proven. The parts that showed it no longer exist in the file.
- 66: search field in the add-item panel is white. Credits and points are blue pills, the category a grey pill, the semester plain text. The planner uses the same card.
- Player checks, pass: bell, name, log out, 알림 설정하기 on the 3rd-year island, 요약으로 돌아가기, terms window, both learning tabs, hide and show again on both lists, open the add-item panel, drag on the roadmap and the planner.
- Not clicked: links to the school site, 건너뛰기, 시작하기 on the check screen, islands of the 1st and 4th year.
- Exports: the learning, add-item, planner, home and login pictures are current. The other pictures still show a thin outline on the selected sidebar row.
- Critic: not run.

## v4 Round 67 (2026-12-27) island screens, full-screen pictures, one name

- Owner: the island screen looks bad, research how games and agencies do it and design from that. Then: pictures should fill the whole background, not half. Name is 김한성, track is 1트랙 · 기업경영.
- Looked at: 98 official screenshots of ten games, 12 store pictures of two apps, one award-level 3D website opened live. A screen library was not available (paid plan) and one site did not finish drawing here.
- Taken from them: the place name lies on the ground or water of the scene itself, the next stages are marked on the map, one short line, one button. No card with paragraphs.
- Changed: card removed on all four islands. The name is a thick toy letter shape on the sea, drawn in perspective. The other islands carry grade signs, white for passed years. Two of the three sentences are gone because the picture and the name already say them.
- The 1st-year island now shows all four islands with the dotted path.
- Eleven login, terms, sign-up and record screens: picture on the whole background with one white card on it.
- Record check after arrival shows the island of that year instead of the egg.
- Name and track wording unified on every v4 screen except kept copies.
- Measured on the sentence, 2nd to 4th year: contrast was 2.2 to 2.5 at the brightest water, now 5.5 or more. 1st year: 4.2 or more before the extra shade, not measured again.
- Player checks, pass: 알림 설정하기 on all four islands, 건너뛰기 on the 2nd year, 시작하기 on the record check, 로그인.
- Not clicked: 건너뛰기 on the 1st, 3rd and 4th year.
- Exports: islands, login, sign-up, record check and AI start are current. Other pictures still show the old name in the header.
- Critic: not run.

## v4 Round 68 (2026-12-27) AI chat list and answer text

- Owner: the chat list should follow the layout and feel of a reference sidebar. Then: line spacing and text sizes of the AI answers should be set properly for reading.
- List: title with a fold button, 새 대화, 보관함 with a chevron, thin line, recent chats with title, time and a more menu. The selected chat has a pale grey background.
- The fold button narrows the list from 240 to 56 and the content really moves. The state stays when the screen changes.
- Four icons added to the icon set: 새 대화, 보관함, 옆 패널, 더보기.
- Found while clicking: every chat opened the same TOEIC answer. The other three answers from the version 2 plan are now in the owner's answer card and follow the selected chat. "2027년 2월" became "2029년 2월" to match the student.
- The TOEIC answer listed the same source twice. The second one is now 인정 자격증 목록.
- Answer text: four new styles, 13 to 16 px, line height 150 to 160%, letter spacing 0. All other text stays at 110%.
- Player checks, pass: fold and unfold, archive open, more menu in both lists and closing it, all chats except 졸업 토익 점수 from the list, question card 자격증 and 학술정보관, source link to 교내 시설.
- Not built: 보관하기, 이름 바꾸기 and 삭제 only close the menu.
- Critic: not run.

## v4 Round 69 (2026-12-27) AI answers without a card

- Owner agreed: no grey card behind the answers. Conclusion and body sit on the white page, only the sources are grouped by a pale line.
- Done on all four answers. The gap between text and sources went from 8 to 20.
- Owner asked why the roadmap has a row of semester chips. It jumps sideways to a semester, because about 3.6 of 8 semesters fit on the screen. It holds no other information. Nothing changed yet, waiting for the owner.
- Player checks, pass: all four answers, and folding the list with the archived chat open.
- Critic: not run.

## v4 Round 70 (2026-12-27) track tabs on the roadmaps

- Owner: the roadmap tab bar should look like the sent picture, everywhere. Pale grey track, white box on the chosen tab, "1트랙 | 기업경영".
- Changed in the Track Switch component, so the folder tab is gone from all 14 live roadmap screens (10 career, 4 graduation). The kept copy uses the same component, so its tab changed too.
- The bar is now as wide as its labels. Links were not touched.
- Player checks, pass: both tabs on the career roadmap, all four tabs on the graduation roadmap. The tabs on the add-item screens were not clicked, their links were read back.
- Critic: not run.

## v4 Round 71 (2026-12-27) semester chips removed, board opens at this semester

- Owner said yes: take the semester chips out and open the board at the current semester.
- Chips removed on 12 career roadmap screens. The board moved up 52 px (48 on two screens). Screens, sidebars and the two dragged cards were fitted.
- The 1st and 2nd track boards open at 2학년 2학기. The first-year screen and the other-track example still start at 1학년 1학기: there the current semester is already in view, or the whole curriculum is the point.
- Trade-off: nothing on the left edge says that past semesters are there.
- Player checks, pass: scroll left to 1학년 1학기 and right to 졸업 준비, both tabs, scroll on the other-track example, open the add-item panel, drag to the slot and drop on both tracks. After letting go, the prototype needs one click on the dragged card, as before.
- Critic: not run.

## v4 Round 72 (2026-12-27) time left on home, arrow to past semesters

- Owner: the time left at the top right of the next class card is in an odd place. It now sits beside the label "다음 수업", right above 13:00. Two home screens.
- Fixed on the way: the card said 2시간 40분, but the timeline says 10:18, so it is 2시간 42분.
- Owner: also fix the missing hint for past semesters. A 28 px round arrow (new component Board Arrow) sits on the left edge of the board on 10 career roadmap screens and scrolls to 1학년 1학기.
- Prototype limit: the arrow stays visible at the left end. In the product it should hide there.
- Player checks, pass: arrow on both tracks and with the add-item panel open, also after scrolling to the right end. The other seven arrows were read back, not clicked. Home card looked at in the player; the second home screen only as an export.
- The owner was editing the credit card on the 1st track screen at the same time (blue gradient). Left as it is.
- Critic: not run.

## v4 Round 73 (2026-12-27) login and onboarding without a card

- Owner sent a game start screen: onboarding, with its input fields, should feel like that.
- The white card is gone on login, terms, sign-up done and student record. Title, fields, a 200 px button and step dots sit straight on the picture. Round arrows at the sides go back and, on the four islands, both ways.
- New components: Round Arrow, Step Dots, Onboarding Field, Onboarding Check, Onboarding Info Row.
- The pictures are the ones we had. No new picture was generated.
- Player checks, pass: login, agree to all, sign-up done, student record, terms window, three taps on the egg, hatching, islands forward to the 4th and back one. Also single terms and the arrow back to login. Not clicked: skip, and the arrow back from the student record.
- Critic: not run.

## v4 Round 74 (2026-12-27) learning progress table, roadmap cards

- Owner on learning progress: the worst. The boxed cards grouped by state are replaced by one table: a row per course, a column per state, thin lines only. The summary and the tabs are now one pair of cards.
- Every state is still there: due, due today, overdue, done, late, closed, hidden.
- Owner on the roadmap: the current semester looks like the others, a selection is only an outline, and the items use the card of the add-item panel (handle, name, pills). Done on every live roadmap screen.
- Credits per course are the example value 3학점. Categories of some extracurricular items are examples too. The "1학기" text was left out because the column title says it.
- Found in the player and fixed: after selecting a semester the course names were cut off, because the name had no fixed height.
- The handle is hidden on the read-only roadmap of another track.
- Roadmap screens grew, so frames below y 5000 moved down 560 as one block, and the section 참고 / 14 로드맵 상태 grew upwards by 432.
- Known: on a 900 px high window the drop slot on the 1st track is below the fold.
- Player checks, pass: select a semester, select an item, fold and unfold, arrow to 1학년 1학기, add-item panel, drag and drop on both tracks, both learning tabs, 숨기기, back to home. The external buttons were pressed, the opened page was not looked at.
- Critic: not run.

## v4 Round 75 (2026-12-27) whole page pass, screens brought in line with each other

- Owner: improve the design overall, with cook and unslop. The audit found light slop, so polish mode: palette, type and layout stay, only what differs between screens is fixed.
- Titles sit at one height. Lecture info lost its black frame line, its selected rows and chips are pale blue. Links at the top right are grey 13.
- Planner semester columns look like the roadmap columns. Course type tags are all neutral.
- Home: the next class says until when and where, and credits read done / required with one unit.
- Also: professor table, year calendar (December), AI source icons, my page cards, TOEIC row, college tabs, notice detail (the empty card now says that the text needs permission), reset moved beside "요건별 상태", back link above the title on another track.
- Undone during the round: a blue gradient put on more summary cards (that question is still open) and the hidden "1학기" text on planner cards (the plan has it).
- Found in the player and fixed: college tabs drew the selected label twice.
- Player checks, pass: college tabs, notices, planner fold and summary, add semester popup, another track and back, my page tabs, AI question to answer, home.
- No link behind them, was so before: reset and the check circles on the graduation roadmap, course rows on lecture info.
- About 25 screens looked at. Not looked at again: the home with the top menu, two planner variants in the player.
- Critic: not run.

## v4 Round 76 (2026-12-27) one layout for the graduation roadmap

- Owner: only the graduation roadmap still needs one layout. Three tabs had a table (752) and a status list (296). The missing requirements tab was split in two halves (528 / 528).
- That tab now has the same frame. General education and major tables stand one above the other on the left. The remaining required courses, total credits and extracurricular points moved into the status list on the right.
- The owner's navy cells and the portal style table (two course pairs per row) stay.
- Added: a graduation certification row on the right, from the data of the two track tabs (1트랙 택 1, 2트랙 2 / 3건). Before, only the summary card said it was open.
- The screen is 1391 high instead of 1102, so the row below it in the section moved down 244.
- The old right half is hidden on the screen, not deleted.
- Player checks, pass: all four tabs in turn, back to the missing requirements, scroll to the end.
- Critic: not run.

## v4 Round 77 (2026-12-27) floating island login, folding while dragging, one summary gradient

- Owner said yes to four proposals from the last report.
- Graduation roadmap: the step bars under the tables of three tabs are hidden (not deleted), they repeated the numbers of the table. Frames are now 900, 900 and 946 high.
- Dragging: groups that cannot take the item fold by themselves, on the planner and on both roadmap tracks. The roadmap drop slot moved from about y 1008 to y 557, so it is on the first screen of a 900 px high window. After the drop the courses of the target semester stay folded, so the new item is visible.
- The owner's gradient from the 1st track is now in the summary component, used by 14 screens. The archived copy keeps its white card.
- Login: a new picture of a floating island with the mascot and a path past sprout, tree, flag and rocket. Two images generated, 4 credits, the second one is used.
- The dark round spot behind the form is replaced by a sky that deepens to the right. White text measured 3.3 to 4.0 at first, then 4.7 to 5.2 in the export before the edge was softened.
- The other onboarding steps keep the egg picture, because they lead to the hatching.
- Player checks, pass: four graduation tabs and back, drag and drop on the planner and on both roadmap tracks, login to terms.
- Critic: not run.
- Owner, during the round: icons at 16 px. Counted on the page: 3,788 of 3,795 set icons already were. Fixed: six 12 px arrows on my page, six on the two home screens, eight 24 px icons on the AI answer guide, three 20 px search icons, and 15 lines from 1.2 to 1.3. Left: round arrows on the picture screens keep a 2 px line, the 28 px picture of the empty search result, the school shortcut set, and the owner's loose copies.

## v4 Round 78 (2026-12-27) check circles at 16 px

- Owner pointed at a 24 px check circle on the graduation roadmap and asked for 16. All 11 circles on the three tabs (1st track, 2nd track, missing requirements) changed, gap to the label 12 to 8. Row height stays 32, frame heights unchanged.
- Looked at in still images only. Critic: not run.

## v4 Round 79 (2026-12-27) whole row press on the requirement checks

- Owner said go to the suggestion from round 78.
- New component Check Row (checked and unchecked, height 32), used by all 11 rows. The five certification rows toggle on a press anywhere in the row. The 2nd track count follows, also on the missing requirements tab.
- The six course rows do not toggle: credits come from the school record, so a self-made check would disagree with the numbers above it. Open question for the owner.
- Fixed: the category text at the right of three rows was wider than the panel and cut off.
- Player checks, pass: on and off in the empty middle of the row, both tracks, count 2, 3, 2, 3, and 3 on the missing requirements tab. Critic: not run.

## v4 Round 80 (2026-12-27) temporary logo, square checks, course rows that lead somewhere

- Owner said yes to the course row proposal, asked for the existing square check in place of the round one, and sent a temporary logo to put in place.
- Logo: redrawn as a vector over the 282 px picture (overlap 0.924 by intersection over union; differences are at the edges). Component Logo in blue and white. In the top bar (all inner screens), login, eight sign-up steps and the old sidebar.
- Checks: Check Row now uses the Checkbox component of the to-do list.
- Course rows: six rows lose the circle, get an arrow and open the add-item screen of their own track with the course filter on.
- Player checks, pass: course row from all three tabs, square check and count, logo to home. Critic: not run.
- Open: the three missing courses already stand on the roadmap board as planned, so the add panel does not list them. Other exported stills still show the old text logo.

## v4 Round 81 (2026-12-27) temporary symbol, planned courses open their own card

- Owner said yes to sending the three already planned courses to their card on the roadmap, and sent a temporary symbol to use together with the lettering.
- Symbol: redrawn as four vector shapes with gradients (overlap with the picture 0.967 by intersection over union). Colour version on white, white version on pictures. Component Logo Lockup holds symbol and lettering in three fixed sizes: top bar, sign-up, login.
- Course rows: six rows open the roadmap of the right track with a blue outline on that course. Coming in from the menu clears it.
- First try switched the card to its selected variant through a variable. In the player the card then lost its own name and showed the default one. Changed to a variable for the outline colour only; the name stays.
- One spelling for 국제마케팅캡스톤디자인 in the course rows and on the roadmap.
- Player checks, pass: rows from all three tabs, select and unselect by pressing, menu clears the selection, logo to home. Critic: not run.
- Open: other exported stills still show the older logo.

## v4 Round 82 (2026-12-27) lettering in the button blue

- Owner said yes: the blue lettering logo now uses the primary colour variable (#2855E5) in place of the picture's own #457CBD. All 66 placements follow (checked by reading the fills).
- The header component's sample name is now 김한성 too; all 57 headers show it.
- Player check, pass: the course row link, with the blue logo visible in the header. The logo press itself was last tested in round 81. Critic: not run.

## v4 Round 83 (2026-12-27) menu with a card column beside it, new page header

- Owner sent a dashboard picture and asked for the same shape for what opens beside the menu, the same header, and a similar menu.
- New components: Side Row, Side Menu, Side Card, Side Panel (three states), Page Header. The 56 live screens were switched; the kept copy and the owner's loose copy still use the old parts.
- Beside the menu: the grey panel widens from 248 to 476 and shows white cards; the opened row splits into a white pill and a round close button; the page behind is blurred.
- Header: place pill, three icons (notices, to-do, learning progress), search at the right. No line, no logo. Name, photo and log out moved into the menu.
- Card lines use figures already shown on other screens. A facility count was dropped because two screens disagree (44 in the list, 49 in the search window).
- Fixed on the way: pressing an empty part of the opened menu closed it; the to-do pop-up screen had its background 67 px too high; ten "home" back links that repeated the new pill are hidden.
- Player checks, pass: open all three groups, switch between groups, close by row, by outside press, empty press keeps it open, planner pill opens the panel, home pill, roadmap and course cards, notices, to-do, learning progress, search, log out, logo, name to my page, course row to the outlined course on both tracks.
- Not checked: each of the 21 school links by pressing (their addresses were copied from the old list). All seven cards and the top right close icon were pressed, pass. Critic: not run.
- Open: about 25 exported stills still show the older menu.

## v4 Round 84 (2026-12-27) onboarding in the sea, roadmap line, study order, dialogs, states

Owner's requests of this round, grouped, and what was done.

- Login and sign-up (11 screens): first the right side was one flat tone; the owner then explained that the empty space should come from the picture itself, "그게 바다인거고". Now one picture: the owner's own island art, cut out, on a sea drawn in code that runs on to the right and gets calmer and deeper there. No image credits used. White text on that sea measures 5.15 to 1 at the lowest point. Form centred on the right half, logo centred at the top, translucent dark button as a component. Island screens lost the game look.
- Roadmap, planner, home: layered curve in the primary colour with a today marker and a dark pill. The owner changed the blur and the pill on home; the same look was carried to the other boards.
- Learning progress: nearest open deadline first and largest, then overdue in red, then the rest; finished work below. Tab counts match the visible rows. Home shows 4 / 9.
- Dialogs rebuilt without full-width lines (radius 20, padding 24, buttons together at the right). Weekly schedule dialog rebuilt.
- Header and menu: logo left, notices, name and log out right, no search. Menu can be folded; the state stays while moving between screens. Icons on all school links.
- Three states per page: offline, empty, full (13 pages; settings only offline).
- Hover and press through one State Layer on pressable parts. Page titles 20 Bold. Top gap inside cards 20.
- Home: journey card, credit ring, semester line with month marks and days left. Certificates: one table instead of eight cards. Facility count 49.
- Found while exporting: the menu ran past the page bottom on 22 screens, one screen stood outside its section, "인증 기준 보기" had no link. All fixed.
- Player checks, pass: login, agree to all, sign-up done; certificate link; roadmap drag sideways and down on both tracks; planner drag; tabs, folds, retry, dialogs listed in earlier steps of this round.
- Known limit: on the roadmap, dragging a card upward scrolls the list instead of lifting the card (prototype behaviour).
- Typeface for island titles: the KIMM face exists only in Light and Bold and its guide forbids changing the weight, so no in-between weight was made. The owner is to choose.
- Not checked: every one of the 21 school links, hover inside dialogs, other days of the weekly schedule. Critic: not run.
- Open: the grey part of the home credit ring (owner's edit) stops at three quarters of the circle, so 68 of 130 looks larger than it is. Islands 1, 2 and 4, the menu and some other stills are from earlier rounds.

## v4 Round 85 (2026-12-27) loading screens, step bar, selectable text

- Asked: "각각 화면에서 로딩 화면 Skeleton UI · 스켈레톤 화면 구성해줘". 14 loading screens in a fourth column of the state section, built from one Skeleton component (line, box, circle) with a slow pulse. Menu, title, tabs and search stay real; only values are covered. Positions were measured on the real screens.
- Fixed while building: unknown counts shown on tabs, a heavy grey block in the picture area, uneven table widths, double lines at card bottoms, the chat list skeleton cut off in the player.
- Asked: "밑에 프로그레스바는 위로". The step bar moved from under the button to above the title on 8 sign-up screens; the title did not move. The four egg screens already had it at the top.
- Asked: "세부 텍스트를 선택할 수가 없어...". Cause: the see-through State Layer lay unlocked on top of every pressable part. All 4,165 on the v4 page and those in the design system components are locked now. Looks and links unchanged.
- Player checks, pass: retry, loading, real screen on all 14; hover and press on two cards of the roadmap menu panel after locking.
- Not checked: clicking text by hand inside the Figma editor (only the lock state was read back). Loading between ordinary menu moves is not wired. Critic: not run.

## v4 Round 86 (2026-12-27) priority style study and the home screen

- Asked: study one studio's designs, write them up as a file, put them first in every future design, improve the home screen with /cook and /unslop.
- Sources: the photo network needs a login (429) and the portfolio site refused the request (400), so neither was seen. Seen instead: 93 of the 96 newest pieces on the same studio's third account and 93 images from 10 cases on its own site. Still images only.
- Written: docs/priority-style-reference.md, linked first in section 0 of docs/design-system.md. The studio is not named there and none of its images are stored.
- Home, six screens (default, school links open, menu folded, empty, full, loading): next class time 48 to 64, key numbers 36 to 40, credit ring drawn as 65 ticks of 2 credits over the full circle, extracurricular points as two cards with 40 ticks, round arrow buttons in place of text links, the weekly and yearly charts joined in one card with a switch. Page height 2,198 to 1,838.
- New components on the design system page: Arrow Button, Study Time (weekly, yearly).
- Critic, one fresh reader with before and after only: hierarchy 5.5 to 6.5, readability 7 to 6.5, consistency 6 to 6.5, character 6 to 7.5. It scored the version before the fixes below; the fixed version was not scored again.
- Fixed after the critic: ring colour tied to the 68 in the caption, all gaps 12, inner padding 24 everywhere, chart labels centred on their points, repeated "2 / 3" removed, arrow and link on the second points card, step labels readable over the sand.
- Not changed from the critic: text links said where they lead and arrows do not; the class card and the picture card are still equally wide.
- Player checks, pass: weekly schedule, credits, roadmap, learning progress, both points cards, weekly study, weekly and yearly switch on the default and folded screens, weekly schedule from the empty screen.
- Not checked: the two outside links (to-do, adviser). Known: from the empty screen the schedule dialog still shows sample classes.
- Open for the owner: island title typeface (two comparison screens stand on the page); the three rows under the ring add up to 47 of the 62 credits needed.

## v4 Round 87 (2026-12-27) one strong card on the home

- Owner: does not like the semester roadmap card, and asks which of the class card and the picture card matters more, one could go or they could merge.
- Decision: the next class matters more, it changes several times a day and the island stage about once a year. The picture card repeated the roadmap card ("2 of 3 done"), so it is gone.
- The sea picture is now the background of the class card. The hour ruler became a path of dots, one per class. Stage and track sit as small text beside the roadmap title.
- Roadmap card: no curves. "4 days" first, then a ruler with one tick per day from 1 September to 31 December. Only the days left are full blue.
- Fixed on the way: a dark seam in the picture, text over the island, opacity lost on the ticks, and the full screen naming a 13:00 class as next while one stood at 10:30.
- Page height 1,838 to 1,568. Six home screens changed, loading redrawn at 900.
- The owner's edit on the two points cards (number close to the title) was kept and copied to the other states.
- Player checks, pass: next class, third class, roadmap arrow, default and folded screens. Audit: no text under 12, no unlocked hover layer, no arrow without a link.
- Not run: a critic. Gone from home: the five-stage island path, the two track chips, the main-roadmap switch.

## v4 Round 88 (2026-12-27) the semester roadmap as bars

- Owner: the tick ruler is vague and does not suit a roadmap. Take the layout from their earlier bar timeline and the look from three reference pictures. Also: text and the ring look cut on their screen.
- Built: months on top with weak dotted lines, bars from start to deadline stepping down, a dark "today" tag with a line, hatching on the part of a bar after today, "4 days left" beside the nearest bar.
- Three states only: done (white, line, check), in progress (pale blue), nearest (solid blue). New component Roadmap Bar on the design system page.
- Count is now 2 of 4, because the courses have a bar of their own and the count must match what is visible.
- Cut content: inner layout frames had clipping on. Turned off on six home screens (464 frames, then the outer two on five screens), Study Time and Page Header. Server renders never showed the fault, so only the owner's editor can confirm it.
- Seen, not changed: about 11,000 hugging frames on the other v4 screens have the same setting.
- Player checks, pass: roadmap arrow on the default screen, folded screen opens. Not run: a critic.
- Start dates on the bars are examples.

## v4 Round 89 (2026-12-27) the semester roadmap as one rising path

- Owner: the bar version is very ugly.
- Cause, my reading: parts from four pictures in one card. Four rows in four looks, a black tag and line, hatching over text, and a long course bar that said little.
- Three sketches drawn first (even pills, fading bars, one path with rising markers). Chosen: the path. One shape repeated, one accent, and the rise reads as progress.
- Built: one 28 high path, a segment per event, a marker standing on each deadline, higher for later ones. The nearest one is larger and blue with the days left. Today is a white knob on the path.
- The course bar is gone, courses are in the learning progress card. Count is 2 of 3 again, 4 of 5 on the full screen.
- Component Roadmap Marker added, unused Roadmap Bar removed. Four home screens and the loading card changed.
- Player checks, pass: roadmap arrow on the default, folded and full screens. Not run: a critic, the arrow on the open school links screen.
- Dates are examples. Whether the cut content is fixed is still not confirmed by the owner.

## v4 Round 90 (2026-12-27) thinner roadmap, and a review of every screen

- Owner: make the semester roadmap thinner, then check the whole design against the function spec, for readability and for information order.
- Roadmap card: path 28 to 8 high on a 2px grey line, no hatching, knob 18 to 14, names 14 and 18 to 13 and 15. Four home screens and the loading card.
- Spec check: written up in docs/spec-check.md. Of the 13 must-have features, 5 are partly there, 2 are done another way, 6 are missing. The spec is an early draft and older than the version 2 plan that v4 follows.
- Added from the spec: requirement card on top of the planner (9 screens and loading), two blocked or warned cases when adding a course, the line about the final decision with the time of the grades.
- Readability and order: no text under 12 on the screens, course name as the title in learning progress, room moved off the title in to-do, notices newest first, own score first on the certificate page, my page and graduation tables now add up to the total (15 + 21 + 11 + 15 = 62).
- Critics, two fresh readers with images only before and two others after. On the same 15 screens: readability 7.0 to 7.6, hierarchy 6.0 to 7.0. Different readers, so read the gap loosely. The bar of 8 is not reached. Four more screens were scored only before.
- Fixed after the second reading: building count wording, certification row on my page, credits that did not add up, four left edges in the notice list, a repeated label. These fixes were not scored again.
- Left as they are: example data that contradict each other (listed in docs/spec-check.md, section 3), empty right side of long rows, five empty rows in the plan summary.
- By mistake one row was added to a loose copy that belongs to the owner, and taken out again in the next step.
- Player checks, pass: roadmap arrow, more buildings, notice button, plan summary, common tab, to-do row, my page general education and other credits rows, major row, building row, drop in the planner. Two rows open outside pages and were not followed.
- Overlap check over all sections: only the archive section has an old overlap.
- Not refreshed: exports of the other roadmap states, the loading overview picture.

## v4 Round 91 (2026-12-27) text links back, graduation dates, one credit total, login position, dated roadmap bars

- Owner, four asks: round arrow buttons back to a "view all" text link; yes to the graduation dates table, the least number of semesters for points, and one credit total; the picture and title position of the login screen on the other sign-up screens; the semester roadmap in the style of two dated timelines.
- Text link: new component View All Link on every home screen, a dark see-through version on the picture card.
- Graduation dates (F-24): folded row on 14-5A, open on 14-5E, first on the page for a fourth-year student on 14-5F. The dates come from notice text already in the file. Not read again on the school site.
- Points sentence (F-07): shown only while the points are short, so on the empty states. The sample student already has 1,532 of 800.
- Credits: 54 of 130 everywhere (18 + 15 + 18 + 3). Planner past semesters are 18 each, this semester is 15.
- Sign-up: ten screens use the login picture size, title at y 308, step bar above. The back arrow moved to the left of the title, because its old place is now on the rocket island.
- Roadmap: months, a day scale every seven days, a today line, and one bar per event from start to deadline. One shape, two looks (done, nearest). Primary blue kept, the dark background of the references not taken. Home, open links, folded, full and loading. Component Roadmap Bar added, unused Roadmap Marker removed.
- The full screen is 32 taller, so five rows do not sit on each other.
- Decision: the wide strip on the career roadmap and planner keeps its curve. It shows semesters, not dates. Left as a question for the owner.
- Checks, pass: text size, text outside the screen and overlapping labels on eight screens; player clicks on the roadmap link (default, folded, full), credit link, next class link, dates table open and close, back arrows on two sign-up screens.
- Found on the last look: the gauge on the default home was drawn at 75% while the text said 54 of 130. Set to 42%, like the other home screens.
- First try of the roadmap link missed the link by about 100 px, nothing happened. Second try on the link passed.
- Not run: a critic. External links were not followed. Five of the ten sign-up screens were looked at.
- Start dates on the bars are examples. The career roadmap still has a semester of 27 credits.

## v4 Round 92 (2026-12-27) island title typeface settled

- Owner said yes to both open questions. Island titles: KIMM Bold. All four already had it at 56 in the file, set by the owner, and the two comparison frames were gone, so nothing was changed in Figma.
- The curve strip on the career roadmap and planner stays. The question could be read both ways, and I followed my own recommendation, which was to keep it. Reported to the owner so it can be corrected.
- Exports of the four island screens refreshed. Checks: fonts, sizes and positions of the four titles read, four screens looked at.

## v4 Round 93 (2026-12-27) linked semesters, course rows in learning progress, bar schedule on the home

- Owner, with pictures: semester columns linked by a line and nodes again, everywhere; learning progress as one row per course that opens a list; the semester roadmap as a dated bar plan; the earlier gradient schedule card with the date strip shown again.
- Career roadmap and planner: the curve strip is gone. Second-semester columns sit 40 lower, a grey elbow line and 8 px nodes join the headers. All full, state, folded-menu and loading boards.
- Learning progress: new components Study Course (closed, open) and Study Line (six states). Six screens and the loading skeleton. The urgent item stays on top, unfinished courses are open, finished ones closed.
- The sample picture had "1 / 2" next to "done" and a check next to "not watched". Counts and checks were made to agree instead of copied.
- Home roadmap: bars 44 high with name and tag inside, a "today" tag with a small mark and a line, only the nearest event in strong blue. Layout and method taken, not the dark look. It replaced two shapes made earlier the same day.
- The date-strip card is a second version of the home in the reference section. The default home keeps the sea card until the owner decides.
- The owner changed the credit summary card to plain white during this round. Kept, documented, and all exports with that card refreshed.
- Checks, pass: text under 12, overlapping text and text outside the frame on the five home roadmaps and six learning screens; section size after screens grew; player: fold, unfold, tab switch, home link to the roadmap on both homes, past-semester button, add-item panel, selecting a course.
- Not run: a critic. Start dates of events are examples. One semester still holds 27 credits.

## v4 Round 94 (2026-12-27) pale glow modals, folding add panel, one page for facilities

- Owner, with pictures: modals like a pale glow card, a home roadmap with month lines, "view all" in words, the add panel folds like a tab, no settings button on my page, one clear flow for facilities and professor offices, the side panel edits in every screen, a shorter credit line.
- Modal component: radius 28, title 20, pill buttons, two soft blue glows at the top. All popups follow through the component.
- Facilities: two underline tabs on one page. Search, use, and more buildings happen in place. The popup and the separate full list are no longer part of the flow. Two old reference pieces stay in the file.
- Side panel: the owner had edited an instance on the design system page. The edits were moved to the main component, the instance was left alone.
- Removed by me: the Roadmap Bar component I had made in Round 91. No longer used.
- Checks, pass, in the player: folding panel, my page, facility tabs, search, chip, professor row, more buildings, both building popups opened, three side menus.
- Found and fixed: professor names bound to text variables lost their weight in the player, now fixed layers that show and hide; search opened over the header, now a normal page change.
- Not run: a critic, the fold-back button on the building list, the popup button to all facilities, rows in the by-use list, links on the folded-menu facility screens.

## v4 Round 95 (2026-12-27) requirement chips, one size for "view all", underline tabs

- Owner, with pictures: requirement states as chips (missing in red on the soft danger colour), "view all" on every home card at one size, underline tabs.
- Chips on ten graduation screens. Row heights did not change. "Not done" and "2 of 3" are red too, because they also still need work. All ten looked at.
- "View all" on the next class card is now 68 by 32 at the same spot as on the other cards, white text, no dark pill. A soft shade was added at the top of the picture. The date-strip home had no link and got one.
- Underline tabs on to-do and learning progress, six homes and the loading screen. Labels and counts stay as on the learning progress screen, not as in the sample picture. The tabs are drawn only, a click does not switch them.
- The owner edited the default home by hand meanwhile (cone removed from the roadmap, class markers, no check before "done"). The same edits were carried to the other homes.
- Checks: seven home screens looked at after the change; "view all" on the next class card opens the week popup on two homes, pass; side menus over the home opened again, pass; selecting a course on the roadmap, pass.
- Not run: a critic. Not refreshed: the exports of the components page and the structure map.
- Event dates on the home roadmap are examples.

## v4 Round 96 (2026-12-27) certification screens say what to do, two homes side by side

- Owner: the top of the certification screen was only a list of information. Both screens now start with the state, one sentence on what to do, and the options as cards ("or" between two cards; three slots with two done).
- The score table moved to a popup. New search result screen for the 45 certificates. The general graduation conditions became one line at the bottom.
- The date-strip gradient home moved next to the sea home as 13-B with its own flow. Read as two versions, not two cards on one screen.
- Credit popups showed older numbers than the rest of the file. Corrected to 18 / 39, 15 / 39 and 18 / 31.
- The flow "from the home" pointed to an old loose copy. It now starts at the current home.
- Found and fixed: the page did not dim behind the score popup and the weekly popup on 13-B.
- Checks, pass, in the player: score popup opens and closes, certificate link, search, back to the full list, link to the roadmap, weekly popup on 13-B. No overlaps in the sections.
- Not run: a critic.

## v4 Round 97 (2026-12-27) remaining lectures and assignments on top of learning progress

- Owner, with a picture of an earlier card: put this on top of learning progress. New components Study Summary and Study Cell, one cell per lecture or assignment.
- The card stands above the tabs because it covers both. It replaced the time-left card, and the counts next to the tab names are gone because the card shows them.
- The picture had 4 of 8 assignments. The list and the home hold 4 of 9, so the card says 4 of 9.
- Six screens and the loading screen. The empty and offline screens have no card.
- Checks, pass: counts against the lists, both tabs in the player, overlaps.
- Not run: a critic.

## v4 Round 98 (2026-12-27) period bars on the home roadmap, earned credits, past semesters disabled

- Owner: the half ring looked as if 76 credits were filled. The big number is now 54, the value of the blue line, with "76 needed" below. The owner restyled the number on the default home meanwhile (54 dark, 76 blue); the other homes follow that.
- Owner: write how many credits are there, not how many are needed, on the right of the four rows. Now 18 / 39, 15 / 39, 18 / 31, 3 / 21.
- Owner: points do not show how long something took. The curve with points became one bar per item from start to end date. New component Roadmap Period. New screen 13-C with seven items, three of them running at once; the "full" home uses the same card. The loading home follows.
- Owner: the arrow spacing of the "view all" links is off, and some still showed only an arrow. All homes in the file already held the text link; no arrow-only card was found on the pages searched (design, design system, references). The arrow stood 6 px inside the card edge and 10 px from the text. Fixed in the component.
- Owner: past semesters should be disabled in the choices. Three popups: past ones are grey and do nothing; the current semester stays open.
- The "to-do registration" screen in the home section moved down to make room for 13-C.
- Found and fixed: the running bars were first filled past today; the colour now changes exactly at the today line.
- Checks, pass, in the player: both card links on 13-C open the right roadmap; in "change semester" a past semester does nothing and 3rd year 1st semester closes the popup. No overlaps in the home section.
- Not run: a critic; the other two semester popups were checked by reading their links, not by clicking.
- Dates of the roadmap items are examples.

## v4 Round 99 (2026-12-27) chips for tracks and states, movable home roadmap, header and log out

- Owner: the pressed row on the certification list was cut. 131 inner frames had clipping on; it is off now.
- Owner: the planner's past semesters must not take courses or change semester. The planner now opens at the current semester; past columns are locked. New screen 14-P.
- Owner: the graduation credit card on home was narrower than its column. The rebuilt card had a fixed width. All cards fill their column again.
- Owner: lines of the study time chart 1 px, on seven homes.
- Owner asked what the courses and check marks beside the graduation table mean. Labels added: courses to take, check what you have finished, only one of the two is needed.
- Owner: popup details as label and value rows. New component Info Row, seven schedule popups. "Within today" was wrong for an all-day event and became "all day".
- Owner: the home roadmap moves left and right with a bar below. New component Roadmap Slider, six homes. Items of the other semesters are examples.
- Owner, with a picture: header with a notice pill and a profile block; log out is the last row of the side menu. The date pill of the picture is left out, because the home title shows the date.
- Owner: papers in the side cards rise on hover and bounce back. New component Side Folder.
- Owner: states and track numbers as chips, scores always as "N / M". My page, status card, home gauge, graduation tables.
- Found and fixed: the empty my page showed "met" next to 0 of 800 points; it now says 800 points needed.
- Checks, pass, in the player: check on and off on the certification list, planner to past semesters and back, home roadmap drag and click, paper motion, side menus open, profile opens my page, a schedule popup from the home card, drag a course to a semester and drop it.
- Known: in the player a course drags when moved sideways first; a drag that starts upward scrolls the page instead.
- Not run: a critic.
- Open: front-facing profile pictures per level need new images and wait for the owner's answer.

## v4 Round 100 (2026-12-27) campus map: dot and name first, photo card on hover

- Owner first asked for photo pins on each building. Then, with a picture: not many pins at once. First a dot and the building name; the pin appears on hover or search, with the places that can be booked and the number of spaces left.
- New component Map Spot, eleven maps, 14 buildings each. The owner's own copy of the screen was left alone.
- Card: photo on top, building and bookable place at the left, large thin number at the right. Four buildings have bookable places in the file. Three others show photo and places without a number. Seven have no facility photo and keep the name only.
- Search for cafes turns the three found places into small photo pins.
- Found and fixed: with the name as plain text the names printed on the map picture showed through, so dot and name sit in one white tag. One tag stood 14 px off on some maps.
- Checks, pass, in the player: hover on all seven buildings, two search results and one building on the folded-menu map, only one card at a time, no card cut at the edge, a click still opens the building popup.
- Not run: a critic.
- The numbers of spaces left are examples. The file has no photo of the group study rooms, so that card shows another room of the same building.

## v4 Round 101 (2026-12-27) level faces, compare another track inside the roadmap

- Owner agreed to front-facing faces for the five levels. Three new pictures were generated (levels 1, 2, 20; 3.75 credits). The daily limit of the service refused levels 5 and 10, so both were put together from the new level 2 face and the props of the old pictures. All five now sit in round portraits: album, growth popup, header.
- Owner asked how to reach other tracks from the roadmap, then: not a link, but search and compare inside our site, as planned in version 2.
- Version 2 has the choosing flow (search, college, department, track) but no compare screen. The flow was kept; the compare screen is new.
- New component Track Picker, nine steps, in a popup over the roadmap. The button stands beside the track tabs on 13 roadmap screens; the link in the title row is gone. The old list page is kept as an archive.
- New screens 14-C1 to 14-C4: one row per semester, two columns, counts first, courses in both tracks marked.
- Found and fixed: the first version of the popup did not react to clicks, because a failed run had rolled the links back. The search field jumped when the step changed, so the top edge is now fixed.
- Checks, pass, in the player: open and close, college, department page, search, result to compare, change of own track on two screens, back links, read-only roadmap, choose another track from the compare screen.
- Also pass: two department chips, a track from a department to compare, back to colleges from two steps.
- Known: the hover area of a text link reaches 8 px past the text, but only the text itself reacts to a click.
- Not run: a critic.
- Limits: only three tracks have course data in the file, so the other rows do nothing yet. Departments exist only for the IT college.

## v4 Round 102 (2026-12-27) home card titles 18, padding 20, big numbers medium

- Owner: titles such as the semester roadmap and to-do need to be larger, 18; every box has the same inner space of 20 on all four sides; big numbers are all medium.
- The owner had already set one card title to 18 medium by hand, so the other titles follow that weight. New text style Title/Card.
- Applied to seven home versions and the loading screen. The title row is 20 high, so the visible top gap is 20; before it was 12 plus a 32 high row.
- Numbers of 24 and larger that were light are medium now, also outside home: my page, learning progress, track comparison, certification, map cards. The text styles Number/Hero and Number/Display changed with them.
- Found and fixed: the big number turned light again after moving the roadmap to another semester; the two activity scores on my page stood 18 px apart in height; a cut month label showed at the right end of the roadmap card on three homes.
- Checks: a script checked the left, right and bottom distance of every card's direct content on all eight screens, with 1 px tolerance, and found none under 20; the top was checked by eye. In the player: roadmap moved to the next semester, "see all" of roadmap and learning progress, hover on two map buildings.
- Known, not from this round: the tomorrow and day-after tabs of the to-do card have no link yet.
- Not run: a critic.
- Card titles outside home stay at 15.

## v4 Round 103 (2026-12-27) my page card titles 18

- Owner agreed to bring the card titles of my page to 18, like home. Applied to six screens: record tab (default, folded menu, empty, full) and album tab (default, folded menu).
- Also: the sentence about the next level had a heavier weight on the folded album; it now follows the default screen.
- Owner also agreed to new pictures for levels 5 and 10. The image service refused both again with its daily limit ("grace period"). No credits were spent, the balance is unchanged at 225.4. The composed pictures stay in place.
- Checks: all six screens rendered and looked at.
- Not run: the player, a critic.

## v4 Round 104 (2026-12-27) icon style, panel close, login field states

- Owner: an X at the top right of the opened sidebar panel, and all icons as close as possible to the style of a reference picture. Then: move the sign-up forms to the place of the first login screen, make sure the field has before, typing, done and wrong states, and make a screen for each. Then: the error message looks tacky, find other references.
- 58 icons redrawn on the 16 frame with a 1.3 line: rounded shapes, one short gap in the outline. Drag handle, four chevrons and the more icon are unchanged. Sidebar icons are near black, labels stay grey. The old book icon on 19 answer cards was replaced.
- New component Side Close in the sidebar panel. Cards start at 64.
- Ten sign-up screens moved to x 920, title y 316, the place of the owner's login screen. They were up to 20 px off.
- Onboarding Field had two of the four states; it has all four now. Five new login screens: empty, typing the number, typing the password, wrong number, wrong password. The first-visit flow starts at the empty one.
- Error message: five live login pages were opened and compared. Four show no box behind the message or no message at all, one uses a dark box as wide as the field. Our light chip is gone; a small icon and plain text stand under a pink line.
- A first version without an icon and with a paler pink was dropped, because the error was hard to notice at real size.
- Measured on the render: message text against the sea 4.51 on average and 3.99 at the brightest pixel; line and icon 3.25 on average and 2.88 at the brightest pixel.
- Checks, in the player: the login path from empty to the terms screen, the wrong number screen back to typing, all three panels open, the X closes the roadmap panel. This was before the error message changed; the change touched looks only.
- Not run: the wrong password screen in the player, the X on the other two panels (same component), a critic.
- The error texts are our own wording. The owner's loose old copy of the graduation roadmap keeps its thick icons.

## v4 Round 105 (2026-12-27) to-do table and status filter

- Owner sent two pictures of their own table-style to-do tool, one with its status filter open, and asked to apply it to the weekly to-do screen.
- The list became a table: name, kind, status, time, place. The empty priority column of the reference was left out. The tag colours of the reference were not copied; kinds stay outlined.
- New: six statuses in three groups, a sort pill, a status filter and a kind filter with check boxes, and "reset filters" while a filter is on. Nothing chosen means everything is shown.
- The filters work in the player with one variable collection of 53 yes/no variables. Status and kind combine.
- Applied to the current week, after checking, last week, next week, folded menu, empty, full and loading, and to the screen behind the add popup. Two new screens: filter open (13-T-2) and filtered result (13-T-3).
- Found and fixed: three self-added rows on Monday were tied to the wrong kind, so the old kind filter hid or showed them wrongly. The filter menu was first cut off by a clipping frame.
- Checks, in the player: status group and single choice, close by pressing outside, reset, kind filter, sort by time, checking a row, changing the day with a filter on, last week with "handed in", the full screen sorted by time, and a day without a match. All eleven changed or new screens were rendered and looked at.
- Known: a row that is ticked by hand in the player changes its look, but the filter still counts it under its old status. The add popup has no status field yet, and the status cell in a row cannot be pressed on its own.
- Month and year views keep their kind chips, because these also name the calendar colours.
- The statuses in the examples are made up by us.
- Not run: a critic.

## v4 Round 106 (2026-12-27) status list in the table, dot cells, section boards

- Owner agreed to change a status right in the table and to have a status field in the add form. Then: apply the dot graphic of a reference picture to the learning summary, with a clear rule for what takes a cell. Then: redo every element of the class section boards on the basis of the course info screen.
- To-do: pressing a status chip opens a list of six statuses. Choosing "done" also ticks the row and moves it down; clearing the tick brings the open status back. The filter counts the new status. This closes the gap named in Round 105.
- The list works on all weekly screens. New screen 13-T-4 shows it open. Weekly screens are 960 high (full screen 1160) so the list is not cut.
- Found and fixed: a pressed element kept its grey layer when something opened over it. The shared press layer now returns to normal after 0.3 s, on every screen.
- Found and fixed: the status choices in the add form still kept the grey layer, because their variant was switched by a variable. Each choice is now a base chip with a selected chip shown on top.
- Add popup and add page have a status field with four choices, "not started" chosen first. The preview card on the page follows the choice.
- Learning summary: bars became dot groups. One group is one lecture or one assignment, all groups have the same shape. More than 12 use a narrower group, up to 16.
- Section boards: six boards rebuilt with the card of the course info screen. Step numbers, repeated guide lines and footnotes are gone. The section is 3,045 high instead of 5,568.
- Data: on the course info screen (also folded and full) four sections of one course had other times and "evening" instead of "day and evening" than the plan. They now follow the plan.
- Only one section has a syllabus popup. The other syllabus buttons open the school's own lookup page; one opens its original page.
- Checks, in the player: open, choose, close by pressing outside, sort, filter with a changed status, day change, last week, next week, full screen, folded menu, filtered screen; status field in the popup and on the page, there and back; the syllabus popup from the course info screen. All changed screens were rendered and looked at.
- Known: on last week, next week and the full screen a changed status does not re-sort the list. Choosing a status in the add form does not add a new row to the table.
- Not run: the buttons of the section boards in the player, a critic.

## v4 Round 107 (2026-12-27) campus map: nothing preselected, building info changes in place

- Owner asked whether the screen opens with a building already chosen, then agreed: first only the map; choosing a building changes the right side instead of opening a popup.
- New components: Building Detail (18 buildings, facility rows or floor rows) and Campus Map (large, small, small wide). Three new screens: building chosen, all buildings with one chosen, chosen with the folded menu.
- Also changed: by-use list, search, search results, no result, empty, full, loading, folded menu. The search results no longer show a building nobody chose.
- Row highlight uses colour variables per building, two collections because a collection takes ten modes at most.
- Found and fixed: old links on the text inside facility and professor rows opened the popup of another building, on every facility list. Cafe pins opened the building popup instead of the cafe.
- Checks, pass, in the player: four buildings in a row from list and map, photo card on hover, floor guide popup, facility popup from the card and from the by-use list, tab back to the plain map, fold while a building is chosen, both folded screens, all-buildings list, full state, cafe pin.
- Not run: a critic; each of the 18 buildings one by one; the reservation links; the way in from the side menu (its link target did not change).
- The map picture is enlarged from small tiles, so it looks slightly soft at the large size.
- Owner asked what the difference is between the status card and the tabs on the graduation roadmap. Read, not changed: the cells lead to the same three screens as the tabs.

## v4 Round 108 (2026-12-27) graduation roadmap: status card is display only

- Owner noticed that the status card and the tabs below it do the same thing, and agreed to keep the switch in the tabs only.
- Removed the links from the card on ten graduation roadmap screens. The card on the career roadmap and planner keeps its links, because those pages have no such tabs.
- Checks in the player: two cells on the common tab and one on the missing-requirements tab do nothing; the card on the career roadmap still opens the graduation roadmap; three tab presses change the screen. The other eight screens were checked by reading their links only.

## v4 Round 109 (2026-12-27) kind chips in colour, no check before "완료", one link on the status card

- Career roadmap and planner (23 screens): the cells of the status card no longer react. One "전체 보기 ›" link at its top right opens the graduation roadmap.
- To-do table: the kind column takes the colours of the month legend (class blue, extracurricular teal, assignment orange, own entry grey). 351 rows and the kind filter menu use one new component, Kind Tag.
- Found and fixed: in the player a ticked row fell back to the default kind text, because a nested text override is lost when the parent switches variant. Text and colour now live together in the component's variants.
- Learning progress: owner asked again for no check icon before "완료". Removed from the course row component, so all six screens changed, and from an older unused row component. A scan of the v4 page finds the icon only as hidden layers on the graduation roadmap and on one loose old copy of the home screen, left as it is.
- The owner had changed the dot graphic on the main learning screen by hand: raised dots only at the current position. The other five learning screens now follow, using the owner's own flat cells.
- Checks, pass, in the player: card cells and link on two screens; chip colour after ticking, on other days, next week and the full state; the kind filter menu opens with the coloured chips; the main learning screen without the icon.
- Not run: choosing a kind in the filter after the chip change; the other learning screens in the player (rendered and looked at, except the folded assignment screen, which was only read); a critic.
- Known: the home to-do rows, the add form and the month and year views still show the kind in their earlier style.

## v4 Round 110 (2026-12-27) kind colours everywhere, status and add flow, login details

- Owner sent a series of fixes and all were done: kind chips in the month colours on the home to-do card, the add form and the month view; home "view all" opened the school portal and now opens the weekly to-do; credit chips on my page end on one line; track names no longer link; the month calendar keeps its spacing when a day is chosen; the chart's zero label sits on the date row; an eye icon replaces the word "view" on password fields; the input form sits where the login screen has it, on 13 screens; modal descriptions have 128% line height.
- To-do status: an arrow beside the chip shows that it can be changed, and the whole cell reacts.
- Adding a to-do: the inline quick row and its "register in detail" link are gone. "+ add" opens the popup at once. A toast offers undo for 6 seconds, and own entries have a delete button.
- Egg and island pictures: the subject now keeps one centre from screen to screen.
- Checks, pass, in the player: add an assignment and a class, undo of adding, undo of deleting, the toast closes by itself, close button, add from the default, folded and empty weekly screens, eye icon on three screens, login to terms.
- Known: a newly added row is not affected by the filters. The empty home keeps its empty to-do card after adding. The full text of the terms popup stays at 160%.

## v4 Round 111 (2026-12-27) design system rebuilt from the screens, spec comparison, flow walk

- Owner asked to finish open fixes, then rebuild the components and the design system from the current screens, delete what is not used, compare with the spec for missing and excess information, and above all walk the flows and fix duplicate or confusing ones.
- Design system: 13 components and 68 variants without any use were deleted, all made by the agent. 14 component cards and a foundation section built from what the screens use. Text Link, Facility Row and Page Title are new or reworked. 149 hand-made links became Text Link, 877 texts were tied to styles. Components that carry links to screens keep their originals on the screen page.
- Nine screens and popups that had been replaced moved to an archive section, not deleted.
- Flows fixed: skip on the egg screens, straight to the student's own island, to-do and learning progress in the side menu, planner search inside its panel, status popup rows linked, notices as an outside link instead of a tab, log out in one place, 41 fold arrows that opened nothing removed, one arrow rule (inside or outside).
- Fresh-context critic, 24 screens, before the fixes: flow 6, consistency 6, polish 7 of 10, 20 findings. Its findings were fixed, except those listed in docs/spec-check.md as team decisions or missing information. Not scored again after the fixes.
- Found and fixed at the end: the last line was cut on three graduation roadmap screens; requirement chips were 16 off the line on seven screens; one side menu was taller than its screen; a building name was spelled two ways.
- The owner had put a dotted background on one roadmap board by hand. The other 27 roadmap and planner boards and their two loading screens now have it too.
- docs/spec-check.md: of 13 must-have features 1 is there, 5 partly, 2 differ, 5 are missing. New lists of missing, removed and corrected information.
- Checks, pass, in the player: home links, day tabs, bell popup, side menu, month filters and past events, status list, track comparison, facility popup, AI start, planner folds and search, search panel on both career roadmap tracks, egg to island to home. Folds and search were pressed again after the dotted background was added. About 35 screens rendered and looked at. Link scan of 36,457 actions found no missing target.
- Not run: a second critic score; the chat's more menu; adding an extracurricular or own entry; delete after ticking; last week, next week and full to-do screens; outside links; folded and loading copies after the subtitle change.
- Known: 721 texts (about 3%) have no text style, mostly modal titles and board labels. Exports of nine loading screens, the open menus and some state screens still show an earlier side menu.

## v4 Round 112 (2026-12-27) owner's list, one style for small parts

- Owner's list, all done: planned credits on the planner ("72 / 130"), "로드맵 보기" removed from track comparison because the side menu goes to the same place, dotted board background removed on every screen at the owner's request, course filters open as dropdowns, syllabus popups laid out again, building card buttons back at the bottom right, "틀린 곳 알리기" removed, a pale line under every modal title and values one weight lower.
- Measured buttons, chips, gaps, lines and graphics over the whole v4 page, then set one value for each. The values are in docs/design-system.md, "작은 부품의 공통 값" and "그래픽 공통 값".
- Missing information from the spec check added: source and date of the graduation table, own TOEIC score, grade limits, map legend, dates after week 15, overdue assignments. Status "시작 전" merged into "예정". Two extracurricular cards on home merged.
- Example data checked against the school's public pages. ADsP is not on the list of 45 accepted certificates, so the examples use one that is.
- Fresh-context critics on v4 stills before the last fixes: 5.5, 6, 6 and 5.5 of 10. Not scored again.
- Known: filter results exist for one track and semester only. The class of 2025 table is not on the school page, so 2024 is used and marked.

## v4 Round 113 (2026-12-27) teammate's comments

- Read 19 recent comments in Figma. 10 were already met, the others were applied: full-body character in the collection, "40 XP", a button on the career roadmap header, lighter labels, learning progress rows without circles and with outside arrows, spacing. One comment asked for lighter big numbers; they stay Medium because the owner had decided so. No comment was resolved or answered in Figma.

## v5 (2026-12-27) improved version on its own page

- New page with 22 screens, 22 popups and 5 components. Same look as v4, different flow: one roadmap page with three tabs, needed courses added in place with a live sum, courses in progress counted, a next-semester timetable that blocks clashes, a "do now" list first on home, and a track comparison that starts with what decides.
- Fresh-context critic on stills: flow 6, consistency 6.5, hierarchy 7, polish 7 of 10. Most findings were fixed after that. Not scored again.
- Found and fixed while pressing through: the summary numbers lagged one press behind on the planner and the graduation roadmap (the numbers sat inside a component instance; now detached there), the timetable button opened the wrong tab, the last line was cut on two graduation screens.
- Found and fixed on v4 in the same pass: dragging the first planner card did nothing when started on its text; the full, empty and folded homes still had the older sea picture on the next-class card; the loading AI screen had the older input box.
- Checks, pass, in the player: v5 add and remove with sums on home, graduation roadmap, course info and planner; choosing a section, clash and blocked button; section still to choose; grade tabs; certification link; weekly schedule popup; side menu; AI and log out. v4 planner drag, sort menu, filter dropdowns.
- Not run: a second critic score, outside links, v5 popups other than the weekly schedule, the more buttons on the full course screen.
- Known: section times in v5 are invented examples. "15학점 권장" is the average of 61 remaining credits over four semesters, not a school rule. Drag states, month and year to-do, search, empty, offline and loading screens exist only on v4.
- Design system page: two rows of components overlapped on the graduation card since the planner summary was added. Moved apart.
- Exports: 22 new v5 stills and about 90 refreshed v4 stills. Not refreshed, still the older look: opened side menu, island screens, egg screens, track comparison steps, roadmap fully open, loading overview, design system foundation and modal sheets.

## Round 114 (2026-12-28) no middle dot

- Owner: "이런 가운데 점있는거 앞으로 절대 쓰지마 지금 쓴것도 다 수정해". Replaced in every text on v4, v5 and the design system page, hidden layers included, about 1,650 texts, and in prototype actions, layer names and the v4 and v5 variable names.
- Rule written in docs/design-system.md, "구분 기호": comma for lists, a bar between two different facts, a slash or no mark inside one name. The week label on home follows the owner's own edit, "2026년 2학기 - 15주차", on all home screens.
- Kept: the dots that hide a password and list bullets. Pages v1 to v3 and their variables were not touched.
- Checks: a scan of all text on the three pages found none left. Looked at the player for home, course info with its filter, the three open side menus and the map pin, and at stills of about 40 screens. No wrapped or overlapping line seen.
- Exports: all 124 v4 and v5 stills taken again. Nine old stills removed because the screens they showed no longer exist in that form.
- Not run: every prototype link again.

## v5 Round 115 (2026-12-28) owner's four comments, official names

- Owner: "학교 공식 이름에 점이 있는건 그대로 써" and "버전 5에 피드백 달아둔거 있는데 그거 기반으로 수정해". The four comments were left open in Figma.
- Official names have their dot back on v4, v5 and the design system page. A course and some track names were compared with the school's public pages. Building and room names were restored from the older spelling on the v2 page and were not compared with the school site.
- Home: the card is called TO-DO like the menu and went from 712 x 438 to 368 x 294. The next class card sits left of it. The direct hand-in buttons are gone from home, each row opens the TO-DO page.
- Plan card on home: courses still to add and added courses are two separate lists. "담음" is plain text now.
- Graduation roadmap: three number cells that held a chip show 0.
- Course names open a class info popup, nine courses: sections with room and professor, class info, syllabus, professor, add button. Connected on home, in the missing requirements list, in the plan panel, in the track 2 panel and on course info.
- Found and fixed while pressing through: the professor tab showed a second, wrong name beside the right one on all 17 professors.
- Checks, pass, in the player: open, choose section, all three tabs, add, close, sums on home and roadmap, added course moves to the other list, popup with three sections and a clash, to planner, TO-DO row, track 2 panel. Text scan of v5: only official names hold a dot.
- Also pressed: all nine popups open and show their own course, and removing a course from the home list puts it back and lowers the sums.
- Not run: the syllabus and professor tabs on six of the nine popups, removing from inside a popup, outside links, a critic score.
- Known: professors, rooms, offices and syllabus texts are invented examples. Planner cards, career roadmap cards and track comparison do not open the popup, because a press there already does something else. v4 keeps its chips in the same table.
- Exports: v5 stills of the changed screens, one new still of the popup, and v4 stills whose names changed. Building appendix sheets were not exported.

## v5 Round 116 (2026-12-28) every remaining screen on v5, component clean-up, web prototype

- Owner: "버전 5가지고 나머지들도 이 버전 반영해서 전부 정리해놔줘, 버전 5 페이지에", then notes on components, sections, variables, loading and the AI background, and "프로토타입 만들고, 그거 기반으로 버셀 연결해서 사이트 배포해줘".
- v5 page: 12 feature sections stacked in order, screens left, popups and states right, one bar per logic, plus section 13 with the parts that hold page links. No section inside a section.
- Colour variables in the picker: 202 down to 24, sorted by use. Old ones are hidden, not deleted, because v1 and v2 screens still use them.
- Input boxes, chips and pressable rows are components with states. Parts with changing content have slots. Loading shows one shape per card with a flowing pale blue gradient. All AI screens share one background.
- Web prototype in `prototype/`: 291 screens drawn as real text and buttons from exported data, no build step.
- Mistakes made and repaired: rebinding colours broke the highlight on one notice and the outline on roadmap items; converting raw boxes to components lost texts in hidden states. Both were restored and compared.
- Found by clicking the web version: the cards for the planner, course info and facilities in the menu panel, the all-tracks button on 13 roadmap screens and two add buttons had no page link in Figma. 19 links added in Figma and on the web.
- Checks, measured: page scan, 0 loose nodes, 0 screens outside their section, 0 overlaps. Web against the Figma export, 291 screens: sizes match, median 0.47% of 4 px blocks differ. Web press test, 7,104 places: 6,737 work, 304 were covered by an open filter, popup or neighbour, 63 do nothing. The 63 were read as a list: mostly tabs and dates that are already chosen, and buttons on static example screens.
- Pass, real mouse on the web version: login to home in 14 steps, menu panel to course info to the class popup, roadmap tabs, browser back, to-do filter and add popup, AI, my page, settings. Looked at 1280 x 720 and 1920 x 1080 on six screens.
- Not run: a second pass in the Figma player after this round's component changes, phone widths, a critic score. The web version is made for desktop widths.
- Known: hidden "(보관)" popup copies are still on the v5 page. Professors, rooms and syllabus texts of current courses are examples. No Vercel connection in this session, so the site is not deployed yet.
- Exports: 68 v5 stills refreshed or added. The login, terms, island and facility stills come from single frame exports.

## Round 117 (2026-12-28) numbers instead of chips in the v4 graduation tables

- Owner asked for a before and after picture first, saw it and said yes.
- v4: ten "충족" chips in the "수강필요" column are now 0, on four screens (track 1, track 1 with the menu folded, track 2, fourth year). The chips in the requirement panel on the right stay.
- v4 fourth year screen: the header said "김한성 4학년" and "기업경영 2학년" at once. It now says "김한성" and "기업경영 4학년".
- v5: 94 board bars set to done. The eight bars of the graduation roadmap stay in progress, as the owner asked.
- Checks, measured: no chip left in that column on v4, ten zeros, every number ends 24 px from the cell edge. Looked at the fourth year and track 2 screens.
- Exports: three v4 stills refreshed.

## Round 118 (2026-12-28) one design system page, folded menu marks, phone zoom, private page

- Owner: "디자인 시스템 하나의 페이지로 볼 수 있도록 합쳐", then "내가 직접 모바일로 눌러볼수 잇게 나만 볼수잇도록 배포해줘" and a copy and paste line for the terminal.
- Design system: 11 parts moved from the v5 page to the design system page, the emptied section 13 removed. The v5 page holds no part masters now, only screens in sections 01 to 12.
- Found while pressing the folded menu: 27 screens marked the wrong icon. Fixed, and the binding that shows or hides the menu kept.
- Handoff gaps filled: 28 descriptions, one duplicate name (now "Card Text Link"), code names on the 17 space and radius variables.
- Web: phone mode with pinch, double tap and a magnifier button. Popups open at phone width.
- Mistake found and fixed: on touch, the hover shape replaced the button under the finger, so menu rows did nothing. Touch is now handled when the finger lifts.
- Checks, measured: 22,146 instances on v5 find their master on the design system page, 0 missing. Page links inside the 11 moved parts, 0 broken. 185 parts, 515 states. 136 of 2,100 colours in the masters are fixed values, mostly white.
- Pass, in the Figma player: menu, folded menu, notifications, side panel, facility map, floor popup, planner fold, AI chat list, course filter, track picker.
- Pass, emulated phone 390 x 760 and 844 x 330: login typing, menu, side panel, back, course popup, pinch on page and popup, double tap. 1440 desktop unchanged.
- Not run: a real iPhone or Android phone, drag in the planner by touch, the Vercel upload itself (needs the owner's login). The deploy script was run only against a stand-in for the Vercel tool.
- Known: the phone view is the desktop design zoomed, not a phone layout.

## Round 119 (2026-12-28), 로그인 비밀번호 보기

- 사용자 말: "로그인할때 눈킬때 비번 안보임 이거 고쳐"
- 원인: 웹으로 옮길 때 컴포넌트 글자 속성에 연결된 변수 33곳이 빠짐. 눈 아이콘은 바뀌는데 비밀번호 글자는 점 그대로였음. Figma 파일의 연결은 정상이라 고치지 않음.
- 고침: 비밀번호 3화면(입력 중, 입력 완료, 오류), 강의 정보 필터 칩 6개(3화면)와 더 보기 버튼, 시설 검색창 글자를 변수에 다시 연결. TO-DO 장소 글자 8곳은 바꾸는 동작이 없어 그대로 둠.
- 추가: 휴대폰에서 28px보다 작은 버튼은 손가락이 12px 안으로 빗나가도 눌리게 함.
- 확인: 비밀번호 3화면을 PC 1440, 휴대폰 크기 390과 844에서 켬, 끔, 켬. 필터 5개 고르기(PC). 메뉴, 팝업, 뒤로 가기, 확대는 전에 쓰던 검사를 다시 실행.
- 하지 않은 확인: 실제 휴대폰, 시설 검색창과 더 보기 버튼의 글자 바뀜.

## Round 120 (2026-12-28), 다른 사람에게 공개

- 사용자 말: "이거 딴사람도 볼수잇게 배포 해줘"
- 이 환경에서는 Claude 페이지의 공유 범위를 바꿀 수 없고 GitHub Pages 설정도 막혀 있음. 사용자가 공유 버튼을 누르거나 Vercel 명령을 붙여 넣어야 함.
- `deploy.mjs open` 추가: 주소를 아는 사람은 누구나 볼 수 있게 올림. 그냥 실행하면 전처럼 나만 보기.
- 확인: 가짜 Vercel 도구로 명령 순서만 확인. 실제로 올려 보지는 않음.

Vercel 공개 확인 (2026-12-28): 사용자가 올린 https://hansungit.vercel.app 이 로그인 없이 열림. 파일 4개 내용이 최신본과 같음(줄바꿈 방식만 다름), 이미지 80개 모두 열림. 브라우저로 PC와 휴대폰 크기에서 첫 화면 확인. 실제 휴대폰은 확인하지 않음.

## Round 121 (2026-12-28), 첫 화면 그라디언트와 메뉴 접기

- 사용자 말: "이거 위에 검정 그라디언트 반응형으로 해줘가로 고정 말고", "이거 왼쪽 사이드바 넣으면 채팅 사이드바도 옆으로 같이 옮겨지게 해줘 위치 고정 말고"
- 그라디언트: 온보딩과 섬 화면의 위아래 어두운 그라디언트를 창 끝까지. 섬 화면 2개의 오른쪽 그림자도 함께. 부화 화면 오른쪽 파란 띠는 그림이 왼쪽으로 치우친 것을 배율 계산에 넣어 없앰. 휴대폰을 눕혔을 때 카메라 쪽 흰 띠도 그림으로 채움(vercel.app과 localhost에서만).
- 메뉴 접기: 웹으로 옮길 때 본문 왼쪽 여백 변수가 빠져 있었음. 메뉴가 있는 모든 화면에서 접으면 본문이 172만큼 왼쪽으로. Figma는 정상이라 고치지 않음.
- 함께 고침: TO-DO 주간/월간/연간 목록이 카드 뒤로 깔리던 것, 대화 목록을 접으면 HSU 배경이 가운데를 벗어나던 것, 메뉴를 접으면 지도가 넓어지지 않던 것.
- 확인: 첫 화면 5개를 창 5종류(1440, 2560, 852×393, 852×360, 390)에서 좌우 끝까지 차는지 측정. 메뉴 접기, 펴기를 화면 10개와 크기 4종류에서 측정. 카메라 여백은 브라우저 흉내로만 확인.
- 하지 않은 확인: 실제 아이폰. 남은 것: TO-DO 주간 목록이 버튼에서 약 55px 떨어져 열림.

## Round 122 (2026-12-28), 메뉴를 접으면 내용 폭도 늘어나게

- 사용자 말: "탭 넣엇을때 반응형으로 늘리게 해줘."
- 이해한 뜻: 왼쪽 메뉴를 접으면 내용이 옮겨지기만 하지 말고 빈 만큼 넓어져야 한다.
- 규칙: 부모 칸을 꽉 채우던 고정 폭 요소는 부모가 넓어지면 같이 넓어진다. 가로로 나란하면 가장 넓은 칸이 늘어난다.
- 한성잇 AI: 카드와 입력 칸 760 → 932(1440 창, 메뉴 접음), 넓은 창에서는 1120까지. 답변은 읽기 좋게 800까지.
- 함께 늘어나는 곳: 트랙 비교 두 칸, 로딩 화면의 카드.
- 확인: 메뉴를 편 1440 창에서 291개 화면의 위치와 크기가 전과 같은지 비교(저장 때부터 접혀 있던 AI 화면 1개만 달라짐, 의도한 변화). 메뉴가 있는 137개 화면에서 접기 전후 폭 측정. 대표 화면은 눈으로 확인.
- 하지 않은 확인: 실제 아이폰. hansungit.vercel.app에는 Round 121, 122가 아직 올라가지 않음(파일 비교로 확인).

## Round 123 (2026-12-28), 과목 정보 창의 탭

- 사용자 말: "여기 탭 이상해 흐름이" (수업 정보, 수업계획서, 교수님 탭 사진 3장)
- 원인: 탭마다 선택됨과 선택 안 됨 모양이 따로 있는데, 숨어 있던 쪽 폭이 370 또는 243으로 고정돼 있어 누를 때 옆 탭을 밀어냄.
- 고침: 웹과 Figma v5 과목 정보 창 19개에서 모든 탭이 폭을 똑같이 나눔(Figma 숨은 탭 57개). 손을 올렸을 때 회색 바탕이 옆 탭으로 넘치던 것도 고침. 같은 식으로 고정돼 있던 TO-DO 표와 강의 목록 줄도 웹에서 함께 고침.
- 확인: 창 19개에서 탭을 차례로 눌러 폭이 그대로인지 측정(1440). 창 1개는 852와 390 폭에서도 측정. Figma 숨은 탭은 채우기로 바꾼 것만 확인, 재생 화면에서 눌러 보지는 않음.
- 하지 않은 확인: 실제 아이폰.

## Round 124 (2026-12-29), 홈 화면 코멘트 6개

- 사용자 말: "피그마 코멘트 단거 수정". 팀원이 12월 29일 v5 홈에 단 코멘트 6개가 대상. 코멘트는 답글이나 해결 표시 없이 그대로 둠.
- TO-DO: 과목명을 구분 칩 앞으로 옮김(실습 과제 2, 경영통계, 과제).
- 이번 학기 로드맵: 오늘 선 굵기 1에서 2로. 선과 막대의 진한 부분 끝이 2px 어긋나 있어 맞춤. 선이 굵어지며 커진 위쪽 점은 6px로 따로 그림.
- 3학년 1학기 계획: 홈에서 담기와 빼기 버튼을 숨김. 부품에 "담기 칸", "빼기 칸" 속성을 추가해 졸업 로드맵 화면의 버튼은 그대로 둠. 홈에서는 과목명을 눌러 여는 창에서 담음.
- 비교과, 지도교수 상담: "전체 보기" 삭제. 비교과 카드는 누르면 포인트 창이 그대로 열림.
- 범위: Figma v5 홈 5개 화면(기본, 비어 있음, 꽉 참, 항목 여러 개, 메뉴 접힘)과 웹. 로드맵 부품 원본을 고쳐서 v4 홈의 오늘 선도 함께 바뀜.
- 설정 화면의 "굵기 미디움으로 수정"은 이미 반영돼 있음을 확인.
- 확인: 웹 291개 화면을 전후 비교해 홈 5개만 달라짐. 과목 창에서 담기, 비교과 창 열기, 흐름 점검 통과(전부터 있던 "미래관" 점검 오류 1건 제외).
- 하지 않은 확인: 실제 아이폰, Figma 재생 화면에서 직접 누르기.

## Round 125 (2026-12-29), 새 코멘트 9개

- 사용자 말: "코멘트 새로 달린거랑 반영안된거 파악해서 수정해줘". Round 124의 코멘트 6개는 사용자 확인을 받아 해결됨으로 표시함. 새 코멘트 9개는 반영했고 아직 해결 표시 전.
- 메뉴: 메뉴 접기를 홈 위로 올리고 아이콘을 가로줄 세 개로 바꿈. 펼친 메뉴, 접은 메뉴, 열린 메뉴 팝업 모두.
- TO-DO: 끝낸 일은 등록한 시각 순서로 아래에 모이고 이름에 취소선. 월간 달력의 같은 날짜 안에서도 끝난 일정이 아래.
- 점 그래프: 홈 비교과와 학습 진도 요약에서 위로 튀어나온 점 삭제. 묶음 높이 13으로 통일.
- 강의 정보, 필요한 과목: 분반 카드 360에서 312, 시간표 416에서 464(메뉴를 접으면 636).
- 학교 바로가기: 미래플러스 장학금 삭제. 대학/전공 첫 칸을 단과대에서 본인 학부(사회과학부) 사이트로 바꿈. 둘째, 셋째 칸은 이미 1트랙, 2트랙 사이트. 학교 사이트가 자동 접속을 막아 새 주소는 검색 결과로만 확인함. 그 사이트의 제목은 미래융합사회과학대학이고 소개 글은 사회과학부임.
- 확인하다 찾은 웹 오류도 고침: 체크해도 체크 칸과 상태 칩이 그대로이던 것, 체크를 풀어도 글자가 회색이던 것, 상태 칩을 눌러도 목록이 안 열리던 것.
- 범위: Figma v5와 웹. 점 묶음 원본을 고쳐서 v4 학습 진도의 튀어나온 점도 함께 사라짐. v4 메뉴와 TO-DO는 그대로.
- 확인: 1440 창에서 291개 화면을 전후 비교. 메뉴가 보이는 132개 화면에서 메뉴 접기가 홈 위인지 확인. 메뉴 밖이 달라진 곳은 17개이고 모두 위 내용. 체크, 체크 풀기, 상태 바꾸기, 과목 고르기와 담기, 흐름 점검 통과(전부터 있던 "미래관" 점검 오류 1건 제외).
- 하지 않은 확인: 실제 아이폰, Figma 재생 화면에서 직접 누르기, 학교 사이트 열림.

## Round 126 (2026-12-29), 주간 목록 위치와 휴대폰 담기 버튼

- 사용자 말: "주간 목록 붙이고 담기 버튼 아래 고정 ㄱㄱ". Round 125의 코멘트 9개는 사용자 확인을 받아 해결됨으로 표시함.
- 주간, 월간, 연간 목록: 버튼에서 30에서 54 떨어져 열리던 것을 바로 아래 8로 옮기고 오른쪽 끝을 버튼과 맞춤. Figma v5 TO-DO 14개 화면과 웹. v4는 그대로.
- 휴대폰 과목 정보 창: 창을 화면 아래에 붙이고, 담기 버튼을 그 아래에 높이 48로 고정. 웹에만 있는 모양이고 Figma에는 휴대폰 화면이 없음.
- 확인하다 찾은 오류: 진로 플래너, 진로 로드맵, 트랙 비교에서 과목 정보를 열면 분반이 골라져 있지 않아 과목 6개에서 담기 버튼이 안 보였음. 첫 분반이 골라진 채 열리게 웹과 Figma v5 화면 28개에서 고침. 강의 정보의 시간표 칸은 고른 분반을 보여 주는 곳이라 그대로 둠.
- 확인: 1440 창에서 291개 화면을 전후 비교해 달라진 곳 0(목록과 창은 닫혀 있어 비교에 안 잡힘). 목록 위치는 4개 화면과 폭 1100, 1800, 2300에서 측정. 휴대폰 크기 창에서 분반 바꾸기, 담기, 빼기, 두 손가락 확대, 가로 화면 확인. 버튼이 있는 과목 8개 모두 확인.
- 하지 않은 확인: 실제 아이폰, Figma 재생 화면에서 직접 누르기.
- 이어서: 사용자 승인으로 v5 졸업 로드맵 보드 정리 막대 8개를 "진행 완료"로 바꿈. v5의 막대 101개가 모두 진행 완료.

## Round 127 (2026-12-29), 휴대폰 메뉴

- 사용자 말: "모바일 사이드 탭 느낌 이 느낌 참고하고싶어 반응형일때" (채팅 앱의 옆 메뉴 사진과 함께). 배치와 느낌만 가져오고 글자, 색, 로고는 우리 것을 씀.
- 휴대폰 웹: 왼쪽 메뉴를 숨기고, 가로줄 버튼으로 화면 전체에 여는 메뉴로 바꿈. 주요 화면 5개는 글자 22에 줄 높이 56, 탐색과 대화는 글자 17에 줄 높이 48. 왼쪽 연회색에서 오른쪽 흰색으로 가는 배경. 학교 바로가기 20개는 메뉴 안에서 펼침. 새 대화(파란 버튼), 마이페이지, 설정은 아래에 고정.
- 위쪽 머리도 실제 크기 52로 다시 놓음: 메뉴, 로고, 새 알림, 프로필.
- 본문은 메뉴가 쓰던 248만큼 넓게 그려서 약 21% 커짐(폭 기준 1440에서 1192). 한성잇 AI는 대화 목록 칸도 메뉴로 옮겨서 약 51% 커지고(1440에서 952), 입력 칸이 화면 맨 아래로 옴.
- Figma: 디자인 시스템에 Phone Row(종류 2, 상태 3)와 Phone Menu, 글자 스타일 4개 추가. v5 02 홈 섹션에 "휴대폰 메뉴" 보드 1개. 누르는 연결은 넣지 않음(웹에서만 동작).
- 판단: 새 대화 아이콘은 기존 대화 목록의 연필 아이콘을 그대로 씀.
- 확인: 아이폰 14 Pro 크기 창(세로, 가로)에서 메뉴의 모든 화면 이동, 대화 고르기, 새 대화, 알림, 프로필, 로그아웃 창, 닫기 네 가지(X, 밀기, 뒤로, Esc), 확대, 과목 창 담기 버튼. 학교 링크는 첫 줄만 눌러 새 창이 열리는 것까지 봄. 넓은 화면 161개를 휴대폰 크기로 훑어 가로 넘침 없음. 버튼은 모두 44 이상. PC 1440 창은 291개 화면이 전과 같음.
- 하지 않은 확인: 실제 아이폰, 학교 사이트가 실제로 열리는지.
- 남은 한계: 본문 자체는 아직 PC 화면을 줄여 보여 주는 방식이라 홈 글자가 작음. 확대 버튼은 그대로 둠.

## Round 128 (2026-12-30), 휴대폰 홈

- 사용자 말: "홈 화면을 휴대폰용 한 줄 배치로 새로 만들어".
- 전에는 PC 홈을 약 33%로 줄여 보여 줘서 글자가 4~5px였음. 이제 폭 393으로 따로 짠 화면을 실제 크기로 보여 줌(글자 12 이상).
- Figma: 디자인 시스템에 Phone Header, Phone Class Row(3), Phone Class Card(3), Phone Roadmap(6), Phone Study Time(2). v5 02 홈 섹션 오른쪽에 "휴대폰 홈" 보드와 화면 6개(기본, 항목 여러 개, 꽉 참, 비어 있음, 연결 끊김, 로딩). 섹션 높이가 154 늘어 아래 섹션 10개를 같은 만큼 내림.
- 웹: 휴대폰이면 홈 7개 화면(메뉴 접힘 포함)이 새 화면을 씀. 돋보기 버튼과 두 번 눌러 확대는 이 화면에서 뺌. 로드맵 밀기는 방향대로 앞뒤 학기로 감.
- 판단: 꽉 참의 비교과 카드는 창의 예시 숫자(40점)가 카드(200점)와 달라서 휴대폰에서는 누르지 않게 함. 비어 있음의 비교과와 학습 시간도 볼 내용이 없어 링크를 뺌.
- 확인: 5개 상태의 버튼을 모두 눌러 옮겨 가는 곳 확인, 링크 위아래 가장자리 누르기, 로드맵 왼쪽/오른쪽/위로 밀기, 폭 320, 360, 393, 430과 가로 667, 852에서 넘침 없음, 메뉴, 알림, 프로필. 홈 말고 다른 휴대폰 화면은 전과 같은 결과. PC 1440 창은 291개 화면 위치와 크기가 전과 같음.
- 하지 않은 확인: 실제 아이폰, 학교 사이트가 실제로 열리는지.
- 찾은 문제(고치지 않음, 전부터 있던 것): PC 홈에서는 로드맵 밀기와 학습 시간의 연간 버튼이 움직이지 않음. 카드가 부품에서 떨어져 있어 바뀔 모양을 찾지 못함. 이전 버전에서도 같음을 확인함.
- 남은 것: 홈에서 여는 창은 폭 480짜리를 줄여 보여 줌. 다른 화면은 아직 PC 화면을 줄인 것. 꽉 참 예시의 경영전략과 서비스마케팅 캡스톤디자인은 전용 과목 창이 없어 다른 과목 창이 열림(PC와 같음). 교내 시설 3개 화면은 "체육관 3층, 헬스장 4층" 글자가 오른쪽으로 조금 넘침(전부터).

## Round 129 (2026-12-30), 휴대폰 화면 전체

- 사용자 말: "핸드폰 버전은 좀 더 보기 쉽게 해야할거같은데".
- 전에는 홈 말고 모든 화면이 PC 화면을 줄인 것이었음. 자주 가는 화면 58개 기준 글자 가운데값 4.3px, 12px 미만이 97.9%.
- 바꾼 것: PC 배치를 그대로 읽어 한 줄로 다시 놓는 `reflow()`, 로그인, 가입, 알, 섬 화면용 `sea()`. 글자 가운데값 13.0px, 최소 10.3px(지도 이름표), 12px 미만 4.1%(지도, 월간 달력, 시간표).
- 같이 고친 오래된 문제(PC도 같음): 교내 시설에서 다른 건물을 골라도 정보 카드가 늘 미래관이었음. 내보낼 때 18개 상태의 글자가 미래관으로 덮인 것이 원인. Figma 원본의 글자, 줄, 링크로 17개 건물을 다시 넣음. 왼쪽 목록의 파란 줄도 고른 건물을 따라감. Figma는 읽기만 하고 고치지 않음.
- 확인: 폭 320, 360, 393, 430과 가로 667, 852에서 휴대폰 화면 161개(팝업 제외) 넘침과 오류 없음(갈 수 없는 참고 화면 "교내 시설 전체 목록" 하나만 넘침). 팝업 124개 넘침 없음. 버튼 1,400개쯤을 하나씩 눌러 오류와 넘침 없음. 진로 로드맵 상태 화면 9개는 버튼이 많아 다섯 개 중 하나만 눌러 봄. 로그인부터 홈까지 폭 3가지에서 이어짐. 휴대폰 홈 7개는 전과 같음. PC 1440 창은 291개 화면이 전과 같고, 건물 카드가 있는 2개 화면에 목록 강조 칸만 더해짐.
- 하지 않은 확인: 실제 아이폰과 안드로이드, 전문 비평가 점수.
- 남은 것: 휴대폰을 눕힌 로그인 화면은 전처럼 PC 배치. Figma에는 휴대폰 홈만 있고 나머지 휴대폰 배치는 웹에만 있음.

## 코멘트 확인

- 사용자 요청(2026-12-29): 새 코멘트는 묻지 않고 바로 고치고, 반영을 확인한 것은 해결됨으로 표시하고, 계속 점검함.
- 전에 고쳤지만 열려 있던 v5 코멘트 5개도 화면에서 반영을 확인하고 해결됨으로 표시함.
- 마지막으로 확인한 코멘트 번호: 2060310082 (2026-12-29 06:19 UTC). 여기까지 모두 반영됨. 12월 30일 확인 때도 새 코멘트 없음.
