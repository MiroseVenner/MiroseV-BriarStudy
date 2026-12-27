<h1 align="center">장미서재 (BriarStudy) &amp; 백합 정원 (LilyGarden) for RisuAI</h1>

<p align="center">
  <b>v2.4.2</b> · <b>RisuAI · PocketRisu Zero-Lag 커스텀 테마 올인원 플러그인 (Plugin API v3.0)</b>
</p>

<p align="center">
  <a href="https://github.com/MiroseVenner/MiroseV-BriarStudy"><img alt="Repository" src="https://img.shields.io/badge/GitHub-MiroseV--BriarStudy-8c4b57?style=flat-square" /></a>
  <img alt="Version" src="https://img.shields.io/badge/Version-v2.4.2-345743?style=flat-square" />
  <img alt="API" src="https://img.shields.io/badge/RisuAI_Plugin_API-v3.0-5c5240?style=flat-square" />
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/License-GNU_AGPL--3.0-2b3d33?style=flat-square" /></a>
</p>

구형 모바일(iPhone/iPad Safari·WebKit)과 50~200턴 장문·시뮬레이터 봇 환경에서도 끊김 없이 쾌적하게 읽을 수 있도록 **Zero-Lag 2트랙 아키텍처**로 설계한 고전 독서 테마 2종입니다.

> **지원 환경 안내**: 공식 **RisuAI** (`kwaroran/RisuAI`)와 **PocketRisu** (`PocketRisu/PocketRisu`)만 공식 지원합니다. 비공식 서드파티 포크는 지원하지 않습니다.

---

## 두 가지 테마 구성 (상호 배타 단독 올인원)

> **장미서재(BriarStudy)** 와 **백합 정원(LilyGarden)** 은 서로 독립된 올인원 플러그인이며, **한 번에 하나만** 활성화해 사용합니다. 상대 테마가 이미 설치된 상태에서 전환 설치 시 기존 테마 CSS 마커만 정밀 교체하고 창냄(CNUI) 등 타 CSS는 100% 보존합니다.

| 테마 | 컨셉 · 팔레트 | 올인원 플러그인 (자동 업데이트 고정 경로) |
| :--- | :--- | :--- |
| **장미서재 (BriarStudy)** | **밤의 서재** — 칠흑 포레스트 차콜(`#0f1512`/`#171e1b`) · 앤티크 골드 · 붉은 장미 & 밀랍 인장 · AAA 명암비 본문(`#ded8cd`) | [`dist/briarstudy.js`](dist/briarstudy.js) |
| **백합 정원 (LilyGarden)** | **낮의 정원** — 소프트 세이지 프레임(`#303A34`/`#25312B`) · 따뜻한 아이보리 편지지(`#E6E0D4`) · 백합 4종 장식 · 어두운 상태창 보호 | [`dist/lilygarden.js`](dist/lilygarden.js) |

---

## 빠른 설치 및 네이티브 자동 업데이트 (`//@update-url`)

RisuAI · PocketRisu의 플러그인 자동 업데이트(`//@update-url`) 규격을 준수합니다. 아래 고정 Raw URL 또는 파일 다운로드로 설치하면 이후 새 버전이 배포될 때 RisuAI / PocketRisu 플러그인 메뉴에서 바로 업데이트할 수 있습니다.

- **장미서재 (BriarStudy) 자동 업데이트 URL**
  ```text
  https://raw.githubusercontent.com/MiroseVenner/MiroseV-BriarStudy/main/dist/briarstudy.js
  ```
- **백합 정원 (LilyGarden) 자동 업데이트 URL**
  ```text
  https://raw.githubusercontent.com/MiroseVenner/MiroseV-BriarStudy/main/dist/lilygarden.js
  ```

### 설치 순서
1. 위 두 파일 중 원하는 테마의 `.js` 파일을 내려받거나 URL로 RisuAI / PocketRisu **플러그인(Plugins)** 에 추가합니다.
2. 설정 메뉴에 나타난 **`장미서재`** 또는 **`백합정원`** 항목을 열어 **2단계 간편 설치 마법사** 또는 상단 **`[✦ 설치 / 업데이트]`** 버튼을 누릅니다.
3. 저장이 완료되면 브라우저를 새로고침(`F5`)하여 테마를 적용합니다.

---

## 핵심 기능 및 Zero-Lag 설계

