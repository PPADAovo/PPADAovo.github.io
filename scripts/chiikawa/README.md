# 치이카와 전시관

이 폴더에서 \`npm ci\`와 \`npm run build\`를 실행하면 저장소의 \`wish-showcase/chiikawa\`에 HTML, 자바스크립트, 의존성 고지가 생성됩니다. 도감에 있던 상품 번호를 유지합니다.

- \`hall.mjs\`와 \`lod.mjs\`는 한 진열장에 구역별 축소 모형을 배치합니다.
- \`create.mjs\`, \`plush.mjs\`, \`metal.mjs\`, \`figures.mjs\`는 개별 형상, 재질, 부속과 스타일 조형을 만듭니다.
- \`view.mjs\`가 상품 선택 시에만 상세 데이터를 읽고 \`gltf.mjs\`가 GLB를 저장합니다.
- 배포 폴더의 \`shelves.bin\`과 \`pieces/*.bin\`은 gzip 압축한 JSON입니다. 목록의 slot을 6으로 나눈 몫이 묶음 번호이며 순서는 \`cabinet.jpg\` 텍스처의 타일 순서와 같습니다. 이 세 종류의 파일은 원본 빌드 자산입니다.

상품명과 디자인은 [치이카와 마켓](https://chiikawamarket.jp/ko/collections/all)을 참고했습니다. 비공식 팬 전시이며 실측 치수와 실제 뒷면은 검증하지 않았습니다.
