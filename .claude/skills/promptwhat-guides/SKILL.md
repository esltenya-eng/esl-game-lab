---
name: promptwhat-guides
description: Use when the user asks which Claude Code skill, plugin, MCP connector, slash command, subagent/effort setting or video/motion workflow to use or install, or starts planning a Claude Code build and wants tooling recommendations. Contains the 프롬왓 guide digest (installs, caveats, application priorities). Page-stated, unverified; check source before installing.
---

# 프롬왓 가이드 요약 (2026-12-10 정리, 페이지 서술 기준·미검증)

사용 규칙: 설치·실행 전 원문 확인, 검증 전 "됐다" 금지, 승인 후 진행. 적용 우선순위는 H 섹션 참고.

# 프롬왓 자료 정리: Claude Code 스킬·플러그인·워크플로 가이드

- 출처: link.promptwhatstudio.com 링크 허브에서 연결된 free.promptwhatstudio.com 페이지 약 20개 (2026-12-10 열람)
- 상태: 전부 **페이지 서술 기준**. 이 환경에서 실행해 검증한 항목 없음(검증 전).
- 열람하지 못한 것: 허브의 Notion 링크 8개, 유료/판매 링크, 영상·이미지 제작 가이드(chatgpt-*, gpt-image-*, seedance 등), weekly-2026-11-w2/w3, promptwhat.net, soul2 저장소의 docs/ 하위 문서, 화풍 99가지 표의 후반부(15개 묶음 중 앞쪽 5개만 확인)

---

## A. 스킬·플러그인·확장 (설치형)

