import './style.css'
import * as T from 'three'
import {
  createIcons,
  Footprints,
  Bird,
  Orbit,
  Clapperboard,
  SplitSquareHorizontal,
  Layers,
  Camera,
  Settings2,
  Volume2,
  VolumeX,
  Sun,
  Maximize,
  MapPin,
  ChevronDown,
  SkipBack,
  SkipForward,
  Pause,
  Play,
  MoveHorizontal,
  ArrowLeft,
  ArrowRight,
  CircleHelp,
  ArrowUp,
  ArrowDown,
  X,
  ScanLine,
  Hammer,
  RefreshCw,
  EyeOff,
  Focus,
  Info,
  Download,
  Languages,
  Compass,
  Clock3,
} from 'lucide'
import { camera, scene, timeline, lighting } from './world'
import { uni } from './materials'
import { draw, resize, renderer } from './render'
import { life } from './life'
import { sound, toggle, audio } from './sound'
import { clamp, anchors, era, date, progress, yearAt, state } from './time'
import {
  nav,
  animate,
  move,
  keys,
  setMode,
  zoom,
  look,
  visit,
  interrupt,
  plaza,
  Mode,
} from './navigation'
import { sites } from './map'
const icons = {
  Footprints,
  Bird,
  Orbit,
  Clapperboard,
  SplitSquareHorizontal,
  Layers,
  Camera,
  Settings2,
  Volume2,
  VolumeX,
  Sun,
  Maximize,
  MapPin,
  ChevronDown,
  SkipBack,
  SkipForward,
  Pause,
  Play,
  MoveHorizontal,
  ArrowLeft,
  ArrowRight,
  CircleHelp,
  ArrowUp,
  ArrowDown,
  X,
  ScanLine,
  Hammer,
  RefreshCw,
  EyeOff,
  Focus,
  Info,
  Download,
  Languages,
  Compass,
  Clock3,
}
const icon = (name: string) => '<i data-lucide="' + name + '"></i>'
const updateIcons = () => createIcons({ icons })
const $ = (id: string) => document.getElementById(id)!
const canvas = $('world'),
  body = document.body,
  query = new URLSearchParams(location.search)
let es = localStorage.lang === 'es',
  quality = localStorage.quality || 'auto',
  scale = 1,
  compare = 0,
  first = 750,
  last = 2026,
  split = 0.5,
  py = 0.5,
  panel = '',
  direction = 1,
  section = 0,
  elapsed = 0,
  lastInput = 0,
  shots = false
const tr = (a: string, b: string) => (es ? b : a)
const title = (id: number) => sites[id][es ? 4 : 3]
const button = (
  id: string,
  name: string,
  en: string,
  spanish: string,
  extra = '',
  cls = '',
) =>
  `<button id="${id}" class="${cls}" title="${tr(en, spanish)}" aria-label="${tr(en, spanish)}">${icon(name)}${extra}</button>`
const circle = (id: string, name: string, en: string, sp: string) =>
  button(id, name, en, sp, '', 'circle')
