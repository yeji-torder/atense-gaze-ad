# 어텐스 · 강예원의 시선 (티오더 태블릿 HTML 광고)

1280×800 인터랙티브 광고. 화면을 탭하면 강예원이 그쪽으로 고개를 돌린다. 원본: `yeji-torder/atense-gaze-ad` (이미지를 data URI 로 넣은 6.4MB 단일 HTML).

- **송출 주소**: https://141-164-49-94.sslip.io/atense-gaze/
- **규격 원문**: `torder-vibe/torder-ad-simulcast/AGENTS.md` (사람용 https://game.torder.ai/ad/rules)

## 태블릿 송출 규격 대응

- **송출 연동**: `INT_PLAY` 받으면 즉시 `INT_IMPRESSION`, 15초 무터치면 `INT_ENDED {TIMEOUT}`(터치마다 재카운트), `INT_CLOSE` · `pagehide` 에서 렌더 루프 · 타이머 정지와 이미지 해제. 응답은 허용 origin 4곳 중 `INT_PLAY` 보낸 곳으로만
- **본체 200KB 이하**: data URI 를 `assets/` 파일로 분리해 HTML 약 16KB. 정면 프레임을 먼저 받아 바로 그림
- **화면 배치**: 상단 134px 비움, 글자 16px 이상(규격 크기만), 무대 맞춤은 인라인 스크립트로 즉시
- **저사양**: 움직이는 요소에 `mix-blend-mode` · `filter` · `backdrop-filter` 없음, 터치 리스너 passive

## 프로젝트 구조

```
index.html        광고 본체 (송출 연동 런타임 포함)
assets/           얼굴 회전 프레임 61장 · 깜빡임 12장(860×860 JPG), 제품 컷, 로고, 폰트. 파일명 = 내용 해시
vercel.json       캐시 헤더 (Vercel 배포 시)
event-list/       이벤트 리스트 소재 (250×410 관리자 규격 + 750×1230 3배)
  card.html       소재 화면
  render.mjs      PNG 렌더 (playwright-core 는 torder-ads-cocacola 레포 것을 씀)
  out/            결과 PNG
```

## 배포

정적 파일(`index.html`, `assets/`)만 올리면 된다. 서버는 `X-Frame-Options` · `frame-ancestors` 를 붙이지 않고, HTML 은 `no-cache`, `assets/` 는 장기 캐시(파일명이 내용 해시). 샌드박스 서버 배포 절차는 사내 문서 참고.

## 검증

```bash
cd ../torder-ads-cocacola && node tools/sim-player.mjs https://141-164-49-94.sslip.io/atense-gaze/
# 합격: IMPRESSION 5초 내, ENDED TIMEOUT 15초. PORT=8099 로 돌리면 응답 0건
```

이벤트 리스트 다시 뽑기: 루트에서 `python3 -m http.server 5180` 띄운 뒤 `node event-list/render.mjs`.
