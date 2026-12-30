# 빠다봇 리플레이 (공개 7일 다시보기)

주소: https://ppadaovo.github.io/replay/ (봇을 바로 고르려면 `#1`~`#6`)

빠다봇이 지난 7일 동안 렐름에서 한 일을 누구나 3D로 다시 볼 수 있는 페이지입니다.
조작실(`/ppadabot/`)이나 건축실(`/ppada-build/`)과는 폴더도 코드도 따로입니다. 이 폴더만 고쳐도 조작실은 바뀌지 않습니다.

## 어떻게 돌아가나

- 기록은 녹화 PC(`%LOCALAPPDATA%\PPADABot\Replay\week.sqlite`)에만 있습니다. GitHub에는 화면(뷰어)만 올라가 있고 기록은 올리지 않습니다.
- 뷰어는 조작실과 같은 공개 MQTT 중계(`link.mjs`의 `RELAYS`)에 `ppadabot-replay/v1/ask`로 "status" 또는 "page"를 묻고,
  녹화 PC의 `pc-replay/bridge.cjs`가 `ppadabot-replay/v1/to/<보는 사람 번호>`로 압축(deflate-raw)해 조각내어 답합니다(`transport.mjs`).
- 읽기 전용입니다. 이 길로는 봇에게 명령을 보낼 수 없고 계정 정보도 오가지 않습니다. 주소와 요청 형식은 공개돼 있어 누구나 같은 기록을 볼 수 있습니다.
- 녹화 PC가 꺼져 있으면 "녹화 PC가 꺼져 있거나 연결 중"이라고 보이고, 켜지면 10초 안에 자동으로 이어집니다.
- 녹화 PC에서 `http://127.0.0.1:18786/`로 열면 중계 없이 바로 읽습니다(`pc-replay/` 폴더의 뷰어).

## 파일

- `index.html`, `viewer.mjs`, `viewer.css`: 리플레이 화면 (PC용 `pc-replay/`와 같은 뼈대, 전송만 `transport.mjs`를 거침)
- `transport.mjs`: 중계 요청·응답 조립
- `link.mjs`: 조작실과 같은 MQTT 파이프
- `world.mjs`, `blocks.mjs`, `pixel-pack.mjs`, `figures.mjs`, `figure-art.mjs`, `motion.mjs`, `area.mjs`, `geometry.mjs`, `style.css`, `font.woff2`, `icon.svg`: 3D 화면 (PC `web/`에서 복사. 조작실을 고쳤다고 저절로 따라오지 않으므로 필요할 때 다시 복사)

## 시험

내 컴퓨터에서 `?relay=ws://127.0.0.1:8884/mqtt`처럼 다른 중계 서버를 지정해 가짜 브로커로 시험할 수 있습니다(127.0.0.1에서 열 때만 됩니다).
