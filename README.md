# 황토 탁구공 잡기

말티푸 황토를 좌우로 움직여 떨어지는 탁구공을 60초 동안 받는 모바일 세로형 웹게임.

- 기획서: https://claude.ai/artifact/GqQwv7GuDPdohjbdf4NV4i
- 스택: Phaser 3.90 + Vite, 순수 JavaScript, GitHub Pages

## 실행

```bash
npm install
npm run dev      # http://localhost:5173 (같은 와이파이의 폰에서는 터미널에 나오는 Network 주소로 접속)
npm run build    # dist/ 에 배포 파일 생성
```

## 폴더 구조

```
src/
  config.js        밸런스 숫자 전부 (속도, 점수, 난이도 구간, 쇼츠 링크)
  assets.js        그림·소리 파일 목록, 실제로 넣은 파일 표시(AVAILABLE)
  placeholders.js  그림이 없을 때 쓰는 도형 그림
  storage.js       최고 점수 저장 (localStorage)
  analytics.js     반응 측정 이벤트 자리 (3주차에 분석 도구 연결)
  ui.js            공통 글자·버튼
  scenes/
    BootScene.js   그림 준비
    StartScene.js  시작 화면
    GameScene.js   60초 게임
    ResultScene.js 결과 화면
public/assets/     실제 그림·소리 파일을 넣는 곳 (README 참고)
```

## 자주 하는 수정

| 하고 싶은 것 | 고칠 곳 |
|---|---|
| 너무 쉽다/어렵다 | `src/config.js`의 `STAGES` (fallSeconds, spawnEvery) |
| 황금공·브로콜리 빼기 | `src/config.js`의 `BALL_TYPES`에서 weight를 0으로 |
| 황토 그림 교체 | `public/assets/`에 PNG 넣고 `src/assets.js`의 `AVAILABLE`에 key 추가 |
| 쇼츠 링크 연결 | `src/config.js`의 `SHORTS_URL` |

## 배포

`main`에 push하면 `.github/workflows/deploy.yml`이 빌드해서 GitHub Pages에 올린다.
처음 한 번은 레포 Settings → Pages → Source를 **GitHub Actions**로 골라야 한다.
