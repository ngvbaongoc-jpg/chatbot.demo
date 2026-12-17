import './style.css'
import './journal.css'
import './search.css'
import './activity.css'
import './quiz.css'
import { expressions, searchExpressions, vietnameseGloss } from './expressions.js'
import { clearActivity, recordActivity, summarizeActivity } from './activity.js'

const app = document.querySelector('#app')
app.innerHTML = `
  <main class="shell">
    <header class="topbar"><a class="brand" href="/" aria-label="냠냠 홈"><span class="brand-mark">냠</span><span>nyamnyam<small>한국어 한입 표현 사전</small></span></a><a class="demo-link" href="./demo.html">단독 데모 ↗</a></header>
    <section class="hero"><div class="hero-copy"><span class="eyebrow">KOREAN EXPRESSION NOTE · 200</span><h1>한 표현씩,<br><em>맛있게 배우기</em></h1><p>한국어 관용구와 속담의 뜻과 쓰임을 예문으로 익혀 보세요.</p><div class="hero-actions"><span class="hero-count">100개 관용구 <i>·</i> 속담 100개 <span class="leaf-emoji">🌿</span></span><button class="daily-bite" id="daily-bite" type="button">오늘의 한입 <span aria-hidden="true">🎲</span></button></div></div><div class="hero-art" role="img" aria-label="세이지색 학습 수첩과 오늘의 한국어 표현 플래시 카드 일러스트"><svg class="study-illustration" viewBox="0 0 520 390" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#53634e" flood-opacity=".18"/></filter><pattern id="cardLines" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 11.5H12" stroke="#e9e6da" stroke-width=".7"/></pattern></defs><ellipse cx="266" cy="333" rx="175" ry="24" fill="#77876b" opacity=".13"/><g filter="url(#softShadow)" transform="translate(65 110) rotate(-4 190 100)"><path d="M19 34Q18 18 37 16L196 8Q211 8 221 19Q232 7 248 9L393 26Q409 28 407 45L394 231Q393 246 377 244L237 224Q222 221 211 232Q201 222 185 224L40 244Q22 246 21 228Z" fill="#81957f"/><path d="M35 32Q34 23 46 22L195 15Q205 15 210 25L208 216Q198 209 185 211L43 229Q34 230 34 220Z" fill="#fbf8ef"/><path d="M225 25Q232 15 244 17L380 33Q391 34 390 45L377 225Q376 233 366 231L238 213Q225 211 215 218Z" fill="#f7f2e6"/><path d="M213 25Q215 18 221 18L219 216Q214 211 208 215Z" fill="#d4ddce"/><path d="M49 57L191 51M48 75L191 69M47 93L190 87M46 111L190 105M45 129L190 123M44 147L190 141M43 165L189 159M42 183L189 177" stroke="#dfe4d8" stroke-width="2" stroke-linecap="round"/><path d="M240 59L373 73M239 77L372 91M238 95L371 109M237 113L370 127M236 131L369 145M235 149L368 163M234 167L367 181" stroke="#dfe4d8" stroke-width="2" stroke-linecap="round"/><path d="M54 42h18M54 201h18M352 52h18M348 201h18" stroke="#e5dbc5" stroke-width="4" stroke-linecap="round"/></g><g filter="url(#softShadow)" transform="translate(206 41) rotate(3 108 116)"><rect x="13" y="17" width="216" height="223" rx="17" fill="#d9dfd2"/><rect x="7" y="10" width="216" height="223" rx="17" fill="#fffdf7" stroke="#e7e2d6"/><path d="M20 72H210V222H20Z" fill="url(#cardLines)"/><rect x="22" y="26" width="182" height="31" rx="8" fill="#e8eee3"/><text x="113" y="47" text-anchor="middle" fill="#52694f" font-size="14" font-family="'Noto Sans KR',sans-serif" font-weight="700">오늘의 한입 한국어 표현</text><text x="31" y="94" fill="#82927b" font-size="11" font-family="sans-serif">오늘의 표현</text><path d="M31 106h160" stroke="#e5e1d6"/><text x="31" y="132" fill="#425543" font-size="19" font-family="'Noto Sans KR',sans-serif" font-weight="700">티끌 모아 태산</text><text x="31" y="157" fill="#727d6c" font-size="11" font-family="'Noto Sans KR',sans-serif">작은 노력도 모이면 큰 결실이 돼요.</text><rect x="30" y="177" width="70" height="23" rx="11" fill="#edf0e7"/><text x="65" y="192" text-anchor="middle" fill="#61775d" font-size="9" font-family="'Noto Sans KR',sans-serif">관용구 (100)</text><rect x="106" y="177" width="66" height="23" rx="11" fill="#f3e9d9"/><text x="139" y="192" text-anchor="middle" fill="#9a7750" font-size="9" font-family="'Noto Sans KR',sans-serif">속담 (100)</text><path d="M203 26h12v29h-12z" fill="#d9b77c"/></g><g transform="translate(72 52) rotate(-28)"><rect width="128" height="13" rx="6.5" fill="#d6ad6d"/><path d="M128 0l20 6.5-20 6.5z" fill="#e5d0a8"/><path d="M145 5l6 1.5-6 1.5z" fill="#6f8068"/><rect x="18" y="0" width="8" height="13" fill="#9a7752"/><path d="M2 3h15M2 10h15" stroke="#f2dfbd" stroke-width="2"/></g><g transform="translate(411 240)"><circle cx="26" cy="27" r="24" fill="#d8b478" stroke="#b68c56" stroke-width="2"/><circle cx="8" cy="14" r="7" fill="#e8eee3"/><circle cx="25" cy="4" r="7" fill="#e8eee3"/><circle cx="42" cy="14" r="7" fill="#e8eee3"/><circle cx="43" cy="37" r="7" fill="#e8eee3"/><circle cx="23" cy="49" r="7" fill="#e8eee3"/><circle cx="8" cy="39" r="7" fill="#e8eee3"/><circle cx="20" cy="24" r="2" fill="#9b7544"/><circle cx="34" cy="31" r="2" fill="#9b7544"/><text x="26" y="68" text-anchor="middle" fill="#6d7b65" font-size="8" font-family="sans-serif" font-weight="700">nyamnyam</text><text x="26" y="79" text-anchor="middle" fill="#8b927f" font-size="7" font-family="'Noto Sans KR',sans-serif">한입!</text></g><g fill="none" stroke="#86977f" stroke-width="2" stroke-linecap="round"><path d="M423 66c-17 9-23 21-25 37m1-17c-13-1-18-7-20-14m19 27c13-7 21-6 27-2"/><path d="M66 251c12-16 24-20 38-20m-23 9c-1 10-6 15-13 18m27-23c-1-8 2-13 8-17"/></g><g fill="#a7b49b"><ellipse cx="398" cy="72" rx="9" ry="4" transform="rotate(28 398 72)"/><ellipse cx="425" cy="87" rx="9" ry="4" transform="rotate(-25 425 87)"/><ellipse cx="88" cy="236" rx="9" ry="4" transform="rotate(-20 88 236)"/><ellipse cx="71" cy="257" rx="8" ry="4" transform="rotate(34 71 257)"/></g></svg></div></section>
    <section class="activity-panel" aria-labelledby="activity-title"><div class="activity-header"><div><span class="eyebrow">YOUR LEARNING NOTE</span><h2 id="activity-title">학습 활동 요약</h2><p>검색하고 살펴본 표현을 이 기기에 기록해요.</p></div><div class="activity-controls"><div class="activity-tabs" role="tablist" aria-label="활동 요약 기간"><button class="activity-tab active" type="button" data-period="day" role="tab" aria-selected="true">오늘</button><button class="activity-tab" type="button" data-period="week" role="tab" aria-selected="false">이번 주</button><button class="activity-tab" type="button" data-period="month" role="tab" aria-selected="false">이번 달</button></div><button class="clear-activity" id="clear-activity" type="button">기록 초기화</button></div></div><div class="activity-stats"><div class="activity-stat"><span>총 열람</span><strong id="activity-views">0</strong><small>건</small></div><div class="activity-stat"><span>총 검색</span><strong id="activity-searches">0</strong><small>건</small></div></div><div class="activity-insights"><div class="activity-insight"><span>자주 찾은 주제</span><div id="activity-topics" class="activity-chips"></div></div><div class="activity-insight"><span>자주 찾은 키워드</span><div id="activity-keywords" class="activity-chips"></div></div></div><div class="recent-activity"><span>최근 활동</span><ul id="activity-recent"></ul><p id="activity-empty" class="activity-empty" hidden>아직 활동 기록이 없어요. 표현을 검색하거나 카드를 열어 보세요.</p></div></section>
    <section class="library"><div class="section-heading"><div><span class="eyebrow">EXPRESSION LIBRARY</span><h2>표현을 찾아보세요</h2></div><span class="total-count">관용구 100 <b>·</b> 속담 100</span></div><div class="search-wrap"><span aria-hidden="true" class="search-icon">⌕</span><input id="search" placeholder="표현 또는 문장으로 검색해 보세요" aria-label="표현 검색"><button id="search-button" type="button">검색</button><button id="filtered-random" type="button">랜덤 뽑기 <span aria-hidden="true">🎲</span></button></div><div class="type-filters" aria-label="표현 종류"><button class="kind-filter active" data-kind="전체">전체 표현</button><button class="kind-filter" data-kind="관용구">관용구</button><button class="kind-filter" data-kind="속담">속담</button></div><div class="filters" aria-label="주제 필터"><button class="filter active" data-topic="전체">전체 주제</button><button class="filter" data-topic="일상생활">일상생활</button><button class="filter" data-topic="학교·대학 생활">학교·대학 생활</button><button class="filter" data-topic="인간관계·감정">인간관계·감정</button><button class="filter" data-topic="학업·노력·지혜">학업·노력·지혜</button><button class="filter" data-topic="사회·직장·소통">사회·직장·소통</button></div><div id="search-count" class="search-count" hidden></div><div class="content-grid"><div class="expression-list" id="list" aria-label="표현 목록"></div><article id="answer" class="answer-card" aria-live="polite"><div class="empty-answer"><span class="empty-icon">✳</span><h3>표현을 선택해 주세요</h3><p>목록을 누르거나 검색창에 문장으로 입력하면<br>핵심 표현을 찾아 풀이해 드려요.</p></div></article></div></section>
    <footer>NYAMNYAM · 한입씩 쌓는 한국어</footer>
  </main>`

