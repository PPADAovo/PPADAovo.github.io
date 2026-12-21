# 피규어 전시관 빌드

이 폴더에서 `npm ci`와 `npm run build`를 실행하면 통합 전시관의 HTML과 번들, 이전 주소의 리디렉션 페이지가 생성됩니다. 저장소 루트에서 `npm test`로 상품 수와 묶음 순서, 진열장 전환과 기존 포트폴리오 연결을 검사합니다.

- `layout.mjs`에서 25점씩 배치하고 앞뒤로 일정한 간격의 행과 열을 구성합니다. `cameras.mjs`에서 진열장마다 독립된 원근 카메라를 생성합니다. `gallery.mjs`는 선택한 카메라의 시야 안에 있는 진열장을 함께 렌더링하고 클릭한 지점에서 가장 가까운 진열장을 선택합니다.
- `selection.mjs`는 선택 표시를 각 칸의 위치에서 화면으로 투영하고 삭제 확인과 복원을 처리합니다. `layout.mjs`에서 기존 `wish-showcase:removed:v1` 목록을 읽고 고정된 칸 배치에 반영합니다.
- `museum.mjs`와 `lod.mjs`가 유리 진열장과 모형을 만듭니다. `originals.mjs`와 `original-art.mjs`는 기존 아크릴과 배지 모형을 복원합니다.
- `inspection.mjs`에서 선택한 상품의 상세 데이터와 표면 사진을 불러옵니다. 기존 `view.mjs`와 `hall.mjs`는 현재 빌드에 포함되지 않습니다.
- `create.mjs`가 개별 상품의 실루엣, 깊이, 재질, 부품을 조합합니다. `plush.mjs`는 봉제 재질과 카니 조형을, `metal.mjs`는 금속과 아크릴 부품을 담당합니다.
- `rescue.mjs`, `addons.mjs`, `extra-models.mjs`, `triple.mjs`, `hardware-extra.mjs`가 개별 스트랩과 여러 참이 달린 키링 등 전용 조형을 생성합니다. `trim.mjs`와 `details.mjs`는 고리와 장식을 더합니다.
- 배포 폴더의 `shelves.bin`과 `pieces/*.bin`에는 gzip으로 압축한 JSON이 들어 있습니다. 목록의 slot을 6으로 나눈 몫이 묶음 번호이며 순서는 `cabinet.jpg` 타일 순서와 같습니다. 이 파일들은 재빌드할 때 필요한 입력 자료입니다.
- 메시의 `userData.paint` 값이 true 또는 1이면 정면 JPEG, 2이면 부속 PNG, 3이면 뒷면 JPEG를 사용합니다. `mm`는 공식 설명 중 본체에 대응되는 가로·세로·깊이 순서입니다. 모형 단위는 진열용으로 정규화했습니다.

상품명과 디자인은 [치이카와 마켓](https://chiikawamarket.jp/ko/collections/all)을 참고했습니다. 비공식 팬 전시이며 세트와 랜덤 상자는 상품 번호당 대표 구성 한 점입니다. 실물과 다른 부분이 있을 수 있습니다.

## 참고 자료

- `references.json`은 도감 번호별 상품 ID와 공식 사진 주소, 확인된 각도, 관련 자료 링크를 저장합니다. 단체 사진에는 다른 캐릭터도 들어 있습니다. 공식 사진이 없는 부분의 깊이와 바느질은 추정값입니다.
- 봉제 키링의 웹 뷰어는 원본 사진을 표면에 맞추고 짧은 섬유를 얹습니다. 외부 사진 요청이 실패하면 저장소에 있는 질감을 유지합니다.
