# 치이카와 3D 전시관

이 디렉터리에서 `npm ci`와 `npm run build`를 실행하면 `wish-showcase/chiikawa`에 HTML, 자바스크립트, 의존성 고지를 생성합니다. 저장소 루트에서 `npm test`로 상품 수와 묶음 순서, 전용 모형, 참조한 뒷면과 부품 데이터를 검사할 수 있습니다.

- `hall.mjs`와 `lod.mjs`가 캐릭터별로 축소 모형을 배치합니다.
- `create.mjs`가 개별 상품의 실루엣, 깊이, 재질, 부품을 조합합니다. `plush.mjs`는 봉제 재질과 카니 조형을, `metal.mjs`는 금속과 아크릴 부품을 담당합니다.
- `rescue.mjs`, `addons.mjs`, `extra-models.mjs`, `triple.mjs`, `hardware-extra.mjs`가 개별 스트랩과 여러 참이 달린 키링 등 전용 조형을 생성합니다. `trim.mjs`와 `details.mjs`는 고리와 장식을 더합니다.
- `view.mjs`에서 상품을 선택하면 상세 데이터를 읽습니다. `gltf.mjs`는 보이는 형상을 GLB로 저장합니다. 짧은 섬유 표현은 웹 뷰어 전용입니다.
- 배포 폴더의 `shelves.bin`과 `pieces/*.bin`에는 gzip으로 압축한 JSON이 들어 있습니다. 목록의 slot을 6으로 나눈 몫이 묶음 번호이며 순서는 `cabinet.jpg` 타일 순서와 같습니다. 이 파일들은 재빌드할 때 필요한 입력 자료입니다.
- 메시의 `userData.paint` 값이 true 또는 1이면 정면 JPEG, 2이면 부속 PNG, 3이면 뒷면 JPEG를 사용합니다. `mm`는 공식 설명 중 본체에 대응되는 가로·세로·깊이 순서입니다. 모형 단위는 진열용으로 정규화했습니다.

상품명과 디자인은 [치이카와 마켓](https://chiikawamarket.jp/ko/collections/all)을 참고했습니다. 비공식 팬 전시이며 세트와 랜덤 상자는 상품 번호당 대표 구성 한 점입니다. 실물과 다른 부분이 있을 수 있습니다.
