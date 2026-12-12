# 2. 질문 양식

카메라 사례에서는 같은 부팅 로그를 보고도 AI의 판단이 달랐습니다. 질문에 적은 카메라 기종이 서로 달랐기 때문입니다. ([카메라 사례](cases/csi-camera.md))

질문을 적을 때는 직접 **확인한 사실**과 아직 **확인하지 못한 것**을 나눠 주세요.

<span id="hardware-template"></span>

## 하드웨어, 오류 질문 양식

아래 양식을 복사해서 채운 뒤 AI에게 붙여 넣으세요.

<div class="template-block" markdown="1">
<button class="template-copy" type="button" aria-live="polite">양식 복사</button>

```markdown
## 상황
- 하려던 작업: (예: 상단 카메라로 작업 공간 촬영)
- 문제: (예: `No cameras available` 오류)
- 처음 발생한 시점 / 직전에 바꾼 것: (예: 보드 교체 후)

## 환경 — 확인한 사실
- 보드 모델:
- OS 버전: (`cat /etc/os-release` 결과)
- 센서/모듈 모델: (어떻게 확인했는지도 적기: 실물 표기, 판매 정보, 로그 등)
- 연결 포트:
- 케이블 종류와 방향:

## 환경 — 확실하지 않은 것 (추정)
- (예: 카메라가 NoIR 모듈인지 모름)
- (예: 케이블 방향이 맞는지 확인 안 함)

## 실제 출력
(명령과 출력 전문을 그대로 붙여 넣기)

## 이미 해 본 것
- (예: config.txt 수정 후 재부팅 → 같은 오류)

## 요청
- 원인 후보를 가능성 순으로 알려 줘.
- 로그만으로 판단할 수 없는 부분은 그렇다고 말해 줘.
- 설정을 바꾸는 명령은 실행 전에 먼저 알려 줘.
```
</div>

## 개념 질문 양식

<div class="template-block" markdown="1">
<button class="template-copy" type="button" aria-live="polite">양식 복사</button>

```markdown
## 개념
- 개념 이름: (예: 모방학습)
- 강의 주차와 자료: (강의자료 해당 부분 붙여 넣기)

## 요청
- 강의자료 범위 안에서 설명해 줘.
- 이 개념이 성립하는 전제 조건과 한계를 포함해 줘.
- 강의에서 쓰는 용어로 설명해 줘.
```
</div>

## 코드 구현 질문 양식

<div class="template-block" markdown="1">
<button class="template-copy" type="button" aria-live="polite">양식 복사</button>

```markdown
## 만들 것
- 기능:
- 입력 / 출력:
- 실행 환경: (OS, Python 버전, 라이브러리)

## 정해진 것 / 정하지 않은 것
- 정해진 것:
- 아직 정하지 않은 것:

## 요청
- 지시문에 없는 기능을 추가해야 하면 구현 전에 물어봐 줘.
```
</div>

## 상황별 질문 예시

| 상황 | 질문 예시 |
|------|-----------|
| 개념 확인 | <span class="prompt">강의자료에 따르면 이 개념은 어떤 조건에서 적용할 수 있어?</span> |
| 요구사항이 불분명할 때 | <span class="prompt">지시문에 없는 기능을 추가해야 한다면 구현 전에 나에게 물어봐 줘.</span> |
| 수정 후 확인 | <span class="prompt">문제가 해결됐는지 확인하려면 무엇을 다시 해 보면 될까?</span> |
| AI가 단정할 때 | <span class="prompt">그렇게 판단한 근거가 로그의 어느 줄이야? 로그로 확인할 수 없는 부분은 뭐야?</span> |
| 기기를 바꿨을 때 | <span class="prompt">이전 기기는 Raspberry Pi ○, 지금은 Raspberry Pi 5야. 바뀐 기기 기준으로 다시 확인해 줘.</span> |

!!! warning "예시의 한계"
    위 예시는 팀이 실제로 쓴 질문을 바탕으로 했습니다. 질문만 바꾼다고 정확한 답이 보장되지는 않습니다.
    답을 받은 뒤에는 반드시 [검증 기준](verification.md)을 거치세요.

!!! tip "대화가 길어졌다면"
    작업이 바뀌면 새 대화를 열고, 이 양식을 다시 붙여 넣으세요.
    긴 대화에서는 AI가 없는 단어를 만들거나 조사, 어미를 빠뜨리는 일이 있었습니다. ([사례 4](cases/long-context.md))

<style>
.template-block { margin: 16px 0 28px; }
.template-copy { min-height: 44px; padding: 8px 16px; border: 1px solid var(--accent, #7b1e2e); border-radius: 6px; background: transparent; color: var(--accent, #7b1e2e); font: 700 15px/1.3 var(--text, system-ui); cursor: pointer; }
.template-copy:hover { background: var(--accent-soft, #f3e7e8); }
.template-copy:focus-visible { outline: 2px solid var(--accent, #7b1e2e); outline-offset: 3px; }
.template-block pre { max-width: 100%; margin-top: 12px; }
@media (max-width: 600px) {
  .template-block pre code { display: block; white-space: pre-wrap; overflow-wrap: anywhere; word-break: break-word; }
}
</style>
<script>
document.querySelectorAll('.template-copy').forEach((button) => {
  button.addEventListener('click', async () => {
    const code = button.closest('.template-block')?.querySelector('pre code');
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = '복사됨';
    } catch {
      button.textContent = '복사 실패';
    }
  });
});
</script>