const list = document.querySelector('#list')
const search = document.querySelector('#search')
const answer = document.querySelector('#answer')
const dailyBite = document.querySelector('#daily-bite')
const searchButton = document.querySelector('#search-button')
const filteredRandom = document.querySelector('#filtered-random')
const searchCount = document.querySelector('#search-count')
const activityViews = document.querySelector('#activity-views')
const activitySearches = document.querySelector('#activity-searches')
const activityTopics = document.querySelector('#activity-topics')
const activityKeywords = document.querySelector('#activity-keywords')
const activityRecent = document.querySelector('#activity-recent')
const activityEmpty = document.querySelector('#activity-empty')
let activityPeriod = 'day'
let searchActivityTimer = 0
let topic = '전체'
let kind = '전체'
let selected = null

function renderChips(container, values, emptyLabel = '아직 기록 없음') {
  container.replaceChildren()
  if (!values.length) {
    const empty = document.createElement('span')
    empty.className = 'activity-chip-empty'
    empty.textContent = emptyLabel
    container.append(empty)
    return
  }
  for (const item of values) {
    const chip = document.createElement('span')
    chip.className = 'activity-chip'
    chip.textContent = `${item.label} · ${item.count}`
    container.append(chip)
  }
}

function renderActivitySummary() {
  const summary = summarizeActivity(activityPeriod)
  activityViews.textContent = summary.viewCount
  activitySearches.textContent = summary.searchCount
  renderChips(activityTopics, summary.topics)
  renderChips(activityKeywords, summary.keywords)
  activityRecent.replaceChildren()
  activityEmpty.hidden = summary.recent.length > 0
  for (const item of summary.recent) {
    const row = document.createElement('li')
    const detail = document.createElement('div')
    detail.className = 'activity-detail'
    const kindLabel = document.createElement('span')
    kindLabel.className = `activity-kind ${item.action}`
    kindLabel.textContent = item.action === 'view' ? '열람' : '검색'
    const value = document.createElement('strong')
    value.textContent = item.value
    const meta = document.createElement('small')
    meta.textContent = item.action === 'view' ? `${item.expressionType || '표현'} · ${(item.topics || []).join(', ')}` : (item.topics || []).join(', ')
    detail.append(kindLabel, value, meta)
    const time = document.createElement('time')
    time.dateTime = new Date(item.timestamp).toISOString()
    time.textContent = new Intl.DateTimeFormat('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(item.timestamp)
    row.append(detail, time)
    activityRecent.append(row)
  }
}

function logSearchActivity(query, matches) {
  const topics = topic !== '전체' ? [topic] : [...new Set(matches.map((item) => item.topic))]
  recordActivity({ action: 'search', value: query, topics })
  renderActivitySummary()
}

function getMatches(query = '') {
  return searchExpressions(query, { topic, kind, vietnameseGloss })
}

function renderList(query = '', matches = getMatches(query)) {
  searchCount.hidden = !query.trim()
  searchCount.textContent = query.trim() ? `검색 결과 ${matches.length}개` : ''
  list.replaceChildren()
  for (const item of matches) {
    const button = document.createElement('button')
    button.className = `expression-item ${selected === item ? 'selected' : ''}`
    button.innerHTML = `<span class="item-number">#${String(item.number).padStart(3, '0')}</span><span class="item-main"><strong></strong><small>${item.type} · ${item.topic}</small></span><span class="item-arrow">↗</span>`
    button.querySelector('strong').textContent = item.phrase
    button.addEventListener('click', () => { selected = item; showAnswer(item); renderList(search.value) })
    list.append(button)
  }
  if (!matches.length) list.innerHTML = '<p class="no-results">검색 결과가 없어요. 다른 표현이나 문장을 입력해 보세요.</p>'
}

function showAnswer(item) {
  answer.classList.remove('results-view')
  answer.innerHTML = `<div class="answer-top"><span class="badge">예시 응답</span><span class="meta-type">${item.type} #${String(item.number).padStart(3, '0')}</span></div><div class="answer-title"><h2></h2><div class="tags"><span>${item.topic}</span><span>${item.level}</span></div></div><div class="answer-blocks"><section><span>01 · 핵심 뜻</span><p><b>직역</b> ${item.literal}<br><b>비유적 의미</b> ${item.meaning}<br><b>베트남어 풀이</b> ${vietnameseGloss[item.phrase]}</p></section><section><span>02 · 쓰임과 상황</span><p>${item.usage}</p></section><section><span>03 · 자연스러운 예문</span><p>${item.example}</p></section><section><span>04 · 학습 팁 및 비교</span><p>${item.tip}</p></section></div>`
  answer.querySelector('h2').textContent = item.phrase
  recordActivity({ action: 'view', value: item.phrase, expressionType: item.type, topics: [item.topic] })
  renderActivitySummary()
  mountQuiz(item, answer)
}

function quizDistractors(item, field, count = 3) {
  return expressions.filter((candidate) => candidate !== item && candidate[field] && candidate[field] !== item[field]).slice((item.number * 3) % 17, ((item.number * 3) % 17) + count).map((candidate) => candidate[field])
}

function shuffle(items, seed) {
  return [...items].sort((a, b) => ((a.length * 17 + seed) % 23) - ((b.length * 17 + seed) % 23))
}

function mountQuiz(item, card) {
  const quiz = document.createElement('section')
  quiz.className = 'mini-quiz'
  quiz.innerHTML = `<div class="quiz-heading"><div><span class="quiz-kicker">MINI QUIZ · 2문제</span><h3>배운 표현을 확인해 볼까요?</h3></div><button class="quiz-start" type="button">미니 퀴즈 풀기</button></div><div class="quiz-body" hidden><div class="quiz-question" data-question="0"></div><div class="quiz-question" data-question="1"></div><button class="quiz-reset" type="button">다시 풀기</button></div>`
  card.append(quiz)
  const example = item.example.split(' / ')[0].replace(item.phrase, '＿＿＿＿')
  const questionData = [
    { prompt: `다음 문장의 빈칸에 들어갈 표현은?\n“${example}”`, answer: item.phrase, options: shuffle([item.phrase, ...quizDistractors(item, 'phrase')], item.number) },
    { prompt: '이 표현의 비유적 의미와 쓰임으로 가장 알맞은 것은?', answer: item.meaning, options: shuffle([item.meaning, ...quizDistractors(item, 'meaning')], item.number + 7) },
  ]
  questionData.forEach((data, index) => {
    const block = quiz.querySelector(`[data-question="${index}"]`)
    block.innerHTML = `<span class="quiz-number">${index + 1}</span><p class="quiz-prompt"></p><div class="quiz-options"></div><p class="quiz-feedback" aria-live="polite" hidden></p>`
    block.querySelector('.quiz-prompt').textContent = data.prompt
    const options = block.querySelector('.quiz-options')
    data.options.forEach((option) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'quiz-option'
      button.textContent = option
      button.addEventListener('click', () => {
        block.querySelectorAll('.quiz-option').forEach((candidate) => { candidate.disabled = true; candidate.classList.toggle('correct', candidate.textContent === data.answer); candidate.classList.toggle('wrong', candidate === button && candidate.textContent !== data.answer) })
        const feedback = block.querySelector('.quiz-feedback')
        feedback.hidden = false
        feedback.className = `quiz-feedback ${button.textContent === data.answer ? 'is-correct' : 'is-wrong'}`
        feedback.textContent = button.textContent === data.answer ? `정답이에요! ${item.meaning}` : `아쉬워요. 정답은 “${data.answer}”예요. ${index === 0 ? item.usage : item.tip}`
      })
      options.append(button)
    })
  })
  quiz.querySelector('.quiz-start').addEventListener('click', () => {
    quiz.querySelector('.quiz-body').hidden = false
    quiz.querySelector('.quiz-start').hidden = true
  })
  quiz.querySelector('.quiz-reset').addEventListener('click', () => { quiz.remove(); mountQuiz(item, card); card.querySelector('.quiz-start').click() })
}