| # | 이름 | 무엇 | 설치 | 비고 |
|---|---|---|---|---|
| A1 | instagram-agent-skill (스킬 13개 `/ig-*`) | 프로필 채점, 릴스 대본(첫 3초 공식 26개), 캡션 검사, DM 문구, 리퍼포징 등 | `skills/ig-*` 폴더를 `~/.claude/skills/`에 복사, 또는 `/plugin marketplace add Jakeschincariol/instagram-agent-skill` → `/plugin install instagram-agent` | 저장소 본문 확인(MIT, 별 12.9k, 2026-09-13 커밋 2개): 파이썬 도구 5개(`hookscore.py`, `beats.py`, `caption.py`, `humanize.py`/`detect.py`, `swipe.py`)는 의존성·네트워크 없이 로컬 실행. 게시·댓글·DM 발송은 안 함. `templates/voice.md`를 `~/.claude/instagram/voice.md`로 복사해 먼저 채움(또는 "내 릴스 3개로 voice.md 써줘"). 해시태그 상한 5개(2025-12-18 변경) 반영. 점수기는 약한 문구 거르기용이고 흥행 예측은 동전 던지기 수준이라고 제작자가 공개 |
| A2 | promptwhat-soul2-skill (`soul2-prompt`) | 힉스필드 Soul 2.0 이미지 프롬프트를 한국어 한 줄로 생성 (설정값 라벨 + 영어 프롬프트 + 한국어 번역) | 클로드 코드/코덱스에 "<저장소 주소> 이 스킬 설치해줘" 한 줄, 또는 Releases의 `.skill`(.zip 동일)을 Customize → Skills → Upload a skill로 업로드(설정에서 코드 실행 켜야 메뉴가 보임). 코덱스는 `$skill-installer`, 수동은 `soul2-prompt-public` 폴더를 `~/.codex/skills/` | 클로드·코덱스 겸용, v1.0.3, 별 55개. 사용 예 `소울로 하나. 비 오는 날 편의점 앞 감성으로`, `세트로` 덧붙이면 여러 장(기본 같은 인물·같은 옷) |
| A3 | Remotion 에이전트 스킬 | 리액트로 영상 제작, 같은 틀에 값만 바꿔 여러 편 | `npx create-video@latest`, `npx skills add remotion-dev/skills` | 개인·직원 3명 이하 회사·비영리 무료, 그 이상은 회사 라이선스 |
| A4 | HyperFrames 플러그인 | HTML로 장면을 쓰고 MP4로 렌더, 블록 약 450개 | `claude plugin marketplace add heygen-com/hyperframes` → `claude plugin install hyperframes@hyperframes` → `npx hyperframes init my-video` | Apache-2.0. 미리보기 `npx hyperframes preview`, 렌더 `npx hyperframes render`, 스킬만 `npx skills add heygen-com/hyperframes` |
| A5 | OpenMontage | 주제만 주면 조사, 대본, 나레이션, 자막, 렌더까지(단계마다 승인) | `git clone https://github.com/calesthio/OpenMontage.git` → `make setup` | AGPL-3.0. 폴더의 `CLAUDE.md`를 Claude가 스스로 읽음. Python 3.10+, Node, FFmpeg 필요 |
| A6 | Higgsfield 보조 스킬 + CLI | 이미지·영상 생성 연결 | `npm i -g @higgsfield/cli`, `higgsfield auth login`, `npx skills add higgsfield-ai/skills` | MCP 주소 `https://mcp.higgsfield.ai/mcp` |
| A7 | Katana 프리셋 `/katana/many-lies` | 내 영상 1개를 컷 자리 48개에 맞춰 약 15초 편집본으로 | Katana 페이지에서 Recreate → claude.ai에 명령어가 자동으로 채워짐 | 제작자가 거래 내역에서 크레딧 차감 0을 확인(2026-10-09). 다른 프리셋은 유료/미확인 |
| A8 | Claude Code Mods | 오른쪽 패널, 입력창 위 띠, 도구 호출 차단, 새 슬래시 명령을 TypeScript로 추가 | "~하는 mod를 만들어 줘"라고 말하면 Claude가 작성 | 샌드박스 아님(내 권한으로 실행). 터미널 v2.1.287+, 데스크톱 v2.1.286+, WSL 미지원 |
| A9 | lemo-opuscar 플러그인 (화풍 99가지) | 화풍 이름 + 주제 한 문장 → 장면·음악·내레이션까지 코드로 영상 제작, 스토리보드 먼저 보고 멈추기 가능 | `claude plugin marketplace add lemomo-ai/lemo-opuscar` → `claude plugin install lemo-opuscar@lemolab`, 이후 `/effort high` | Node 20+, ffmpeg 7+, Python 3.11+ 필요. 화풍 목록은 `/lemo-opuscar:lemo-opuscar`로 대화형 선택. 인물 이미지 3종은 별도 이미지 생성 도구 필요. 갤러리 lemomo-ai.github.io/lemo-opuscar |
| A10 | 크리스마스 테마 (`christmas-theme`) | 데스크톱 앱 Code 탭 꾸미기(눈, 썰매, 말풍선 전구) | 클로드 코드에 `claude plugin install christmas-theme --marketplace promptwhat/promptwhat-christmas-theme` 실행 요청, 새 방에서 첫 메시지 | MIT. 제거는 `claude plugin uninstall christmas-theme@promptwhat`. 웹 claude.ai에는 적용 안 됨. 업무와 무관, 취향용 |
| A11 | claude-academy-guide 스킬 | 하는 일에 맞는 공식 무료 강의를 골라 줌 | `github.com/anthropics/skills/tree/main/skills/claude-academy-guide` | 앤트로픽 공식 저장소. 강의는 전부 영어(페이지 기준) |

## B. 커넥터·MCP·다른 AI 호출

| 대상 | 방법 |
|---|---|
| Notion | 서버 `https://mcp.notion.com/mcp`. Claude Code: `claude mcp add --transport http notion https://mcp.notion.com/mcp` 후 `/mcp`로 로그인 |
| Gmail, Canva | claude.ai 사용자 지정 > 커넥터 (무료 요금제는 커넥터 1개 제한) |
| Aside (로그인 필요한 웹 작업) | 앱 설치 후 CLI `curl -fsSL https://releases.aside.com/install.sh \| bash`, MCP 지원 |
| Higgsfield MCP | 위 A6. claude.ai는 Customize → Connectors에서 이름 `Higgsfield`, 주소 `https://mcp.higgsfield.ai/mcp` 추가(Free 요금제는 커스텀 커넥터 1개 제한). 시트 1장 생성에 1크레딧 차감(제작자 계정 기준) |
| Gemini 호출 | 안티그래비티 CLI `agy -p`. 설치 `curl -fsSL https://antigravity.google/cli/install.sh \| bash`, `agy` 실행해 Google OAuth 로그인 1회. 약관상 다른 하네스의 도구·서브에이전트 호출은 허용, OAuth 토큰 추출·계정 공유는 금지 |
| 분업 예시 | 설계=Claude, 구현=Gemini(`agy -p`), 검토=Codex (X 사용자 사례, 약관 아님) |