const hud = document.createElement('div')
hud.id = 'hud'
body.insertAdjacentHTML('beforeend', '<div id="shade"></div>')
body.append(hud)
const modes = ['walk', 'fly', 'orbit', 'film'] as const
const labels = [-800, -300, 250, 600, 720, 750, 1000, 1500, 1848, 1956, 2026]
function init() {
  document.documentElement.lang = es ? 'es' : 'en'
  const sub = tr('A Journey Through Time', 'Un viaje en el tiempo')
  hud.innerHTML = `
 <div id="divider" hidden>${icon('move-horizontal')}</div>
 <header><button id="home" class="brand" aria-label="${tr('Return to the plaza', 'Volver a la plaza')}">
 <svg viewBox="0 0 56 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 43h52M5 39h46v-5h-6v-6h-6v-6h-6v-9H23v9h-6v6h-6v6H5zM20 39l6-17h4l6 17M19 22h18M25 29h6m-8 5h10M28 2v6M16 6l3 4M40 6l-3 4M9 15l6 2m32-2-6 2"/></svg>
 <span><span class="word">Tikal</span><span class="sub">${sub}</span></span></button>
 <nav>${circle('audio', sound.on ? 'volume-2' : 'volume-x', 'Sound', 'Sonido')}${circle('light', 'sun', 'Time of day', 'Hora del día')}${circle('photo', 'camera', 'Photo mode', 'Fotografía')}${circle('full', 'maximize', 'Fullscreen', 'Pantalla completa')}${circle('settings', 'settings-2', 'Settings', 'Ajustes')}</nav></header>
 <div id="compass"><b></b><div id="bearing"></div></div>
 <div class="rail">${button('walk', 'footprints', 'Walk', 'Caminar')}${button('fly', 'bird', 'Fly', 'Volar')}${button('orbit', 'orbit', 'Orbit', 'Orbitar')}${button('film', 'clapperboard', 'Cinematic tour · 40 s', 'Recorrido · 40 s')}<hr>${button('lens', 'focus', 'Window through time', 'Ventana en el tiempo')}${button('split', 'split-square-horizontal', 'Then and now', 'Antes y ahora')}${button('tools', 'layers', 'Archaeology tools', 'Arqueología')}</div>
 <div id="pad"><i></i></div><div id="alt">${circle('up', 'arrow-up', 'Ascend', 'Subir')}${circle('down', 'arrow-down', 'Descend', 'Bajar')}</div>
 <div id="time"><div id="date"></div><div id="period"></div></div>
 <div id="timeline" tabindex="0" role="slider" aria-label="${tr('Year', 'Año')}" aria-valuemin="-800" aria-valuemax="2026">
 <div id="ticks"></div><div id="progress"></div>
 ${labels.map((y) => `<button data-year="${y}" title="${era(y, es)}" style="left:${progress(y) * 100}%">${date(y, es).replace(/ (AD|d. C.)/, '')}</button>`).join('')}<div id="handle"></div></div>
 <footer><button id="place">${icon('map-pin')}<span></span>${icon('chevron-down')}</button>
 <div class="controls">${button('prev', 'skip-back', 'Previous event', 'Evento anterior')}${button('direction', 'arrow-right', 'Reverse direction', 'Invertir dirección')}${button('play', 'play', 'Play', 'Reproducir')}${button('next', 'skip-forward', 'Next event', 'Siguiente evento')}<button id="speed" title="${tr('Playback speed', 'Velocidad')}">1×</button></div>
 <div class="row">${button('info', 'info', 'About this place', 'Sobre este lugar')}${button('help', 'circle-help', 'Controls', 'Controles', '<span>' + tr('Controls', 'Controles') + '</span>')}</div></footer>
 <div id="splash"><strong>TIKAL</strong><p>${sub}</p></div><div id="hint">${tr('Drag to travel through time.', 'Arrastra para viajar en el tiempo.')}</div>
 <div id="compare" hidden></div><aside hidden></aside>`
  for (const b of hud.querySelectorAll('.rail button'))
    b.setAttribute('data-tip', '')
  const bearings = [
    'N',
    'NE',
    'E',
    tr('SE', 'SE'),
    'S',
    tr('SW', 'SO'),
    tr('W', 'O'),
    tr('NW', 'NO'),
  ]
  for (let i = -18; i <= 90; i++)
    $('bearing').insertAdjacentHTML(
      'beforeend',
      `<i style="left:${i * 9}px;height:${i % 3 ? 4 : 8}px"></i>` +
        (i % 9
          ? ''
          : `<span style="left:${i * 9}px">${bearings[(8 + i / 9) % 8]}</span>`),
    )
  updateIcons()
  bind()
  refresh(true)
}
const action = (id: string, name: string, label: string) =>
  `<button class="row" id="${id}">${icon(name)}${label}</button>`
const range = (
  name: string,
  label: string,
  val: number,
  a = 0,
  b = 1,
  step = 0.01,
) =>
  `<label class="row">${label}<input id="${name}" type="range" min="${a}" max="${b}" step="${step}" value="${val}"></label>`
function options(name: string, value: number) {
  return (
    '<select aria-label="' +
    name +
    '" id="' +
    name +
    '">' +
    anchors
      .map(
        (y) =>
          `<option value="${y}" ${y === value ? 'selected' : ''}>${date(y, es)}</option>`,
      )
      .join('') +
    '</select>'
  )
}
const hours = () =>
  range('hour', tr('Sun position', 'Posición solar'), nav.hour, 4, 21, 0.05) +
  '<div class="row">' +
  [6.9, 12, 17.45, 21]
    .map(
      (h, i) =>
        `<button data-time="${h}">${(es ? ['Alba', 'Día', 'Ocaso', 'Noche'] : ['Dawn', 'Noon', 'Dusk', 'Night'])[i]}</button>`,
    )
    .join('') +
  '</div>'
