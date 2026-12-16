'use strict'
const el = selector => document.querySelector(selector)
const hasApp = p => p.demo_enabled && ['football/','basketball/','hockey/','baseball/','soccer/'].includes(p.app_path)
const isReady = p => isDemo(p) || hasApp(p)
const isDemo = p => p.permanent_app_id === 'pick-a-square-v8' && p.demo_enabled
function add(parent, tag, value, className) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (value) node.textContent = value
  parent.append(node)
  return node
}
const demoUrl = p => isDemo(p) ? 'pick-a-square/index.html' : p.app_path

function featureDemos(demos) {
  if (!demos.length) return
  const hero = el('#hero')
  const descriptions = {
    'pick-a-square-v8': 'Claim your favorite squares on a practice board saved in this browser.',
    'myp-football': 'Check NFL matchups and player availability, then make your weekly picks.',
    'myp-basketball': 'Compare NBA player rankings and pick\u00a0the\u00a0winners of tonight’s games.',
    'myp-baseball': 'Preview MLB series, compare pitchers and hitters, and pick the winners.',
    'myp-soccer': 'Explore upcoming MLS weeks, compare players and predict match scores.',
    'myp-hockey': 'Compare NHL goalies and skaters, then track how often your picks win.'
  }
  const key = 'amb.marketplace.lastFeatured'
  const choices = el('#demo-choices')
  let current = 0
  function step(delta) {
    show((current + delta + demos.length) % demos.length)
  }
  choices.querySelector('button:first-child').onclick = () => step(-1)
  choices.querySelector('button:last-child').onclick = () => step(1)
  hero.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }
  })
  choices.hidden = demos.length < 2
  function show(i) {
    const p = demos[i]
    hero.querySelector('h1').textContent = p.name
    hero.querySelector('p').textContent = descriptions[p.permanent_app_id] || p.tagline
    hero.querySelector('.offer').hidden = !isDemo(p)
    const link = hero.querySelector('.play')
    link.href = demoUrl(p)
    link.setAttribute('aria-label', 'Try demo for ' + p.name)
    hero.querySelector('img').src = p.splash
    hero.style.setProperty('--poster', 'url(' + JSON.stringify(p.splash) + ')')
    current = i
    el('#demo-position').textContent = (i + 1) + ' / ' + demos.length
    hero.hidden = false
    try { localStorage.setItem(key, p.permanent_app_id) } catch {}
  }
  function advance() {
    let last
    try { last = localStorage.getItem(key) } catch {}
    const previous = demos.findIndex(p => p.permanent_app_id === last)
    show(previous < 0 ? Math.floor(Math.random() * demos.length) : (previous + 1) % demos.length)
  }
  advance()
  window.addEventListener('pageshow', event => { if (event.persisted) advance() })
}

function card(p) {
  const item = add(el('#grid'), 'article', '', p.permanent_app_id.startsWith('myp-') ? 'myp-card splash-card' : 'splash-card')
  const poster = add(item, 'div', '', 'poster')
  const cover = add(poster, 'img', '', 'cover')
  Object.assign(cover, {src:p.splash, alt:'', loading:'lazy', decoding:'async'})
  cover.addEventListener('load', () => {
    if (Math.abs(cover.naturalWidth / cover.naturalHeight - 9/16) > .001)
      poster.style.setProperty('--art', 'url(' + JSON.stringify(cover.src) + ')')
  })
  const body = add(item, 'div', '', 'info')
  if (!hasApp(p) && !isDemo(p)) {
    const status = add(body, 'div', '', 'card-status')
    add(status, 'span', 'Coming soon', 'tag')
  }
  const row = add(body, 'div', '', 'identity')
  if (p.icon) Object.assign(add(row, 'img'), {src:p.icon, alt:'', width:38, height:38, loading:'lazy'})
  const title = add(row, 'div')
  add(title, 'h3', p.name)
  add(title, 'span', [p.category, p.version].filter(Boolean).join(' · '))
  if (p.permanent_app_id === 'pick-a-square-v8') add(body, 'p', 'From $9.99/month or $67/year', 'annual')
  if (p.tagline) add(body, 'p', p.tagline)
  const details = add(body, 'details')
  add(details, 'summary', 'App details')
  add(details, 'p', p.description)
  const list = add(details, 'ul')
  for (const feature of p.features) add(list, 'li', feature.replace(/^•\s*/, ''))
  if (isReady(p)) add(body, 'a', 'Try demo', 'play').href = demoUrl(p)
}
function browse(rows) {
  const products = rows.filter(p => p.marketplace_status !== 'hidden')
  const nav = el('nav'), q = el('#q'), order = el('#order')
  let category = ''
  function render() {
    for (const b of nav.children) b.setAttribute('aria-pressed', String(b.value === category))
    const term = q.value.trim().toLowerCase()
    const shown = products.filter(p => (category ? p.category === category : isReady(p)) &&
      [p.name,p.description,p.tagline,p.category,...p.features].join(' ').toLowerCase().includes(term))
    shown.sort((a,b) => (order.value === 'demo' && Number(isReady(b))-Number(isReady(a))) || a.name.localeCompare(b.name))
    el('#grid').replaceChildren()
    el('#count').textContent = shown.length ? shown.length + (shown.length === 1 ? ' app' : ' apps') : 'No matching apps. Try a different search or category.'
    shown.forEach(card)
  }
  featureDemos(products.filter(isReady))
  el('#plans').hidden = !products.some(p => p.permanent_app_id === 'pick-a-square-v8')
  for (const name of ['', ...new Set(products.map(p => p.category).sort())]) {
    const button = add(nav, 'button', name || 'Demo Ready')
    button.value = name
    button.onclick = () => { category = name; render() }
  }
  q.oninput = order.onchange = render
  render()
}
fetch('catalog.json', {cache:'no-store'}).then(response => {
  if (!response.ok) throw Error('Catalog unavailable')
  return response.json()
}).then(browse).catch(() => {
  el('#count').textContent = 'Could not load the catalog. '
  add(el('#count'),'button','Retry').onclick = () => location.reload()
})
