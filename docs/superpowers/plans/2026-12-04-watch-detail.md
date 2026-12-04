# 실물 참고 3단계 개선

- [x] 큰 디테일: 114300 실물의 둥근 베젤, 곡면 러그, 손목 방향으로 굽는 3열 브레이슬릿. watch-model.mjs 외장과 graphics.js 조명/카메라 변경.
- [x] 중간 디테일: watch-kinematics.mjs에 재구성한 치수와 맞물림 정의. 기어 및 피니언 중심거리, 평면, 회전비 검증. 분해도에서 기어열은 맞물린 상태로 유지.
- [x] 작은 디테일: 축 구멍과 카운터싱크, 나사 홈, 루비, 표면 결, 유리 굴절. 제조사 내부 도면이 없으므로 공장 치수나 톱니 수의 복제라고 주장하지 않음.
- [x] graphics.js / watch.css / index.html: 시계와 완성형·분해도 버튼만. 휠 확대, 드래그 회전. 부품 선택·속도·설명 UI 제거.
- [x] 테스트: 회전비·동일축·중심거리·복원; 브라우저에서 두 모드·확대·모바일과 렌더 오류 점검.

참고: Google 이미지 검색으로 114300 실물 측면 확인. https://lespetitshorlogers.ch/products/rolex-oyster-perpetual-ref-114300-dark-rhodium-full-set 의 DSCF7999 사진에서 러그의 하향 곡률, 세로 브러싱, 폴리시 옆면, 링크 단면 확인. https://www.watchpro.com.tw/product_1281070.html 의 3132 서비스 사진에서 로터 슬롯, 브리지와 실제 천공 단면 확인. 작은 구멍의 정확한 좌표/공차는 확인되지 않아 재구성.