function open(id = '') {
  panel = id
  let box = hud.querySelector('aside')!
  box.hidden = !id
  if (!id) {
    box.innerHTML = ''
    return
  }
  let heading = $(id)?.title || '',
    content = ''
  switch (id) {
    case 'place':
      heading = tr('Locations', 'Lugares')
      content = sites
        .map((_, i) =>
          action('site' + i, i === nav.site ? 'map-pin' : 'compass', title(i)),
        )
        .join('')
      break
    case 'info':
      heading = title(nav.site)
      content =
        '<p>' +
        sites[nav.site][es ? 6 : 5] +
        '</p><p>' +
        tr(
          'An interpretive model. Dates, finishes and activities are approximate.',
          'Modelo interpretativo. Las fechas, los acabados y las actividades son aproximados.',
        ) +
        '</p>' +
        action('inspect', 'orbit', tr('Orbit monument', 'Orbitar monumento')) +
        action('places', 'map-pin', tr('All locations', 'Todos los lugares'))
      break
    case 'settings':
      content =
        '<label class="row">' +
        tr('Graphics', 'Gráficos') +
        '<select id="quality">' +
        ['auto', 'low', 'high']
          .map(
            (q, i) =>
              `<option value="${q}" ${q === quality ? 'selected' : ''}>${(es ? ['Auto', 'Bajos', 'Altos'] : ['Auto', 'Low', 'High'])[i]}</option>`,
          )
          .join('') +
        '</select></label>' +
        range(
          'flight',
          tr('Flight speed', 'Velocidad de vuelo'),
          nav.flySpeed,
          4,
          60,
          1,
        ) +
        action('language', 'languages', tr('Español', 'English')) +
        action('mix', 'volume-2', tr('Sound levels', 'Niveles de sonido')) +
        action('replay', 'refresh-cw', tr('Replay opening', 'Repetir inicio')) +
        action(
          'hide',
          'eye-off',
          tr('Hide interface · H', 'Ocultar interfaz · H'),
        )
      break
    case 'mix':
      heading = tr('Sound', 'Sonido')
      content =
        action(
          'mute',
          sound.on ? 'volume-2' : 'volume-x',
          sound.on
            ? tr('Mute', 'Silenciar')
            : tr('Enable sound', 'Activar sonido'),
        ) +
        range('nature', tr('Rainforest', 'Selva'), sound.nature) +
        range('people', tr('Crowds', 'Multitudes'), sound.people) +
        range('effects', tr('Effects', 'Efectos'), sound.effects)
      break
    case 'tools':
      content =
        action(
          'build',
          'hammer',
          tr('Build Temple I · 24 s', 'Construir Templo I · 24 s'),
        ) +
        action(
          'section',
          'scan-line',
          tr('Section · North Acropolis', 'Corte · Acrópolis del Norte'),
        ) +
        action(
          'compareYears',
          'split-square-horizontal',
          tr('Compare dates', 'Comparar fechas'),
        )
      if (section)
        content +=
          '<p>' +
          tr(
            'A conceptual cut through successive platforms.',
            'Corte conceptual de plataformas sucesivas.',
          ) +
          '</p>' +
          range(
            'depth',
            tr('Section plane', 'Plano de corte'),
            uni.cut.value,
            -105,
            -27,
            0.1,
          ) +
          action('resetCut', 'x', tr('Close section', 'Cerrar corte'))
      break
    case 'split':
      content =
        '<label class="row">' +
        tr('Left', 'Izquierda') +
        options('left', first) +
        '</label><label class="row">' +
        tr('Right', 'Derecha') +
        options('right', last) +
        '</label>' +
        action('end', 'x', tr('End comparison', 'Cerrar comparación'))
      break
    case 'light':
      content = hours()
      break
    case 'photo':
      content =
        hours() +
        range(
          'fov',
          tr('Field of view', 'Campo de visión'),
          camera.fov,
          28,
          90,
          1,
        ) +
        action(
          'capture',
          'download',
          tr('Save clean PNG', 'Guardar PNG sin interfaz'),
        )
      break
    case 'help':
      content =
        tr(
          '<p>Drag the scene to look around. Select a monument for its story. Drag the timeline or choose a year.</p><p>W A S D move · Shift sprint<br>Q / E descend / ascend<br>Scroll to fly or zoom in orbit.</p><p>Space plays time · Hold L for the time window · H hides controls · Esc exits a tool or tour.</p><p>On touch, move with the left pad. Use the arrows to fly vertically.</p>',
          '<p>Arrastra para mirar. Selecciona un monumento o una fecha.</p><p>W A S D para moverte · Shift para correr<br>Q / E bajar o subir<br>Rueda para volar o acercarte.</p><p>Espacio reproduce el tiempo · Mantén L para comparar · H oculta los controles · Esc para salir.</p><p>En pantalla táctil, usa el mando a la izquierda y las flechas para volar.</p>',
        ) + action('language', 'languages', tr('Español', 'English'))
      break
  }
  box.innerHTML =
    button('close', 'x', 'Close', 'Cerrar') +
    '<h2>' +
    heading +
    '</h2>' +
    content
  updateIcons()
}
function resetTools() {
  compare = section = 0
  uni.cut.value = 1e4
  open()
}
function year(y: number) {
  interrupt()
  compare = 0
  nav.year = clamp(y, -800, 2026)
  if (panel === 'split') open()
}
function play() {
  if (nav.play || nav.scene === 'film' || nav.scene === 'build') {
    interrupt()
    return
  }
  interrupt()
  resetTools()
  if (nav.year >= 2026) direction = -1
  if (nav.year <= -800) direction = 1
  nav.play = direction
  refresh(true)
}
function compareMode(n: number) {
  interrupt()
  resetTools()
  compare = n
  split = py = 0.5
  if (n === 1) open('split')
}
function click(id: string) {
  const before = panel
  if (id.startsWith('site')) {
    interrupt()
    resetTools()
    visit(+id.slice(4))
    open('info')
    return
  }
  if (modes.includes(id as Mode)) {
    interrupt()
    open()
    if (id === 'film') resetTools()
    setMode(id as Mode)
    return
  }
  if (
    [
      'settings',
      'photo',
      'help',
      'light',
      'tools',
      'place',
      'info',
      'mix',
    ].includes(id)
  ) {
    open(before === id ? '' : id)
    return
  }
  switch (id) {
    case 'home':
      interrupt()
      resetTools()
      plaza()
      break
    case 'close':
      open()
      break
    case 'replay':
      resetTools()
      plaza()
      nav.scene = 'intro'
      nav.time = 0
      nav.hour = 6.9
      break
    case 'hide':
      open()
      body.classList.add('hidden')
      break
    case 'direction':
      direction *= -1
      if (nav.play) nav.play = direction
      refresh(true)
      break
    case 'play':
      play()
      break
    case 'speed':
      nav.speed = nav.speed === 8 ? 0.25 : nav.speed * 2
      break
    case 'prev':
      year(anchors.filter((y) => y < nav.year - 0.1).at(-1) ?? -800)
      break
    case 'next':
      year(anchors.find((y) => y > nav.year + 0.1) ?? 2026)
      break
    case 'language':
      es = !es
      localStorage.lang = es ? 'es' : 'en'
      init()
      open(before)
      break
    case 'full':
      if (document.fullscreenElement) document.exitFullscreen()
      else document.documentElement.requestFullscreen()
      break
    case 'audio':
    case 'mute':
      toggle()
      $('audio').innerHTML = icon(sound.on ? 'volume-2' : 'volume-x')
      updateIcons()
      if (before === 'mix') open('mix')
      break
    case 'inspect':
      open()
      setMode('orbit')
      break
    case 'places':
      open('place')
      break
    case 'build':
      resetTools()
      visit(1)
      nav.scene = 'build'
      nav.time = 0
      break
    case 'section':
      resetTools()
      visit(3)
      nav.year = 750
      section = 1
      uni.cut.value = -44
      open('tools')
      break
    case 'end':
    case 'resetCut':
      resetTools()
      break
    case 'lens':
      compareMode(compare === 2 ? 0 : 2)
      break
    case 'compareYears':
    case 'split':
      compareMode(compare === 1 && id === 'split' ? 0 : 1)
      break
    case 'capture':
      shots = true
      break
  }
}
hud.addEventListener('click', (event) => {
  const b = (event.target as Element).closest('button')
  if (!b) return
  if (b.dataset.year) year(+b.dataset.year)
  else if (b.dataset.time) {
    nav.hour = +b.dataset.time
    open(panel)
  } else click(b.id)
})
hud.addEventListener('input', (e) => {
  let input = e.target as HTMLInputElement,
    v = +input.value
  switch (input.id) {
    case 'hour':
      nav.hour = v
      break
    case 'depth':
      uni.cut.value = v
      break
    case 'fov':
      camera.fov = v
      camera.updateProjectionMatrix()
      break
    case 'flight':
      nav.flySpeed = v
      break
    case 'left':
      first = v
      break
    case 'right':
      last = v
      break
    case 'quality':
      quality = localStorage.quality = input.value
      size()
      break
    case 'nature':
    case 'people':
    case 'effects':
      sound[input.id] = v
  }
})
function buildPhase() {
  const phase = [711, 718, 735, 739, 742, 748].filter(
    (y) => nav.year >= y,
  ).length
  return (
    title(1) +
    ' · ' +
    (es
      ? [
          'Cimientos',
          'Núcleo de relleno',
          'Terrazas y escalinata',
          'Plataforma',
          'Santuario',
          'Crestería',
          'Estuco y pigmento',
        ]
      : [
          'Foundations',
          'Core fill',
          'Terraces & stairs',
          'Upper platform',
          'Sanctuary',
          'Roof comb',
          'Plaster & pigment',
        ])[phase]
  )
}
let lastYear = '',
  lastPlay = ''
