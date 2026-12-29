# 디자인 시안

`design.html`에서 현재 사이트와 시안 A·B·C를 비교한다. 기존 첫 페이지의 디자인과 하위 사이트 파일은 바꾸지 않았다.

- `design-a.html` · `design-b.html` · `design-c.html`: 시안 페이지. 검색에 잡히지 않게 `noindex`를 넣었다.
- `ring.js`: 기존 `ring.js`의 사본. 고리의 배치·각도·속도·끌기 계산은 바꾸지 않는다(`tests/design.test.mjs`가 확인한다). 폴더 색만 각 페이지의 `ringSkin`으로 정한다.
- `projects.js`: `app.js`의 프로젝트 데이터를 그대로 옮긴 파일. 문구는 `app.js`에서 고치고 `python design/build.py`를 다시 실행한다. 새 글자가 생기면 글꼴도 다시 만든다(`build.py` 머리말 참고).
- `site.js`: 상세 화면, 영상, 3D 시계. 영상은 `clips`, 개발 과정과 개선 기록은 `app.js`의 `story.log`에 적으면 나온다.
- 토큰 사용량: 기존 `profile.js`, `profile.css`를 그대로 쓴다. 시안 A에서는 모양을 바꾸지 않는다.

첫 페이지로 쓸 때: 고른 파일을 `index.html`로 복사하고 `robots` 줄을 지운다.

글꼴: Pretendard(이름을 바꾼 부분 글꼴), Black Han Sans(부분 글꼴). 모두 SIL OFL 1.1이며 전문은 `fonts/`에 있다.