## C. Claude Code 사용법 팁 (공식 문서 인용 부분)

1. **모델**: 대부분 Opus 5.5로 시작. 가벼운 일은 Sonnet 5.5, Haiku 5.5. Opus로 부족할 때 Fable 5.2(Claude Code v2.1.321+, `/model fable`).
2. **추론 강도**: 모델을 바꾸기 전에 먼저 올림. `/effort` 또는 `/effort high`. 단계 low, medium(기본), high, xhigh, max. max보다 high부터.
3. **ultrathink**: 프롬프트에 넣으면 그 턴만 xhigh (v2.1.311+). think, think hard 등은 특별 키워드가 아님.
4. **서브에이전트를 Haiku로**: `.claude/agents/summarizer.md` 프론트매터에 `model: haiku`. 전체 고정은 settings.json env에 `CLAUDE_CODE_SUBAGENT_MODEL=haiku`, `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` (v2.1.257+). 기본 Explore·Plan 에이전트는 첫 줄만으로는 안 바뀜. Bedrock·Vertex·Foundry에서는 `haiku`가 아직 4.5라 전체 모델명 필요.
5. **API 이전**: `claude-haiku-4-5` → `claude-haiku-5-5`. thinking은 `adaptive` + `output_config.effort`, temperature/top_p/top_k 제거, prefill 불가. 프로젝트 전체 이전은 `/claude-api migrate this project to claude-haiku-5-5`.
6. **`/usage`**: 스킬, 서브에이전트, 플러그인, MCP별 한도 사용 비율(d·w 키로 24시간/7일).
7. **동시 세션**: 데스크톱 사이드바에서 병렬 실행, 같은 파일을 건드리면 Worktree.
8. **예약 실행 3종**: 데스크톱 예약 작업(앱·컴퓨터가 켜져 있어야 함), 클라우드 예약 작업(로컬 파일 접근 불가, 최소 1시간), `/loop`(세션이 열려 있는 동안만, 7일 뒤 만료).
9. **스킬 저장 위치**: claude.ai, API, Claude Code에 올린 스킬은 서로 자동 동기화되지 않음. claude.ai 스킬은 코드 실행이 켜져 있어야 함.
10. **슬래시 명령**: 자주 쓰는 프롬프트는 스킬로 등록해 `/이름`으로 호출 (`.claude/commands` 또는 스킬 폴더). 페이지의 `/deep-space` 같은 명령은 원래 있는 기능이 아니라 프롬프트를 줄여 보여준 것.

## D. 반복 적용할 프롬프트 패턴 (페이지들에서 공통으로 보이는 설계 원칙)

- **렌더 전 멈추기**: 장면표 → 정지 화면 6~8장 → 3초 시험 영상 → 승인 후 전체 렌더 (캡컷 대체 가이드)
- **`window.seek(t)` 결정론적 렌더**: 타이머·CSS 애니메이션·난수 금지, 같은 t면 같은 그림. Playwright 캡처 → ffmpeg
- **레퍼런스는 원리만**: 장면 순서·문구·로고는 가져오지 않고 컷 길이·전환 원리만 추출 → `ref_analysis.md`
- **완료 정의**: "MP4가 실제로 만들어지고 재생되는 것을 확인하기 전에는 완료라고 하지 마", 검사하지 못한 항목은 "미확인"으로 표기
- **원문 보존 규칙**: 정확한 이름·숫자는 따옴표로 지정, 모르는 숫자는 `{{your number}}` 자리표시
- **외부 전송·삭제는 승인 후**: 초안까지만 만들고 발송은 사용자 승인
- **수정 요청 끝에 "나머지 구간은 그대로 둬"**
- **피드백 루프**: 주석 파일에 완료 표시는 명령 하나로만, 파일을 통째로 다시 쓰지 않음, `CLAUDE.md`에 "피드백 확인" 규칙 기록
- **자기 개선 두 줄** (Kun Chen 원문, 영어 그대로):
  1. `help me plan comprehensive logging such that we can replay what the user experienced, meaningful internal operations, and visible outcomes`
  2. `analyze my logs from this program in the past 24h thoroughly, identify broken behaviors, user friction, inefficiencies, and propose improvements sorted by estimated impact` (예약 작업으로 매일)
- **모션 용어로 지시**: ease-out, spring, overshoot, stagger, sequence, focal point 등 이름을 넣으면 정확도가 올라감 (모션 명령어 30가지 페이지)
- **막혔을 때 구분**: "몰라서 틀린 것"(정보 부족)과 "깊이가 부족한 것"을 먼저 가른 뒤 강도를 올림

