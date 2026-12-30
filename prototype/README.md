# 한성잇 웹 프로토타입

디자인 v5 화면 291개를 실제 글자와 버튼으로 그려 주는 정적 웹 페이지입니다. 빌드 과정이 없습니다.

## 내 컴퓨터에서 보기

```bash
cd prototype
python3 -m http.server 8123
```

브라우저에서 http://localhost:8123 을 엽니다. 첫 화면은 로그인입니다. 주소 끝에 `#1936-63980`처럼 화면 번호를 붙이면 그 화면(홈)이 바로 열립니다.

## 휴대폰에서 보기

휴대폰에서는 모든 화면이 실제 크기의 한 줄 배치로 나옵니다. 홈은 따로 그린 화면이고, 나머지는 PC 화면을 `app.js`의 `reflow()`가 한 줄로 다시 놓습니다. 로그인, 가입, 알, 섬 화면은 `sea()`가 위에 그림, 아래에 글과 버튼을 놓습니다. PC 화면을 고치면 휴대폰 화면도 따라 바뀝니다.

## Vercel에 올리기

터미널에 한 줄을 붙여넣습니다. Node.js와 Git이 있어야 합니다.

```bash
git clone --depth 1 --filter=blob:none --sparse -b claude/eager-rubin-gopicz https://github.com/mdexdev02/claude-use-01.git hansungit ; git -C hansungit sparse-checkout set prototype ; node hansungit/prototype/deploy.mjs
```

`deploy.mjs`가 로그인, 프로젝트 만들기, 잠금, 올리기를 차례로 합니다. 잠금(Vercel Authentication, 모든 배포)이 켜지지 않으면 올리지 않습니다. 다른 사람에게도 보여 줄 때는 끝에 `open`을 붙입니다(`node hansungit/prototype/deploy.mjs open`). 이때는 주소를 아는 사람이 로그인 없이 봅니다. 다시 올릴 때도 `open`을 붙여야 하며, 빼면 나만 보기로 돌아갑니다. 고친 뒤 다시 올릴 때는 `git -C hansungit pull ; node hansungit/prototype/deploy.mjs`를 씁니다.

## 파일

| 파일 | 내용 |
|---|---|
| `app.js` | 화면을 그리고 누름, 팝업, 펼침, 화면 이동을 처리 |
| `data/screens.json` | 피그마에서 옮긴 화면, 글자, 연결 |
| `img/` | 화면에 쓰인 사진과 그림 |
| `deploy.mjs` | Vercel에 올리기 (기본은 나만 보기, `open`은 누구나 보기) |
| `vercel.json` | 검색 노출 막기, 이미지 캐시 |

화면 속 학생, 수업, 과제, 교수님 정보에는 예시 자료가 섞여 있습니다. 실제 안내로 쓰지 않습니다. 로그인 칸은 모양만 있고 입력을 받거나 보내지 않습니다.
