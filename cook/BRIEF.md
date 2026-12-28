# Brief: Orbit 소개 웹사이트 (짧은 버전)

Target: Orbit(현장 작업 일정 관리 웹 서비스) 소개 페이지를 짧게 다시 만든다. 핵심 기능만, 목업으로 연출, 웹 서비스 중심. Stack: 단일 HTML/CSS/JS (site/orbit/index.html), Pretendard Variable.
References: cook/refs/R01 타임테이블, R02 진행 보드, R03 작업 목록 (Figma '웹UI 수정본' r04 렌더). 목업은 이 화면들을 가깝게 재현. 페이지 분위기는 docs/priority-style-reference.md(rondesignlab) → 헤루 구조 → 메모리 규칙.
Bar (UI, 0-100 critic 점수, Apple 제품 페이지와 최상위 디자인 에이전시 랜딩 대비): layout 99.9, typography 99.9, color 99.9, mockup fidelity(R01-R03 대비) 99.9, staging/detail 99.9, interaction/UX flow 99.9.
Calibration offset: none yet.
Rules: 외부 이미지 없음, 목업은 HTML/CSS로. 슬롭 금지 목록(아이브로 라벨, 모노스페이스 대문자, 보라 그라데이션, 베이지, 01/02/03, 빛나는 구슬, 장식 파티클, em dash). 점 배경 금지, 상태 앞 체크 아이콘 금지, 동그란 화살표 버튼 대신 글자 링크. 후기, 로고, 성과 숫자 지어내지 않음.
Time: floor 8h (밤새 자율 진행). Started: 2026-12-27T17:16Z. Floor ends 2026-12-28T01:16Z. 사용자 승인 전에는 최종본으로 확정하지 않음.
Usage: 5h window, about 20% per hour, never 100%.
Hardware: n/a (브라우저 렌더, Playwright).
Deliverable: 승인된 스틸, 그다음 site/orbit/index.html과 비공개 아티팩트 갱신.
Permissions: push 가능 (claude/hopeful-franklin-kkkx07만), 비공개 아티팩트 갱신 가능(새 publish/공유 아님), download 없음.
User's words: "소개 웹사이트 너무 길게 안해도 돼 핵심기능만 설명하는거야 그리고 되도록 목업 넣어서 연출해주면 좋고 웹사이트 중점으로 소개 ㄱㄱ" / 이전: "디자인 에이전시 느낌 나게 ... 미니멀리즘하고 절제되며 여백의미가 돋보이되 레이아웃이 큼직큼직 잘 잡혀잇게"
User's words (17:20): "밤새 내 명령 없이도 잘 돌려놔봐 소개페이지 어케 해야할지 어케 만들어야 애플같고 디자인 에이전기같고 내가 전에 디자인 우선순위처럼 두라고 한 라운드랩같은 느낌으로 나는지 ux 흐름도 생각하고 되도록 인터렉션도 들어가면 좋고 너 혼자 뭘 개선해야할지 끊임없이 빈틈을 찾아내서 웹페이지를 계속 개선해봐"

## 2026-12-28 업데이트 (사용자, 약 02:25Z)
User's words: "넣어도 돼 그리고 계속 다듬어" (카카오/Apple 공식 로고 허락) + 내용 구성 기준: 한 줄 가치 제안(대상과 핵심 효익, 주요 CTA), 문제 정의와 해결 방식(불편 → 바뀌는 결과 먼저), 진행 과정·범위·요금/정책, 신뢰 근거(검증 가능한 자료), FAQ와 다음 행동(상담·데모·견적 동선), 추상적 수식어 줄이기(대상·기간·결과 단위), 실제 자산 우선, 서비스별 분리 기준, 이점과 차별점.
User's words: "그리고 피그마 페이지에다 만들어달라고 했잖아. 아직 배포는 하지 말라고"
Rules added: 결과물은 Figma 파일 oFFIUc3S6E94f5tE0qXFjN의 새 페이지로도 만든다. 아티팩트는 더 갱신하지 않는다(사용자가 요청할 때만). 고객사 로고, 후기, 성과 숫자는 계속 지어내지 않는다. 신뢰 근거와 실제 요금은 사용자 자료가 올 때까지 비워 둔다.

## 2026-12-28 업데이트 2 (사용자, 약 04:45Z)
User's words (with a screenshot of the real 진행 보드, saved as refs/R02b-user-2026-12-28.png): "진행보드 이거임. 수정해"
User's words: "소개 랜딩 페이지 모바일은 카카오 랜딩 페이지 레이아웃 따라해줘"
Rules added: 진행 보드 목업은 R02b(한 회색 판 안에 네 칸, 지연도 붉은 카드 아님)를 따른다. 모바일 레이아웃은 카카오 랜딩 페이지의 배치를 따른다(배치만, 카카오 로고/색/이미지는 쓰지 않음).