function refresh(force = false) {
  const intro = nav.scene === 'intro',
    opening = intro && nav.time < 3.65
  body.classList.toggle('opening', opening)
  $('splash').style.opacity = opening ? '1' : '0'
  $('hint').style.opacity = intro && nav.time > 6.1 && nav.time < 12 ? '1' : '0'
  $('time').hidden = !!compare
  const d = date(nav.year, es)
  if (lastYear !== d || force) {
    const [n, ...suffix] = d.split(' ')
    $('date').innerHTML = n + '<small>' + suffix.join(' ') + '</small>'
    $('period').innerText = era(nav.year, es)
    $('timeline').setAttribute(
      'aria-valuenow',
      String(Math.round(nav.year) || 1),
    )
    $('timeline').setAttribute('aria-valuetext', d)
    for (const b of hud.querySelectorAll<HTMLButtonElement>('[data-year]'))
      b.classList.toggle(
        'chosen',
        Number(b.dataset.year) === Math.round(nav.year),
      )
    lastYear = d
  }
  const p = progress(nav.year) * 100 + '%'
  $('handle').style.left = p
  $('progress').style.width = p
  const heading = (360 - T.MathUtils.radToDeg(camera.rotation.y)) % 360
  $('bearing').style.transform = 'translateX(' + -heading * 1.8 + 'px)'
  $('place').querySelector('span')!.textContent = title(nav.site)
  for (const m of modes) $(m).classList.toggle('active', m === nav.mode)
  $('alt').hidden = nav.mode !== 'fly'
  $('speed').textContent = nav.speed + '×'
  const value = [nav.play, direction, nav.scene].join()
  if (lastPlay !== value || force) {
    const playing = nav.play || nav.scene === 'film' || nav.scene === 'build'
    $('play').innerHTML = icon(playing ? 'pause' : 'play')
    $('play').title = playing ? tr('Pause', 'Pausar') : tr('Play', 'Reproducir')
    $('play').setAttribute('aria-label', $('play').title)
    $('direction').innerHTML = icon(
      direction < 0 ? 'arrow-left' : 'arrow-right',
    )
    updateIcons()
    lastPlay = value
  }
  $('lens').classList.toggle('active', compare === 2)
  $('split').classList.toggle('active', compare === 1)
  $('divider').hidden = compare !== 1
  $('divider').style.left = split * 100 + '%'
  $('compare').hidden = !compare && !section && nav.scene !== 'build'
  $('compare').textContent =
    compare === 1
      ? date(first, es) + '  ↔  ' + date(last, es)
      : compare === 2
        ? date(750, es) + '  ◯  ' + date(2026, es)
        : section
          ? tr('North Acropolis · Section', 'Acrópolis del Norte · Corte')
          : buildPhase()
  const hide =
    !panel &&
    !intro &&
    !compare &&
    !section &&
    !nav.play &&
    nav.scene !== 'build' &&
    elapsed - lastInput > (nav.scene === 'film' ? 1.9 : 26)
  body.classList.toggle('idle', hide)
}
function drag(
  el: HTMLElement,
  start: (e: PointerEvent) => void,
  move: (e: PointerEvent) => void,
  end: (e: PointerEvent) => void,
) {
  let pointer = -1
  el.onpointerdown = (e) => {
    pointer = e.pointerId
    el.setPointerCapture(pointer)
    start(e)
  }
  el.onpointermove = (e) => {
    if (e.pointerId === pointer) move(e)
  }
  el.onpointerup = el.onpointercancel = (e) => {
    if (e.pointerId === pointer) {
      pointer = -1
      end(e)
    }
  }
}
function bind() {
  const line = $('timeline')
  const scrub = (e: PointerEvent) => {
    const r = line.getBoundingClientRect(),
      p = clamp((e.clientX - r.left) / r.width)
    let y = yearAt(p)
    for (const a of anchors) if (Math.abs(progress(a) - p) * r.width < 4) y = a
    year(y)
  }
  line.onpointerdown = (e) => {
    let b = (e.target as Element).closest('button')
    if (b) year(+b.dataset.year!)
    else scrub(e)
    line.setPointerCapture(e.pointerId)
  }
  line.onpointermove = (e) => {
    if (line.hasPointerCapture(e.pointerId)) scrub(e)
  }
  line.onkeydown = (e) => {
    if (e.key.startsWith('Arrow'))
      year(Math.round(nav.year) + (e.key === 'ArrowRight' ? 1 : -1))
  }
  const divide = (e: PointerEvent) => {
    split = clamp(e.clientX / innerWidth, 0.04, 0.96)
  }
  drag($('divider'), divide, divide, () => {})
  const stick = (e: PointerEvent) => {
    const r = $('pad').getBoundingClientRect()
    nav.moveX = clamp((e.clientX - r.left - 40) / 30, -1, 1)
    nav.moveY = clamp((r.top + 40 - e.clientY) / 30, -1, 1)
    $('pad').firstElementChild!.setAttribute(
      'style',
      'transform:translate(' + nav.moveX * 24 + 'px,' + -nav.moveY * 24 + 'px)',
    )
  }
  drag(
    $('pad'),
    (e) => {
      interrupt()
      stick(e)
    },
    stick,
    () => {
      nav.moveX = nav.moveY = 0
      $('pad').firstElementChild!.removeAttribute('style')
    },
  )
  for (let i of ['up', 'down'])
    drag(
      $(i),
      () => {
        interrupt()
        nav.alt = i === 'up' ? 1 : -1
      },
      () => {},
      () => (nav.alt = 0),
    )
}
let px = 0,
  cy = 0,
  travel = 0,
  wasPanel = false