- **PocketRisu `v1.20.0` (upstream `v2026.12.242` 동기화) 사이드바·오버레이 완벽 대응 (`v2.4.2`)**:
  - 신규 `.sidebar-layout-slot` + 모바일 좌측 레일 접기(`.sidebar-rail-collapsed`, `< 25rem`) 환경에서 다단 사이드바(`grid2`/`wide`)의 `--sidebar-rail-size: 0rem` 보존 및 `[채팅 | 캐릭터]` 탭 바 스타일 유지를 보정했습니다.
  - 햄버거 메뉴 열림 시 캐릭터 매니저·레일 접기 버튼까지 활성 강조되던 선택자 오매칭을 교정하고, 캐릭터 매니저(`z-40`)·북마크 목록(`z-30`)·플러그인 순서(`z-50`) 오버레이 열림 시 플로팅 내비게이터 자동 숨김(추가 IPC 0회) 및 자동 제안 버튼 한글 줄바꿈(`overflow-wrap: break-word`)을 반영했습니다.
- **PocketRisu · RisuAI 첫 인사말(퍼메) 및 단문 카드 너비 찌그러짐 핫픽스 (`v2.4.1`)**:
  - `Chat.svelte`의 `.risu-chat > div`(`flexium items-start`) 내부 `customHTML` 익명 래퍼(`.risu-chat > div > div`)가 `width: auto`로 축소되어 일부 봇의 첫 인사말(퍼메)이나 짧은 메시지 카드가 840px보다 좁게 찌그러지던 Flexbox 충돌을 `.default-chat-screen` 스코프 순수 CSS로 해결했습니다(채팅 목록 `.setting-area` 무간섭, 모바일 좌우 여백 대칭 보정, 런타임 IPC +0).
- **RisuAI `v2026.12.240` 대규모 업데이트 전면 대응 (`v2.4.0`)**:
  - 신규 사이드바 슬롯(`.sidebar-layout-slot`)에서 다단(2·3열) 사이드바 사용 시 우측 패널이 잘리던 현상을 해결하고, 폴더 설정 모달(`[role="dialog"].bg-darkbg`)과 폴더 배경 이미지(`.sidebar-avatar`)·시맨틱 메뉴(`.risu-sidebar-menu`, `.risu-sidebar-popout`)를 호환했습니다.
  - 신규 `[메시지 버튼]` 커스텀 레이아웃(다중 툴바 줄바꿈·`.hidden` 단축키 숨김 노드·`.dyna-icon` 동적 리롤·북마크/번역 활성 표시)과 토큰 제한 `잘림` 경고 배지, `--risu-radius-scale` 슬라이더(`.risu-slider-track`)·입력창(`.risu-field`, `.risu-select`), 커스텀 온보딩 플로팅 버튼·전체화면 모달 자동 회피, 자동 제안 바 가독성을 완벽히 지원합니다. (PocketRisu 하위 호환 100% 유지)
- **PocketRisu 캐릭터 장문 편집 스크롤 튐·편집창 축소 핫픽스 (`v2.3.1`)**:
  - `textarea.message-edit-area`의 `height: auto !important` 충돌을 제거해 PocketRisu `TextAreaResizable` 자동 높이 확장과 역순(`flex-col-reverse`) 스크롤 위치 복원을 정상화하고, 3중 중첩 스와이프 카운터(`1/1`, `3/3`, `9/9`) 알약 배지를 보정했습니다.
- **버튼 바 전면 폴리싱 · 마크다운 4종 · 유저 카드 구분 · JSON 설정 이관 (`v2.3.0`)**:
  - 장미서재(앤티크 골드·보태니컬 서피스·장미 눌림)와 백합 정원(크림 편지지 버튼·브론즈 헤어라인·세이지 호버) 전용 토큰으로 상·하단 버튼 바를 폴리싱하고, **리본 띠형 / 미니멀 투명 플랫형** 2종 스타일, 본문 폭(`var(--bs-measure)`) 자동 정렬, **PC 평소 은은하게(호버 시 선명)** 토글, 스와이프 카운터(`1/3`) 알약 배지를 추가했습니다.
  - 본문 마크다운 4종(인용문 `blockquote` · `✦` 장면 전환선 `hr` · `code`/`pre` · `ul`/`ol` 목록)을 상태창 100% 무간섭 O(1) 직계 구조 선택자로 스타일링하고, 유저 카드(`.role-user`)에 은은한 리프·세이지 톤 변수 오버라이드를 적용해 장문 스크롤 구분감을 높였습니다.
  - `적용 확인` 탭에 **JSON 설정 내보내기 / 불러오기**를 추가해 PC↔모바일·장미서재↔백합정원 간 맞춤 설정을 0 IPC로 간편하게 이관할 수 있습니다.