## E. 영상 파이프라인 자료 (이미 정리한 5개 + 추가)

| 페이지 | 요지 |
|---|---|
| claude-keyframe-effects | 말하는 영상 1클립에 효과 9개(orbit, text-behind, freeze-frame, glass-graph, tier-list, white-collage, color-grade, over-the-shoulder, comment-box). 효과별 좌표·시각·곡선 수치가 박힌 프롬프트, `output/효과.mp4` |
| feedback-site | 영상 주석 피드백 사이트를 요청문 하나로 생성. "피드백 확인" 규칙을 `CLAUDE.md`에 기록 |
| claude-free-edit-tools | Remotion, HyperFrames, OpenMontage 설치와 첫 영상 문장 |
| claude-capcut-replace | 레퍼런스 분석 → 기법 사전 14개 → 시험 영상 → 완성 MP4 |
| claude-reels-structure | 레퍼런스 릴스의 컷 길이만 재서 내 클립으로 채움 (ffmpeg 장면 감지) |
| claude-anim-prompts-6 | HTML 1파일 10초 애니메이션 6종 (three.js 3D 카툰, 분해도, 지도 경로, 복리 점 그래픽, 졸라맨, 막대그래프) |
| claude-secret-commands-5 | 스타일별 애니메이션 프롬프트 5종, HTML을 영상으로 바꾸는 녹화 문단 |
| claude-motion-commands-30 | 모션 용어 30개와 한 줄 요청문 |
| claude-code-video-styles, claude-anime-no-tools, claude-cinematic-no-ae | 코드만으로 화풍 99가지, 81초 애니, 신문 콜라주 모션 (본문은 저장만 하고 정리 못 함) |
| claude-motion-one-line | Pollo Motion(엔진 Opus 5.5) 템플릿 + 한 줄. 크레딧 소모, 단계별 확인 |
| claude-motion-outsourcing | 위 A7 Katana |

## F. 모델·제품 소식 (Claude 관련)

- Haiku 5.5 (2026-10-07): 전작 대비 평균 약 75% 저렴, 10만 토큰 이하 100만 토큰당 입력 $0.1, 출력 $0.5. Sonnet 5.5 캐시 읽기 $0.2→$0.1. Max·Team 월 API 크레딧(Max 5x $100, Max 20x $200, Team 최대 $500)은 대화형 Claude Code 사용분에는 적용 안 됨.
- Fable 5.2, Mythos 5.2 (2026-11-09 출시).
- Claude Duet(AI 비서): 미국 Pro·Max 대기 신청 초기 테스트, 한국 일정 미확인.
- Claude Meetings: 구글 밋에 참가자로 들어와 문서·화이트보드 작성(베타).

---

## 이 환경(클라우드 세션)에서 적용 가능성 메모

- 이 세션은 클라우드 컨테이너라 **내 컴퓨터 폴더·영상 파일에 접근하지 못함**. 영상 처리 가이드(A3~A5, E)는 샘플 영상을 올리거나 로컬 Claude Code에서 써야 함.
- 스킬·플러그인 설치(A1, A2, A4)는 이 환경에서도 시도 가능하나 GitHub 접근 허용 범위(`esl-game-lab`, `esl-game-lab-assets`)와 네트워크 정책에 막힐 수 있음. 미확인.
- 설치 전 점검: `curl | bash` 형태 설치 스크립트, 서드파티 플러그인, Mods(권한 상속)는 원문 코드를 읽고 설치할 것.

## G. 앤트로픽 공식 무료 강의 (claude-free-courses, 2026-08-21 기준)

| 강의 | 분량 | 용도 |
|---|---|---|
| Claude Code 101 | 12강·1시간 | 터미널 사용법 |
| Claude Code in Action | 9강·1시간 | 긴 작업 위임·검증 |
| Introduction to agent skills | 6강·1시간 | 스킬 만들기 |
| Introduction to subagents | 4강·45분 | 서브에이전트 |
| Introduction to MCP / MCP 심화 | 10강 / 11강 | 외부 도구 연결 |
| Claude 101 | 13강·2시간 30분 | 입문(수료 배지) |
| AI Fluency, for the classroom | 4~7강 | 교육자용 |
| Teach Claude your way of working using Skills (튜토리얼) | 10분 | 스킬 개념 |

