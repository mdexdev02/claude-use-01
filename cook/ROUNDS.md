# Cook ledger: Orbit 소개 웹사이트 (짧은 버전)

Started: 2026-12-27 17:16 UTC
Time: floor 8h (ends 2026-12-28 01:16 UTC) | cap none
Bar: layout 99.9 | typography 99.9 | color 99.9 | mockup fidelity 99.9 | staging/detail 99.9 | interaction/UX 99.9
Calibration offset: none yet
Usage: 5h window, about 20% per hour, never 100%
Gate: stills approved [no] | final [not started]
Best so far: round 00 (이전 긴 버전, commit 3349366)

## Decisions
- 17:16 인테이크 질문 생략: 사용자가 이번 세션 첫 /cook에서 "나머지는 기본값"으로 답했고, 이번 메시지가 대상을 정함. 나머지는 같은 기본값(1.5h 캡, 99.9 바, push만).
- 17:16 이전 Figma 런(미승인)은 cook-archive/2026-12-27-figma-webui/로 옮겨 보존.
- 17:16 "웹사이트 중점" = 관리자 웹 서비스 중심. 기사 폰 목업과 역할/단계 섹션 삭제.

- 17:20 사용자가 밤샘 자율 진행 요청: 1.5h 캡을 8h 플로어로 바꿈. 인터랙션: 히어로에서 실제로 끌어 놓는 배정 데모, 기능 섹션은 스크롤에 따라 목업이 바뀌는 고정 무대(Apple 제품 페이지 방식). 글은 모두 처음부터 보이게 둠.

## User feedback inbox
- 17:16 "너무 길게 안해도 돼 핵심기능만" | r01 | open
- 17:16 "되도록 목업 넣어서 연출" | r01 | open
- 17:16 "웹사이트 중점으로 소개" | r01 | open
- 17:20 "애플같고 디자인 에이전시같고 라운드랩같은 느낌" | r01 | open
- 17:20 "ux 흐름도 생각하고 되도록 인터렉션도" | r01 | open
- 17:20 "끊임없이 빈틈을 찾아내서 계속 개선" | all | open

---

## Round 01

Time: 17:16 to 17:27 | total elapsed 0.2h
Focus: 사용자 피드백(짧게, 목업 연출, 웹 중심, 인터랙션) → 페이지 새로 짜기
Changes: 섹션 6개 → 4개(히어로, 기능, 기타 3개, 마무리). 히어로에 끌어 놓기 배정 데모(등록→배정됨→작업전, 토스트, 대기함 5→4건, 다시 해 보기, 키보드 Enter, 대신 보여 주기). 기능은 스크롤 따라 바뀌는 고정 무대(데스크톱), 좁은 화면은 단계마다 목업. 목업은 R01-R03 화면 재현(사이드바, 칩 색, KPI, 표).
Measured: 가로 스크롤 없음 1440/820/390. 콘솔 오류 0. 끌기 테스트 통과(대기함 4건, 상태 작업전, 토스트 수락). 다시 해 보기 → 카드 복구, 5건. 데스크톱 높이 4,374px(이전 긴 버전 5,893px).
Critics (eyeballed, opus / sonnet): layout 54/54, typography 62/66, color 66/68, fidelity 77/86, staging 55/52, interaction 57/50.
Note: 두 critic 모두 "내비가 제목을 가림", "고정 무대가 다른 화면을 보여 줌"을 1번으로 꼽음 → 전체 페이지 캡처 방식의 착시(스크롤 후 fullPage). 다음 라운드부터 critic에게 화면 단위 스틸(P1, P2, P3)을 주고 전체 캡처는 헤더 고정을 풀고 찍음.
Next focus: 첫 화면 한 화면 안에(제목 88, 데모 위로), 끌기 안내를 목업 위 말풍선으로, 빈 칸 맥동, 히어로 아래 가장자리 페이드, 모바일 목업 확대 크롭, 기타 3개를 제품 조각이 든 카드로, 마무리 버튼 하나만 채움, 큰 얇은 숫자(라운드랩) 도입 방법 찾기(01/02/03은 금지 목록이라 쓰지 않음).

## Round 02

Time: 17:27 to 17:30 | total elapsed 0.25h
Focus: r01 critic 공통 지적(첫 화면, 끌기 안내, 모바일 크기, 기타 카드)
Changes: 제목 88, 끌기 안내 말풍선(목업 위), 빈 칸 맥동, 카드 1.08배, 히어로 아래 페이드, 기타 3개를 카드(큰 얇은 숫자 + 제품 조각)로, 마무리 버튼 하나만 채움, 빈 줄(최유나)을 2번째 행으로 올려 첫 화면에 카드와 빈 칸이 보이게. 캡처: critic용 투어 이미지(스크롤하며 찍은 화면 단위 스틸).
Measured: 오류 0, 가로 스크롤 없음, 끌기/다시/대신 보여 주기 통과. 데스크톱 높이 4,366px.
Critics (eyeballed, opus / sonnet): layout 70/67, typography 67/74, color 72/72, fidelity 73/85, staging 63/58, interaction 66/62. (r01 대비 +6~+16)
Next focus: 기능 목업을 이야기 부분만 크게 크롭(0.9배 근처), 비활성 단계 흐리게(라운드랩 규칙과도 맞음), 모바일 전용 목업 배치(KPI 2x2, 표 열 줄임), 기타 카드의 숫자 빼고 알림함 넓게, 토스트를 빈 칸 옆으로, 마무리 둘째 줄 대비 올리기, 제목 굵기 한 단계 낮춤.
