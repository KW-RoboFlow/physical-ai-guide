(() => {
  const concept = document.querySelector('[data-concept-toggle]');
  if (!concept) return;

  concept.addEventListener('click', () => {
    const compared = concept.getAttribute('aria-pressed') !== 'true';
    concept.setAttribute('aria-pressed', String(compared));
    concept.textContent = compared ? 'AI 설명 다시 보기' : '강의자료와 대조하기';
    document.querySelector('[data-concept-answer]').textContent = compared
      ? '강의자료와 나란히 놓고 적용 전제와 기술적 한계가 빠진 부분을 찾았습니다.'
      : '읽기 쉬운 설명이었지만 강의에서 다룬 적용 전제와 기술적 한계가 빠졌습니다.';
  });

  const decisions = [...document.querySelectorAll('.demo-switch-row')];
  const decisionCount = document.querySelector('[data-decision-count]');
  decisions.forEach(button => button.addEventListener('click', () => {
    button.setAttribute('aria-checked', String(button.getAttribute('aria-checked') !== 'true'));
    decisionCount.textContent = `${decisions.filter(item => item.getAttribute('aria-checked') === 'true').length} / ${decisions.length} 질문`;
  }));

  const retests = [...document.querySelectorAll('[data-retest]')];
  const retestCount = document.querySelector('[data-retest-count]');
  const retestBar = document.querySelector('[data-retest-bar]');
  const retestResult = document.querySelector('[data-retest-result]');
  const retestReset = document.querySelector('[data-retest-reset]');
  function updateRetest() {
    const checked = retests.filter(input => input.checked).length;
    retestCount.textContent = `${checked} / ${retests.length}`;
    retestBar.style.width = `${checked / retests.length * 100}%`;
    retestResult.textContent = checked === retests.length
      ? '처음 실패했던 두 작업을 다시 확인했습니다.'
      : '수정 전 실패했던 작업을 다시 실행해 봅니다.';
    retestReset.disabled = checked === 0;
  }
  retests.forEach(input => input.addEventListener('change', updateRetest));
  retestReset.addEventListener('click', () => { retests.forEach(input => { input.checked = false; }); updateRetest(); retests[0].focus(); });

  const language = document.querySelector('[data-language-toggle]');
  const correction = document.querySelector('[data-language-correction]');
  language.addEventListener('click', () => {
    const expanded = language.getAttribute('aria-expanded') !== 'true';
    language.setAttribute('aria-expanded', String(expanded));
    language.textContent = expanded ? '문제 문장만 보기' : '의도한 문장 보기';
    correction.hidden = !expanded;
  });

  const fact = document.querySelector('[data-fact-toggle]');
  fact.addEventListener('click', () => {
    const checked = fact.getAttribute('aria-pressed') !== 'true';
    fact.setAttribute('aria-pressed', String(checked));
    fact.textContent = checked ? '점검 전 질문으로 돌아가기' : '실물 점검 결과 보기';
    document.querySelector('[data-fact-label]').textContent = checked ? '직접 확인한 사실' : '아직 확인하지 못함';
    document.querySelector('[data-fact-text]').textContent = checked
      ? '케이블 한쪽의 접점 방향이 반대였습니다. 바로잡자 인식됐습니다.'
      : '케이블 양끝의 접점 방향은 보지 않았습니다.';
    document.querySelector('.demo-facts__pending').classList.toggle('is-confirmed', checked);
  });

  const repeat = document.querySelector('[data-repeat-toggle]');
  const repeatStep = document.querySelector('[data-repeat-step]');
  repeat.addEventListener('click', () => {
    const expanded = repeat.getAttribute('aria-expanded') !== 'true';
    repeat.setAttribute('aria-expanded', String(expanded));
    repeat.textContent = expanded ? '팀원 A 기록만 보기' : '다른 팀원 결과 보기';
    repeatStep.hidden = !expanded;
  });
})();