주소는 academy.claude.com. 전부 영어, 로그인해야 진도·배지 저장. 무료 계정은 일부 실습 화면 제한.

---

## H. 내 작업(영어교육 게임·웹앱 바이브코딩)에 적용안

기준: 이 세션에서 실행·검증한 것은 없음. "효과" 열은 페이지 서술과 내 판단이며 측정값이 아님.

| 우선 | 항목 | 쓸 곳 | 왜 | 위험·전제 | 먼저 할 일 |
|---|---|---|---|---|---|
| 1 | C-1~C-4 (모델·`/effort`·ultrathink·Haiku 서브에이전트) | 클로드 코드 웹 구현 단계 | 설치 없이 바로 적용, 사용량 절감 | `haiku`가 Bedrock·Vertex에서는 4.5 | 구현 프롬프트 템플릿에 `/effort high` 줄 추가 |
| 1 | D의 완료 정의·미확인 표기·원문 보존 | 구현 프롬프트 말미 공통 블록 | 내 규칙("확인 전 됐다 금지")과 일치, 비용 0 | 없음 | 공통 블록 한 덩어리로 정리 |
| 1 | `/usage` | 한도 점검 | 어떤 스킬·서브에이전트가 한도를 쓰는지 보임 | 없음 | 주 1회 확인 |
| 2 | G의 Introduction to agent skills + subagents | 내 스킬 설계 학습 | 공식 자료, 무료, 2시간 미만 | 영어 | 순서: skills → subagents |
| 2 | A11 claude-academy-guide | 강의 고르기 | 공식 저장소 | 설치 시 원문 확인 | 설치 전 SKILL.md 읽기 |
| 2 | 자기 개선 프롬프트 2줄(D) | 게임 앱 로그 설계 | 학습자 행동 로그 → 개선안 도출에 유용 | 학습자 데이터는 개인정보 규정 점검 필요 | 로그 항목에서 개인 식별 정보 제외 |
| 3 | A1 `/ig-*` | 교육 콘텐츠 홍보(인스타) | 캡션 린터·릴스 비트 시트는 영어교육 계정에도 적용 가능 | 점수기는 약한 문구 거르기용, 성과 예측 아님 | 필요할 때만, `voice.md`부터 작성 |
| 3 | A4 HyperFrames / A9 lemo-opuscar | 게임 소개·튜토리얼 영상 | 영상 편집 도구 없이 제작 | 로컬 환경(Node, ffmpeg, Python) 필요, 이 클라우드 세션에서는 영상 파일 접근 불가 | 로컬 클로드 코드에서 짧은 시험 영상 1개 |
| 3 | B Notion MCP | 개발 자료·결정 기록 | 이미 연결된 도구 재확인 | 회사 자료와 개인 프로젝트 분리 | 현재 연결 상태만 확인 |
| 보류 | A3 Remotion | 영상 | 라이선스(직원 3명 이하 무료) 해석 필요 | 회사 업무에 쓰면 라이선스 확인 | 회사 업무 사용 금지 전제로 개인 프로젝트만 |
| 보류 | A5 OpenMontage | 영상 | AGPL-3.0 | 배포 시 소스 공개 의무 | 사용 보류 |
| 보류 | A8 Mods, A10 크리스마스 테마 | 데스크톱 앱 | 샌드박스 없음(내 권한으로 실행), 업무 이득 불확실 | 신뢰 가능한 출처만 | 설치하지 않음 |
| 보류 | A7 Katana, E의 Pollo Motion | 영상 | 크레딧·요금제 미확인 | 비용 발생 가능 | 요금 확인 전 사용 금지 |
| 보류 | A2 soul2-prompt | 인물 이미지 프롬프트 | 게임 에셋과 용도 불일치(화보형) | 생성 비용은 힉스필드 크레딧 | 쓸 일 생기면 검토 |

### 이 환경에서 바로 할 수 있는 것
- 위 1순위 3개는 구현 프롬프트 템플릿에 문구만 넣으면 됨. 파일로 만들어 드릴 수 있음(승인 후).
- 스킬 설치는 클라우드 세션에서는 세션이 끝나면 사라지므로, 로컬 클로드 코드에서 하거나 저장소 `.claude/skills/`에 커밋하는 방식이 필요함. 후자는 `esl-game-lab` 저장소 쓰기 권한과 승인이 필요.
