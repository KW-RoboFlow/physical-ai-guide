# Physical AI 실습 AI 활용 가이드

Physical AI 실습(라즈베리파이, DOFBOT 로봇팔)에서 AI에게 질문하고 답변을 검증하는 방법을 정리한 가이드입니다.
광운대학교 2026-2 광운탐구모임 **RoboFlow** 팀이 만들었습니다.

**웹에서 보기:** https://kw-roboflow.github.io/physical-ai-guide/

## 내용 고치기

모든 페이지는 `docs/` 폴더의 마크다운 파일입니다. `main` 브랜치에 push하면 GitHub Actions가 자동으로 사이트를 다시 배포합니다.

```
docs/
├── index.md                 홈 (핵심 원칙)
├── situations.md            1. 상황별 목차
├── question-template.md     2. 질문 양식
├── verification.md          3. 검증 기준과 장비 수칙
├── physical-checklist.md    4. 물리 점검 체크리스트
├── cases/                   5. 실패와 정정 사례
├── appendix/                6. 부록 (기록 양식, 도구 비교, 자문, 참고문헌, 변경 이력)
└── about.md                 만든 사람들
```

- 새 페이지를 추가하면 `mkdocs.yml`의 `nav`에도 추가해야 메뉴에 나옵니다.
- 내용을 고치면 `docs/appendix/changelog.md`에 한 줄 남겨 주세요.
- `팀 확인 필요` 상자는 아직 채우지 않은 부분입니다.

## 내 컴퓨터에서 미리 보기

```bash
pip install -r requirements.txt
mkdocs serve
```

브라우저에서 http://127.0.0.1:8000 을 엽니다.