drag(
  canvas,
  (e) => {
    wasPanel = !!panel && !['photo', 'light', 'tools', 'split'].includes(panel)
    if (wasPanel) open()
    if (nav.scene) interrupt()
    px = e.clientX
    cy = e.clientY
    travel = 0
  },
  (e) => {
    const x = e.clientX - px,
      y = e.clientY - cy
    travel += Math.hypot(x, y)
    if (compare !== 2 || e.pointerType === 'mouse') look(x, y)
    px = e.clientX
    cy = e.clientY
  },
  (e) => {
    if (travel > 5 || compare || wasPanel || panel) return
    const ray = new T.Raycaster()
    ray.setFromCamera(
      new T.Vector2(
        (2 * e.clientX) / innerWidth - 1,
        1 - (2 * e.clientY) / innerHeight,
      ),
      camera,
    )
    const hit = ray.intersectObjects(
      scene.children.filter((m) => m.userData.site > 0),
      false,
    )[0]
    if (hit) {
      const id = hit.object.userData.site
      if (
        nav.year >=
        [-800, 710, 675, -185, 210, 797, 730, 565, -420, 580, 748][id]
      ) {
        nav.site = id
        open('info')
      }
    }
  },
)
canvas.onwheel = (e) => {
  if (nav.scene) interrupt()
  zoom(e.deltaY)
}
function awake() {
  lastInput = elapsed
  body.classList.remove('idle')
}
window.addEventListener('pointermove', (e) => {
  awake()
  if (compare === 2) {
    split = e.clientX / innerWidth
    py = e.clientY / innerHeight
  }
})
window.addEventListener(
  'pointerdown',
  (e) => {
    awake()
    if (body.classList.contains('hidden') && e.pointerType === 'touch')
      body.classList.remove('hidden')
    if (nav.scene === 'intro') interrupt()
    if (
      (nav.scene === 'film' || nav.scene === 'build') &&
      hud.contains(e.target as Node)
    ) {
      if (!(e.target as Element).closest('#play')) interrupt()
    }
  },
  true,
)
window.onkeydown = (e) => {
  awake()
  if ((e.target as Element).matches('input,select') && e.key !== 'Escape')
    return
  const k = e.key.toLowerCase()
  if (e.repeat) return
  if ('wasdqe'.includes(k) && nav.scene) interrupt()
  keys.add(k)
  if (k === 'escape') {
    interrupt()
    resetTools()
    body.classList.remove('hidden')
  }
  if (k === 'h') body.classList.toggle('hidden')
  if (k === 'l') compareMode(2)
  if (k === ' ') {
    e.preventDefault()
    if (nav.scene === 'intro') interrupt()
    else play()
  }
}
window.onkeyup = (e) => {
  keys.delete(e.key.toLowerCase())
  if (e.key.toLowerCase() === 'l') compareMode(0)
}
window.onblur = () => {
  keys.clear()
  nav.moveX = nav.moveY = nav.alt = 0
}
function size() {
  scale =
    quality === 'high'
      ? Math.min(devicePixelRatio, 1.65)
      : quality === 'low'
        ? 0.72
        : Math.min(devicePixelRatio, 1.25)
  resize(scale, quality === 'low')
}
window.onresize = size
size()
plaza()
if (
  query.has('year') ||
  matchMedia('(prefers-reduced-motion:reduce)').matches
) {
  year(Number(query.get('year')) || 2026)
  visit(clamp(Math.round(Number(query.get('site')) || 0), 0, sites.length - 1))
}
if (query.get('hour')) nav.hour = clamp(+query.get('hour')!, 4, 21)
if (query.get('mode') === 'walk') setMode('walk')
if (query.get('mode') === 'film') setMode('film')
init()
let previous = 0,
  total = 0,
  frames = 0