- **메시지 버튼 위치(텍스트 상단/하단) 설정 (`v2.2.0`)**:
  - `테마 설정 → 외형 · 장식 · 대사 스타일 → 메시지 버튼 위치`에서 수정·리롤·복사·생성 정보 버튼 바(`.control-bar`)를 기본 **텍스트 하단**에서 **텍스트 상단(프로필 헤더 아래 · 본문 위)**으로 올릴 수 있으며, 상단 실시간 미리보기에서 즉시 확인할 수 있습니다.
  - Zero-Lag 순수 조건부 CSS(기본 하단 선택 시 추가 CSS 0 byte, 상단 선택 시 `+0.3 KB`, 런타임 IPC +0)로 `guiHTML` 변경 및 시뮬레이터 모달 간섭 없이 호환됩니다.
- **빈 채팅 폴더 드래그 앤 드롭 호환 수정 (`v2.1.1`)**:
  - 채팅 목록 사이드바(`.setting-area`)의 빈 채팅 폴더에 첫 번째 채팅을 드래그 앤 드롭할 수 없던 CSS 간섭(`.no-sort` 포인터 차단 및 `padding: 0`/`overflow: clip`)을 Zero-Lag 순수 CSS로 해결했습니다.
- **다단 확장 캐릭터 사이드바 옵션 (`v2.1.0`)**:
  - `테마 설정 → 외형 · 장식 · 대사 스타일 → 캐릭터 사이드바 배치`에서 좌측 캐릭터·폴더 목록을 **기본 1열(슬림 · 기본)** · **다단 2열(PC 2열 · 모바일 2열)** · **다단 3열 확장(PC 3열 · 모바일 2열)** 3단계로 선택할 수 있습니다.
  - Zero-Lag O(1) `.rs-sidebar` 스코핑 및 조건부 적재(기본 1열 선택 시 추가 CSS 0 byte, 런타임 IPC +0)로 채팅 상태창·햄버거 플러그인 아이콘 충돌 없이 열린 폴더 가로 정렬, 드래그 순서 변경, 책등 아바타·밀랍 인장을 완벽히 호환합니다.
- **대화창 너비 3단계 조절 (`v2.0.1`)**:
  - `테마 설정 → 외형 · 장식 · 대사 스타일 → 대화창 너비`에서 채팅 카드와 하단 입력창의 전체 가로 폭을 **현재 너비(840px · 기본)** · **중간 너비(87%)** · **넓은 너비(RisuAI·PocketRisu 기본 너비에 근접한 95%)** 3단계로 선택하고 상단 실시간 미리보기에서 바로 확인할 수 있습니다.
- **서체 17종 · 조판 커스텀 9종 · 상단 고정 실시간 미리보기 (`v2.0.0`)**:
  - **서체 17종**: 본문·제목·UI 서체를 자유롭게 조합할 수 있습니다. 웹폰트 12종은 선택한 서체만 조건부 로딩(미사용 서체 네트워크 비용 0)하며, 라이선스상 웹 재배포가 금지된 PC 설치 전용 서체 5종은 공식 다운로드 링크 안내 및 원클릭 주소 복사를 제공합니다.
  - **조판·스타일 커스텀 9종**: 글자 크기·굵기·행간·자간·문단 간격·가로 폭·정렬·대사 말풍선 4종·장식 강도 세밀 조절과 어절/글자 줄바꿈 명확화를 지원합니다.
  - **상단 고정 실시간 카드 미리보기 & 버전별 변경 사항 모달**: 테마 설정 탭 상단에 접고 펼칠 수 있는 실시간 카드 미리보기를 고정해 스크롤 없이 즉시 확인(로컬 · IPC 0회)할 수 있으며, 버전 업데이트 시 1회 자동 안내되는 변경 사항 모달(`설치 및 관리 → [변경 사항]`)을 추가했습니다.