function showSearchResults(matches) {
  answer.classList.toggle('results-view', matches.length > 1)
  if (matches.length === 1) { showAnswer(matches[0]); return }
  answer.innerHTML = `<div class="results-heading"><span class="badge">검색 결과 ${matches.length}개</span><span>관련 표현을 모두 모았어요</span></div>${matches.map((item) => `<article class="result-answer"><div class="answer-top"><span class="badge">예시 응답</span><span class="meta-type">${item.type} #${String(item.number).padStart(3, '0')}</span></div><div class="answer-title"><h2>${item.phrase}</h2><div class="tags"><span>${item.topic}</span><span>${item.level}</span></div></div><div class="answer-blocks"><section><span>01 · 핵심 뜻</span><p><b>직역</b> ${item.literal}<br><b>비유적 의미</b> ${item.meaning}<br><b>베트남어 풀이</b> ${vietnameseGloss[item.phrase]}</p></section><section><span>02 · 쓰임과 상황</span><p>${item.usage}</p></section><section><span>03 · 자연스러운 예문</span><p>${item.example}</p></section><section><span>04 · 학습 팁 및 비교</span><p>${item.tip}</p></section></div></article>`).join('')}`
}

function showFallback(query) {
  answer.classList.remove('results-view')
  selected = null; renderList(search.value)
  answer.innerHTML = `<div class="answer-top"><span class="badge">예시 응답</span><span class="meta-type">표현 학습 안내</span></div><div class="answer-title"><h2>함께 표현을 찾아볼게요</h2><div class="tags"><span>학습 가이드</span><span>초급·중급 연결</span></div></div><div class="answer-blocks"><section><span>01 · 핵심 뜻</span><p>“${escapeText(query)}”와 정확히 일치하는 사전 항목은 아직 없어요. 문장 속 표현이나 활용형을 보내도 핵심 표현을 찾아볼게요.</p></section><section><span>02 · 쓰임과 상황</span><p>관용구와 속담은 직역과 실제 의미가 다를 수 있어요. 앞뒤 문맥과 말하는 사람의 의도를 함께 살펴보세요.</p></section><section><span>03 · 자연스러운 예문</span><p>예: “그 표현을 문장으로 알려 주세요.”처럼 표현이 들어간 문장을 입력하면 가까운 항목을 찾을 수 있어요.</p></section><section><span>04 · 학습 팁 및 비교</span><p>현재 사전은 관용구 100개와 속담 ${expressions.filter((item) => item.type === '속담').length}개를 담고 있어요. 표현의 기본형이나 문장 전체를 입력해 보세요.</p></section></div>`
}
function escapeText(text) { const span = document.createElement('span'); span.textContent = text; return span.innerHTML }
function applySearch() {
  const query = search.value.trim()
  if (!query) { selected = null; searchCount.hidden = true; renderList(); answer.classList.remove('results-view'); answer.innerHTML = '<div class="empty-answer"><span class="empty-icon">✳</span><h3>표현을 선택해 주세요</h3><p>목록을 누르거나 검색창에 문장으로 입력하면<br>핵심 표현을 찾아 풀이해 드려요.</p></div>'; return [] }
  selected = null
  const matches = getMatches(query)
  renderList(query, matches)
  if (matches.length) showSearchResults(matches)
  else showFallback(query)
  return matches
}
function refreshFilteredSearch() {
  clearTimeout(searchActivityTimer)
  if (search.value.trim()) {
    const matches = applySearch()
    logSearchActivity(search.value.trim(), matches)
  }
  else renderList()
}
search.addEventListener('input', () => {
  const matches = applySearch()
  clearTimeout(searchActivityTimer)
  if (search.value.trim()) searchActivityTimer = setTimeout(() => logSearchActivity(search.value.trim(), matches), 700)
})
searchButton.addEventListener('click', () => {
  clearTimeout(searchActivityTimer)
  const matches = applySearch()
  if (search.value.trim()) logSearchActivity(search.value.trim(), matches)
})
filteredRandom.addEventListener('click', () => {
  const matches = getMatches(search.value.trim())
  if (!matches.length) { renderList(search.value.trim(), matches); showFallback(search.value.trim() || '현재 필터'); return }
  selected = matches[Math.floor(Math.random() * matches.length)]
  renderList(search.value.trim(), matches)
  showAnswer(selected)
  answer.scrollIntoView({ behavior: 'smooth', block: 'center' })
})
dailyBite.addEventListener('click', () => {
  const item = expressions[Math.floor(Math.random() * expressions.length)]
  selected = item
  topic = '전체'
  kind = '전체'
  document.querySelectorAll('.filter, .kind-filter').forEach((button) => button.classList.toggle('active', button.dataset.topic === '전체' || button.dataset.kind === '전체'))
  search.value = ''
  searchCount.hidden = true
  renderList()
  showAnswer(item)
  answer.scrollIntoView({ behavior: 'smooth', block: 'center' })
})
document.querySelectorAll('.filter').forEach((button) => button.addEventListener('click', () => { topic = button.dataset.topic; document.querySelector('.filter.active').classList.remove('active'); button.classList.add('active'); refreshFilteredSearch() }))
document.querySelectorAll('.kind-filter').forEach((button) => button.addEventListener('click', () => { kind = button.dataset.kind; document.querySelector('.kind-filter.active').classList.remove('active'); button.classList.add('active'); refreshFilteredSearch() }))
document.querySelectorAll('.activity-tab').forEach((button) => button.addEventListener('click', () => {
  activityPeriod = button.dataset.period
  document.querySelectorAll('.activity-tab').forEach((tab) => { const active = tab === button; tab.classList.toggle('active', active); tab.setAttribute('aria-selected', String(active)) })
  renderActivitySummary()
}))
document.querySelector('#clear-activity').addEventListener('click', () => {
  clearTimeout(searchActivityTimer)
  clearActivity()
  renderActivitySummary()
})
renderList()
renderActivitySummary()