let shadowTime = -1,
  shadowYear = 0,
  shadowHour = 0
renderer.shadowMap.autoUpdate = false
function sceneAt(y: number) {
  life(timeline(y), elapsed)
  if (
    y !== shadowYear ||
    shadowHour !== nav.hour ||
    elapsed - shadowTime > 0.095 ||
    shots
  ) {
    renderer.shadowMap.needsUpdate = true
    shadowTime = elapsed
    shadowYear = y
    shadowHour = nav.hour
  }
}
function loop(now: number) {
  const delta = previous ? Math.min(1, (now - previous) / 1000) : 0
  previous = now
  elapsed += delta
  animate(delta)
  move(Math.min(delta, 0.08))
  lighting(nav.hour, elapsed)
  refresh()
  const fov = camera.fov
  if (shots) {
    resize(Math.min(2.5, 4096 / Math.max(innerWidth, innerHeight)), false)
    camera.fov = fov
    camera.updateProjectionMatrix()
  }
  draw(
    compare,
    split,
    py,
    () => sceneAt(compare === 1 ? first : compare === 2 ? 2026 : nav.year),
    () => sceneAt(compare === 1 ? last : 750),
  )
  audio(
    state(compare === 1 ? first : compare === 2 ? 2026 : nav.year),
    elapsed,
    nav.moving,
  )
  if (shots) {
    const link = document.createElement('a')
    link.download = 'Tikal-' + Math.round(nav.year) + '.png'
    link.href = renderer.domElement.toDataURL()
    link.click()
    resize(scale, quality === 'low')
    camera.fov = fov
    camera.updateProjectionMatrix()
    shots = false
  }
  total += delta
  frames++
  if (frames === 30) {
    if (quality === 'auto' && total > 2.35 && scale > 0.75) {
      scale = Math.max(0.74, scale * 0.85)
      resize(scale, false)
    }
    document.body.dataset.fps = String(Math.round(frames / total))
    total = frames = 0
  }
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