- **Zero-Lag 2트랙 설정 UI & 형제 플러그인(RisuPotify) 통합 UX (`v1.4.0`)**:
  - 옵션을 고르고 로컬 미리보기를 확인하는 동안 DB 읽기/쓰기 및 호스트 DOM IPC를 **0회**로 유지하고, 하단 변경 대기 바(`변경 대기 N건`)에서 `[변경 적용]`을 누를 때만 1회 일괄 저장합니다.
  - 형제 프로젝트 **RisuPotify**와 동일한 설정창 출력 구조(영구 `<head>` 스타일시트, 탭별 동적 헤더, 알약 탭 바, `<select>` 드롭다운·스위치·시각적 위치 썸네일 그리드, 장미서재/백합정원 전용 팔레트 토큰)를 적용해 일관된 설정 경험을 제공합니다.
- **시뮬레이터 · 대형 상태창 봇 완전 호환 (`v1.3.7`)**:
  - 카드 루트 래퍼에 `content-visibility` · `contain` · `overflow: hidden` · `isolation`을 일절 사용하지 않아 상태창 내부 `position: fixed` 모달 가둠 버그를 원천 차단합니다.
  - 심층 `:not(:where(...))` 역탐색을 제거한 직계 구조 선택자 + `0ms CSS 프리폴드` + Fold-First 가시 카드 전용 병렬 처리로 대형 상태창 봇 전환 렉을 제거했습니다.
- **창냄(CNUI) 방화벽 & 1클릭 자가복구**: `ICUI12-MANAGED` · `ICUI-FONT` · `CNUI-HTML` 블록과 사용자 커스텀 CSS를 안전하게 격리 보존하며, 마커 손상 시 자동 복구합니다.
- **턴 표기(`n / m`) & 3색 꽃 책갈피**: 테마별 전용 장미/백합 꽃 책갈피(SVG/PNG 자동 동기화), 좌측/채팅바 햄버거 1클릭 책갈피 확인 직행, 캐릭터·세션 2단 그룹 통합 뷰 및 즉시 이동을 지원합니다.
- **상태창·삽화 뒤 대사 마크다운 자동 보정**: `<div>`·`<img>`·커스텀 삽화 태그 직후 빈 줄이 사라져 대사 말풍선(`quote2`)이 풀리는 현상을 DB 쓰기 0회로 자동 보정합니다.
- **프로필 자동 비율 액자 5종 & 모바일 Lite 모드**: `자동 인식`/`풀와이드`/`초상화 액자`/`스플릿`/`숨기기` 5종 모드, 장기 채팅 가리기(최근 2~20개), 상시 플로팅 내비게이터(PocketRisu 내장 버튼 통합 대체), 시스템 폰트/컴팩트 헤더/그림자 경량화 옵션을 제공합니다.
- **장식 · 줄바꿈 맞춤 설정**: 초경량 SVG / 회화풍 고화질 PNG / 장식 끄기 3종 선택 및 장식 강도 조절, 어절(`keep-all`)/글자(`normal`) 줄바꿈 전환을 지원합니다.

---

## 소스에서 직접 빌드하기

Python 3.10+ 및 Pillow(`pip install pillow`) 환경에서 바로 재빌드할 수 있습니다.

```bash
python build.py
```

빌드 산출물:
- `dist/briarstudy.js`, `dist/lilygarden.js` (네이티브 자동 업데이트용 고정 경로)
- `dist/BriarStudy_v2.4.2_for_RisuAI_theme_All_in_One_Plugin.js` / `.zip`
- `dist/LilyGarden_v2.4.2_for_RisuAI_theme_All_in_One_Plugin.js` / `.zip`
- `dist/BriarStudy_v2.4.2_for_RisuAI.zip`, `dist/LilyGarden_v2.4.2_for_RisuAI.zip` (수동 설치용 CSS · HTML · ColorScheme · 단독 내비게이터)
- `dist/SHA256SUMS.txt` (SHA-256 무결성 체크섬)

---

## 라이선스

본 프로젝트에서 제작자가 직접 작성한 코드·문서·SVG/PNG 디자인은 **GNU AGPL-3.0** 라이선스로 배포됩니다. 외부 웹폰트(`RIDIBatang`, `Pretendard`, `경기천년제목`), RisuAI/PocketRisu 상표, 참고된 제3자 코드 등은 각 원저작자의 라이선스를 따릅니다. 자세한 내용은 [LICENSE](LICENSE)를 확인하세요.
