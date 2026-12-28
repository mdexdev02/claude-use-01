# 한성잇 웹 프로토타입

디자인 v5 화면 291개를 실제 글자와 버튼으로 그려 주는 정적 웹 페이지입니다. 빌드 과정이 없습니다.

## 내 컴퓨터에서 보기

```bash
cd prototype
python3 -m http.server 8123
```

브라우저에서 http://localhost:8123 을 엽니다. 첫 화면은 로그인입니다. 주소 끝에 `#1936-63980`처럼 화면 번호를 붙이면 그 화면(홈)이 바로 열립니다.

## Vercel에 올리기

저장소 맨 위 폴더는 다른 프로젝트이므로 이 폴더만 올립니다. 아직 기본 브랜치에 합치지 않았으므로 터미널 방법이 가장 확실합니다.

```bash
git clone -b claude/eager-rubin-gopicz https://github.com/mdexdev02/claude-use-01.git
cd claude-use-01/prototype
npx vercel login
npx vercel --prod
```

질문이 나오면 프로젝트 이름만 정하고 나머지는 기본값(Enter)을 고릅니다. 빌드 명령은 비워 둡니다.

## 파일

| 파일 | 내용 |
|---|---|
| `app.js` | 화면을 그리고 누름, 팝업, 펼침, 화면 이동을 처리 |
| `data/screens.json` | 피그마에서 옮긴 화면, 글자, 연결 |
| `img/` | 화면에 쓰인 사진과 그림 |
| `vercel.json` | 검색 노출 막기, 이미지 캐시 |

화면 속 학생, 수업, 과제, 교수님 정보에는 예시 자료가 섞여 있습니다. 실제 안내로 쓰지 않습니다. 로그인 칸은 모양만 있고 입력을 받거나 보내지 않습니다.
