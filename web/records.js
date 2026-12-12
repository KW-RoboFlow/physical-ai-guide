(() => {
  const app = document.querySelector('.record-app');
  if (!app) return;
  const rows = [...app.querySelectorAll('.record-row')];
  const pages = [...app.querySelectorAll('.record-page')];
  const filters = [...app.querySelectorAll('[data-record-filter]')];
  const search = app.querySelector('#record-search');
  const filterLabel = app.querySelector('#record-current-filter');
  const empty = app.querySelector('.record-app__empty');
  const marks = [...app.querySelectorAll('.record-mark')];
  const note = app.querySelector('.record-note');
  const play = app.querySelector('.record-app__play');
  const notes = {
    setting: ['로그 확인', '설정에 IMX708이 지정돼 있었고, 실제 센서는 OV5647이었습니다.', '부팅 로그·센서 실물 표기'],
    cable: ['실물 확인', '케이블 방향을 바로잡자 카메라가 인식됐습니다.', '케이블 양끝 사진·육안 점검'],
    repeat: ['팀원 재확인', '다른 팀원이 같은 순서로 다시 적용해 같은 결과를 얻었습니다.', '7주차 교차 비교 기록']
  };
  let filter = 'all';
  let selected = 'camera';
  let activeNote = 1;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer;

  function showRecord(id) {
    selected = id;
    rows.forEach(row => row.setAttribute('aria-pressed', String(row.dataset.record === id)));
    pages.forEach(page => { page.hidden = page.dataset.recordPage !== id; });
  }

  function showNote(index) {
    activeNote = index;
    marks.forEach((mark, i) => mark.setAttribute('aria-pressed', String(i === index)));
    const [kind, message, source] = notes[marks[index].dataset.note];
    note.querySelector('.record-note__kind').textContent = kind;
    note.querySelector('.record-note__text').textContent = message;
    note.querySelector('.record-note__source').textContent = source;
  }

  function updateList() {
    const query = search.value.trim().toLocaleLowerCase('ko');
    const visible = rows.filter(row => {
      const matched = (filter === 'all' || row.dataset.kind === filter) && row.textContent.toLocaleLowerCase('ko').includes(query);
      row.hidden = !matched;
      return matched;
    });
    empty.hidden = visible.length !== 0;
    if (visible.length) showRecord(visible.find(row => row.dataset.record === selected)?.dataset.record || visible[0].dataset.record);
    else {
      rows.forEach(row => row.setAttribute('aria-pressed', 'false'));
      pages.forEach(page => { page.hidden = true; });
    }
  }

  rows.forEach(row => row.addEventListener('click', () => showRecord(row.dataset.record)));
  filters.forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.recordFilter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    filterLabel.textContent = button.firstChild.textContent.trim();
    updateList();
  }));
  search.addEventListener('input', updateList);
  search.addEventListener('keydown', event => {
    if (event.key === 'Escape') { search.value = ''; updateList(); }
  });
  marks.forEach((mark, index) => mark.addEventListener('click', () => showNote(index)));
  function schedule() {
    clearInterval(timer);
    if (!paused) timer = setInterval(() => { if (selected === 'camera' && !document.hidden) showNote((activeNote + 1) % marks.length); }, 5000);
  }
  play.addEventListener('click', () => {
    paused = !paused;
    play.textContent = paused ? '▶' : 'Ⅱ';
    play.setAttribute('aria-label', paused ? '자동 전환 재생' : '자동 전환 일시정지');
    play.setAttribute('title', paused ? '자동 전환 재생' : '자동 전환 일시정지');
    play.setAttribute('aria-pressed', String(paused));
    schedule();
  });
  if (paused) {
    play.textContent = '▶';
    play.setAttribute('aria-label', '자동 전환 재생');
    play.setAttribute('title', '자동 전환 재생');
    play.setAttribute('aria-pressed', 'true');
  }
  showRecord('camera');
  showNote(1);
  if (matchMedia('(max-width: 700px)').matches) app.querySelector('.record-app__list').scrollTop = app.querySelector('.record-app__list').scrollHeight;
  schedule();
})();
