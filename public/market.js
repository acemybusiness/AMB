'use strict'
const el = selector => document.querySelector(selector)
const hasApp = p => ['football/','basketball/','hockey/'].includes(p.app_path)
const isReady = p => isDemo(p) || hasApp(p)
const isDemo = p => p.permanent_app_id === 'pick-a-square-v8' && p.demo_enabled
function add(parent, tag, value, className) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (value) node.textContent = value
  parent.append(node)
  return node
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
  if (isDemo(p)) add(body, 'a', 'Play demo', 'play').href = 'pick-a-square/index.html'
  if (hasApp(p)) add(body, 'a', 'Try demo', 'play').href = p.app_path
}
function browse(rows) {
  const products = rows.filter(p => p.marketplace_status !== 'hidden')
  const nav = el('nav'), q = el('#q'), order = el('#order')
  let category = ''
  function render() {
    for (const b of nav.children) b.setAttribute('aria-pressed', String(b.value === category))
    const term = q.value.trim().toLowerCase()
    const shown = products.filter(p => (!category || p.category === category) &&
      [p.name,p.description,p.tagline,p.category,...p.features].join(' ').toLowerCase().includes(term))
    shown.sort((a,b) => (order.value === 'demo' && Number(isReady(b))-Number(isReady(a))) || a.name.localeCompare(b.name))
    el('#grid').replaceChildren()
    el('#count').textContent = shown.length ? shown.length + (shown.length === 1 ? ' app' : ' apps') : 'No matching apps. Try a different search or category.'
    shown.forEach(card)
  }
  el('#hero').hidden = !products.some(isDemo)
  el('#plans').hidden = !products.some(p => p.permanent_app_id === 'pick-a-square-v8')
  for (const name of ['', ...new Set(products.map(p => p.category).sort())]) {
    const button = add(nav, 'button', name || 'All')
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
