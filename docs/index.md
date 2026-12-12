# Physical AI 실습에서 AI 답변 확인하기

라즈베리파이와 로봇팔 실습에서 AI에게 묻고 답을 확인하는 절차를 모은 가이드입니다.

<nav class="guide-shortcuts" aria-label="가이드 바로가기">
  <a href="question-template.md">질문 양식 <span aria-hidden="true">↗</span></a>
  <a href="verification.md">답변 검증 기준 <span aria-hidden="true">↗</span></a>
  <a href="physical-checklist.md">물리 점검표 <span aria-hidden="true">↗</span></a>
  <a href="cases/index.md">실습 사례 <span aria-hidden="true">↗</span></a>
</nav>

## 탐구 배경

이 가이드는 광운대학교 *Physical AI 실습* 수강생이 AI 도구를 믿을 만하게 쓰도록 돕기 위해 만들었습니다.
2026년 2학기 탐구모임 **RoboFlow** 팀원 4명이 8주 동안 AI 답변을 강의자료, 공식 문서, 실제 기기와 대조한 기록을 정리했습니다.

!!! warning "왜 이 가이드가 필요한가요?"
    그럴듯한 AI 답변이 실제 기기에서는 맞지 않는 일이 반복됐습니다.
    문장이 자연스러운 답이 강의의 핵심 전제를 빠뜨리기도 했고, 바로 실행될 것 같던 코드가 바뀐 기기의 핀 번호와 맞지 않기도 했습니다.
    AI가 "케이블 문제는 아니다"라고 단정했지만, 실제 원인은 **거꾸로 꽂힌 케이블**이었던 적도 있습니다.

---

## 지금 어떤 상황인가요?

<div class="grid cards" markdown>

-   :material-book-open-variant: **개념이 이해되지 않을 때**

    ---

    강의자료를 함께 주고, AI가 빠뜨린 전제와 한계를 확인합니다.

    [:octicons-arrow-right-24: 개념 학습](situations.md#concept)

-   :material-code-braces: **코드를 새로 짜야 할 때**

    ---

    지시문에 없는 결정은 AI가 먼저 묻게 합니다.

    [:octicons-arrow-right-24: 코드 구현](situations.md#code)

-   :material-raspberry-pi: **라즈베리파이에서 오류가 날 때**

    ---

    기기 모델, OS 버전, 오류 메시지를 함께 주고 공식 문서와 대조합니다.

    [:octicons-arrow-right-24: 보드 디버깅](situations.md#board)

-   :material-robot-industrial: **카메라, 로봇팔이 동작하지 않을 때**

    ---

    로그로 알 수 없는 부분은 사람이 직접 실물을 점검합니다.

    [:octicons-arrow-right-24: 센서, 구동 문제](situations.md#hardware)

</div>

---

## 핵심 원칙 6가지

AI를 쓸 때마다 아래 원칙을 확인하세요. 각 원칙은 팀이 실제로 겪은 사례에서 나왔습니다.

| # | 원칙 | 근거 사례 |
|---|------|-----------|
| 1 | **강의자료와 대조해 빠진 적용 조건을 찾는다.** | [모방학습 개념 설명: 빠진 전제](cases/imitation-learning.md) |
| 2 | **지시문에 없는 결정은 구현 전에 AI가 먼저 묻게 한다.** | [라벨링 도구 구현: 요구사항이 불분명할 때](cases/labeling-tool.md) |
| 3 | **수정한 뒤 처음 실패한 작업을 다시 해 본다.** 내 환경에서 처음 실패한 작업이 해결됐는지 확인한다. | [라즈베리파이 교체 후 접속, 핀 오류](cases/raspberry-pi.md) |
| 4 | **낯선 표현은 강의에서 쓰는 용어로 다시 설명해 달라고 한다.** | [긴 대화의 문장 붕괴](cases/long-context.md) |
| 5 | **질문할 때 확인한 사실과 아직 확인하지 못한 가정을 나눠 쓴다.** | [상단 카메라 인식 실패: 설정 + 거꾸로 꽂힌 케이블](cases/csi-camera.md) |
| 6 | **다른 팀원이 같은 절차로 확인했는지 기록한다.** 다른 팀원도 같은 절차로 확인했는지 남긴다. | [상단 카메라 인식 실패: 설정 + 거꾸로 꽂힌 케이블](cases/csi-camera.md), [검증 기준: 다른 사람이 재현할 수 있는가?](verification.md#reproduction) |

!!! tip "AI의 말투를 근거로 삼지 마세요"
    선행 연구에 따르면 사람들은 AI가 확신하기 어렵다고 말하면 그 답을 덜 따릅니다.
    반대로 말하면, **AI가 단정적으로 말할수록 확인을 건너뛰기 쉽습니다.**
    확신에 찬 답일수록 [검증 기준](verification.md)을 거치세요. ([참고문헌](appendix/references.md))

---

## 이 가이드를 쓰는 순서

1. [상황별 목차](situations.md)에서 지금 상황에 맞는 절차를 찾습니다.
2. [질문 양식](question-template.md)을 복사해 AI에게 줄 정보를 채웁니다.
3. AI의 답을 [검증 기준](verification.md)에 따라 확인합니다. 하드웨어 문제라면 [물리 점검 체크리스트](physical-checklist.md)도 확인합니다.
4. 비슷한 오류가 있었는지 [실패와 정정 사례](cases/index.md)에서 찾아봅니다.
5. 과정은 [실습 기록 양식](appendix/record-form.md)에 남깁니다. 다음 사람이 같은 실수를 하지 않게 됩니다.

!!! info "적용 범위"
    이 가이드의 사례는 **Raspberry Pi 5와 DOFBOT(6자유도 로봇팔)** 실습 환경에서 나왔습니다.
    팀원 4명이 한 학기 동안 확인한 결과이므로, 다른 보드나 도구에서는 결과가 다를 수 있습니다.
    다만 [검증 기준](verification.md)의 절차(자료 대조, 실행 확인, 수정 기록)는 다른 과목의 프로그래밍, 데이터 분석 과제에도 쓸 수 있습니다.
