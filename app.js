/**
 * MyCoach - Personal Fitness Trainer PWA
 * Dark energetic fitness app with workouts, nutrition, progress, and AI assistant.
 * All data is stored locally in the browser (localStorage).
 */
(() => {
  'use strict';

  // --------------------------------------------------
  // ICONS (inline SVG)
  // --------------------------------------------------
  const ICONS = {
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.8V21h13V9.8"/></svg>`,
    dumbbell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 7v10M17.5 7v10M4 9v6M20 9v6M6.5 12h11"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z"/><path d="M18.5 15l.9 2.2 2.1.8-2.1.8-.9 2.2-.9-2.2-2.1-.8 2.1-.8.9-2.2z"/></svg>`,
    nutrition: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c4.4 0 7-3 7-7.5C19 8.2 15.5 4.2 12 2 8.5 4.2 5 8.2 5 13.5 5 18 7.6 21 12 21z"/><path d="M9 14c.8 1.2 1.8 1.8 3 1.8s2.2-.6 3-1.8"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="M7 16V9"/><path d="M12 16V5"/><path d="M17 16v-7"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z"/><path d="M19 12a7 7 0 0 0-.1-1l2.1-1.6-1.8-3.1-2.5 1a7.2 7.2 0 0 0-1.7-1l-.4-2.6h-3.6l-.4 2.6c-.6.2-1.2.6-1.7 1l-2.5-1-1.8 3.1L5.1 11a7 7 0 0 0 0 2l-2.1 1.6 1.8 3.1 2.5-1c.5.4 1.1.8 1.7 1l.4 2.6h3.6l.4-2.6c.6-.2 1.2-.6 1.7-1l2.5 1 1.8-3.1L18.9 13c.1-.3.1-.7.1-1z"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1 3-1 4.5-1 7a3 3 0 0 0 6 0c0-2.2-1.2-4-2.5-5.5.2 2-1 2.8-2 3.5.1-1.8-.2-3.5-.5-5z"/><path d="M8 14a4 4 0 0 0 8 0c0-1.4-.5-2.7-1.2-3.8"/></svg>`,
    water: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.4 6 10.5a6 6 0 1 1-12 0C6 9.4 12 3 12 3z"/></svg>`,
    streak: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3 4 14h7l-1 7 9-11h-7l1-7z"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4 10-9"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></svg>`,
    location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.4 7-10.2A7 7 0 1 0 5 10.8C5 15.6 12 21 12 21z"/><circle cx="12" cy="10" r="2.7"/></svg>`,
    health: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/><path d="M9 11h6M12 8v6"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14"/><path d="M9 7V5h6v2"/><path d="M7 7l1 12h8l1-12"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10.2-10.2a1 1 0 0 0 0-1.4l-2.6-2.6a1 1 0 0 0-1.4 0L4 16v4z"/></svg>`,
    scale: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14l-1 12H6L5 7z"/><path d="M9 7a3 3 0 0 1 6 0"/><path d="M12 11v3"/></svg>`,
    protein: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7c0-2 2-3 5-3s5 1 5 3v2c0 1.5-.8 2.8-2 3.6V19a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-6.4A4.3 4.3 0 0 1 7 9V7z"/><path d="M9 8h6"/></svg>`,
    fat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 2.5 6 6 6 9.5a6 6 0 1 1-12 0C6 9 9 5.5 12 3z"/><circle cx="12" cy="13" r="2"/></svg>`,
    carb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10l2 4-7 13L5 8l2-4z"/><path d="M5 8h14"/></svg>`,
    swap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h11l-3-3M17 17H6l3 3"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7h.01M11 11h1v5h1"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 6.5v11l9-5.5-9-5.5z"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 6h2.5v12H8zM13.5 6H16v12h-2.5z"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.8l6.5-.9L12 3z"/></svg>`,
  };

  function icon(name) {
    return ICONS[name] || ICONS.info;
  }

  function injectIcons(root = document) {
    root.querySelectorAll('[data-icon]').forEach(el => {
      const name = el.getAttribute('data-icon');
      if (name && ICONS[name]) el.innerHTML = ICONS[name];
    });
  }

  // --------------------------------------------------
  // UTILITIES
  // --------------------------------------------------
  const STORAGE_KEY = 'mycoach_v1_state';

  function uid(prefix = 'id') {
    return prefix + '_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  }

  function todayISO() {
    const d = new Date();
    const off = d.getTimezoneOffset();
    const local = new Date(d.getTime() - off * 60000);
    return local.toISOString().slice(0, 10);
  }

  function formatDateISO(iso) {
    if (!iso) return '—';
    const d = new Date(iso + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  }

  function formatDateShort(iso) {
    if (!iso) return '—';
    const d = new Date(iso + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
  }

  function formatDateTime(ts) {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  }

  function formatTimeHM(ts) {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  }

  function weekdayIndex(date = new Date()) {
    // 0 = Monday ... 6 = Sunday
    const js = date.getDay(); // 0 Sun
    return (js + 6) % 7;
  }

  function getWeekDates(anchor = new Date()) {
    const base = new Date(anchor);
    const day = weekdayIndex(base);
    base.setHours(0,0,0,0);
    base.setDate(base.getDate() - day);
    const names = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    const fullNames = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
    const out = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const off = d.getTimezoneOffset();
      const local = new Date(d.getTime() - off * 60000);
      const iso = local.toISOString().slice(0, 10);
      out.push({ index: i, iso, name: names[i], fullName: fullNames[i], dayNum: d.getDate() });
    }
    return out;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }

  function round1(n) { return Math.round(n * 10) / 10; }

  function parseNumber(value) {
    if (value === null || value === undefined || value === '') return null;
    const n = Number(String(value).replace(',', '.').replace(/[^\d.\-]/g, ''));
    return Number.isFinite(n) ? n : null;
  }

  function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function getInitial(name) {
    if (!name) return 'Я';
    const trimmed = name.trim();
    return trimmed ? trimmed[0].toUpperCase() : 'Я';
  }

  function debounce(fn, ms) {
    let t = null;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function pluralizeDays(n) {
    const abs = Math.abs(n) % 100;
    const last = abs % 10;
    if (abs > 10 && abs < 20) return 'дней';
    if (last > 1 && last < 5) return 'дня';
    if (last === 1) return 'день';
    return 'дней';
  }

  // --------------------------------------------------
  // DEFAULT DATA
  // --------------------------------------------------
  const DAY_NAMES_FULL = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];

  const EXERCISE_LIBRARY = [
    // HOME / BODYWEIGHT / LIGHT EQUIPMENT
    { id: 'squat_bw', name: 'Приседания с весом тела', muscle: 'Ноги, ягодицы', place: ['home','gym'], equipment: ['Без оборудования'], level: 'all',
      instructions: 'Стойте, ноги на ширине плеч. Опускайтесь тазом назад и вниз, как будто садитесь на стул. Колени направлены в сторону носков, пятки прижаты к полу. Поднимайтесь, сжимая ягодицы.',
      mistakes: 'Колени заваливаются внутрь, пятки отрываются от пола, округлая спина, слишком резкое движение.',
      substitutions: 'Стул-приседания, присед к стене, гоблет-присед (если есть гантель).',
      healthNotes: 'При боли в коленях уменьшите глубину. При проблемах со спиной держите корпус более вертикально.',
      defaultSets: 3, defaultReps: '12-15', restSec: 60, tags: ['база', 'дом'] },
    { id: 'pushup', name: 'Отжимания', muscle: 'Грудь, плечи, трицепс', place: ['home','gym'], equipment: ['Без оборудования'], level: 'all',
      instructions: 'Упритесь ладонями в пол чуть шире плеч. Тело прямое от головы до пяток. Опускайте грудь к полу, локти под углом ~45°. Выжимайте вверх, сохраняя корпус напряжённым.',
      mistakes: 'Провал в пояснице, локти слишком широко, неполная амплитуда, голова тянется вперёд.',
      substitutions: 'Отжимания с колен, отжимания от лавки/стола, жим гантелей лёжа.',
      healthNotes: 'При боли в запястьях используйте упоры или кулаки. При боли в плече ограничьте глубину.',
      defaultSets: 3, defaultReps: '8-12', restSec: 60, tags: ['база', 'верх'] },
    { id: 'glute_bridge', name: 'Ягодичный мост', muscle: 'Ягодицы, задняя поверхность бедра', place: ['home','gym'], equipment: ['Без оборудования', 'Коврик'], level: 'all',
      instructions: 'Лягте на спину, колени согнуты, стопы на полу. Поднимайте таз вверх до прямой линии плечи-бёдра-колени. Вверху сожмите ягодицы и задержитесь на секунду.',
      mistakes: 'Переразгибание поясницы, слишком узкая/широкая постановка стоп, рывки.',
      substitutions: 'Одноногий мост, подъём таза с опорой на лавку, hip thrust в зале.',
      healthNotes: 'Обычно безопасно при болях в спине, если не переразгибать поясницу.',
      defaultSets: 3, defaultReps: '12-15', restSec: 45, tags: ['ягодицы', 'дом'] },
    { id: 'plank', name: 'Планка', muscle: 'Кор, пресс, стабилизаторы', place: ['home','gym'], equipment: ['Коврик'], level: 'all',
      instructions: 'Упритесь на предплечья и носки. Локти под плечами. Тело прямое, пресс и ягодицы напряжены. Дышите ровно, не задерживайте дыхание.',
      mistakes: 'Провисание поясницы, поднятый таз, задержка дыхания, зажатая шея.',
      substitutions: 'Планка с колен, планка на прямых руках, dead bug.',
      healthNotes: 'При боли в пояснице делайте планку с колен или сократите время.',
      defaultSets: 3, defaultReps: '30-45 сек', restSec: 45, tags: ['кор'] },
    { id: 'lunge', name: 'Выпады', muscle: 'Ноги, ягодицы', place: ['home','gym'], equipment: ['Без оборудования'], level: 'all',
      instructions: 'Шагните вперёд, опуститесь до угла ~90° в обоих коленях. Переднее колено над стопой, заднее идёт вниз. Вернитесь в исходное положение и смените ногу.',
      mistakes: 'Колено уходит далеко за носок, наклон корпуса вперёд, узкая постановка.',
      substitutions: 'Обратные выпады, выпады на месте с опорой, шаги на степ.',
      healthNotes: 'При боли в коленях делайте обратные выпады и уменьшайте глубину.',
      defaultSets: 3, defaultReps: '10 на ногу', restSec: 60, tags: ['ноги'] },
    { id: 'bird_dog', name: 'Птица-собака', muscle: 'Кор, спина, баланс', place: ['home','gym'], equipment: ['Коврик'], level: 'all',
      instructions: 'Встаньте на четвереньки. Одновременно вытяните противоположные руку и ногу, удерживая корпус стабильным. Вернитесь и смените сторону.',
      mistakes: 'Поворот таза, резкие движения, прогиб в пояснице.',
      substitutions: 'Вытягивание только ноги или только руки, супермен.',
      healthNotes: 'Хорошее упражнение при проблемах со спиной (мягкая стабилизация).',
      defaultSets: 3, defaultReps: '10 на сторону', restSec: 40, tags: ['кор', 'спина', 'здоровье'] },
    { id: 'db_row_home', name: 'Тяга гантели в наклоне', muscle: 'Спина, бицепс', place: ['home','gym'], equipment: ['Гантели'], level: 'all',
      instructions: 'Упритесь одной рукой/коленом на лавку или стул. Спина ровная. Тяните гантель к поясу, локоть идёт назад. Медленно опустите.',
      mistakes: 'Округлая спина, рывки корпусом, слишком высокий подъём плеча.',
      substitutions: 'Тяга резинки, тяга в нижнем блоке, тяга рюкзака.',
      healthNotes: 'Держите нейтральную поясницу; при боли в спине уменьшите вес.',
      defaultSets: 3, defaultReps: '10-12 на руку', restSec: 60, tags: ['спина', 'дом'] },
    { id: 'db_shoulder_press', name: 'Жим гантелей над головой', muscle: 'Плечи, трицепс', place: ['home','gym'], equipment: ['Гантели'], level: 'all',
      instructions: 'Сядьте или стойте, гантели на уровне плеч. Выжмите вверх, не прогибая поясницу. Медленно опустите в контроль.',
      mistakes: 'Прогиб в пояснице, слишком тяжёлый вес, неполный контроль.',
      substitutions: 'Жим одной рукой, жим в тренажёре, подъём гантелей перед собой (легче).',
      healthNotes: 'При боли в плече уменьшите амплитуду или замените на подъёмы в стороны с лёгким весом.',
      defaultSets: 3, defaultReps: '10-12', restSec: 60, tags: ['плечи'] },
    { id: 'dead_bug', name: 'Dead Bug', muscle: 'Кор, пресс', place: ['home','gym'], equipment: ['Коврик'], level: 'all',
      instructions: 'Лягте на спину, руки вверх, ноги подняты под 90°. Медленно опускайте противоположные руку и ногу, прижимая поясницу к полу. Вернитесь и смените сторону.',
      mistakes: 'Поясница отрывается от пола, слишком быстрый темп.',
      substitutions: 'Скручивания, планка с колен.',
      healthNotes: 'Отличный вариант для безопасной тренировки пресса при чувствительной пояснице.',
      defaultSets: 3, defaultReps: '8-10 на сторону', restSec: 45, tags: ['кор', 'здоровье'] },
    { id: 'wall_pushup', name: 'Отжимания от стены/опоры', muscle: 'Грудь, плечи', place: ['home','gym'], equipment: ['Без оборудования'], level: 'all',
      instructions: 'Упритесь руками в стену или устойчивую опору. Тело прямое. Сгибайте локти, приближая грудь к опоре, затем выжимайте назад.',
      mistakes: 'Прогиб поясницы, локти слишком широко.',
      substitutions: 'Отжимания с колен, жим в тренажёре.',
      healthNotes: 'Щадящий вариант при боли в запястьях/плечах или для разминки.',
      defaultSets: 2, defaultReps: '12-15', restSec: 45, tags: ['разминка', 'легко'] },
    { id: 'band_pull_apart', name: 'Разведения рук с резинкой', muscle: 'Верх спины, задняя дельта', place: ['home','gym'], equipment: ['Резинка'], level: 'all',
      instructions: 'Держите резинку перед собой на уровне плеч. Растягивайте её в стороны, сводя лопатки. Медленно верните.',
      mistakes: 'Подъём плеч, рывки, прогиб поясницы.',
      substitutions: 'Разведения гантелей в наклоне, обратные махи в тренажёре.',
      healthNotes: 'Полезно для осанки и плеч; держите движение мягким.',
      defaultSets: 3, defaultReps: '12-15', restSec: 40, tags: ['осанка', 'плечи'] },

    // GYM
    { id: 'leg_press', name: 'Жим ногами в тренажёре', muscle: 'Ноги, ягодицы', place: ['gym'], equipment: ['Тренажёр'], level: 'all',
      instructions: 'Сядьте в тренажёр, стопы на платформе на ширине плеч. Опустите платформу до комфортного угла, затем выжмите вверх, не выпрямляя колени до щелчка.',
      mistakes: 'Отрыв таза от сиденья, слишком глубокая посадка, полный замок коленей.',
      substitutions: 'Приседания с гантелью, гоблет-присед.',
      healthNotes: 'При боли в коленях не опускайте слишком глубоко. При проблемах со спиной не отрывайте поясницу от спинки.',
      defaultSets: 3, defaultReps: '10-12', restSec: 75, tags: ['зал', 'ноги'] },
    { id: 'lat_pulldown', name: 'Тяга верхнего блока', muscle: 'Спина, бицепс', place: ['gym'], equipment: ['Тренажёр'], level: 'all',
      instructions: 'Сядьте, зафиксируйте бёдра. Тяните рукоять к верхней части груди, сводя лопатки. Контролируйте возврат вверх.',
      mistakes: 'Рывки корпусом, тяга за шею, слишком большой вес.',
      substitutions: 'Подтягивания с резинкой, тяга гантели в наклоне.',
      healthNotes: 'При боли в плечах используйте нейтральную рукоятку и не тяните слишком низко.',
      defaultSets: 3, defaultReps: '10-12', restSec: 75, tags: ['зал', 'спина'] },
    { id: 'seated_row', name: 'Тяга нижнего блока к поясу', muscle: 'Середина спины, бицепс', place: ['gym'], equipment: ['Тренажёр'], level: 'all',
      instructions: 'Сядьте ровно, колени слегка согнуты. Тяните рукоять к животу, сводя лопатки. Плечи вниз, грудь раскрыта.',
      mistakes: 'Округление спины, раскачка корпуса, подъём плеч.',
      substitutions: 'Тяга гантели в наклоне, тяга резинки.',
      healthNotes: 'Сохраняйте нейтральную спину; подходящий вариант для укрепления спины.',
      defaultSets: 3, defaultReps: '10-12', restSec: 75, tags: ['зал', 'спина'] },
    { id: 'chest_press_machine', name: 'Жим в тренажёре сидя', muscle: 'Грудь, плечи, трицепс', place: ['gym'], equipment: ['Тренажёр'], level: 'all',
      instructions: 'Отрегулируйте сиденье так, чтобы рукояти были на уровне груди. Выжимайте вперёд и слегка вверх, контролируя возврат.',
      mistakes: 'Плечи поднимаются к ушам, слишком большой вес, резкий возврат.',
      substitutions: 'Отжимания, жим гантелей лёжа.',
      healthNotes: 'При боли в плече уменьшите амплитуду и вес.',
      defaultSets: 3, defaultReps: '10-12', restSec: 75, tags: ['зал', 'грудь'] },
    { id: 'leg_curl', name: 'Сгибание ног в тренажёре', muscle: 'Задняя поверхность бедра', place: ['gym'], equipment: ['Тренажёр'], level: 'all',
      instructions: 'Лягте/сядьте в тренажёр по инструкции. Сгибайте ноги плавно, задержитесь на секунду, медленно верните.',
      mistakes: 'Рывки, отрыв таза, слишком большой вес.',
      substitutions: 'Ягодичный мост, румынская тяга с гантелями.',
      healthNotes: 'Держите движение контролируемым, без боли в колене.',
      defaultSets: 3, defaultReps: '12-15', restSec: 60, tags: ['зал', 'ноги'] },
    { id: 'leg_extension', name: 'Разгибание ног в тренажёре', muscle: 'Квадрицепс', place: ['gym'], equipment: ['Тренажёр'], level: 'all',
      instructions: 'Сядьте в тренажёр, валик на голенях. Разгибайте ноги до комфортного положения, медленно опускайте.',
      mistakes: 'Рывки, переразгибание коленей, слишком большой вес.',
      substitutions: 'Приседания, шаги на степ.',
      healthNotes: 'При боли в коленях используйте небольшой вес и ограниченную амплитуду, либо пропустите.',
      defaultSets: 3, defaultReps: '12-15', restSec: 60, tags: ['зал', 'ноги'] },
    { id: 'cable_face_pull', name: 'Face Pull (тяга к лицу)', muscle: 'Задняя дельта, верх спины', place: ['gym'], equipment: ['Кроссовер'], level: 'all',
      instructions: 'Тяните канат к лицу, разводя концы в стороны. Локти высоко, лопатки сведены. Контролируйте возврат.',
      mistakes: 'Слишком большой вес, локти падают вниз, прогиб поясницы.',
      substitutions: 'Разведения с резинкой, обратные разведения гантелей.',
      healthNotes: 'Полезно для плеч и осанки; выполняйте мягко.',
      defaultSets: 3, defaultReps: '12-15', restSec: 60, tags: ['плечи', 'осанка'] },
    { id: 'treadmill_walk', name: 'Ходьба на дорожке (разминка/кардио)', muscle: 'Сердечно-сосудистая система', place: ['gym','home'], equipment: ['Дорожка'], level: 'all',
      instructions: 'Идите в комфортном темпе 5-10 минут для разминки или 20-30 минут для кардио. Держите осанку ровно.',
      mistakes: 'Слишком высокий темп сразу, опора на поручни.',
      substitutions: 'Быстрая ходьба на улице, степпер, велотренажёр.',
      healthNotes: 'Низкоударное кардио; подберите темп по самочувствию.',
      defaultSets: 1, defaultReps: '10-20 мин', restSec: 0, tags: ['кардио'] },
    { id: 'db_goblet_squat', name: 'Гоблет-присед с гантелью', muscle: 'Ноги, ягодицы, кор', place: ['home','gym'], equipment: ['Гантель'], level: 'all',
      instructions: 'Держите гантель у груди. Приседайте, держа корпус вертикально. Локти могут идти между коленями. Поднимайтесь через пятки.',
      mistakes: 'Округлая спина, завал коленей, отрыв пяток.',
      substitutions: 'Приседания с весом тела, жим ногами.',
      healthNotes: 'Удобный вариант для контроля глубины; не форсируйте при боли в коленях.',
      defaultSets: 3, defaultReps: '10-12', restSec: 75, tags: ['ноги', 'база'] },
    { id: 'hip_hinge', name: 'Румынская тяга с гантелями', muscle: 'Задняя цепь, ягодицы', place: ['home','gym'], equipment: ['Гантели'], level: 'middle',
      instructions: 'Стойте прямо, гантели вдоль бёдер. Отводите таз назад, слегка сгибая колени. Спина ровная. Опускайте гантели до середины голени/комфортной точки. Вернитесь, сжимая ягодицы.',
      mistakes: 'Округление спины, присед вместо наклона, слишком низкая амплитуда без контроля.',
      substitutions: 'Доброе утро без веса, ягодичный мост, тяга в тренажёре.',
      healthNotes: 'При проблемах с поясницей начните без веса и с малой амплитудой.',
      defaultSets: 3, defaultReps: '10-12', restSec: 75, tags: ['ягодицы', 'спина'] },
    { id: 'bicycle_crunch', name: 'Велосипед (пресс)', muscle: 'Пресс, косые мышцы', place: ['home','gym'], equipment: ['Коврик'], level: 'all',
      instructions: 'Лягте на спину, руки за головой. Поочерёдно тяните локоть к противоположному колену, выпрямляя другую ногу. Двигайтесь плавно.',
      mistakes: 'Рывки за шею, слишком быстро, поясница отрывается.',
      substitutions: 'Dead bug, скручивания, планка.',
      healthNotes: 'При боли в шее/пояснице замените на dead bug.',
      defaultSets: 3, defaultReps: '12-16 на сторону', restSec: 45, tags: ['пресс'] },
    { id: 'step_ups', name: 'Шаги на платформу/стул', muscle: 'Ноги, ягодицы', place: ['home','gym'], equipment: ['Стул/платформа'], level: 'all',
      instructions: 'Поставьте ногу на устойчивую опору. Поднимитесь, перенося вес на опорную ногу. Медленно опуститесь. Смените сторону.',
      mistakes: 'Толчок нижней ногой, завал колена, слишком высокая опора.',
      substitutions: 'Приседания, выпады назад.',
      healthNotes: 'Выберите безопасную высоту опоры; при боли в колене уменьшите высоту.',
      defaultSets: 3, defaultReps: '10 на ногу', restSec: 60, tags: ['ноги', 'дом'] },
    { id: 'stretching', name: 'Растяжка и восстановление', muscle: 'Всё тело', place: ['home','gym'], equipment: ['Коврик'], level: 'all',
      instructions: 'Мягко растяните основные рабочие мышцы: ноги, грудь, спину, плечи. Задерживайтесь в каждой позиции 20-40 секунд, дышите спокойно.',
      mistakes: 'Болевые ощущения, рывки, задержка дыхания.',
      substitutions: 'Лёгкая йога, прогулка.',
      healthNotes: 'Растяжка должна быть приятной, без боли.',
      defaultSets: 1, defaultReps: '5-10 мин', restSec: 0, tags: ['восстановление'] },
  ];

  function getExerciseById(id) {
    return EXERCISE_LIBRARY.find(e => e.id === id) || null;
  }

  function calculateNutritionTargets(profile) {
    // Mifflin-St Jeor estimate. If data missing, use sensible defaults.
    const weight = parseNumber(profile.weight) || 75;
    const height = parseNumber(profile.height) || 175;
    const age = parseNumber(profile.age) || 28;
    const sex = (profile.sex || 'male').toLowerCase();
    const isFemale = sex.startsWith('f') || sex.startsWith('ж');

    let bmr = 10 * weight + 6.25 * height - 5 * age + (isFemale ? -161 : 5);
    const activityMap = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };
    const activity = activityMap[profile.activityLevel] || 1.45;
    let tdee = bmr * activity;

    const goal = profile.goal || 'tone';
    let calories = tdee;
    let proteinPerKg = 1.7;
    let fatPerKg = 0.9;

    if (goal === 'lose') {
      calories = tdee - 350;
      proteinPerKg = 1.9;
      fatPerKg = 0.85;
    } else if (goal === 'gain') {
      calories = tdee + 250;
      proteinPerKg = 1.8;
      fatPerKg = 1.0;
    } else if (goal === 'health') {
      calories = tdee;
      proteinPerKg = 1.6;
      fatPerKg = 0.9;
    } else { // tone
      calories = tdee - 150;
      proteinPerKg = 1.8;
      fatPerKg = 0.9;
    }

    // Safety-ish floor/ceil for a general app (not medical advice)
    calories = clamp(Math.round(calories / 10) * 10, 1500, 4200);
    const protein = Math.round(weight * proteinPerKg);
    const fat = Math.round(weight * fatPerKg);
    const carbs = Math.max(120, Math.round((calories - protein * 4 - fat * 9) / 4));
    const waterMl = Math.round(weight * 35 / 100) * 100; // rough

    return {
      calories,
      protein,
      fat,
      carbs,
      waterMl: clamp(waterMl, 1800, 4000)
    };
  }

  function makeWorkoutDay({ id, dayIndex, title, focus, place, durationMin, exercises, note }) {
    return {
      id: id || uid('day'),
      dayIndex, // 0=Mon
      title,
      focus,
      place, // home/gym
      durationMin,
      note: note || '',
      exercises: exercises.map((ex, i) => {
        const base = getExerciseById(ex.id) || {};
        return {
          id: uid('ex'),
          exerciseId: ex.id,
          name: ex.name || base.name || 'Упражнение',
          muscle: ex.muscle || base.muscle || '',
          sets: ex.sets || base.defaultSets || 3,
          reps: ex.reps || base.defaultReps || '10-12',
          restSec: ex.restSec || base.restSec || 60,
          weight: ex.weight || '',
          doneSets: Array(ex.sets || base.defaultSets || 3).fill(false),
          setData: Array.from({ length: ex.sets || base.defaultSets || 3 }, () => ({ reps: '', weight: '' })),
          notes: ex.notes || '',
          tags: base.tags || []
        };
      })
    };
  }

  function buildDefaultWorkoutPlan(profile = {}) {
    const place = profile.place || 'both'; // home/gym/both
    // Middle level, 4 days training + active recovery
    // For 'both' we alternate home/gym.
    const homeDayA = makeWorkoutDay({
      dayIndex: 0,
      title: 'Дом: всё тело A',
      focus: 'Сила + тонус',
      place: 'home',
      durationMin: 45,
      note: 'Темп спокойный, следите за техникой. Подходит для среднего уровня.',
      exercises: [
        { id: 'squat_bw', sets: 3, reps: '15', restSec: 60 },
        { id: 'pushup', sets: 3, reps: '10-12', restSec: 60 },
        { id: 'db_row_home', sets: 3, reps: '10-12 на руку', restSec: 60 },
        { id: 'glute_bridge', sets: 3, reps: '15', restSec: 45 },
        { id: 'plank', sets: 3, reps: '40 сек', restSec: 45 },
        { id: 'stretching', sets: 1, reps: '5 мин', restSec: 0 }
      ]
    });

    const gymDayB = makeWorkoutDay({
      dayIndex: 1,
      title: 'Зал: верх тела',
      focus: 'Спина, грудь, плечи',
      place: 'gym',
      durationMin: 55,
      note: 'Начните с разминки 5-7 минут. Рабочие веса подберите так, чтобы последние 2 повтора были тяжёлыми.',
      exercises: [
        { id: 'treadmill_walk', sets: 1, reps: '7 мин', restSec: 0 },
        { id: 'lat_pulldown', sets: 3, reps: '10-12', restSec: 75 },
        { id: 'seated_row', sets: 3, reps: '10-12', restSec: 75 },
        { id: 'chest_press_machine', sets: 3, reps: '10-12', restSec: 75 },
        { id: 'cable_face_pull', sets: 3, reps: '12-15', restSec: 60 },
        { id: 'plank', sets: 3, reps: '40 сек', restSec: 45 }
      ]
    });

    const homeDayC = makeWorkoutDay({
      dayIndex: 3,
      title: 'Дом: ноги + кор',
      focus: 'Ноги и ягодицы',
      place: 'home',
      durationMin: 45,
      note: 'Если есть гантели — используйте их для goblet-приседа и румынской тяги.',
      exercises: [
        { id: 'db_goblet_squat', sets: 3, reps: '10-12', restSec: 75 },
        { id: 'lunge', sets: 3, reps: '10 на ногу', restSec: 60 },
        { id: 'hip_hinge', sets: 3, reps: '10-12', restSec: 75 },
        { id: 'step_ups', sets: 3, reps: '10 на ногу', restSec: 60 },
        { id: 'dead_bug', sets: 3, reps: '10 на сторону', restSec: 45 },
        { id: 'stretching', sets: 1, reps: '5 мин', restSec: 0 }
      ]
    });

    const gymDayD = makeWorkoutDay({
      dayIndex: 4,
      title: 'Зал: ноги + низ тела',
      focus: 'Ноги и ягодицы',
      place: 'gym',
      durationMin: 55,
      note: 'Держите контроль в каждом повторе. Не торопитесь с весом.',
      exercises: [
        { id: 'treadmill_walk', sets: 1, reps: '7 мин', restSec: 0 },
        { id: 'leg_press', sets: 3, reps: '10-12', restSec: 75 },
        { id: 'leg_curl', sets: 3, reps: '12-15', restSec: 60 },
        { id: 'leg_extension', sets: 3, reps: '12-15', restSec: 60 },
        { id: 'glute_bridge', sets: 3, reps: '15', restSec: 45 },
        { id: 'dead_bug', sets: 3, reps: '10 на сторону', restSec: 45 }
      ]
    });

    const restDay = (dayIndex, title, note) => ({
      id: uid('day'),
      dayIndex,
      title,
      focus: 'Восстановление',
      place: 'home',
      durationMin: 20,
      isRest: true,
      note,
      exercises: [
        { id: uid('ex'), exerciseId: 'stretching', name: 'Растяжка и восстановление', muscle: 'Всё тело', sets: 1, reps: '10-15 мин', restSec: 0, weight: '', doneSets: [false], setData: [{ reps: '', weight: '' }], notes: '', tags: ['восстановление'] },
        { id: uid('ex'), exerciseId: 'bird_dog', name: 'Птица-собака', muscle: 'Кор, спина, баланс', sets: 2, reps: '10 на сторону', restSec: 40, weight: '', doneSets: [false,false], setData: [{ reps: '', weight: '' }, { reps: '', weight: '' }], notes: '', tags: ['кор', 'здоровье'] }
      ]
    });

    let days;
    if (place === 'home') {
      days = [
        homeDayA,
        makeWorkoutDay({ dayIndex: 1, title: 'Дом: верх тела', focus: 'Грудь, спина, плечи', place: 'home', durationMin: 45, note: 'Можно использовать резинку или гантели, если есть.', exercises: [
          { id: 'pushup', sets: 3, reps: '10-12', restSec: 60 },
          { id: 'db_row_home', sets: 3, reps: '10-12 на руку', restSec: 60 },
          { id: 'db_shoulder_press', sets: 3, reps: '10-12', restSec: 60 },
          { id: 'band_pull_apart', sets: 3, reps: '15', restSec: 40 },
          { id: 'bicycle_crunch', sets: 3, reps: '16 на сторону', restSec: 45 },
          { id: 'stretching', sets: 1, reps: '5 мин', restSec: 0 }
        ]}),
        restDay(2, 'Активное восстановление', 'Лёгкая прогулка, растяжка, вода.'),
        homeDayC,
        makeWorkoutDay({ dayIndex: 4, title: 'Дом: всё тело B', focus: 'Сила + выносливость', place: 'home', durationMin: 45, note: 'Старайтесь держать ровный темп.', exercises: [
          { id: 'db_goblet_squat', sets: 3, reps: '12', restSec: 60 },
          { id: 'pushup', sets: 3, reps: '10-12', restSec: 60 },
          { id: 'hip_hinge', sets: 3, reps: '12', restSec: 60 },
          { id: 'bird_dog', sets: 3, reps: '10 на сторону', restSec: 40 },
          { id: 'plank', sets: 3, reps: '45 сек', restSec: 45 },
          { id: 'stretching', sets: 1, reps: '5 мин', restSec: 0 }
        ]}),
        restDay(5, 'Активное восстановление', 'Прогулка 20-30 минут, растяжка.'),
        restDay(6, 'Отдых', 'Полный отдых. Сон и питание важнее лишней тренировки.')
      ];
    } else if (place === 'gym') {
      days = [
        makeWorkoutDay({ dayIndex: 0, title: 'Зал: всё тело A', focus: 'База', place: 'gym', durationMin: 60, note: 'Разминка 5-10 минут + рабочие подходы.', exercises: [
          { id: 'treadmill_walk', sets: 1, reps: '8 мин', restSec: 0 },
          { id: 'leg_press', sets: 3, reps: '10-12', restSec: 75 },
          { id: 'lat_pulldown', sets: 3, reps: '10-12', restSec: 75 },
          { id: 'chest_press_machine', sets: 3, reps: '10-12', restSec: 75 },
          { id: 'seated_row', sets: 3, reps: '10-12', restSec: 75 },
          { id: 'plank', sets: 3, reps: '45 сек', restSec: 45 }
        ]}),
        gymDayB,
        restDay(2, 'Активное восстановление', 'Лёгкое кардио/прогулка + растяжка.'),
        gymDayD,
        makeWorkoutDay({ dayIndex: 4, title: 'Зал: всё тело B', focus: 'Сила + тонус', place: 'gym', durationMin: 60, note: 'Следите за техникой и дыханием.', exercises: [
          { id: 'treadmill_walk', sets: 1, reps: '8 мин', restSec: 0 },
          { id: 'db_goblet_squat', sets: 3, reps: '10-12', restSec: 75 },
          { id: 'lat_pulldown', sets: 3, reps: '10-12', restSec: 75 },
          { id: 'chest_press_machine', sets: 3, reps: '10-12', restSec: 75 },
          { id: 'leg_curl', sets: 3, reps: '12-15', restSec: 60 },
          { id: 'cable_face_pull', sets: 3, reps: '12-15', restSec: 60 }
        ]}),
        restDay(5, 'Активное восстановление', 'Прогулка 20-30 минут, растяжка.'),
        restDay(6, 'Отдых', 'Полный отдых.')
      ];
    } else {
      // both
      days = [
        homeDayA,
        gymDayB,
        restDay(2, 'Активное восстановление', 'Лёгкая прогулка 20-30 минут, растяжка, сон.'),
        homeDayC,
        gymDayD,
        restDay(5, 'Активное восстановление', 'Мобильность, растяжка, лёгкая прогулка.'),
        restDay(6, 'Отдых', 'Полный отдых. Восстановление — часть прогресса.')
      ];
    }

    return {
      id: uid('plan'),
      createdAt: new Date().toISOString(),
      name: 'Недельный план',
      placeMode: place,
      days
    };
  }

  function buildDefaultNutritionPlan(targets, profile = {}) {
    const goal = profile.goal || 'tone';
    const isLose = goal === 'lose';
    const isGain = goal === 'gain';

    // Simple balanced menu template, adjusted roughly by goal.
    const breakfast = {
      id: uid('meal'),
      type: 'Завтрак',
      name: isGain ? 'Овсянка с бананом и орехами' : 'Овсянка с ягодами и йогуртом',
      description: isGain
        ? 'Овсяные хлопья на молоке, банан, ложка арахисовой пасты, горсть орехов. Хороший старт для набора энергии.'
        : 'Овсяные хлопья, греческий йогурт, ягоды, немного мёда/орехов. Сытно и без тяжести.',
      calories: isGain ? 620 : (isLose ? 380 : 450),
      protein: isGain ? 28 : 24,
      fat: isGain ? 22 : 14,
      carbs: isGain ? 78 : 52,
      ingredients: ['Овсяные хлопья', 'Молоко или йогурт', 'Банан/ягоды', 'Орехи', 'Мёд (по желанию)']
    };

    const lunch = {
      id: uid('meal'),
      type: 'Обед',
      name: 'Курица/индейка с крупой и овощами',
      description: 'Запечённая куриная грудка или индейка, гречка/рис, салат из свежих овощей с оливковым маслом.',
      calories: isGain ? 750 : (isLose ? 480 : 600),
      protein: isGain ? 48 : 40,
      fat: isGain ? 20 : 14,
      carbs: isGain ? 85 : 55,
      ingredients: ['Куриная грудка/индейка', 'Гречка или рис', 'Огурцы/помидоры/зелень', 'Оливковое масло']
    };

    const snack = {
      id: uid('meal'),
      type: 'Перекус',
      name: isGain ? 'Творог с фруктом и орехами' : 'Творог/йогурт с фруктом',
      description: isGain
        ? 'Творог 5%, банан или яблоко, горсть орехов. Удобный перекус для белка и калорий.'
        : 'Творог 2-5% или греческий йогурт, яблоко/ягоды. Помогает добрать белок.',
      calories: isGain ? 420 : (isLose ? 220 : 300),
      protein: isGain ? 32 : 25,
      fat: isGain ? 16 : 8,
      carbs: isGain ? 35 : 20,
      ingredients: ['Творог или греческий йогурт', 'Фрукт/ягоды', 'Орехи (по желанию)']
    };

    const dinner = {
      id: uid('meal'),
      type: 'Ужин',
      name: 'Рыба/яйца с овощами',
      description: 'Запечённая рыба или омлет из 2-3 яиц, овощи на гарнир, немного авокадо или оливкового масла.',
      calories: isGain ? 620 : (isLose ? 360 : 500),
      protein: isGain ? 40 : 32,
      fat: isGain ? 24 : 16,
      carbs: isGain ? 45 : 20,
      ingredients: ['Рыба (лосось/треска) или яйца', 'Овощи', 'Авокадо/оливковое масло', 'Зелень']
    };

    const extra = {
      id: uid('meal'),
      type: 'Дополнительно',
      name: 'Вода и лёгкий перекус при необходимости',
      description: 'Вода в течение дня. При голоде — кефир, фрукт, горсть орехов или протеиновый коктейль (по ситуации).',
      calories: isGain ? 200 : 100,
      protein: isGain ? 15 : 8,
      fat: isGain ? 6 : 2,
      carbs: isGain ? 15 : 10,
      ingredients: ['Вода', 'Кефир/фрукт (по желанию)']
    };

    const meals = [breakfast, lunch, snack, dinner];
    if (isGain) meals.push(extra);

    // Scale a bit to match targets (rough)
    const total = meals.reduce((acc, m) => {
      acc.calories += m.calories; acc.protein += m.protein; acc.fat += m.fat; acc.carbs += m.carbs; return acc;
    }, { calories: 0, protein: 0, fat: 0, carbs: 0 });

    // Keep template as-is; totals are shown as "plan" and targets separately.
    return {
      id: uid('menu'),
      createdAt: new Date().toISOString(),
      title: 'Меню на день',
      note: 'Примерный план. Количества порций можно подстроить под вашу норму КБЖУ. Если есть ограничения по питанию — попросите ассистента заменить продукты.',
      meals,
      totals: total,
      targets: targets || calculateNutritionTargets(profile)
    };
  }

  function buildShoppingListFromPlan(plan) {
    if (!plan || !Array.isArray(plan.meals)) return [];
    const set = new Set();
    plan.meals.forEach(meal => {
      (meal.ingredients || []).forEach(item => {
        const clean = String(item).trim();
        if (clean) set.add(clean);
      });
    });
    return Array.from(set).map(name => ({ id: uid('shop'), name, checked: false }));
  }

  // --------------------------------------------------
  // STATE
  // --------------------------------------------------
  function createDefaultState() {
    const profile = {
      name: '',
      age: '',
      sex: '',
      height: '',
      weight: '',
      goal: '',
      level: 'middle',
      place: 'both',
      equipment: [],
      healthIssues: '',
      dietRestrictions: '',
      foodPrefs: '',
      sleepHours: '',
      activityLevel: 'moderate',
      onboardingDone: false
    };
    const targets = calculateNutritionTargets(profile);
    const workoutPlan = buildDefaultWorkoutPlan(profile);
    const nutritionPlan = buildDefaultNutritionPlan(targets, profile);

    return {
      version: 1,
      profile,
      settings: {
        provider: 'openai_compatible',
        apiKey: '',
        apiBaseUrl: 'https://api.openai.com/v1',
        model: 'gpt-4o-mini',
        folderId: '',
        reminders: { workout: false, water: false, meal: false }
      },
      workouts: {
        plan: workoutPlan,
        history: [],
        favorites: [],
        activeDayId: workoutPlan.days.find(d => d.dayIndex === weekdayIndex(new Date()))?.id || workoutPlan.days[0].id,
        activeSession: null
      },
      nutrition: {
        targets,
        plan: nutritionPlan,
        shoppingList: buildShoppingListFromPlan(nutritionPlan),
        waterLog: {}, // { 'YYYY-MM-DD': ml }
        mealChecks: {} // { 'YYYY-MM-DD': { mealId: true } }
      },
      progress: {
        weight: [],
        measurements: [],
        wellness: [] // {date, energy, note}
      },
      chat: {
        messages: [],
        onboardingStep: 0
      },
      ui: {
        activeTab: 'today',
        selectedWeekDayIndex: weekdayIndex(new Date())
      }
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return createDefaultState();
      return mergeWithDefaults(parsed, createDefaultState());
    } catch (e) {
      console.warn('Failed to load state, using defaults', e);
      return createDefaultState();
    }
  }

  function mergeWithDefaults(loaded, defaults) {
    // Shallow-merge top-level sections, preserving loaded values.
    const merged = { ...defaults, ...loaded };
    merged.profile = { ...defaults.profile, ...(loaded.profile || {}) };
    merged.settings = { ...defaults.settings, ...(loaded.settings || {}) };
    // Backward compat
    if (!merged.settings.provider) merged.settings.provider = 'openai_compatible';
    if (merged.settings.folderId === undefined) merged.settings.folderId = '';
    merged.settings.reminders = { ...defaults.settings.reminders, ...((loaded.settings || {}).reminders || {}) };
    merged.workouts = { ...defaults.workouts, ...(loaded.workouts || {}) };
    merged.nutrition = { ...defaults.nutrition, ...(loaded.nutrition || {}) };
    merged.progress = { ...defaults.progress, ...(loaded.progress || {}) };
    merged.chat = { ...defaults.chat, ...(loaded.chat || {}) };
    merged.ui = { ...defaults.ui, ...(loaded.ui || {}) };

    // Ensure arrays exist
    if (!Array.isArray(merged.workouts.history)) merged.workouts.history = [];
    if (!Array.isArray(merged.workouts.favorites)) merged.workouts.favorites = [];
    if (!Array.isArray(merged.progress.weight)) merged.progress.weight = [];
    if (!Array.isArray(merged.progress.measurements)) merged.progress.measurements = [];
    if (!Array.isArray(merged.progress.wellness)) merged.progress.wellness = [];
    if (!Array.isArray(merged.chat.messages)) merged.chat.messages = [];
    if (!Array.isArray(merged.nutrition.shoppingList)) merged.nutrition.shoppingList = [];
    if (!merged.nutrition.waterLog || typeof merged.nutrition.waterLog !== 'object') merged.nutrition.waterLog = {};
    if (!merged.nutrition.mealChecks || typeof merged.nutrition.mealChecks !== 'object') merged.nutrition.mealChecks = {};

    // Ensure plan exists
    if (!merged.workouts.plan || !Array.isArray(merged.workouts.plan.days)) {
      merged.workouts.plan = defaults.workouts.plan;
    }
    if (!merged.nutrition.plan || !Array.isArray(merged.nutrition.plan.meals)) {
      merged.nutrition.plan = defaults.nutrition.plan;
    }
    if (!merged.nutrition.targets) {
      merged.nutrition.targets = defaults.nutrition.targets;
    }

    // Ensure active day is valid
    const dayIds = new Set((merged.workouts.plan.days || []).map(d => d.id));
    if (!merged.workouts.activeDayId || !dayIds.has(merged.workouts.activeDayId)) {
      const todayDay = merged.workouts.plan.days.find(d => d.dayIndex === weekdayIndex(new Date()));
      merged.workouts.activeDayId = (todayDay || merged.workouts.plan.days[0] || {}).id || null;
    }

    return merged;
  }

  let saveTimer = null;
  function saveState(immediate = false) {
    const doSave = () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.warn('Failed to save state', e);
      }
    };
    if (immediate) {
      clearTimeout(saveTimer);
      doSave();
      return;
    }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(doSave, 150);
  }

  function resetState() {
    state = createDefaultState();
    saveState(true);
    render();
    showToast('Данные сброшены. Можно начать заново.', 'success');
  }

  // --------------------------------------------------
  // UI HELPERS
  // --------------------------------------------------
  function showToast(message, type = '') {
    const wrap = document.getElementById('toastWrap');
    const el = document.createElement('div');
    el.className = `toast ${type}`.trim();
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => { el.remove(); }, 3000);
  }

  let modalState = { open: false, onClose: null };
  function openModal({ kicker = '', title = '', body = '', footer = '', onClose = null }) {
    document.getElementById('modalKicker').textContent = kicker;
    document.getElementById('modalTitle').textContent = title;
    const bodyEl = document.getElementById('modalBody');
    const footerEl = document.getElementById('modalFooter');
    bodyEl.innerHTML = body;
    footerEl.innerHTML = footer;
    injectIcons(bodyEl);
    injectIcons(footerEl);
    document.getElementById('modalOverlay').classList.add('open');
    document.getElementById('modalOverlay').setAttribute('aria-hidden', 'false');
    modalState = { open: true, onClose };
    // Prevent body scroll behind modal on mobile
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.getElementById('modalOverlay').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    const cb = modalState.onClose;
    modalState = { open: false, onClose: null };
    if (typeof cb === 'function') cb();
  }

  function setActiveTab(tab, options = {}) {
    const allowed = ['today', 'workouts', 'chat', 'nutrition', 'progress'];
    const next = allowed.includes(tab) ? tab : 'today';
    state.ui.activeTab = next;
    saveState();

    document.querySelectorAll('.tab-page').forEach(page => {
      page.classList.toggle('active', page.id === `tab-${next}`);
    });
    document.querySelectorAll('.bottom-nav-btn[data-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === next);
    });
    document.querySelectorAll('.side-nav-btn[data-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === next);
    });

    const titles = {
      today: 'Сегодня',
      workouts: 'Тренировки',
      chat: 'Ассистент',
      nutrition: 'Питание',
      progress: 'Прогресс'
    };
    document.getElementById('topbarTitle').textContent = titles[next] || 'MyCoach';
    document.getElementById('topbarEyebrow').textContent = next === 'today' ? 'ПЕРСОНАЛЬНЫЙ ТРЕНЕР' : 'MYCOACH';

    if (options.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: options.smooth ? 'smooth' : 'auto' });
    }

    if (next === 'chat') {
      // Focus input lightly on desktop
      setTimeout(() => {
        const input = document.getElementById('chatInput');
        if (input && window.innerWidth > 900) input.focus();
        scrollChatToBottom(false);
      }, 50);
    }
  }

  function getTodayPlanDay() {
    const plan = state.workouts.plan;
    if (!plan || !Array.isArray(plan.days)) return null;
    const idx = weekdayIndex(new Date());
    return plan.days.find(d => d.dayIndex === idx) || null;
  }

  function getSelectedPlanDay() {
    const plan = state.workouts.plan;
    if (!plan || !Array.isArray(plan.days) || plan.days.length === 0) return null;
    const byId = plan.days.find(d => d.id === state.workouts.activeDayId);
    if (byId) return byId;
    const byIndex = plan.days.find(d => d.dayIndex === state.ui.selectedWeekDayIndex);
    return byIndex || plan.days[0];
  }

  function getActiveSessionDay() {
    const session = state.workouts.activeSession;
    if (!session) return getSelectedPlanDay();
    const plan = state.workouts.plan;
    const day = plan?.days?.find(d => d.id === session.dayId);
    return day || getSelectedPlanDay();
  }

  function isWorkoutDoneOnDate(isoDate) {
    return state.workouts.history.some(h => h.date === isoDate);
  }

  function getDayCompletionPercent(day) {
    if (!day || !Array.isArray(day.exercises) || day.exercises.length === 0) return 0;
    let total = 0;
    let done = 0;
    day.exercises.forEach(ex => {
      const sets = Array.isArray(ex.doneSets) ? ex.doneSets.length : (ex.sets || 0);
      total += sets;
      done += (ex.doneSets || []).filter(Boolean).length;
    });
    if (total === 0) return 0;
    return Math.round((done / total) * 100);
  }

  function getTodayCompletionPercent() {
    // Aggregate: workout progress (50%) + water (25%) + meals checked (25%)
    const day = getTodayPlanDay();
    let workoutPct = 0;
    if (day) {
      if (isWorkoutDoneOnDate(todayISO())) workoutPct = 100;
      else workoutPct = getDayCompletionPercent(day);
    }

    const waterTarget = state.nutrition.targets?.waterMl || 2500;
    const water = state.nutrition.waterLog[todayISO()] || 0;
    const waterPct = clamp(Math.round((water / waterTarget) * 100), 0, 100);

    const meals = state.nutrition.plan?.meals || [];
    const checks = state.nutrition.mealChecks[todayISO()] || {};
    const mealPct = meals.length ? Math.round((meals.filter(m => checks[m.id]).length / meals.length) * 100) : 0;

    return Math.round(workoutPct * 0.5 + waterPct * 0.25 + mealPct * 0.25);
  }

  function getStreak() {
    // Count consecutive days ending today that have a workout completed or are marked as rest completed.
    const dates = new Set(state.workouts.history.map(h => h.date));
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const off = d.getTimezoneOffset();
      const local = new Date(d.getTime() - off * 60000);
      const iso = local.toISOString().slice(0, 10);
      if (dates.has(iso)) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else if (i === 0) {
        // today not done yet: allow streak to count from yesterday
        d.setDate(d.getDate() - 1);
        continue;
      } else {
        break;
      }
    }
    return streak;
  }

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------
  function render() {
    renderTopbarProfile();
    renderToday();
    renderWorkouts();
    renderNutrition();
    renderProgress();
    renderChat();
    injectIcons(document);
  }

  function renderTopbarProfile() {
    const name = state.profile.name?.trim();
    const initial = getInitial(name);
    document.getElementById('topAvatar').textContent = initial;
    document.getElementById('sidebarAvatar').textContent = initial;
    document.getElementById('sidebarProfileName').textContent = name || 'Профиль';
    const goalLabels = { lose: 'Похудение', gain: 'Набор массы', tone: 'Тонус', health: 'Здоровье' };
    const goal = goalLabels[state.profile.goal] || 'Настроить цель';
    document.getElementById('sidebarProfileSub').textContent = goal;
  }

  function renderToday() {
    const profile = state.profile;
    const day = getTodayPlanDay();
    const today = todayISO();
    const completion = getTodayCompletionPercent();

    // Hero
    const name = profile.name?.trim();
    const heroKicker = document.getElementById('heroKicker');
    const heroTitle = document.getElementById('heroTitle');
    const heroText = document.getElementById('heroText');
    const heroPrimaryBtn = document.getElementById('heroPrimaryBtn');
    const heroSecondaryBtn = document.getElementById('heroSecondaryBtn');

    if (!profile.onboardingDone) {
      heroKicker.textContent = 'НАЧНЁМ С ВАШЕГО ПЛАНА';
      heroTitle.textContent = name ? `${name}, настроим MyCoach под вас` : 'Соберём план под вас';
      heroText.textContent = 'Ответьте на несколько вопросов ассистенту — он уточнит цель, здоровье, питание и составит персональный план тренировок.';
      heroPrimaryBtn.innerHTML = `<span class="btn-icon">${icon('spark')}</span><span>Настроить план</span>`;
      heroSecondaryBtn.style.display = 'inline-flex';
      heroSecondaryBtn.innerHTML = `<span>Посмотреть тренировку</span>`;
    } else {
      const goalMap = { lose: 'похудение', gain: 'набор массы', tone: 'тонус', health: 'здоровье' };
      const goalText = goalMap[profile.goal] || 'ваша цель';
      const dayName = DAY_NAMES_FULL[weekdayIndex(new Date())];
      heroKicker.textContent = `${dayName.toUpperCase()} · ${goalText.toUpperCase()}`;
      heroTitle.textContent = name ? `${name}, ваш план на сегодня готов` : 'Ваш план на сегодня готов';
      if (day?.isRest) {
        heroText.textContent = 'Сегодня день восстановления. Лёгкая активность, растяжка и хороший сон помогут прогрессу не меньше тренировки.';
        heroPrimaryBtn.innerHTML = `<span class="btn-icon">${icon('spark')}</span><span>Спросить ассистента</span>`;
      } else if (day) {
        heroText.textContent = `Сегодня: ${day.title}. ${day.durationMin ? `Примерно ${day.durationMin} минут.` : ''} Отмечайте подходы, следите за водой и питанием — всё в одном месте.`;
        heroPrimaryBtn.innerHTML = `<span class="btn-icon">${icon('dumbbell')}</span><span>Начать тренировку</span>`;
      } else {
        heroText.textContent = 'Плана на сегодня нет. Попросите ассистента составить тренировку под ваше самочувствие и время.';
        heroPrimaryBtn.innerHTML = `<span class="btn-icon">${icon('spark')}</span><span>Составить тренировку</span>`;
      }
      heroSecondaryBtn.style.display = 'inline-flex';
      heroSecondaryBtn.innerHTML = `<span>Открыть чат</span>`;
    }

    // Ring
    document.getElementById('heroRingValue').textContent = `${completion}%`;
    const circumference = 2 * Math.PI * 68; // 427.3
    const offset = circumference * (1 - completion / 100);
    document.getElementById('heroRingProgress').setAttribute('stroke-dasharray', `${circumference.toFixed(1)}`);
    document.getElementById('heroRingProgress').setAttribute('stroke-dashoffset', `${offset.toFixed(1)}`);

    // Stats
    const targets = state.nutrition.targets || calculateNutritionTargets(profile);
    const mealChecks = state.nutrition.mealChecks[today] || {};
    const meals = state.nutrition.plan?.meals || [];
    const eatenCalories = meals.reduce((sum, m) => sum + (mealChecks[m.id] ? (m.calories || 0) : 0), 0);
    const calPct = targets.calories ? clamp(Math.round((eatenCalories / targets.calories) * 100), 0, 100) : 0;
    document.getElementById('statCalories').textContent = targets.calories ? `${eatenCalories} / ${targets.calories}` : '—';
    document.getElementById('statCaloriesSub').textContent = targets.calories ? 'ккал по плану' : 'цель не задана';
    document.getElementById('statCaloriesBar').style.width = `${calPct}%`;

    const water = state.nutrition.waterLog[today] || 0;
    const waterTarget = targets.waterMl || 2500;
    const waterPct = clamp(Math.round((water / waterTarget) * 100), 0, 100);
    document.getElementById('statWater').textContent = `${(water / 1000).toFixed(1)} / ${(waterTarget / 1000).toFixed(1)} л`;
    document.getElementById('statWaterSub').textContent = waterPct >= 100 ? 'норма выполнена' : 'добавьте стакан';
    document.getElementById('statWaterBar').style.width = `${waterPct}%`;

    if (day) {
      if (day.isRest) {
        document.getElementById('statWorkout').textContent = 'Отдых';
        document.getElementById('statWorkoutSub').textContent = 'восстановление';
        document.getElementById('statWorkoutBar').style.width = isWorkoutDoneOnDate(today) ? '100%' : '0%';
      } else {
        const pct = isWorkoutDoneOnDate(today) ? 100 : getDayCompletionPercent(day);
        document.getElementById('statWorkout').textContent = isWorkoutDoneOnDate(today) ? 'Готово' : `${pct}%`;
        document.getElementById('statWorkoutSub').textContent = day.title;
        document.getElementById('statWorkoutBar').style.width = `${pct}%`;
      }
    } else {
      document.getElementById('statWorkout').textContent = '—';
      document.getElementById('statWorkoutSub').textContent = 'нет плана';
      document.getElementById('statWorkoutBar').style.width = '0%';
    }

    const streak = getStreak();
    document.getElementById('statStreak').textContent = `${streak} ${pluralizeDays(streak)}`;
    document.getElementById('statStreakSub').textContent = streak > 0 ? 'держите ритм' : 'начните сегодня';
    document.getElementById('statStreakBar').style.width = `${clamp(streak * 10, 0, 100)}%`;

    // Today workout card
    const workoutCard = document.getElementById('todayWorkoutCard');
    if (!day) {
      workoutCard.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${icon('dumbbell')}</div>
          <div class="empty-state-title">Плана на сегодня нет</div>
          <div class="empty-state-text">Попросите ассистента составить тренировку под ваше время и самочувствие.</div>
        </div>
      `;
    } else {
      const previewExercises = day.exercises.slice(0, 4);
      const done = isWorkoutDoneOnDate(today);
      const pct = done ? 100 : getDayCompletionPercent(day);
      workoutCard.innerHTML = `
        <div class="workout-summary">
          <div class="workout-summary-top">
            <div>
              <div class="workout-summary-name">${escapeHtml(day.title)}</div>
              <div class="workout-summary-meta">${escapeHtml(day.focus || '')}${day.durationMin ? ` · ${day.durationMin} мин` : ''} · ${day.place === 'gym' ? 'Зал' : 'Дом'}</div>
            </div>
            <span class="workout-badge ${done ? 'lime' : ''}">${done ? 'Выполнено' : (day.isRest ? 'Восстановление' : `${pct}%`)}</span>
          </div>
          <div class="workout-exercise-preview">
            ${previewExercises.map(ex => `
              <div class="preview-exercise">
                <span class="preview-exercise-name">${escapeHtml(ex.name)}</span>
                <span class="preview-exercise-meta">${escapeHtml(String(ex.sets))} × ${escapeHtml(String(ex.reps))}</span>
              </div>
            `).join('')}
            ${day.exercises.length > 4 ? `<div class="preview-exercise"><span class="preview-exercise-name muted">+ ещё ${day.exercises.length - 4}</span><span></span></div>` : ''}
          </div>
        </div>
      `;
    }

    // Wellness
    document.getElementById('todayDatePill').textContent = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
    renderWaterUI();

    // Energy selection
    const todayWellness = state.progress.wellness.find(w => w.date === today);
    document.querySelectorAll('.mood-btn[data-energy]').forEach(btn => {
      const val = Number(btn.dataset.energy);
      btn.classList.toggle('active', todayWellness?.energy === val);
    });
    document.getElementById('wellnessNote').value = todayWellness?.note || '';

    // Today nutrition
    renderTodayNutritionCard();
  }

  function renderWaterUI() {
    const today = todayISO();
    const water = state.nutrition.waterLog[today] || 0;
    const target = state.nutrition.targets?.waterMl || 2500;
    document.getElementById('waterQuickValue').textContent = water;
    document.getElementById('waterQuickTarget').textContent = target;

    const cupsWrap = document.getElementById('waterCups');
    const cupSize = 250;
    const cupCount = Math.max(8, Math.ceil(target / cupSize));
    const filledCups = Math.floor(water / cupSize);
    let html = '';
    for (let i = 0; i < cupCount; i++) {
      html += `<button class="water-cup ${i < filledCups ? 'filled' : ''}" data-cup-index="${i}" aria-label="Стакан ${i + 1}"></button>`;
    }
    cupsWrap.innerHTML = html;

    // Also update top stat
    const waterPct = clamp(Math.round((water / target) * 100), 0, 100);
    document.getElementById('statWater').textContent = `${(water / 1000).toFixed(1)} / ${(target / 1000).toFixed(1)} л`;
    document.getElementById('statWaterSub').textContent = waterPct >= 100 ? 'норма выполнена' : 'добавьте стакан';
    document.getElementById('statWaterBar').style.width = `${waterPct}%`;
  }

  function renderTodayNutritionCard() {
    const plan = state.nutrition.plan;
    const targets = state.nutrition.targets || calculateNutritionTargets(state.profile);
    const container = document.getElementById('todayNutritionCard');
    if (!plan || !Array.isArray(plan.meals)) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${icon('nutrition')}</div>
          <div class="empty-state-title">План питания не задан</div>
          <div class="empty-state-text">Нажмите «Собрать меню» в разделе Питание или попросите ассистента.</div>
        </div>
      `;
      return;
    }
    const today = todayISO();
    const checks = state.nutrition.mealChecks[today] || {};
    const totals = plan.meals.reduce((acc, m) => {
      if (checks[m.id]) { acc.calories += m.calories || 0; acc.protein += m.protein || 0; acc.fat += m.fat || 0; acc.carbs += m.carbs || 0; }
      return acc;
    }, { calories: 0, protein: 0, fat: 0, carbs: 0 });

    container.innerHTML = `
      <div class="macro-row">
        <div class="macro-mini">
          <div class="macro-mini-label">Ккал</div>
          <div class="macro-mini-value lime">${totals.calories}/${targets.calories}</div>
        </div>
        <div class="macro-mini">
          <div class="macro-mini-label">Белки</div>
          <div class="macro-mini-value blue">${totals.protein}/${targets.protein} г</div>
        </div>
        <div class="macro-mini">
          <div class="macro-mini-label">Жиры</div>
          <div class="macro-mini-value orange">${totals.fat}/${targets.fat} г</div>
        </div>
        <div class="macro-mini">
          <div class="macro-mini-label">Углев.</div>
          <div class="macro-mini-value purple">${totals.carbs}/${targets.carbs} г</div>
        </div>
      </div>
      <div class="meal-preview-list">
        ${plan.meals.slice(0, 3).map(m => `
          <div class="meal-preview-item">
            <div>
              <div class="meal-preview-name">${escapeHtml(m.type)}</div>
              <div class="meal-preview-desc">${escapeHtml(m.name)}</div>
            </div>
            <div class="meal-preview-kcal">${m.calories} ккал</div>
          </div>
        `).join('')}
        ${plan.meals.length > 3 ? `<div class="meal-preview-item"><div><div class="meal-preview-name muted">+ ещё ${plan.meals.length - 3}</div></div><div></div></div>` : ''}
      </div>
    `;
  }

  // --------------------------------------------------
  // WORKOUTS RENDER
  // --------------------------------------------------
  function renderWorkouts() {
    renderWeekStrip();
    renderSelectedWorkoutDay();
    renderSessionPanel();
    renderPlaceToggle();
  }

  function renderPlaceToggle() {
    const place = state.profile.place || 'both';
    document.querySelectorAll('#placeToggle .segmented-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.place === place);
    });
  }

  function renderWeekStrip() {
    const wrap = document.getElementById('weekStrip');
    const week = getWeekDates(new Date());
    const today = todayISO();
    const plan = state.workouts.plan;
    const selectedDay = getSelectedPlanDay();

    wrap.innerHTML = week.map(day => {
      const planDay = plan?.days?.find(d => d.dayIndex === day.index);
      const isSelected = selectedDay && planDay && selectedDay.id === planDay.id;
      const isToday = day.iso === today;
      const hasWorkout = planDay && !planDay.isRest;
      const isRest = planDay && planDay.isRest;
      const done = isWorkoutDoneOnDate(day.iso);
      const classes = [
        'day-card',
        isSelected ? 'active' : '',
        isToday ? 'today' : '',
        hasWorkout ? 'has-workout' : '',
        isRest ? 'rest' : '',
        done ? 'done' : ''
      ].filter(Boolean).join(' ');
      return `
        <button class="${classes}" data-day-index="${day.index}" data-day-id="${planDay ? planDay.id : ''}">
          <div class="day-name">${day.name}</div>
          <div class="day-num">${day.dayNum}</div>
          <div class="day-dot"></div>
        </button>
      `;
    }).join('');
  }

  function renderSelectedWorkoutDay() {
    const day = getSelectedPlanDay();
    const titleEl = document.getElementById('selectedDayTitle');
    const kickerEl = document.getElementById('selectedDayKicker');
    const metaRow = document.getElementById('workoutMetaRow');
    const list = document.getElementById('exerciseList');

    if (!day) {
      kickerEl.textContent = 'ДЕНЬ';
      titleEl.textContent = 'План не найден';
      metaRow.innerHTML = '';
      list.innerHTML = `<div class="empty-state"><div class="empty-state-icon">${icon('dumbbell')}</div><div class="empty-state-title">Нет плана</div><div class="empty-state-text">Нажмите «Собрать план», чтобы создать программу.</div></div>`;
      return;
    }

    const week = getWeekDates(new Date());
    const dayInfo = week.find(d => d.index === day.dayIndex);
    kickerEl.textContent = (dayInfo?.fullName || 'День').toUpperCase();
    titleEl.textContent = day.title;

    const done = isWorkoutDoneOnDate(dayInfo?.iso);
    const completion = getDayCompletionPercent(day);
    const startBtn = document.getElementById('startWorkoutBtn');
    if (startBtn) startBtn.textContent = day.isRest ? 'Отметить день' : 'Начать';
    metaRow.innerHTML = `
      <span class="meta-chip"><span class="nav-icon">${icon('clock')}</span>${day.durationMin || 0} мин</span>
      <span class="meta-chip"><span class="nav-icon">${icon(day.place === 'gym' ? 'location' : 'home')}</span>${day.place === 'gym' ? 'Зал' : 'Дом'}</span>
      <span class="meta-chip"><span class="nav-icon">${icon('dumbbell')}</span>${day.exercises.length} упражнений</span>
      <span class="meta-chip"><span class="nav-icon">${icon('check')}</span>${done ? 'Выполнено' : `${completion}% готово`}</span>
    `;

    if (!day.exercises.length) {
      list.innerHTML = `<div class="empty-state"><div class="empty-state-icon">${icon('dumbbell')}</div><div class="empty-state-title">В этот день нет упражнений</div><div class="empty-state-text">Попросите ассистента добавить тренировку.</div></div>`;
      return;
    }

    list.innerHTML = day.exercises.map((ex, index) => renderExerciseCard(day, ex, index)).join('');
  }

  function renderExerciseCard(day, ex, index) {
    const base = getExerciseById(ex.exerciseId) || {};
    const isDone = Array.isArray(ex.doneSets) && ex.doneSets.length > 0 && ex.doneSets.every(Boolean);
    const expanded = !!ex._expanded;
    const setsCount = ex.sets || (ex.doneSets ? ex.doneSets.length : 3);
    const doneCount = (ex.doneSets || []).filter(Boolean).length;
    const inFavorites = state.workouts.favorites.includes(ex.exerciseId);

    const setsRows = Array.from({ length: setsCount }, (_, i) => {
      const checked = !!(ex.doneSets && ex.doneSets[i]);
      const setData = (ex.setData && ex.setData[i]) || { reps: '', weight: '' };
      return `
        <div class="set-row">
          <div class="set-label">Подход ${i + 1}</div>
          <input class="set-input" type="text" inputmode="decimal" placeholder="Повторы: ${escapeHtml(String(ex.reps || ''))}" value="${escapeHtml(setData.reps || '')}" data-action="set-reps" data-day-id="${day.id}" data-ex-id="${ex.id}" data-set-index="${i}">
          <input class="set-input" type="text" inputmode="decimal" placeholder="Вес, кг" value="${escapeHtml(setData.weight || ex.weight || '')}" data-action="set-weight" data-day-id="${day.id}" data-ex-id="${ex.id}" data-set-index="${i}">
          <button class="set-check ${checked ? 'checked' : ''}" data-action="toggle-set" data-day-id="${day.id}" data-ex-id="${ex.id}" data-set-index="${i}" aria-label="Подход ${i + 1} выполнен">
            ${icon('check')}
          </button>
        </div>
      `;
    }).join('');

    return `
      <div class="exercise-card ${isDone ? 'completed' : ''} ${expanded ? 'expanded' : ''}" data-ex-card="${ex.id}">
        <div class="exercise-card-top">
          <div class="exercise-index">${index + 1}</div>
          <div class="exercise-main">
            <div class="exercise-name-row">
              <div>
                <div class="exercise-name">${escapeHtml(ex.name)}</div>
                <div class="exercise-muscle">${escapeHtml(ex.muscle || base.muscle || '')}</div>
              </div>
              <div class="exercise-actions">
                <button class="icon-btn-small ${inFavorites ? 'active' : ''}" data-action="toggle-favorite-ex" data-exercise-id="${escapeHtml(ex.exerciseId || '')}" aria-label="В избранное" title="В избранное">
                  ${icon('star')}
                </button>
                <button class="icon-btn-small" data-action="toggle-exercise" data-day-id="${day.id}" data-ex-id="${ex.id}" aria-label="Подробнее" title="Подробнее">
                  ${icon(expanded ? 'chevronDown' : 'chevronRight')}
                </button>
              </div>
            </div>
            <div class="exercise-tags">
              <span class="tag lime">${escapeHtml(String(ex.sets))} × ${escapeHtml(String(ex.reps))}</span>
              <span class="tag">отдых ${escapeHtml(String(ex.restSec || 60))}с</span>
              ${doneCount > 0 ? `<span class="tag">${doneCount}/${setsCount} подходов</span>` : ''}
            </div>
          </div>
        </div>
        <div class="exercise-details">
          <div class="exercise-detail-grid">
            <div class="detail-block">
              <div class="detail-block-title">Техника</div>
              <div class="detail-block-text">${escapeHtml(base.instructions || 'Следите за контролем движения и дыханием. Работайте в комфортной амплитуде.')}</div>
            </div>
            <div class="detail-block">
              <div class="detail-block-title">Ошибки</div>
              <div class="detail-block-text">${escapeHtml(base.mistakes || 'Избегайте рывков и боли. Не жертвуйте техникой ради веса.')}</div>
            </div>
            <div class="detail-block">
              <div class="detail-block-title">Замена</div>
              <div class="detail-block-text">${escapeHtml(base.substitutions || 'Можно заменить на похожее движение с той же группой мышц.')}</div>
            </div>
            <div class="detail-block">
              <div class="detail-block-title">Здоровье / заметки</div>
              <div class="detail-block-text">${escapeHtml(base.healthNotes || 'При боли уменьшите амплитуду или замените упражнение.')}</div>
            </div>
          </div>
          <div class="detail-block" style="margin-bottom: 12px;">
            <div class="detail-block-title">Подходы</div>
          </div>
          <div class="exercise-sets">
            ${setsRows}
          </div>
          <div class="exercise-card-footer">
            <span class="exercise-footer-note">${day.place === 'gym' ? 'Режим: зал' : 'Режим: дом'} · можно поменять вес/повторы</span>
            <button class="btn-ghost" data-action="swap-exercise" data-day-id="${day.id}" data-ex-id="${ex.id}">Заменить упражнение</button>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------
  // SESSION / TIMER
  // --------------------------------------------------
  let timerInterval = null;
  let timerRemainingSec = 60;
  let timerRunning = false;

  function formatTimer(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function renderSessionPanel() {
    const day = getActiveSessionDay();
    const totalSets = day ? day.exercises.reduce((sum, ex) => sum + (ex.doneSets?.length || ex.sets || 0), 0) : 0;
    const doneSets = day ? day.exercises.reduce((sum, ex) => sum + (ex.doneSets || []).filter(Boolean).length, 0) : 0;
    const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;

    document.getElementById('sessionProgressValue').textContent = `${doneSets} / ${totalSets}`;
    document.getElementById('sessionProgressBar').style.width = `${pct}%`;

    const noteEl = document.getElementById('sessionNote');
    if (day && noteEl && document.activeElement !== noteEl) {
      noteEl.value = day.sessionNote || '';
    }

    // Timer UI
    const timerEl = document.getElementById('restTimerValue');
    timerEl.textContent = formatTimer(timerRemainingSec);
    timerEl.classList.toggle('running', timerRunning);
    const startPauseBtn = document.getElementById('timerStartPauseBtn');
    startPauseBtn.textContent = timerRunning ? 'Пауза' : 'Старт';
  }

  function startTimer() {
    if (timerRunning) return;
    if (timerRemainingSec <= 0) timerRemainingSec = 60;
    timerRunning = true;
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      timerRemainingSec -= 1;
      if (timerRemainingSec <= 0) {
        timerRemainingSec = 0;
        stopTimer(false);
        showToast('Отдых окончен! Следующий подход.', 'success');
        // Simple vibration if supported
        if (navigator.vibrate) try { navigator.vibrate([120, 60, 120]); } catch (e) {}
      }
      renderSessionPanel();
    }, 1000);
    renderSessionPanel();
  }

  function stopTimer(resetText = false) {
    timerRunning = false;
    clearInterval(timerInterval);
    timerInterval = null;
    if (resetText) {
      // keep remaining
    }
    renderSessionPanel();
  }

  function resetTimer(sec = 60) {
    stopTimer();
    timerRemainingSec = sec;
    renderSessionPanel();
  }

  // --------------------------------------------------
  // NUTRITION RENDER
  // --------------------------------------------------
  function renderNutrition() {
    renderNutritionTargets();
    renderMeals();
    renderShoppingList();
  }

  function renderNutritionTargets() {
    const targets = state.nutrition.targets || calculateNutritionTargets(state.profile);
    const today = todayISO();
    const checks = state.nutrition.mealChecks[today] || {};
    const meals = state.nutrition.plan?.meals || [];
    const totals = meals.reduce((acc, m) => {
      if (checks[m.id]) {
        acc.calories += m.calories || 0;
        acc.protein += m.protein || 0;
        acc.fat += m.fat || 0;
        acc.carbs += m.carbs || 0;
      }
      return acc;
    }, { calories: 0, protein: 0, fat: 0, carbs: 0 });

    const setStat = (valueId, subId, barId, current, target, unit = '') => {
      document.getElementById(valueId).textContent = `${current} / ${target}${unit}`;
      const pct = target ? clamp(Math.round((current / target) * 100), 0, 100) : 0;
      document.getElementById(subId).textContent = `${pct}% от цели`;
      document.getElementById(barId).style.width = `${pct}%`;
    };

    setStat('nutCalories', 'nutCaloriesSub', 'nutCaloriesBar', totals.calories, targets.calories, '');
    setStat('nutProtein', 'nutProteinSub', 'nutProteinBar', totals.protein, targets.protein, ' г');
    setStat('nutFat', 'nutFatSub', 'nutFatBar', totals.fat, targets.fat, ' г');
    setStat('nutCarbs', 'nutCarbsSub', 'nutCarbsBar', totals.carbs, targets.carbs, ' г');
  }

  function renderMeals() {
    const container = document.getElementById('mealList');
    const plan = state.nutrition.plan;
    if (!plan || !Array.isArray(plan.meals) || plan.meals.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">${icon('nutrition')}</div><div class="empty-state-title">Меню не собрано</div><div class="empty-state-text">Нажмите «Собрать меню» или попросите ассистента составить рацион.</div></div>`;
      return;
    }

    const today = todayISO();
    const checks = state.nutrition.mealChecks[today] || {};

    container.innerHTML = plan.meals.map(meal => {
      const checked = !!checks[meal.id];
      return `
        <div class="meal-card" style="${checked ? 'border-color: rgba(198,255,77,0.18); background: rgba(198,255,77,0.03);' : ''}">
          <div class="meal-card-top">
            <div style="min-width:0;">
              <div class="meal-type">${escapeHtml(meal.type || 'Приём пищи')}</div>
              <div class="meal-name">${escapeHtml(meal.name || '')}</div>
              <div class="meal-desc">${escapeHtml(meal.description || '')}</div>
            </div>
            <div class="meal-kcal">${meal.calories || 0} ккал</div>
          </div>
          <div class="meal-macros">
            <span class="meal-macro"><b>Б</b> ${meal.protein || 0} г</span>
            <span class="meal-macro"><b>Ж</b> ${meal.fat || 0} г</span>
            <span class="meal-macro"><b>У</b> ${meal.carbs || 0} г</span>
          </div>
          <div class="meal-actions">
            <button class="btn-small ${checked ? 'secondary' : ''}" data-action="toggle-meal" data-meal-id="${meal.id}">${checked ? 'Съедено ✓' : 'Отметить съеденным'}</button>
            <button class="btn-ghost" data-action="swap-meal" data-meal-id="${meal.id}" data-meal-type="${escapeHtml(meal.type || '')}">Заменить</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderShoppingList() {
    const container = document.getElementById('shoppingList');
    const items = state.nutrition.shoppingList || [];
    if (items.length === 0) {
      container.innerHTML = `<div class="empty-state" style="padding-top:16px;"><div class="empty-state-icon">${icon('nutrition')}</div><div class="empty-state-title">Список пуст</div><div class="empty-state-text">Добавьте продукты вручную или соберите меню.</div></div>`;
      return;
    }
    container.innerHTML = items.map(item => `
      <div class="shopping-item ${item.checked ? 'checked' : ''}">
        <button class="shopping-check ${item.checked ? 'checked' : ''}" data-action="toggle-shopping" data-item-id="${item.id}" aria-label="Отметить">
          ${icon('check')}
        </button>
        <div class="shopping-text">${escapeHtml(item.name)}</div>
        <button class="shopping-remove" data-action="remove-shopping" data-item-id="${item.id}" aria-label="Удалить">
          ${icon('trash')}
        </button>
      </div>
    `).join('');
  }

  // --------------------------------------------------
  // PROGRESS RENDER
  // --------------------------------------------------
  function renderProgress() {
    renderProgressStats();
    renderWeightChart();
    renderWeightHistory();
    renderMeasurements();
    renderWorkoutHistory();
    renderWellnessHistory();
  }

  function renderProgressStats() {
    const weights = state.progress.weight || [];
    const lastWeight = weights.length ? weights[weights.length - 1] : null;
    const profileWeight = parseNumber(state.profile.weight);

    if (lastWeight) {
      document.getElementById('progWeight').textContent = `${lastWeight.value} кг`;
      const prev = weights.length > 1 ? weights[weights.length - 2] : null;
      if (prev) {
        const diff = round1(lastWeight.value - prev.value);
        const sign = diff > 0 ? '+' : '';
        document.getElementById('progWeightSub').textContent = `${sign}${diff} кг к прошлой записи`;
      } else {
        document.getElementById('progWeightSub').textContent = formatDateShort(lastWeight.date);
      }
    } else if (profileWeight) {
      document.getElementById('progWeight').textContent = `${profileWeight} кг`;
      document.getElementById('progWeightSub').textContent = 'из профиля';
    } else {
      document.getElementById('progWeight').textContent = '—';
      document.getElementById('progWeightSub').textContent = 'нет данных';
    }

    const history = state.workouts.history || [];
    document.getElementById('progWorkouts').textContent = String(history.length);
    document.getElementById('progWorkoutsSub').textContent = history.length ? 'за всё время' : 'пока нет записей';

    const streak = getStreak();
    document.getElementById('progStreak').textContent = `${streak} ${pluralizeDays(streak)}`;
    document.getElementById('progStreakSub').textContent = streak > 0 ? 'продолжайте серию' : 'начните сегодня';

    const last = history.length ? history[history.length - 1] : null;
    if (last) {
      document.getElementById('progLastWorkout').textContent = formatDateShort(last.date);
      document.getElementById('progLastWorkoutSub').textContent = last.title || 'Тренировка';
    } else {
      document.getElementById('progLastWorkout').textContent = '—';
      document.getElementById('progLastWorkoutSub').textContent = 'пока нет записей';
    }
  }

  function renderWeightChart() {
    const svg = document.getElementById('weightChart');
    const weights = (state.progress.weight || []).slice(-12);
    const W = 600, H = 260, pad = { top: 20, right: 20, bottom: 34, left: 42 };
    const innerW = W - pad.left - pad.right;
    const innerH = H - pad.top - pad.bottom;

    if (weights.length === 0) {
      svg.innerHTML = `
        <rect x="0" y="0" width="${W}" height="${H}" fill="transparent"></rect>
        <text x="${W/2}" y="${H/2 - 6}" text-anchor="middle" fill="#8A93A3" font-size="14" font-family="-apple-system, sans-serif">Нет данных о весе</text>
        <text x="${W/2}" y="${H/2 + 18}" text-anchor="middle" fill="#6F7887" font-size="12" font-family="-apple-system, sans-serif">Добавьте запись, чтобы увидеть график</text>
      `;
      return;
    }

    const values = weights.map(w => Number(w.value));
    let min = Math.min(...values);
    let max = Math.max(...values);
    if (min === max) { min -= 1; max += 1; }
    const range = max - min;
    min = min - range * 0.15;
    max = max + range * 0.15;
    const yRange = max - min || 1;

    const points = weights.map((w, i) => {
      const x = pad.left + (weights.length === 1 ? innerW / 2 : (i / (weights.length - 1)) * innerW);
      const y = pad.top + innerH - ((Number(w.value) - min) / yRange) * innerH;
      return { x, y, ...w };
    });

    // Grid lines
    const gridLines = 4;
    let grid = '';
    for (let i = 0; i <= gridLines; i++) {
      const y = pad.top + (i / gridLines) * innerH;
      const val = max - (i / gridLines) * yRange;
      grid += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4 4"/>`;
      grid += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" fill="#7E8898" font-size="11" font-family="-apple-system, sans-serif">${val.toFixed(1)}</text>`;
    }

    // Area path
    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(pad.top + innerH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(pad.top + innerH).toFixed(1)} Z`;

    // X labels
    const labels = points.map((p, i) => {
      const showEvery = points.length > 8 ? 2 : 1;
      if (i % showEvery !== 0 && i !== points.length - 1) return '';
      const label = formatDateShort(p.date);
      return `<text x="${p.x.toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="#7E8898" font-size="11" font-family="-apple-system, sans-serif">${escapeHtml(label)}</text>`;
    }).join('');

    const dots = points.map(p => `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#0B0D10" stroke="#C6FF4D" stroke-width="2"/>
    `).join('');

    const lastPoint = points[points.length - 1];

    svg.innerHTML = `
      <defs>
        <linearGradient id="weightAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C6FF4D" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#C6FF4D" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${grid}
      <path d="${areaPath}" fill="url(#weightAreaGrad)"></path>
      <path d="${linePath}" fill="none" stroke="#C6FF4D" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
      ${dots}
      <g>
        <rect x="${clamp(lastPoint.x - 24, pad.left, W - pad.right - 48)}" y="${Math.max(pad.top - 2, lastPoint.y - 34)}" rx="8" ry="8" width="48" height="24" fill="#20262F" stroke="rgba(198,255,77,0.25)"/>
        <text x="${clamp(lastPoint.x, pad.left + 24, W - pad.right - 24)}" y="${Math.max(pad.top + 14, lastPoint.y - 18)}" text-anchor="middle" fill="#F5F7FA" font-size="11" font-weight="700" font-family="-apple-system, sans-serif">${Number(lastPoint.value).toFixed(1)}</text>
      </g>
      ${labels}
    `;
  }

  function renderWeightHistory() {
    const container = document.getElementById('weightHistoryList');
    const weights = [...(state.progress.weight || [])].reverse().slice(0, 6);
    if (weights.length === 0) {
      container.innerHTML = `<div class="empty-state" style="padding:16px 0 0;"><div class="empty-state-text">Пока нет записей веса.</div></div>`;
      return;
    }
    container.innerHTML = weights.map(w => `
      <div class="history-item">
        <div>
          <div class="history-title">${formatDateISO(w.date)}</div>
          <div class="history-sub">${escapeHtml(w.note || 'Запись веса')}</div>
        </div>
        <div class="history-value lime">${Number(w.value).toFixed(1)} кг</div>
      </div>
    `).join('');
  }

  function renderMeasurements() {
    const grid = document.getElementById('measurementsGrid');
    const list = document.getElementById('measurementHistoryList');
    const measurements = state.progress.measurements || [];
    const last = measurements.length ? measurements[measurements.length - 1] : null;

    const items = [
      { key: 'chest', label: 'Грудь' },
      { key: 'waist', label: 'Талия' },
      { key: 'hips', label: 'Бёдра' },
      { key: 'arm', label: 'Рука' }
    ];

    grid.innerHTML = items.map(item => {
      const value = last && last[item.key] ? Number(last[item.key]) : null;
      return `
        <div class="measurement-card">
          <div class="measurement-label">${item.label}</div>
          <div class="measurement-value">${value ? `${value} <span>см</span>` : '—'}</div>
        </div>
      `;
    }).join('');

    const recent = [...measurements].reverse().slice(0, 4);
    if (recent.length === 0) {
      list.innerHTML = `<div class="empty-state" style="padding:16px 0 0;"><div class="empty-state-text">Добавьте замеры, чтобы отслеживать прогресс.</div></div>`;
      return;
    }
    list.innerHTML = recent.map(m => {
      const parts = [];
      if (m.chest) parts.push(`грудь ${m.chest}`);
      if (m.waist) parts.push(`талия ${m.waist}`);
      if (m.hips) parts.push(`бёдра ${m.hips}`);
      if (m.arm) parts.push(`рука ${m.arm}`);
      return `
        <div class="history-item">
          <div>
            <div class="history-title">${formatDateISO(m.date)}</div>
            <div class="history-sub">${escapeHtml(parts.join(' · ') || 'Замеры')}</div>
          </div>
          <div class="history-badge">см</div>
        </div>
      `;
    }).join('');
  }

  function renderWorkoutHistory() {
    const container = document.getElementById('workoutHistoryList');
    const history = [...(state.workouts.history || [])].reverse().slice(0, 8);
    if (history.length === 0) {
      container.innerHTML = `<div class="empty-state" style="padding:16px 0 0;"><div class="empty-state-icon">${icon('dumbbell')}</div><div class="empty-state-title">Пока нет тренировок</div><div class="empty-state-text">Завершите тренировку, и она появится здесь.</div></div>`;
      return;
    }
    container.innerHTML = history.map(h => `
      <div class="history-item">
        <div>
          <div class="history-title">${escapeHtml(h.title || 'Тренировка')}</div>
          <div class="history-sub">${formatDateISO(h.date)}${h.durationMin ? ` · ${h.durationMin} мин` : ''}${h.note ? ` · ${escapeHtml(h.note)}` : ''}</div>
        </div>
        <div class="history-value lime">${h.completedSets || 0}/${h.totalSets || 0}</div>
      </div>
    `).join('');
  }

  function renderWellnessHistory() {
    const container = document.getElementById('wellnessHistoryList');
    const items = [...(state.progress.wellness || [])].reverse().slice(0, 8);
    if (items.length === 0) {
      container.innerHTML = `<div class="empty-state" style="padding:16px 0 0;"><div class="empty-state-icon">${icon('health')}</div><div class="empty-state-title">Нет заметок</div><div class="empty-state-text">Отмечайте энергию и самочувствие на главном экране.</div></div>`;
      return;
    }
    const moodMap = { 1: '😴 Низкая', 2: '😐 Так себе', 3: '🙂 Нормально', 4: '💪 Хорошо', 5: '🔥 Отлично' };
    container.innerHTML = items.map(w => `
      <div class="history-item">
        <div>
          <div class="history-title">${formatDateISO(w.date)}</div>
          <div class="history-sub">${escapeHtml(w.note || 'Без заметки')}</div>
        </div>
        <div class="history-badge">${escapeHtml(moodMap[w.energy] || '—')}</div>
      </div>
    `).join('');
  }

  // --------------------------------------------------
  // CHAT / ASSISTANT
  // --------------------------------------------------
  const ONBOARDING_QUESTIONS = [
    {
      key: 'name',
      prompt: 'Привет! Я ваш тренер в MyCoach. Давайте настроим план под вас. Как вас зовут?',
      process: (answer) => { state.profile.name = answer.trim(); }
    },
    {
      key: 'age_sex_height_weight',
      prompt: (s) => `Приятно познакомиться, ${s.profile.name || 'друг'}! Напишите, пожалуйста: возраст, пол, рост (см) и вес (кг). Например: 28, мужской, 178, 74.`,
      process: (answer) => {
        const nums = answer.match(/\d+[\.,]?\d*/g) || [];
        if (nums.length >= 3) {
          // Try to detect order: age, height, weight or age, weight, height
          const a = parseNumber(nums[0]);
          const b = parseNumber(nums[1]);
          const c = parseNumber(nums[2]);
          if (a && b && c) {
            // Heuristic: age < 100, height > 120, weight 30-250
            if (a < 100) state.profile.age = String(Math.round(a));
            // determine which is height/weight
            const candidates = [b, c];
            const height = candidates.find(n => n > 120 && n < 230);
            const weight = candidates.find(n => n >= 35 && n < 220 && n !== height);
            if (height) state.profile.height = String(Math.round(height));
            if (weight) state.profile.weight = String(round1(weight));
            // if ambiguous, assume b=height, c=weight
            if (!state.profile.height && b > 100) state.profile.height = String(Math.round(b));
            if (!state.profile.weight && c < 200) state.profile.weight = String(round1(c));
          }
        } else if (nums.length === 2) {
          // maybe height and weight
          const a = parseNumber(nums[0]);
          const b = parseNumber(nums[1]);
          if (a > 120) state.profile.height = String(Math.round(a));
          if (b < 200) state.profile.weight = String(round1(b));
        }
        const lower = answer.toLowerCase();
        if (lower.includes('жен') || lower.includes('female') || lower.includes('дев')) state.profile.sex = 'female';
        else if (lower.includes('муж') || lower.includes('male') || lower.includes('пар')) state.profile.sex = 'male';
      }
    },
    {
      key: 'goal',
      prompt: 'Какая главная цель? Выберите/напишите: похудеть, набрать массу, подтянуть тело (тонус) или здоровье/выносливость.',
      process: (answer) => {
        const l = answer.toLowerCase();
        if (l.includes('похуд') || l.includes('вес') || l.includes('жир') || l.includes('суш')) state.profile.goal = 'lose';
        else if (l.includes('масс') || l.includes('набор')) state.profile.goal = 'gain';
        else if (l.includes('тонус') || l.includes('подтян') || l.includes('форм')) state.profile.goal = 'tone';
        else if (l.includes('здоров') || l.includes('вынос') || l.includes('самочув')) state.profile.goal = 'health';
        else state.profile.goal = 'tone';
      }
    },
    {
      key: 'place_level',
      prompt: 'Где планируете тренироваться (дом, зал или оба варианта)? И какой уровень: новичок, средний или опытный?',
      process: (answer) => {
        const l = answer.toLowerCase();
        if (l.includes('оба') || (l.includes('дом') && l.includes('зал'))) state.profile.place = 'both';
        else if (l.includes('зал')) state.profile.place = 'gym';
        else if (l.includes('дом')) state.profile.place = 'home';
        if (l.includes('нович')) state.profile.level = 'beginner';
        else if (l.includes('опыт') || l.includes('продвин')) state.profile.level = 'advanced';
        else if (l.includes('сред')) state.profile.level = 'middle';
      }
    },
    {
      key: 'health',
      prompt: 'Есть ли ограничения по здоровью, травмы или боли (спина, колени, плечи, давление и т.д.)? Если нет — напишите "нет".',
      process: (answer) => {
        const l = answer.toLowerCase().trim();
        if (l === 'нет' || l === 'нет.' || l === 'no' || l === 'неа' || l === 'нету') {
          state.profile.healthIssues = '';
        } else {
          state.profile.healthIssues = answer.trim();
        }
      }
    },
    {
      key: 'nutrition',
      prompt: 'По питанию: есть ли аллергии, ограничения или предпочтения? (например: без лактозы, не ем свинину, вегетарианство). Если нет — напишите "нет".',
      process: (answer) => {
        const l = answer.toLowerCase().trim();
        if (l === 'нет' || l === 'нет.' || l === 'no' || l === 'неа') {
          state.profile.dietRestrictions = '';
        } else {
          state.profile.dietRestrictions = answer.trim();
        }
      }
    },
    {
      key: 'activity',
      prompt: 'Последнее: сколько примерно спите и насколько активны в обычный день (сидячая работа / умеренная активность / очень активный день)?',
      process: (answer) => {
        const l = answer.toLowerCase();
        const nums = answer.match(/\d+[\.,]?\d*/g) || [];
        if (nums.length) {
          const n = parseNumber(nums[0]);
          if (n && n >= 3 && n <= 14) state.profile.sleepHours = String(round1(n));
        }
        if (l.includes('сидяч') || l.includes('мало')) state.profile.activityLevel = 'sedentary';
        else if (l.includes('умерен')) state.profile.activityLevel = 'moderate';
        else if (l.includes('очень актив') || l.includes('высок')) state.profile.activityLevel = 'active';
        else if (l.includes('легк') || l.includes('небольш')) state.profile.activityLevel = 'light';
        else state.profile.activityLevel = 'moderate';
      }
    }
  ];

  function getOnboardingPrompt(stepIndex) {
    const q = ONBOARDING_QUESTIONS[stepIndex];
    if (!q) return null;
    return typeof q.prompt === 'function' ? q.prompt(state) : q.prompt;
  }

  function isOnboardingActive() {
    return !state.profile.onboardingDone && state.chat.onboardingStep < ONBOARDING_QUESTIONS.length;
  }

  function startOnboardingChat(forceRestart = false) {
    const hasProgress = state.chat.onboardingStep > 0 || state.chat.messages.some(m => m.role === 'user');
    if (hasProgress && !forceRestart && !state.profile.onboardingDone) {
      // Already in progress - don't duplicate, just nudge
      const next = getOnboardingPrompt(state.chat.onboardingStep);
      const last = state.chat.messages[state.chat.messages.length - 1];
      if (last && last.role === 'assistant' && last.content === next) {
        scrollChatToBottom();
        return;
      }
      addAssistantMessage('Продолжим настройку. ' + next);
      return;
    }
    state.chat.onboardingStep = 0;
    state.profile.onboardingDone = false;
    saveState();
    const first = getOnboardingPrompt(0);
    // Avoid duplicate if last message is already the same prompt
    const last = state.chat.messages[state.chat.messages.length - 1];
    if (last && last.role === 'assistant' && last.content === first) {
      scrollChatToBottom();
      return;
    }
    addAssistantMessage(first);
  }

  function completeOnboarding() {
    state.profile.onboardingDone = true;
    state.chat.onboardingStep = ONBOARDING_QUESTIONS.length;

    // Recalculate targets and plans based on profile
    const targets = calculateNutritionTargets(state.profile);
    state.nutrition.targets = targets;
    state.workouts.plan = buildDefaultWorkoutPlan(state.profile);
    state.nutrition.plan = buildDefaultNutritionPlan(targets, state.profile);
    // Preserve shopping list checked items? rebuild
    const existing = state.nutrition.shoppingList || [];
    const fresh = buildShoppingListFromPlan(state.nutrition.plan);
    // merge: keep checked status if same name
    const checkedNames = new Set(existing.filter(i => i.checked).map(i => i.name.toLowerCase()));
    fresh.forEach(i => { if (checkedNames.has(i.name.toLowerCase())) i.checked = true; });
    state.nutrition.shoppingList = fresh;

    // Set active day
    const todayDay = state.workouts.plan.days.find(d => d.dayIndex === weekdayIndex(new Date()));
    state.workouts.activeDayId = (todayDay || state.workouts.plan.days[0]).id;
    state.ui.selectedWeekDayIndex = weekdayIndex(new Date());

    // Save initial weight if provided
    const w = parseNumber(state.profile.weight);
    if (w) {
      const today = todayISO();
      const exists = state.progress.weight.some(x => x.date === today);
      if (!exists) {
        state.progress.weight.push({ date: today, value: w, note: 'Стартовый вес' });
      }
    }

    saveState();

    const goalMap = { lose: 'похудение', gain: 'набор массы', tone: 'тонус', health: 'здоровье и выносливость' };
    const placeMap = { home: 'дома', gym: 'в зале', both: 'дома и в зале' };
    const summary = [
      `Готово! Я настроил MyCoach под вас.`,
      ``,
      `• Цель: ${goalMap[state.profile.goal] || 'тонус'}`,
      `• Формат: ${placeMap[state.profile.place] || 'дома и в зале'}`,
      `• Уровень: ${state.profile.level === 'beginner' ? 'новичок' : state.profile.level === 'advanced' ? 'опытный' : 'средний'}`,
      state.profile.healthIssues ? `• Ограничения: ${state.profile.healthIssues}` : `• Ограничения по здоровью: не указаны`,
      state.profile.dietRestrictions ? `• Питание: ${state.profile.dietRestrictions}` : `• Ограничения по питанию: не указаны`,
      ``,
      `Я собрал стартовый план тренировок на неделю и примерное меню с КБЖУ (${state.nutrition.targets.calories} ккал, Б ${state.nutrition.targets.protein} / Ж ${state.nutrition.targets.fat} / У ${state.nutrition.targets.carbs} г).`,
      ``,
      `Можно сразу открыть «Сегодня» или «Тренировки». А если хотите — напишите, что поменять: например, "сделай тренировку без прыжков" или "составь меню без молочки".`
    ].join('\n');

    addAssistantMessage(summary);
    render();
  }

  function addUserMessage(content) {
    state.chat.messages.push({
      id: uid('msg'),
      role: 'user',
      content,
      ts: Date.now()
    });
    saveState();
    renderChatMessages();
    scrollChatToBottom();
  }

  function addAssistantMessage(content) {
    state.chat.messages.push({
      id: uid('msg'),
      role: 'assistant',
      content,
      ts: Date.now()
    });
    saveState();
    renderChatMessages();
    scrollChatToBottom();
  }

  function renderChat() {
    renderChatContext();
    renderChatMessages();
    renderChatStatus();
  }

  function renderChatStatus() {
    const hasKey = !!state.settings.apiKey?.trim();
    const pill = document.getElementById('chatModePill');
    pill.textContent = hasKey ? 'ИИ подключён' : 'Планировщик';
    pill.classList.toggle('lime-pill', hasKey);

    const sub = document.getElementById('chatCoachSub');
    sub.textContent = hasKey ? 'Режим ИИ: ответы через API' : 'Режим без ключа: встроенный планировщик';

    const hint = document.getElementById('chatKeyHint');
    const providerName = state.settings.provider === 'yandex' ? 'Yandex AI Studio' : state.settings.provider === 'gigachat' ? 'GigaChat' : 'OpenAI-совместимый API';
    hint.textContent = hasKey
      ? `ИИ включён (${providerName}, ${state.settings.model || 'модель по умолчанию'}). Ключ хранится только в этом браузере.`
      : 'Режим без API-ключа: встроенный планировщик. Для живых ответов можно подключить Yandex AI Studio (для России) или другой OpenAI-совместимый API в настройках.';

    // Top pill on Today
    const aiStatusPill = document.getElementById('aiStatusPill');
    aiStatusPill.textContent = hasKey ? 'ИИ активен' : 'Без ключа';
    aiStatusPill.classList.toggle('lime-pill', hasKey);
  }

  function renderChatContext() {
    const p = state.profile;
    const goalMap = { lose: 'Похудение', gain: 'Набор массы', tone: 'Тонус', health: 'Здоровье' };
    const placeMap = { home: 'Дом', gym: 'Зал', both: 'Дом и зал' };
    const levelMap = { beginner: 'Новичок', middle: 'Средний', advanced: 'Опытный' };

    const items = [
      { label: 'Имя', value: p.name || '—' },
      { label: 'Цель', value: goalMap[p.goal] || '—' },
      { label: 'Формат', value: placeMap[p.place] || '—' },
      { label: 'Уровень', value: levelMap[p.level] || '—' },
      { label: 'Здоровье', value: p.healthIssues ? (p.healthIssues.length > 28 ? p.healthIssues.slice(0, 28) + '…' : p.healthIssues) : 'нет ограничений' },
    ];

    document.getElementById('chatContextList').innerHTML = items.map(it => `
      <div class="context-item">
        <span class="context-label">${escapeHtml(it.label)}</span>
        <span class="context-value">${escapeHtml(it.value)}</span>
      </div>
    `).join('');
  }

  function renderChatMessages() {
    const container = document.getElementById('chatMessages');
    const messages = state.chat.messages || [];

    if (messages.length === 0) {
      container.innerHTML = `
        <div class="message assistant">
          <div class="message-avatar">${icon('spark')}</div>
          <div>
            <div class="message-bubble">Привет! Я ваш тренер в MyCoach. Могу составить тренировку, подобрать питание, учесть ограничения по здоровью и помочь с планом на неделю.\n\nНапишите, с чего начнём — или нажмите «Провести онбординг», чтобы я задал вопросы и настроил план.</div>
            <div class="message-time">Сейчас</div>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = messages.map(msg => {
      const isUser = msg.role === 'user';
      const avatar = isUser ? escapeHtml(getInitial(state.profile.name)) : icon('spark');
      const time = formatTimeHM(msg.ts);
      const content = escapeHtml(msg.content).replace(/\n/g, '<br>');
      return `
        <div class="message ${isUser ? 'user' : 'assistant'}">
          <div class="message-avatar">${avatar}</div>
          <div>
            <div class="message-bubble">${content}</div>
            <div class="message-time">${time}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  function scrollChatToBottom(smooth = true) {
    const container = document.getElementById('chatMessages');
    if (!container) return;
    requestAnimationFrame(() => {
      container.scrollTo({ top: container.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
    });
  }

  function buildCoachSystemPrompt() {
    const p = state.profile;
    const t = state.nutrition.targets || calculateNutritionTargets(p);
    const goalMap = { lose: 'похудение', gain: 'набор мышечной массы', tone: 'тонус/рельеф', health: 'здоровье и выносливость' };
    const placeMap = { home: 'дома', gym: 'в зале', both: 'дома и в зале' };
    const levelMap = { beginner: 'новичок', middle: 'средний', advanced: 'опытный' };
    const today = getTodayPlanDay();
    const planSummary = today ? `${today.title} (${today.place === 'gym' ? 'зал' : 'дом'}, ${today.durationMin || 0} мин)` : 'не задан';
    const recentHistory = (state.workouts.history || []).slice(-3).map(h => `${h.date}: ${h.title}`).join('; ') || 'нет';

    return [
      'Ты — персональный фитнес-тренер и ассистент по питанию в приложении MyCoach.',
      'Отвечай на русском, дружелюбно, конкретно и безопасно.',
      'Твоя задача: составлять тренировки, адаптировать их под цель, уровень, место (дом/зал), оборудование и здоровье; давать рекомендации по питанию и режиму.',
      'Если пользователь упоминает боль, травму, хроническое заболевание или плохое самочувствие — будь осторожен: предложи безопасные замены, уменьшение нагрузки и рекомендацию обратиться к врачу при серьёзных симптомах. Не ставь медицинских диагнозов.',
      'Учитывай контекст профиля пользователя. Если данных не хватает, задай 1-3 уточняющих вопроса.',
      'Когда даёшь тренировку, структурируй ответ: разминка, основная часть (упражнения, подходы, повторы, отдых), заминка. Указывай замены для дома/зала при необходимости.',
      'Когда даёшь питание, ориентируйся на цель и КБЖУ, предлагай простые продукты и замены с учётом ограничений.',
      'Не выдумывай, что ты видишь экран пользователя; опирайся на переданный контекст.',
      '',
      'ПРОФИЛЬ ПОЛЬЗОВАТЕЛЯ:',
      `- Имя: ${p.name || 'не указано'}`,
      `- Возраст: ${p.age || 'не указан'}`,
      `- Пол: ${p.sex || 'не указан'}`,
      `- Рост: ${p.height || 'не указан'} см`,
      `- Вес: ${p.weight || 'не указан'} кг`,
      `- Цель: ${goalMap[p.goal] || 'не указана'}`,
      `- Уровень: ${levelMap[p.level] || 'средний'}`,
      `- Где тренируется: ${placeMap[p.place] || 'дома и в зале'}`,
      `- Оборудование: ${(p.equipment && p.equipment.length) ? p.equipment.join(', ') : 'не указано'}`,
      `- Ограничения по здоровью: ${p.healthIssues || 'нет'}`,
      `- Ограничения по питанию: ${p.dietRestrictions || 'нет'}`,
      `- Предпочтения в еде: ${p.foodPrefs || 'не указаны'}`,
      `- Сон: ${p.sleepHours || 'не указано'} ч`,
      `- Активность в быту: ${p.activityLevel || 'умеренная'}`,
      '',
      'ТЕКУЩИЙ ПЛАН:',
      `- КБЖУ цель: ${t.calories} ккал, Б ${t.protein} г, Ж ${t.fat} г, У ${t.carbs} г, вода ${t.waterMl} мл`,
      `- Тренировка на сегодня: ${planSummary}`,
      `- Последние тренировки: ${recentHistory}`,
    ].join('\n');
  }

  async function sendChatMessage(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return;

    addUserMessage(text);

    // If onboarding is active, handle scripted flow
    if (isOnboardingActive()) {
      // Small guard: if user greets at step 0, gently re-ask the name
      if (state.chat.onboardingStep === 0) {
        const l = text.toLowerCase().trim();
        const isGreetingOnly = /^(привет|здравствуй|здравствуйте|хай|hello|hi|ку|добр(ый|ое|ого)\s*(день|утро|вечер)?)[!\s.)]*$/.test(l);
        if (isGreetingOnly) {
          addAssistantMessage('И вам привет! Как вас зовут?');
          return;
        }
      }
      handleOnboardingAnswer(text);
      return;
    }

    // Special command: start onboarding
    const lower = text.toLowerCase();
    if (lower.includes('онбординг') || lower.includes('настрой план') || lower.includes('настроить план') || lower.includes('заполни профиль')) {
      // if profile already done, confirm restart
      if (state.profile.onboardingDone) {
        addAssistantMessage('Могу заново пройти настройку профиля и пересобрать план. Напишите "да, начать заново", если хотите сбросить анкету и пройти онбординг сначала. Или уточните, что именно изменить (цель, здоровье, питание, место тренировок).');
        return;
      }
      startOnboardingChat();
      return;
    }

    if (state.profile.onboardingDone && (lower === 'да, начать заново' || lower === 'начать заново')) {
      // reset profile fields but keep history/settings? reset profile only
      state.profile = { ...createDefaultState().profile };
      state.chat.onboardingStep = 0;
      state.profile.onboardingDone = false;
      saveState();
      startOnboardingChat();
      return;
    }

    // Use AI if key exists, otherwise fallback
    const hasKey = !!state.settings.apiKey?.trim();
    if (hasKey) {
      await sendToAI(text);
    } else {
      const reply = generateFallbackReply(text);
      // small delay for natural feel
      showTypingIndicator();
      setTimeout(() => {
        hideTypingIndicator();
        addAssistantMessage(reply);
        // apply side effects from fallback (like generating plans)
        applyFallbackSideEffects(text);
      }, 450);
    }
  }

  function handleOnboardingAnswer(answer) {
    const step = state.chat.onboardingStep;
    const q = ONBOARDING_QUESTIONS[step];
    if (!q) {
      completeOnboarding();
      return;
    }
    try {
      q.process(answer, state);
    } catch (e) {
      console.warn('Onboarding step parse error', e);
    }
    state.chat.onboardingStep = step + 1;
    saveState();

    if (state.chat.onboardingStep < ONBOARDING_QUESTIONS.length) {
      const nextPrompt = getOnboardingPrompt(state.chat.onboardingStep);
      setTimeout(() => addAssistantMessage(nextPrompt), 350);
    } else {
      setTimeout(() => completeOnboarding(), 350);
    }
  }

  function generateFallbackReply(text) {
    const l = text.toLowerCase();
    const p = state.profile;
    const targets = state.nutrition.targets || calculateNutritionTargets(p);
    const day = getTodayPlanDay();
    const goalMap = { lose: 'похудение', gain: 'набор массы', tone: 'тонус', health: 'здоровье' };
    const placeMap = { home: 'дома', gym: 'в зале', both: 'дома и в зале' };

    // Greeting / who are you
    if (/(привет|здравств|хай|hello)/.test(l) && l.length < 40) {
      return `Привет${p.name ? ', ' + p.name : ''}! Я ваш тренер MyCoach. Могу помочь с тренировкой на сегодня, меню, заменой упражнений и планом на неделю. Что нужно?`;
    }

    // Weekly plan
    if (/(план на неделю|недельн|расписани)/.test(l)) {
      const plan = state.workouts.plan;
      const lines = plan.days.map(d => {
        const dayName = DAY_NAMES_FULL[d.dayIndex];
        return `• ${dayName}: ${d.title}${d.isRest ? ' (восстановление)' : ''} — ${d.durationMin || 0} мин, ${d.place === 'gym' ? 'зал' : 'дом'}`;
      });
      return `Ваш недельный план (${placeMap[p.place] || 'дом/зал'}):\n\n${lines.join('\n')}\n\nЕсли хотите, могу перестроить его под конкретные дни, время или ограничения. Для более гибкой перестройки подключите API-ключ ИИ в настройках.`;
    }

    // Workout today / give workout
    if (/(тренировк|занятие|зарядк)/.test(l) && /(сегодн|сейчас|дай|состав|подбери|хочу)/.test(l) || (/(тренировк)/.test(l) && l.length < 60)) {
      if (!day) return 'На сегодня нет плана. Откройте раздел «Тренировки» и нажмите «Собрать план», или пройдите онбординг, чтобы я настроил программу.';
      const exLines = day.exercises.map((ex, i) => ` ${i + 1}. ${ex.name} — ${ex.sets} × ${ex.reps}, отдых ${ex.restSec} сек`).join('\n');
      const note = day.note ? `\n\nЗаметка: ${day.note}` : '';
      return `Тренировка на сегодня: ${day.title}\nФокус: ${day.focus || 'общая'}\nМесто: ${day.place === 'gym' ? 'зал' : 'дом'} · ${day.durationMin || 0} мин\n\n${exLines}${note}\n\nМожете открыть вкладку «Тренировки», чтобы отметить подходы и включить таймер отдыха.`;
    }

    // Pain / health / replace
    if (/(болит|боль|травм|колен|спин|плеч|поясниц|нельзя|замен)/.test(l)) {
      const health = p.healthIssues ? `Учитываю вашу пометку: "${p.healthIssues}".` : 'В профиле ограничений пока не указано.';
      return `${health}\n\nОбщие безопасные рекомендации:\n• При боли в спине: избегайте осевой нагрузки и рывков. Замените приседания на ягодичный мост, скручивания — на dead bug, тягу в наклоне — на тягу блока с опорой.\n• При боли в коленях: уменьшите глубину приседа, замените выпады на обратные/шаги на платформу низкой высоты, избегайте прыжков.\n• При боли в плече: ограничьте жимы над головой, делайте face pull/разведения резинкой, работайте в безболезненной амплитуде.\n\nВажно: при острой или усиливающейся боли лучше остановить тренировку и обратиться к врачу/специалисту.\n\nНапишите, что именно болит и где вы тренируетесь (дом/зал) — я подскажу конкретные замены. Для персональной адаптации в чате подключите ИИ-ключ в настройках.`;
    }

    // Nutrition / menu
    if (/(питани|меню|еда|рацион|завтрак|обед|ужин|перекус|кбжу|калори)/.test(l)) {
      const plan = state.nutrition.plan;
      const mealLines = (plan?.meals || []).map(m => `• ${m.type}: ${m.name} (${m.calories} ккал, Б${m.protein}/Ж${m.fat}/У${m.carbs})`).join('\n');
      return `Ваш ориентир по КБЖУ: ${targets.calories} ккал · Б ${targets.protein} г · Ж ${targets.fat} г · У ${targets.carbs} г · вода ${(targets.waterMl/1000).toFixed(1)} л.\n\nПример меню на день:\n${mealLines}\n\n${p.dietRestrictions ? `Учту ограничения: ${p.dietRestrictions}. ` : ''}Если нужно, попросите: "замени ужин", "меню без молочки", "больше белка" — и я подскажу вариант. Точный персональный подбор меню лучше работает с подключённым ИИ-ключом.`;
    }

    // Shopping list
    if (/(список покуп|покупк|продукт)/.test(l)) {
      const items = (state.nutrition.shoppingList || []).slice(0, 12);
      if (!items.length) return 'Список покупок пуст. Откройте «Питание» и нажмите «Собрать меню», затем я сформирую список.';
      return `Список покупок (основное):\n${items.map(i => `• ${i.name}`).join('\n')}\n\nПолный список можно отметить в разделе «Питание».`;
    }

    // Water
    if (/(вода|воды|пить)/.test(l)) {
      const today = todayISO();
      const water = state.nutrition.waterLog[today] || 0;
      return `Сегодня вы отметили ${(water/1000).toFixed(1)} л из ${(targets.waterMl/1000).toFixed(1)} л. Можно добавить стакан на главном экране кнопкой «+ 250 мл».`;
    }

    // Weight/progress
    if (/(вес|прогресс|замер)/.test(l)) {
      const weights = state.progress.weight || [];
      const last = weights[weights.length - 1];
      return last
        ? `Последний записанный вес: ${last.value} кг (${formatDateISO(last.date)}). Тренировок завершено: ${(state.workouts.history||[]).length}. Откройте вкладку «Прогресс», чтобы добавить вес/замеры и посмотреть график.`
        : `Пока нет записей веса. Откройте вкладку «Прогресс» и добавьте вес или замеры — так будет видно динамику.`;
    }

    // Motivation / general
    if (/(мотив|устал|лень|не хочу)/.test(l)) {
      return `Это нормально — мотивация прыгает у всех. Попробуйте минимум: 10-15 минут лёгкой тренировки или прогулка. Даже короткая сессия сохраняет привычку и серию. Хотите, подберу лёгкий вариант на сегодня?`;
    }

    // Onboarding prompt if not done
    if (!p.onboardingDone) {
      return `Я могу настроить персональный план. Напишите «Провести онбординг», и я задам вопросы о цели, здоровье и питании.`;
    }

    // Default
    return `Понял запрос: "${text}".\n\nСейчас я работаю в режиме встроенного планировщика (без API-ключа), поэтому отвечаю по шаблонам. Я могу помочь с:\n• тренировкой на сегодня / планом на неделю\n• меню и КБЖУ\n• заменой упражнений при боли/ограничениях\n• списком покупок и водой\n\nДля более гибких и персональных ответов добавьте OpenAI API-ключ в настройках (Профиль → Настройки).`;
  }

  function applyFallbackSideEffects(text) {
    const l = text.toLowerCase();
    // If user asked to build/refresh weekly plan, regenerate
    if (/(состав|перестрой|собери|обнови).*(план|недел)/.test(l) || /(план на неделю)/.test(l)) {
      // keep as suggestion, but do not silently overwrite if they already have history? We'll regenerate only if asked explicitly
      if (/(состав|перестрой|собери|обнови)/.test(l)) {
        state.workouts.plan = buildDefaultWorkoutPlan(state.profile);
        const todayDay = state.workouts.plan.days.find(d => d.dayIndex === weekdayIndex(new Date()));
        state.workouts.activeDayId = (todayDay || state.workouts.plan.days[0]).id;
        saveState();
        renderWorkouts();
        renderToday();
        showToast('Недельный план обновлён', 'success');
      }
    }
    // If asked for menu
    if (/(состав|собери|обнови|сгенерир).*(меню|питани|рацион)/.test(l)) {
      const targets = state.nutrition.targets || calculateNutritionTargets(state.profile);
      state.nutrition.plan = buildDefaultNutritionPlan(targets, state.profile);
      state.nutrition.shoppingList = buildShoppingListFromPlan(state.nutrition.plan);
      saveState();
      renderNutrition();
      renderToday();
      showToast('Меню обновлено', 'success');
    }
  }

  function showTypingIndicator() {
    const container = document.getElementById('chatMessages');
    if (!container || container.querySelector('.typing-message')) return;
    const el = document.createElement('div');
    el.className = 'message assistant typing-message';
    el.innerHTML = `
      <div class="message-avatar">${icon('spark')}</div>
      <div>
        <div class="message-bubble">
          <div class="typing-indicator"><span></span><span></span><span></span></div>
        </div>
      </div>
    `;
    container.appendChild(el);
    scrollChatToBottom();
  }

  function hideTypingIndicator() {
    const el = document.querySelector('.typing-message');
    if (el) el.remove();
  }

  let gigachatTokenCache = { token: null, expiresAt: 0, key: '' };

  async function getGigaChatToken(authKey) {
    const now = Date.now();
    if (gigachatTokenCache.token && gigachatTokenCache.key === authKey && gigachatTokenCache.expiresAt - now > 60_000) {
      return gigachatTokenCache.token;
    }
    // OAuth token exchange
    const rqUID = (crypto && crypto.randomUUID) ? crypto.randomUUID() : uid('rq');
    const scope = 'GIGACHAT_API_PERS';
    const res = await fetch('https://ngw.devices.sberbank.ru:9443/api/v2/oauth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json',
        'RqUID': rqUID,
        'Authorization': `Basic ${authKey}`
      },
      body: `scope=${encodeURIComponent(scope)}`
    });
    if (!res.ok) {
      let msg = `Ошибка получения токена GigaChat (${res.status})`;
      try { const d = await res.json(); if (d.message || d.error_description) msg += `: ${d.message || d.error_description}`; } catch (e) {}
      throw new Error(msg);
    }
    const data = await res.json();
    const token = data.access_token;
    const expiresAt = data.expires_at ? Number(data.expires_at) : (now + 25 * 60 * 1000);
    if (!token) throw new Error('GigaChat не вернул access_token.');
    gigachatTokenCache = { token, expiresAt, key: authKey };
    return token;
  }

  function buildAIRequestConfig(userText) {
    const provider = state.settings.provider || 'openai_compatible';
    const apiKey = (state.settings.apiKey || '').trim();
    const folderId = (state.settings.folderId || '').trim();
    let baseUrl = (state.settings.apiBaseUrl || '').trim().replace(/\/+$/, '');
    let model = (state.settings.model || '').trim();

    if (provider === 'yandex') {
      if (!baseUrl) baseUrl = 'https://llm.api.cloud.yandex.net/v1';
      if (!model) model = 'yandexgpt-lite/latest';
      // Build model URI if needed
      if (folderId && !model.startsWith('gpt://') && !model.includes('/')) {
        // e.g. "yandexgpt-lite" -> "gpt://<folder>/yandexgpt-lite/latest"
        model = `gpt://${folderId}/${model}/latest`;
      } else if (folderId && !model.startsWith('gpt://') && model.includes('/')) {
        // e.g. "yandexgpt-lite/latest"
        model = `gpt://${folderId}/${model}`;
      }
    } else if (provider === 'gigachat') {
      if (!baseUrl) baseUrl = 'https://gigachat.devices.sberbank.ru/api/v1';
      if (!model) model = 'GigaChat';
    } else {
      if (!baseUrl) baseUrl = 'https://api.openai.com/v1';
      if (!model) model = 'gpt-4o-mini';
    }

    return { provider, apiKey, folderId, baseUrl, model };
  }

  async function sendToAI(userText) {
    const cfg = buildAIRequestConfig(userText);
    const { provider, apiKey, folderId, baseUrl, model } = cfg;

    if (!apiKey) {
      addAssistantMessage('API-ключ не задан. Добавьте его в настройках или используйте встроенный планировщик.');
      return;
    }
    if (provider === 'yandex' && !folderId) {
      addAssistantMessage('Для Yandex AI Studio нужен Folder ID (ID каталога). Укажите его в настройках.');
      return;
    }

    showTypingIndicator();
    const sendBtn = document.getElementById('sendChatBtn');
    sendBtn.disabled = true;

    try {
      // Build messages for API
      const systemPrompt = buildCoachSystemPrompt();
      const history = (state.chat.messages || [])
        .filter(m => m.role === 'user' || m.role === 'assistant')
        .slice(-20)
        .map(m => ({ role: m.role, content: m.content }));

      const payload = {
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          ...history
        ],
        temperature: 0.7
      };

      let headers = {
        'Content-Type': 'application/json'
      };
      let url = `${baseUrl}/chat/completions`;
      // Yandex Cloud Function proxy URL should be used as-is (it already forwards to Yandex API)
      if (provider === 'yandex' && baseUrl.includes('functions.yandexcloud.net')) {
        url = baseUrl.replace(/\/+$/, '');
      }

      if (provider === 'yandex') {
        if (baseUrl.includes('functions.yandexcloud.net')) {
          // Yandex Cloud Functions platform intercepts Authorization header,
          // so pass the key via a custom header and let our proxy function map it.
          headers['X-YC-Api-Key'] = apiKey;
        } else {
          // Yandex supports Api-Key and also Bearer; use Bearer for OpenAI-compat
          headers['Authorization'] = `Bearer ${apiKey}`;
        }
        if (folderId) {
          headers['OpenAI-Project'] = folderId;
          headers['x-folder-id'] = folderId;
        }
      } else if (provider === 'gigachat') {
        // Exchange auth key for access token
        let token;
        try {
          token = await getGigaChatToken(apiKey);
        } catch (tokenErr) {
          hideTypingIndicator();
          addAssistantMessage(`Не удалось получить токен GigaChat.\n\n${tokenErr.message || tokenErr}\n\nВажно: официальный GigaChat API часто блокирует прямые запросы из браузера (CORS/сертификаты). Поэтому из PWA на iPhone он может не подключиться. Для России обычно проще подключить Yandex AI Studio.`);
          return;
        }
        headers['Authorization'] = `Bearer ${token}`;
      } else {
        headers['Authorization'] = `Bearer ${apiKey}`;
      }

      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        let errText = `Ошибка API (${response.status})`;
        try {
          const errData = await response.json();
          const msg = errData?.error?.message || errData?.message || errData?.detail;
          if (msg) errText += `: ${msg}`;
        } catch (e) {
          // ignore
        }
        hideTypingIndicator();
        addAssistantMessage(`Не удалось получить ответ от ИИ.\n\n${errText}\n\nПроверьте ключ, URL, модель и настройки провайдера. Пока можно пользоваться встроенным планировщиком.`);
        return;
      }

      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content?.trim();
      hideTypingIndicator();
      if (!content) {
        addAssistantMessage('ИИ вернул пустой ответ. Попробуйте ещё раз или уточните запрос.');
      } else {
        addAssistantMessage(content);
      }
    } catch (err) {
      console.error('AI request failed', err);
      hideTypingIndicator();
      const msg = (err && err.message) ? err.message : String(err);
      const corsHint = (provider === 'gigachat')
        ? '\n\nПохоже на блокировку браузера (CORS/сертификат). GigaChat API плохо подходит для прямых запросов из PWA. Рекомендую Yandex AI Studio или встроенный планировщик.'
        : (provider === 'yandex')
          ? '\n\nПроверьте API-ключ, Folder ID, модель и Base URL. Если это CORS/сеть — попробуйте ещё раз или используйте встроенный планировщик.'
          : '\n\nПроверьте API-ключ, Base URL и модель. Для OpenAI обычно: https://api.openai.com/v1 и модель gpt-4o-mini.';
      addAssistantMessage(`Не удалось подключиться к API.\n\n${msg}${corsHint}`);
    } finally {
      sendBtn.disabled = false;
    }
  }

  // --------------------------------------------------
  // ACTIONS
  // --------------------------------------------------
  function openSettingsModal() {
    const s = state.settings;
    const provider = s.provider || 'openai_compatible';
    openModal({
      kicker: 'НАСТРОЙКИ',
      title: 'Настройки приложения',
      body: `
        <div class="modal-section">
          <div class="modal-section-title">ИИ-ассистент</div>
          <div class="settings-note" style="margin-bottom:16px;">
            Ключ хранится локально в вашем браузере (localStorage) и используется только для запросов к указанному API. Для личного приложения это удобно, но не используйте общий/чужой компьютер.
          </div>
          <div class="form-grid">
            <div class="form-group full">
              <label class="input-label" for="settingsProvider">Сервис (провайдер)</label>
              <select id="settingsProvider" class="select">
                <option value="openai_compatible" ${provider === 'openai_compatible' ? 'selected' : ''}>OpenAI-совместимый (OpenAI, DeepSeek и др.)</option>
                <option value="yandex" ${provider === 'yandex' ? 'selected' : ''}>Yandex AI Studio (Россия)</option>
                <option value="gigachat" ${provider === 'gigachat' ? 'selected' : ''}>GigaChat Сбер (экспериментально)</option>
              </select>
              <div class="input-hint" id="providerHint"></div>
            </div>
            <div class="form-group full">
              <label class="input-label" for="settingsApiKey">API-ключ / ключ авторизации</label>
              <input type="password" id="settingsApiKey" class="input" placeholder="Вставьте ключ" value="${escapeHtml(s.apiKey || '')}" autocomplete="off">
              <div class="input-hint">Без ключа приложение работает в режиме встроенного планировщика.</div>
            </div>
            <div class="form-group" id="folderIdGroup">
              <label class="input-label" for="settingsFolderId">Folder ID (для Yandex)</label>
              <input type="text" id="settingsFolderId" class="input" placeholder="b1g..." value="${escapeHtml(s.folderId || '')}">
              <div class="input-hint">Нужен для Yandex AI Studio (ID каталога).</div>
            </div>
            <div class="form-group">
              <label class="input-label" for="settingsBaseUrl">Base URL</label>
              <input type="text" id="settingsBaseUrl" class="input" placeholder="https://api.openai.com/v1" value="${escapeHtml(s.apiBaseUrl || 'https://api.openai.com/v1')}">
            </div>
            <div class="form-group">
              <label class="input-label" for="settingsModel">Модель</label>
              <input type="text" id="settingsModel" class="input" placeholder="gpt-4o-mini" value="${escapeHtml(s.model || 'gpt-4o-mini')}">
            </div>
          </div>
          <div class="settings-note" id="providerNote" style="margin-top:14px;"></div>
        </div>
        <div class="modal-divider"></div>
        <div class="modal-section">
          <div class="modal-section-title">Профиль (быстрое редактирование)</div>
          <div class="form-grid">
            <div class="form-group">
              <label class="input-label" for="settingsName">Имя</label>
              <input type="text" id="settingsName" class="input" value="${escapeHtml(state.profile.name || '')}" placeholder="Ваше имя">
            </div>
            <div class="form-group">
              <label class="input-label" for="settingsGoal">Цель</label>
              <select id="settingsGoal" class="select">
                <option value="" ${!state.profile.goal ? 'selected' : ''}>Не выбрано</option>
                <option value="lose" ${state.profile.goal === 'lose' ? 'selected' : ''}>Похудение</option>
                <option value="gain" ${state.profile.goal === 'gain' ? 'selected' : ''}>Набор массы</option>
                <option value="tone" ${state.profile.goal === 'tone' ? 'selected' : ''}>Тонус</option>
                <option value="health" ${state.profile.goal === 'health' ? 'selected' : ''}>Здоровье/выносливость</option>
              </select>
            </div>
            <div class="form-group">
              <label class="input-label" for="settingsPlace">Где тренируетесь</label>
              <select id="settingsPlace" class="select">
                <option value="home" ${state.profile.place === 'home' ? 'selected' : ''}>Дома</option>
                <option value="gym" ${state.profile.place === 'gym' ? 'selected' : ''}>В зале</option>
                <option value="both" ${state.profile.place === 'both' ? 'selected' : ''}>Дома и в зале</option>
              </select>
            </div>
            <div class="form-group">
              <label class="input-label" for="settingsLevel">Уровень</label>
              <select id="settingsLevel" class="select">
                <option value="beginner" ${state.profile.level === 'beginner' ? 'selected' : ''}>Новичок</option>
                <option value="middle" ${state.profile.level === 'middle' ? 'selected' : ''}>Средний</option>
                <option value="advanced" ${state.profile.level === 'advanced' ? 'selected' : ''}>Опытный</option>
              </select>
            </div>
          </div>
        </div>
        <div class="modal-divider"></div>
        <div class="modal-section">
          <div class="modal-section-title">Данные</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px;">
            <button class="btn-secondary" id="exportDataBtn">Экспорт данных</button>
            <button class="btn-secondary" id="importDataBtn">Импорт данных</button>
            <input type="file" id="importDataInput" accept="application/json" style="display:none;">
          </div>
          <div class="danger-zone">
            <div style="font-weight:700; margin-bottom:6px; color:#FFD7DD;">Сброс данных</div>
            <div class="muted" style="font-size:13px; line-height:1.6; margin-bottom:12px;">Удалит профиль, планы, историю и чат с этого устройства.</div>
            <button class="btn-danger" id="resetDataBtn">Сбросить всё</button>
          </div>
        </div>
      `,
      footer: `
        <button class="btn-secondary" id="cancelSettingsBtn">Отмена</button>
        <button class="btn-primary" id="saveSettingsBtn">Сохранить</button>
      `
    });

    const providerEl = document.getElementById('settingsProvider');
    const baseUrlEl = document.getElementById('settingsBaseUrl');
    const modelEl = document.getElementById('settingsModel');
    const folderGroup = document.getElementById('folderIdGroup');
    const providerNote = document.getElementById('providerNote');
    const providerHint = document.getElementById('providerHint');

    function applyProviderUI() {
      const v = providerEl.value;
      if (v === 'yandex') {
        folderGroup.style.display = '';
        if (!baseUrlEl.value || baseUrlEl.value.includes('openai.com')) baseUrlEl.value = 'https://llm.api.cloud.yandex.net/v1';
        if (!modelEl.value || modelEl.value === 'gpt-4o-mini') modelEl.value = 'yandexgpt-lite/latest';
        providerHint.textContent = 'Для России. Нужны API-ключ и Folder ID (ID каталога).';
        providerNote.innerHTML = 'Yandex AI Studio: укажи API-ключ, Folder ID (каталог) и модель. Пример модели: <b>yandexgpt-lite/latest</b> или <b>yandexgpt/latest</b>. Если модель не сработает, попробуй формат <code>gpt://&lt;folder_id&gt;/yandexgpt-lite/latest</code>.';
      } else if (v === 'gigachat') {
        folderGroup.style.display = 'none';
        if (!baseUrlEl.value || baseUrlEl.value.includes('openai.com') || baseUrlEl.value.includes('yandex')) baseUrlEl.value = 'https://gigachat.devices.sberbank.ru/api/v1';
        if (!modelEl.value || modelEl.value === 'gpt-4o-mini' || modelEl.value.startsWith('yandex')) modelEl.value = 'GigaChat';
        providerHint.textContent = 'Экспериментально: из браузера GigaChat может блокироваться (CORS).';
        providerNote.innerHTML = 'GigaChat (Сбер): вставь <b>ключ авторизации</b> из кабинета GigaChat API. Важно: официальный GigaChat API часто блокирует прямые запросы из браузера (CORS), поэтому этот режим может не заработать в PWA. Если не заработает — лучше использовать Yandex AI Studio или встроенный планировщик.';
      } else {
        folderGroup.style.display = 'none';
        providerHint.textContent = 'Подойдёт для OpenAI, DeepSeek, OpenRouter и других совместимых сервисов.';
        providerNote.innerHTML = 'Для OpenAI обычно: Base URL <code>https://api.openai.com/v1</code>, модель <code>gpt-4o-mini</code>. Для других сервисов используй их Base URL и название модели.';
      }
    }
    providerEl.addEventListener('change', applyProviderUI);
    applyProviderUI();

    // Wire modal buttons
    document.getElementById('cancelSettingsBtn').onclick = closeModal;
    document.getElementById('saveSettingsBtn').onclick = saveSettingsFromModal;
    document.getElementById('exportDataBtn').onclick = exportData;
    document.getElementById('importDataBtn').onclick = () => document.getElementById('importDataInput').click();
    document.getElementById('importDataInput').onchange = handleImportData;
    document.getElementById('resetDataBtn').onclick = () => {
      if (confirm('Сбросить все данные MyCoach на этом устройстве?')) {
        closeModal();
        resetState();
      }
    };
  }

  function saveSettingsFromModal() {
    const provider = document.getElementById('settingsProvider').value;
    const apiKey = document.getElementById('settingsApiKey').value.trim();
    const apiBaseUrl = document.getElementById('settingsBaseUrl').value.trim() || (provider === 'yandex' ? 'https://llm.api.cloud.yandex.net/v1' : provider === 'gigachat' ? 'https://gigachat.devices.sberbank.ru/api/v1' : 'https://api.openai.com/v1');
    const model = document.getElementById('settingsModel').value.trim() || (provider === 'yandex' ? 'yandexgpt-lite/latest' : provider === 'gigachat' ? 'GigaChat' : 'gpt-4o-mini');
    const folderId = (document.getElementById('settingsFolderId')?.value || '').trim();
    const name = document.getElementById('settingsName').value.trim();
    const goal = document.getElementById('settingsGoal').value;
    const place = document.getElementById('settingsPlace').value;
    const level = document.getElementById('settingsLevel').value;

    state.settings.provider = provider;
    state.settings.apiKey = apiKey;
    state.settings.apiBaseUrl = apiBaseUrl;
    state.settings.model = model;
    state.settings.folderId = folderId;
    state.profile.name = name;
    state.profile.goal = goal;
    state.profile.place = place;
    state.profile.level = level;

    saveState();
    closeModal();
    render();
    showToast('Настройки сохранены', 'success');
  }

  function openProfileModal() {
    const p = state.profile;
    openModal({
      kicker: 'ПРОФИЛЬ',
      title: 'Ваш профиль',
      body: `
        <div class="modal-section">
          <div class="modal-section-title">Основные данные</div>
          <div class="form-grid">
            <div class="form-group">
              <label class="input-label" for="profileName">Имя</label>
              <input type="text" id="profileName" class="input" value="${escapeHtml(p.name || '')}" placeholder="Имя">
            </div>
            <div class="form-group">
              <label class="input-label" for="profileAge">Возраст</label>
              <input type="number" id="profileAge" class="input" value="${escapeHtml(p.age || '')}" placeholder="28">
            </div>
            <div class="form-group">
              <label class="input-label" for="profileSex">Пол</label>
              <select id="profileSex" class="select">
                <option value="" ${!p.sex ? 'selected' : ''}>Не указан</option>
                <option value="male" ${p.sex === 'male' ? 'selected' : ''}>Мужской</option>
                <option value="female" ${p.sex === 'female' ? 'selected' : ''}>Женский</option>
              </select>
            </div>
            <div class="form-group">
              <label class="input-label" for="profileHeight">Рост (см)</label>
              <input type="number" id="profileHeight" class="input" value="${escapeHtml(p.height || '')}" placeholder="175">
            </div>
            <div class="form-group">
              <label class="input-label" for="profileWeight">Вес (кг)</label>
              <input type="number" id="profileWeight" class="input" value="${escapeHtml(p.weight || '')}" placeholder="75" step="0.1">
            </div>
            <div class="form-group">
              <label class="input-label" for="profileGoal">Цель</label>
              <select id="profileGoal" class="select">
                <option value="" ${!p.goal ? 'selected' : ''}>Не выбрано</option>
                <option value="lose" ${p.goal === 'lose' ? 'selected' : ''}>Похудение</option>
                <option value="gain" ${p.goal === 'gain' ? 'selected' : ''}>Набор массы</option>
                <option value="tone" ${p.goal === 'tone' ? 'selected' : ''}>Тонус</option>
                <option value="health" ${p.goal === 'health' ? 'selected' : ''}>Здоровье/выносливость</option>
              </select>
            </div>
            <div class="form-group">
              <label class="input-label" for="profilePlace">Место тренировок</label>
              <select id="profilePlace" class="select">
                <option value="home" ${p.place === 'home' ? 'selected' : ''}>Дома</option>
                <option value="gym" ${p.place === 'gym' ? 'selected' : ''}>Зал</option>
                <option value="both" ${p.place === 'both' ? 'selected' : ''}>Дома и в зале</option>
              </select>
            </div>
            <div class="form-group">
              <label class="input-label" for="profileLevel">Уровень</label>
              <select id="profileLevel" class="select">
                <option value="beginner" ${p.level === 'beginner' ? 'selected' : ''}>Новичок</option>
                <option value="middle" ${p.level === 'middle' ? 'selected' : ''}>Средний</option>
                <option value="advanced" ${p.level === 'advanced' ? 'selected' : ''}>Опытный</option>
              </select>
            </div>
            <div class="form-group">
              <label class="input-label" for="profileActivity">Активность в быту</label>
              <select id="profileActivity" class="select">
                <option value="sedentary" ${p.activityLevel === 'sedentary' ? 'selected' : ''}>Сидячая</option>
                <option value="light" ${p.activityLevel === 'light' ? 'selected' : ''}>Лёгкая</option>
                <option value="moderate" ${p.activityLevel === 'moderate' ? 'selected' : ''}>Умеренная</option>
                <option value="active" ${p.activityLevel === 'active' ? 'selected' : ''}>Высокая</option>
                <option value="very_active" ${p.activityLevel === 'very_active' ? 'selected' : ''}>Очень высокая</option>
              </select>
            </div>
            <div class="form-group">
              <label class="input-label" for="profileSleep">Сон (часов)</label>
              <input type="number" id="profileSleep" class="input" value="${escapeHtml(p.sleepHours || '')}" placeholder="7.5" step="0.5">
            </div>
          </div>
        </div>
        <div class="modal-section">
          <div class="modal-section-title">Здоровье и питание</div>
          <div class="form-grid">
            <div class="form-group full">
              <label class="input-label" for="profileHealth">Ограничения по здоровью / травмы</label>
              <textarea id="profileHealth" class="input textarea" rows="3" placeholder="Например: болит поясница, нельзя прыжки, проблемы с коленом">${escapeHtml(p.healthIssues || '')}</textarea>
            </div>
            <div class="form-group full">
              <label class="input-label" for="profileDiet">Ограничения по питанию / предпочтения</label>
              <textarea id="profileDiet" class="input textarea" rows="3" placeholder="Например: без лактозы, не ем свинину, люблю простые продукты">${escapeHtml(p.dietRestrictions || '')}</textarea>
            </div>
            <div class="form-group full">
              <label class="input-label" for="profileFoodPrefs">Предпочтения в еде (необязательно)</label>
              <input type="text" id="profileFoodPrefs" class="input" value="${escapeHtml(p.foodPrefs || '')}" placeholder="Например: люблю курицу, гречку, творог">
            </div>
          </div>
        </div>
        <div class="settings-note">
          Совет: если хотите, чтобы ассистент сам уточнил детали — нажмите «Пройти онбординг в чате». 
        </div>
      `,
      footer: `
        <button class="btn-secondary" id="profileOnboardingBtn">Онбординг в чате</button>
        <button class="btn-primary" id="saveProfileBtn">Сохранить профиль</button>
      `
    });

    document.getElementById('saveProfileBtn').onclick = saveProfileFromModal;
    document.getElementById('profileOnboardingBtn').onclick = () => {
      closeModal();
      setActiveTab('chat');
      if (state.profile.onboardingDone) {
        addAssistantMessage('Хотите пройти онбординг заново? Напишите "да, начать заново" — я сброшу анкету и задам вопросы сначала. Или просто напишите, что нужно изменить.');
      } else {
        startOnboardingChat();
      }
    };
  }

  function saveProfileFromModal() {
    const g = (id) => document.getElementById(id);
    state.profile.name = g('profileName').value.trim();
    state.profile.age = g('profileAge').value.trim();
    state.profile.sex = g('profileSex').value;
    state.profile.height = g('profileHeight').value.trim();
    state.profile.weight = g('profileWeight').value.trim();
    state.profile.goal = g('profileGoal').value;
    state.profile.place = g('profilePlace').value;
    state.profile.level = g('profileLevel').value;
    state.profile.activityLevel = g('profileActivity').value;
    state.profile.sleepHours = g('profileSleep').value.trim();
    state.profile.healthIssues = g('profileHealth').value.trim();
    state.profile.dietRestrictions = g('profileDiet').value.trim();
    state.profile.foodPrefs = g('profileFoodPrefs').value.trim();

    // Recalculate targets when profile is saved
    state.nutrition.targets = calculateNutritionTargets(state.profile);
    if (!state.profile.onboardingDone && state.profile.name && state.profile.goal) {
      // don't auto-complete onboarding, but mark as partially set
    }

    saveState();
    closeModal();
    render();
    showToast('Профиль сохранён', 'success');
  }

  function exportData() {
    try {
      const data = JSON.stringify(state, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mycoach-backup-${todayISO()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Файл экспорта скачан', 'success');
    } catch (e) {
      console.error(e);
      showToast('Не удалось экспортировать данные', 'error');
    }
  }

  function handleImportData(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || !parsed.profile || !parsed.workouts) {
          throw new Error('Invalid format');
        }
        state = mergeWithDefaults(parsed, createDefaultState());
        saveState(true);
        closeModal();
        render();
        showToast('Данные импортированы', 'success');
      } catch (e) {
        console.error(e);
        showToast('Не удалось импортировать файл', 'error');
      }
    };
    reader.readAsText(file);
  }

  function openAddWeightModal() {
    const today = todayISO();
    openModal({
      kicker: 'ПРОГРЕСС',
      title: 'Добавить вес',
      body: `
        <div class="form-grid">
          <div class="form-group">
            <label class="input-label" for="weightDate">Дата</label>
            <input type="date" id="weightDate" class="input" value="${today}">
          </div>
          <div class="form-group">
            <label class="input-label" for="weightValue">Вес (кг)</label>
            <input type="number" id="weightValue" class="input" step="0.1" placeholder="75.0" value="${escapeHtml(state.profile.weight || '')}">
          </div>
          <div class="form-group full">
            <label class="input-label" for="weightNote">Заметка (необязательно)</label>
            <input type="text" id="weightNote" class="input" placeholder="Например: утро, после тренировки">
          </div>
        </div>
      `,
      footer: `
        <button class="btn-secondary" id="cancelWeightBtn">Отмена</button>
        <button class="btn-primary" id="saveWeightBtn">Сохранить</button>
      `
    });
    document.getElementById('cancelWeightBtn').onclick = closeModal;
    document.getElementById('saveWeightBtn').onclick = () => {
      const date = document.getElementById('weightDate').value || todayISO();
      const value = parseNumber(document.getElementById('weightValue').value);
      const note = document.getElementById('weightNote').value.trim();
      if (!value || value < 20 || value > 300) {
        showToast('Введите корректный вес', 'error');
        return;
      }
      // Update or add
      const existing = state.progress.weight.find(w => w.date === date);
      if (existing) { existing.value = value; existing.note = note; }
      else state.progress.weight.push({ date, value, note });
      state.progress.weight.sort((a,b) => a.date.localeCompare(b.date));
      // also update profile weight to latest
      state.profile.weight = String(value);
      saveState();
      closeModal();
      render();
      showToast('Вес сохранён', 'success');
    };
  }

  function openAddMeasurementModal() {
    const today = todayISO();
    const last = (state.progress.measurements || []).slice(-1)[0] || {};
    openModal({
      kicker: 'ПРОГРЕСС',
      title: 'Добавить замеры',
      body: `
        <div class="form-grid">
          <div class="form-group">
            <label class="input-label" for="measDate">Дата</label>
            <input type="date" id="measDate" class="input" value="${today}">
          </div>
          <div class="form-group">
            <label class="input-label" for="measChest">Грудь (см)</label>
            <input type="number" id="measChest" class="input" step="0.1" value="${escapeHtml(last.chest || '')}" placeholder="95">
          </div>
          <div class="form-group">
            <label class="input-label" for="measWaist">Талия (см)</label>
            <input type="number" id="measWaist" class="input" step="0.1" value="${escapeHtml(last.waist || '')}" placeholder="80">
          </div>
          <div class="form-group">
            <label class="input-label" for="measHips">Бёдра (см)</label>
            <input type="number" id="measHips" class="input" step="0.1" value="${escapeHtml(last.hips || '')}" placeholder="95">
          </div>
          <div class="form-group">
            <label class="input-label" for="measArm">Рука (см)</label>
            <input type="number" id="measArm" class="input" step="0.1" value="${escapeHtml(last.arm || '')}" placeholder="34">
          </div>
          <div class="form-group">
            <label class="input-label" for="measLeg">Бедро (см)</label>
            <input type="number" id="measLeg" class="input" step="0.1" value="${escapeHtml(last.leg || '')}" placeholder="56">
          </div>
        </div>
      `,
      footer: `
        <button class="btn-secondary" id="cancelMeasBtn">Отмена</button>
        <button class="btn-primary" id="saveMeasBtn">Сохранить</button>
      `
    });
    document.getElementById('cancelMeasBtn').onclick = closeModal;
    document.getElementById('saveMeasBtn').onclick = () => {
      const date = document.getElementById('measDate').value || todayISO();
      const entry = {
        date,
        chest: parseNumber(document.getElementById('measChest').value),
        waist: parseNumber(document.getElementById('measWaist').value),
        hips: parseNumber(document.getElementById('measHips').value),
        arm: parseNumber(document.getElementById('measArm').value),
        leg: parseNumber(document.getElementById('measLeg').value),
      };
      if (!entry.chest && !entry.waist && !entry.hips && !entry.arm && !entry.leg) {
        showToast('Введите хотя бы один замер', 'error');
        return;
      }
      const existing = state.progress.measurements.find(m => m.date === date);
      if (existing) Object.assign(existing, entry);
      else state.progress.measurements.push(entry);
      state.progress.measurements.sort((a,b) => a.date.localeCompare(b.date));
      saveState();
      closeModal();
      render();
      showToast('Замеры сохранены', 'success');
    };
  }

  function openQuickAddModal() {
    openModal({
      kicker: 'БЫСТРО',
      title: 'Что добавить?',
      body: `
        <div style="display:grid; gap:10px;">
          <button class="quick-action-btn" id="qaAddWeight" style="width:100%;">
            <span class="qa-icon">${icon('scale')}</span>
            <span>Записать вес</span>
          </button>
          <button class="quick-action-btn" id="qaAddMeas" style="width:100%;">
            <span class="qa-icon">${icon('chart')}</span>
            <span>Записать замеры</span>
          </button>
          <button class="quick-action-btn" id="qaAddWater" style="width:100%;">
            <span class="qa-icon">${icon('water')}</span>
            <span>Добавить стакан воды (+250 мл)</span>
          </button>
          <button class="quick-action-btn" id="qaStartWorkout" style="width:100%;">
            <span class="qa-icon">${icon('dumbbell')}</span>
            <span>Открыть тренировку на сегодня</span>
          </button>
          <button class="quick-action-btn" id="qaAskCoach" style="width:100%;">
            <span class="qa-icon">${icon('spark')}</span>
            <span>Спросить ассистента</span>
          </button>
        </div>
      `,
      footer: ``
    });
    document.getElementById('qaAddWeight').onclick = () => { closeModal(); openAddWeightModal(); };
    document.getElementById('qaAddMeas').onclick = () => { closeModal(); openAddMeasurementModal(); };
    document.getElementById('qaAddWater').onclick = () => { addWater(250); closeModal(); };
    document.getElementById('qaStartWorkout').onclick = () => { closeModal(); openTodayWorkout(); };
    document.getElementById('qaAskCoach').onclick = () => { closeModal(); setActiveTab('chat'); };
  }

  function addWater(amountMl) {
    const today = todayISO();
    const current = state.nutrition.waterLog[today] || 0;
    state.nutrition.waterLog[today] = Math.max(0, current + amountMl);
    saveState();
    renderToday();
    renderNutritionTargets(); // in case we show water somewhere else later
  }

  function setWaterFromCup(index) {
    const today = todayISO();
    const cupSize = 250;
    const current = state.nutrition.waterLog[today] || 0;
    const currentCups = Math.floor(current / cupSize);
    // If clicking a filled cup that is the last filled, unfill it. Otherwise fill up to that cup.
    let newCups;
    if (index < currentCups) {
      // clicking on an already filled cup: set to that index (remove this and after)
      newCups = index;
    } else {
      newCups = index + 1;
    }
    state.nutrition.waterLog[today] = newCups * cupSize;
    saveState();
    renderToday();
  }

  function saveWellness() {
    const today = todayISO();
    const note = document.getElementById('wellnessNote').value.trim();
    const existing = state.progress.wellness.find(w => w.date === today);
    const activeMoodBtn = document.querySelector('.mood-btn.active[data-energy]');
    const energy = activeMoodBtn ? Number(activeMoodBtn.dataset.energy) : (existing?.energy || null);
    if (!existing) {
      state.progress.wellness.push({ date: today, energy, note });
    } else {
      existing.energy = energy;
      existing.note = note;
    }
    state.progress.wellness.sort((a,b) => a.date.localeCompare(b.date));
    saveState();
    renderProgress();
    showToast('Самочувствие сохранено', 'success');
  }

  function setEnergy(energy) {
    const today = todayISO();
    const existing = state.progress.wellness.find(w => w.date === today);
    const note = document.getElementById('wellnessNote').value.trim();
    if (!existing) {
      state.progress.wellness.push({ date: today, energy, note });
    } else {
      existing.energy = energy;
      existing.note = note;
    }
    state.progress.wellness.sort((a,b) => a.date.localeCompare(b.date));
    saveState();
    renderToday();
    renderProgress();
  }

  function openTodayWorkout() {
    const day = getTodayPlanDay();
    if (day) {
      state.workouts.activeDayId = day.id;
      state.ui.selectedWeekDayIndex = day.dayIndex;
      saveState();
    }
    setActiveTab('workouts');
    renderWorkouts();
  }

  function getDateForDayIndex(dayIndex) {
    const week = getWeekDates(new Date());
    const found = week.find(d => d.index === dayIndex);
    return found ? found.iso : todayISO();
  }

  function startWorkout() {
    const day = getSelectedPlanDay();
    if (!day) return;
    state.workouts.activeSession = {
      dayId: day.id,
      startedAt: Date.now(),
      date: getDateForDayIndex(day.dayIndex)
    };
    // Keep existing checks (user may continue)
    saveState();
    renderWorkouts();
    showToast('Тренировка начата. Отмечайте подходы по мере выполнения.', 'success');
    // scroll to session panel on mobile
    const sessionBox = document.querySelector('.session-box');
    if (sessionBox && window.innerWidth < 980) {
      sessionBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function finishWorkout() {
    const day = getActiveSessionDay() || getSelectedPlanDay();
    if (!day) return;
    const date = getDateForDayIndex(day.dayIndex);
    const totalSets = day.exercises.reduce((sum, ex) => sum + (ex.doneSets?.length || ex.sets || 0), 0);
    const completedSets = day.exercises.reduce((sum, ex) => sum + (ex.doneSets || []).filter(Boolean).length, 0);

    // Save note
    const noteEl = document.getElementById('sessionNote');
    if (noteEl) day.sessionNote = noteEl.value.trim();

    // Record history (one per day per workout title)
    const existing = state.workouts.history.find(h => h.date === date && h.dayId === day.id);
    const record = {
      id: existing?.id || uid('hist'),
      date: date,
      dayId: day.id,
      title: day.title,
      place: day.place,
      durationMin: day.durationMin,
      totalSets,
      completedSets,
      note: day.sessionNote || '',
      completedAt: Date.now()
    };
    if (existing) Object.assign(existing, record);
    else state.workouts.history.push(record);
    state.workouts.history.sort((a,b) => (a.date + String(a.completedAt || '')).localeCompare(b.date + String(b.completedAt || '')));

    state.workouts.activeSession = null;
    saveState();
    render();
    showToast('Тренировка сохранена в историю', 'success');
  }

  function resetSession() {
    const day = getSelectedPlanDay();
    if (!day) return;
    if (!confirm('Сбросить отметки подходов для этой тренировки?')) return;
    day.exercises.forEach(ex => {
      ex.doneSets = Array(ex.sets || (ex.doneSets?.length || 3)).fill(false);
      if (!Array.isArray(ex.setData) || ex.setData.length !== ex.doneSets.length) {
        ex.setData = Array.from({ length: ex.doneSets.length }, () => ({ reps: '', weight: '' }));
      }
    });
    day.sessionNote = '';
    state.workouts.activeSession = null;
    saveState();
    renderWorkouts();
    renderToday();
    showToast('Отметки тренировки сброшены', 'success');
  }

  function toggleSet(dayId, exId, setIndex) {
    const day = state.workouts.plan.days.find(d => d.id === dayId);
    if (!day) return;
    const ex = day.exercises.find(e => e.id === exId);
    if (!ex) return;
    if (!Array.isArray(ex.doneSets)) ex.doneSets = Array(ex.sets || 3).fill(false);
    ex.doneSets[setIndex] = !ex.doneSets[setIndex];
    saveState();
    renderWorkouts();
    renderToday();

    // Auto-start rest timer when a set is marked done
    if (ex.doneSets[setIndex]) {
      resetTimer(ex.restSec || 60);
      startTimer();
    }
  }

  function updateSetData(dayId, exId, setIndex, field, value) {
    const day = state.workouts.plan.days.find(d => d.id === dayId);
    if (!day) return;
    const ex = day.exercises.find(e => e.id === exId);
    if (!ex) return;
    if (!Array.isArray(ex.setData)) ex.setData = Array.from({ length: ex.sets || 3 }, () => ({ reps: '', weight: '' }));
    if (!ex.setData[setIndex]) ex.setData[setIndex] = { reps: '', weight: '' };
    ex.setData[setIndex][field] = value;
    saveState();
  }

  function toggleExerciseExpanded(dayId, exId) {
    const day = state.workouts.plan.days.find(d => d.id === dayId);
    if (!day) return;
    const ex = day.exercises.find(e => e.id === exId);
    if (!ex) return;
    ex._expanded = !ex._expanded;
    // don't save expanded state necessarily, but harmless
    renderSelectedWorkoutDay();
    renderSessionPanel();
    injectIcons(document.getElementById('exerciseList'));
  }

  function toggleFavoriteExercise(exerciseId) {
    if (!exerciseId) return;
    const favs = state.workouts.favorites;
    const idx = favs.indexOf(exerciseId);
    if (idx >= 0) favs.splice(idx, 1);
    else favs.push(exerciseId);
    saveState();
    renderWorkouts();
  }

  function swapExercise(dayId, exId) {
    const day = state.workouts.plan.days.find(d => d.id === dayId);
    if (!day) return;
    const ex = day.exercises.find(e => e.id === exId);
    if (!ex) return;
    const base = getExerciseById(ex.exerciseId);
    const muscle = (base?.muscle || ex.muscle || '').toLowerCase();
    const place = day.place || state.profile.place || 'home';

    // Find alternatives: same place compatibility, different id, similar muscle group
    let candidates = EXERCISE_LIBRARY.filter(e => e.id !== ex.exerciseId && (e.place.includes(place) || e.place.includes('home')));
    // score by muscle overlap
    const muscleWords = muscle.split(/[^a-zа-яё]+/i).filter(w => w.length > 3);
    candidates = candidates.map(c => {
      const cMuscle = (c.muscle || '').toLowerCase();
      let score = 0;
      muscleWords.forEach(w => { if (cMuscle.includes(w)) score += 2; });
      if (c.place.includes(place)) score += 1;
      return { c, score };
    }).sort((a,b) => b.score - a.score).slice(0, 8).map(x => x.c);

    if (candidates.length === 0) {
      showToast('Не нашлось альтернатив. Попросите ассистента подобрать замену.', 'error');
      return;
    }

    openModal({
      kicker: 'ЗАМЕНА УПРАЖНЕНИЯ',
      title: `Заменить: ${ex.name}`,
      body: `
        <p class="muted" style="margin-bottom:16px; font-size:14px; line-height:1.6;">Выберите альтернативу. Учитывайте своё самочувствие и ограничения.</p>
        <div style="display:grid; gap:10px;">
          ${candidates.map(c => `
            <button class="quick-action-btn" data-swap-to="${c.id}" style="width:100%; align-items:flex-start;">
              <span class="qa-icon">${icon('swap')}</span>
              <span style="min-width:0;">
                <div style="font-weight:700; margin-bottom:3px;">${escapeHtml(c.name)}</div>
                <div style="font-size:12px; color:var(--text-muted); line-height:1.5;">${escapeHtml(c.muscle)} · ${escapeHtml(c.defaultSets)} × ${escapeHtml(c.defaultReps)}</div>
              </span>
            </button>
          `).join('')}
        </div>
      `,
      footer: `<button class="btn-secondary" id="cancelSwapBtn">Отмена</button>`
    });
    document.getElementById('cancelSwapBtn').onclick = closeModal;
    document.querySelectorAll('[data-swap-to]').forEach(btn => {
      btn.onclick = () => {
        const newId = btn.getAttribute('data-swap-to');
        const newBase = getExerciseById(newId);
        if (!newBase) return;
        ex.exerciseId = newBase.id;
        ex.name = newBase.name;
        ex.muscle = newBase.muscle;
        ex.sets = newBase.defaultSets || ex.sets;
        ex.reps = newBase.defaultReps || ex.reps;
        ex.restSec = newBase.restSec || ex.restSec;
        ex.doneSets = Array(ex.sets).fill(false);
        ex.setData = Array.from({ length: ex.sets }, () => ({ reps: '', weight: '' }));
        ex._expanded = true;
        saveState();
        closeModal();
        renderWorkouts();
        showToast('Упражнение заменено', 'success');
      };
    });
  }

  function swapDayPlace() {
    const day = getSelectedPlanDay();
    if (!day) return;
    // Toggle place for this day and replace exercises with matching ones
    const newPlace = day.place === 'gym' ? 'home' : 'gym';
    day.place = newPlace;
    day.title = day.title.replace(/\(дом\)|\(зал\)/gi, '').trim();
    // Replace exercises where possible
    day.exercises = day.exercises.map(ex => {
      const base = getExerciseById(ex.exerciseId);
      if (base && base.place.includes(newPlace)) return ex; // compatible
      // find alternative
      const alt = EXERCISE_LIBRARY.find(e => e.place.includes(newPlace) && (e.muscle || '').split(',')[0] === (base?.muscle || '').split(',')[0] && e.id !== ex.exerciseId)
        || EXERCISE_LIBRARY.find(e => e.place.includes(newPlace) && e.id !== ex.exerciseId);
      if (!alt) return ex;
      return {
        ...ex,
        exerciseId: alt.id,
        name: alt.name,
        muscle: alt.muscle,
        sets: alt.defaultSets || ex.sets,
        reps: alt.defaultReps || ex.reps,
        restSec: alt.restSec || ex.restSec,
        doneSets: Array(alt.defaultSets || ex.sets).fill(false),
        setData: Array.from({ length: alt.defaultSets || ex.sets }, () => ({ reps: '', weight: '' })),
        tags: alt.tags || []
      };
    });
    day.note = (day.note ? day.note + ' ' : '') + `(Адаптировано под ${newPlace === 'gym' ? 'зал' : 'дом'}.)`;
    saveState();
    renderWorkouts();
    showToast(`День адаптирован под ${newPlace === 'gym' ? 'зал' : 'дом'}`, 'success');
  }

  function generateWorkoutPlan() {
    const wasDone = state.workouts.history.length > 0;
    if (wasDone && !confirm('Собрать новый план на неделю? История тренировок сохранится, а текущий план будет заменён.')) {
      return;
    }
    state.workouts.plan = buildDefaultWorkoutPlan(state.profile);
    const todayDay = state.workouts.plan.days.find(d => d.dayIndex === weekdayIndex(new Date()));
    state.workouts.activeDayId = (todayDay || state.workouts.plan.days[0]).id;
    state.ui.selectedWeekDayIndex = weekdayIndex(new Date());
    saveState();
    render();
    showToast('План тренировок обновлён', 'success');
  }

  function generateNutritionPlan() {
    state.nutrition.targets = calculateNutritionTargets(state.profile);
    state.nutrition.plan = buildDefaultNutritionPlan(state.nutrition.targets, state.profile);
    const existing = state.nutrition.shoppingList || [];
    const fresh = buildShoppingListFromPlan(state.nutrition.plan);
    const checkedNames = new Set(existing.filter(i => i.checked).map(i => i.name.toLowerCase()));
    fresh.forEach(i => { if (checkedNames.has(i.name.toLowerCase())) i.checked = true; });
    // keep custom items
    existing.forEach(i => {
      if (!fresh.find(f => f.name.toLowerCase() === i.name.toLowerCase())) {
        fresh.push(i);
      }
    });
    state.nutrition.shoppingList = fresh;
    saveState();
    render();
    showToast('Меню и КБЖУ обновлены', 'success');
  }

  function recalcNutritionTargets() {
    state.nutrition.targets = calculateNutritionTargets(state.profile);
    if (state.nutrition.plan) {
      state.nutrition.plan.targets = state.nutrition.targets;
    }
    saveState();
    renderNutrition();
    renderToday();
    showToast('КБЖУ пересчитаны по профилю', 'success');
  }

  function toggleMeal(mealId) {
    const today = todayISO();
    if (!state.nutrition.mealChecks[today]) state.nutrition.mealChecks[today] = {};
    state.nutrition.mealChecks[today][mealId] = !state.nutrition.mealChecks[today][mealId];
    saveState();
    renderNutrition();
    renderToday();
  }

  function swapMeal(mealId, mealType) {
    const plan = state.nutrition.plan;
    if (!plan) return;
    const meal = plan.meals.find(m => m.id === mealId);
    if (!meal) return;

    // Simple alternatives by type
    const alternatives = getMealAlternatives(meal.type, state.profile.goal);
    openModal({
      kicker: 'ЗАМЕНА БЛЮДА',
      title: `Заменить: ${meal.type}`,
      body: `
        <p class="muted" style="margin-bottom:16px; font-size:14px; line-height:1.6;">Выберите вариант или попросите ассистента подобрать замену под ваши ограничения.</p>
        <div style="display:grid; gap:10px;">
          ${alternatives.map((alt, i) => `
            <button class="quick-action-btn" data-meal-alt="${i}" style="width:100%; align-items:flex-start;">
              <span class="qa-icon">${icon('nutrition')}</span>
              <span style="min-width:0;">
                <div style="font-weight:700; margin-bottom:3px;">${escapeHtml(alt.name)}</div>
                <div style="font-size:12px; color:var(--text-muted); line-height:1.5;">${escapeHtml(alt.description)}</div>
                <div style="font-size:12px; color:#DCE3EE; margin-top:4px;">${alt.calories} ккал · Б${alt.protein} / Ж${alt.fat} / У${alt.carbs}</div>
              </span>
            </button>
          `).join('')}
        </div>
      `,
      footer: `
        <button class="btn-secondary" id="cancelMealSwapBtn">Отмена</button>
        <button class="btn-primary" id="askMealSwapBtn">Спросить ассистента</button>
      `
    });
    document.getElementById('cancelMealSwapBtn').onclick = closeModal;
    document.getElementById('askMealSwapBtn').onclick = () => {
      closeModal();
      setActiveTab('chat');
      setChatInputValue(`Замени "${meal.type}: ${meal.name}" на другой вариант с похожим КБЖУ. Учти мои ограничения: ${state.profile.dietRestrictions || 'нет'}.`);
    };
    document.querySelectorAll('[data-meal-alt]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute('data-meal-alt'));
        const alt = alternatives[idx];
        if (!alt) return;
        meal.name = alt.name;
        meal.description = alt.description;
        meal.calories = alt.calories;
        meal.protein = alt.protein;
        meal.fat = alt.fat;
        meal.carbs = alt.carbs;
        meal.ingredients = alt.ingredients || meal.ingredients;
        // update totals
        plan.totals = plan.meals.reduce((acc, m) => {
          acc.calories += m.calories || 0; acc.protein += m.protein || 0; acc.fat += m.fat || 0; acc.carbs += m.carbs || 0; return acc;
        }, { calories: 0, protein: 0, fat: 0, carbs: 0 });
        saveState();
        closeModal();
        renderNutrition();
        renderToday();
        showToast('Блюдо заменено', 'success');
      };
    });
  }

  function getMealAlternatives(type, goal) {
    const isGain = goal === 'gain';
    const isLose = goal === 'lose';
    const t = (type || '').toLowerCase();
    if (t.includes('завтрак')) {
      return [
        { name: 'Омлет с овощами и тостом', description: '2-3 яйца, помидоры/шпинат, цельнозерновой тост. Быстро и сытно.', calories: isGain ? 560 : 420, protein: 30, fat: 22, carbs: isGain ? 55 : 30, ingredients: ['Яйца', 'Овощи', 'Цельнозерновой хлеб', 'Масло'] },
        { name: 'Творог с бананом и мёдом', description: 'Творог, банан, немного мёда и орехов. Хороший белковый завтрак.', calories: isGain ? 520 : 360, protein: 32, fat: 14, carbs: isGain ? 60 : 35, ingredients: ['Творог', 'Банан', 'Мёд', 'Орехи'] },
        { name: 'Гречневая каша с яйцом и овощами', description: 'Гречка, яйцо, огурец/зелень. Простой и сбалансированный вариант.', calories: isGain ? 580 : 400, protein: 24, fat: 16, carbs: isGain ? 70 : 45, ingredients: ['Гречка', 'Яйца', 'Овощи', 'Масло'] },
      ];
    }
    if (t.includes('обед')) {
      return [
        { name: 'Индейка с рисом и овощами', description: 'Филе индейки, рис, тушёные/свежие овощи.', calories: isGain ? 720 : 500, protein: 45, fat: 16, carbs: isGain ? 90 : 55, ingredients: ['Индейка', 'Рис', 'Овощи', 'Масло'] },
        { name: 'Говядина/курица с картофелем и салатом', description: 'Запечённое мясо, картофель, салат из овощей.', calories: isGain ? 760 : 520, protein: 42, fat: 20, carbs: isGain ? 85 : 50, ingredients: ['Говядина или курица', 'Картофель', 'Овощи', 'Зелень'] },
        { name: 'Паста с тунцом и овощами', description: 'Цельнозерновая паста, тунец, томаты/шпинат, немного масла.', calories: isGain ? 700 : 480, protein: 38, fat: 14, carbs: isGain ? 95 : 58, ingredients: ['Паста', 'Тунец', 'Томаты', 'Шпинат'] },
      ];
    }
    if (t.includes('перекус')) {
      return [
        { name: 'Йогурт с ягодами', description: 'Греческий йогурт и ягоды/фрукты.', calories: isLose ? 180 : 260, protein: 20, fat: 6, carbs: 25, ingredients: ['Греческий йогурт', 'Ягоды'] },
        { name: 'Протеиновый коктейль + банан', description: 'Удобный перекус после тренировки или в дороге.', calories: isGain ? 380 : 280, protein: 30, fat: 5, carbs: 45, ingredients: ['Молоко/вода', 'Протеин (по желанию)', 'Банан'] },
        { name: 'Орехи и яблоко', description: 'Быстрый перекус: клетчатка + полезные жиры.', calories: 250, protein: 6, fat: 14, carbs: 24, ingredients: ['Яблоко', 'Орехи'] },
      ];
    }
    if (t.includes('ужин')) {
      return [
        { name: 'Лосось с овощами и рисом', description: 'Запечённый лосось, овощи, небольшая порция риса.', calories: isGain ? 650 : 480, protein: 38, fat: 24, carbs: isGain ? 55 : 25, ingredients: ['Лосось', 'Овощи', 'Рис', 'Лимон'] },
        { name: 'Омлет/яичница с овощами', description: 'Яйца, овощи, зелень. Лёгкий ужин.', calories: isLose ? 320 : 420, protein: 28, fat: 22, carbs: 12, ingredients: ['Яйца', 'Овощи', 'Зелень'] },
        { name: 'Творожная миска с ягодами', description: 'Творог, ягоды, немного орехов. Хорошо, если хочется лёгкий ужин.', calories: isLose ? 300 : 420, protein: 30, fat: 12, carbs: 28, ingredients: ['Творог', 'Ягоды', 'Орехи'] },
      ];
    }
    // default / extra
    return [
      { name: 'Кефир и фрукт', description: 'Лёгкий перекус перед сном или между приёмами пищи.', calories: 220, protein: 12, fat: 4, carbs: 28, ingredients: ['Кефир', 'Фрукт'] },
      { name: 'Смузи (йогурт + ягоды + банан)', description: 'Быстрый вариант, удобно после тренировки.', calories: 320, protein: 18, fat: 6, carbs: 48, ingredients: ['Йогурт', 'Ягоды', 'Банан'] },
      { name: 'Хумус с овощами и хлебцами', description: 'Сытный растительный перекус.', calories: 300, protein: 10, fat: 12, carbs: 36, ingredients: ['Хумус', 'Овощи', 'Хлебцы'] },
    ];
  }

  function setChatInputValue(text) {
    const input = document.getElementById('chatInput');
    input.value = text;
    input.focus();
    autoResizeChatInput();
  }

  function autoResizeChatInput() {
    const input = document.getElementById('chatInput');
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 160) + 'px';
  }

  async function handleSendChat() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    autoResizeChatInput();
    await sendChatMessage(text);
  }

  function bindEvents() {
    // Tab navigation
    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        if (tab) setActiveTab(tab);
      });
    });

    // Topbar buttons
    document.getElementById('settingsTopBtn').addEventListener('click', openSettingsModal);
    document.getElementById('sidebarSettingsBtn').addEventListener('click', openSettingsModal);
    document.getElementById('profileTopBtn').addEventListener('click', openProfileModal);
    document.getElementById('sidebarProfile').addEventListener('click', openProfileModal);
    document.getElementById('quickAddBtn').addEventListener('click', openQuickAddModal);

    // Hero buttons
    document.getElementById('heroPrimaryBtn').addEventListener('click', () => {
      if (!state.profile.onboardingDone) {
        setActiveTab('chat');
        if (state.chat.messages.length === 0) startOnboardingChat();
        else if (isOnboardingActive()) { /* already in progress */ }
        else startOnboardingChat();
        return;
      }
      const day = getTodayPlanDay();
      if (day && !day.isRest) {
        openTodayWorkout();
        startWorkout();
      } else {
        setActiveTab('chat');
      }
    });
    document.getElementById('heroSecondaryBtn').addEventListener('click', () => {
      if (!state.profile.onboardingDone) {
        openTodayWorkout();
      } else {
        setActiveTab('chat');
      }
    });

    // Today quick links
    document.getElementById('todayWorkoutOpenBtn').addEventListener('click', openTodayWorkout);
    document.getElementById('todayNutritionOpenBtn').addEventListener('click', () => setActiveTab('nutrition'));

    // Quick prompts
    document.querySelectorAll('[data-quick-prompt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const prompt = btn.getAttribute('data-quick-prompt');
        if (!prompt) return;
        setActiveTab('chat');
        if (prompt.toLowerCase().includes('проведи онбординг') || (prompt.toLowerCase().includes('онбординг') && prompt.toLowerCase().includes('вопрос'))) {
          if (!state.profile.onboardingDone) {
            startOnboardingChat();
            scrollChatToBottom();
            return;
          } else {
            addUserMessage(prompt);
            addAssistantMessage('Могу заново пройти настройку профиля и пересобрать план. Напишите "да, начать заново", если хотите сбросить анкету и пройти онбординг сначала. Или просто напишите, что нужно изменить (цель, здоровье, питание, место тренировок).');
            return;
          }
        }
        setChatInputValue(prompt);
      });
    });

    // Water
    document.getElementById('addWaterBtn').addEventListener('click', () => addWater(250));
    document.getElementById('waterCups').addEventListener('click', (e) => {
      const cup = e.target.closest('.water-cup');
      if (!cup) return;
      const index = Number(cup.getAttribute('data-cup-index'));
      setWaterFromCup(index);
    });

    // Wellness
    document.querySelectorAll('.mood-btn[data-energy]').forEach(btn => {
      btn.addEventListener('click', () => {
        setEnergy(Number(btn.getAttribute('data-energy')));
      });
    });
    document.getElementById('saveWellnessBtn').addEventListener('click', saveWellness);

    // Workouts
    document.getElementById('generateWorkoutPlanBtn').addEventListener('click', generateWorkoutPlan);
    document.getElementById('startWorkoutBtn').addEventListener('click', startWorkout);
    document.getElementById('finishWorkoutBtn').addEventListener('click', finishWorkout);
    document.getElementById('resetSessionBtn').addEventListener('click', resetSession);
    document.getElementById('swapWorkoutModeBtn').addEventListener('click', swapDayPlace);

    // Place toggle
    document.querySelectorAll('#placeToggle .segmented-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const place = btn.getAttribute('data-place');
        state.profile.place = place;
        saveState();
        renderPlaceToggle();
        // Also update plan's mode label (not regenerating automatically to avoid surprise)
        showToast(`Режим профиля: ${place === 'home' ? 'дом' : place === 'gym' ? 'зал' : 'оба'}. Нажмите «Собрать план», чтобы перестроить программу.`, 'success');
      });
    });

    // Week strip (delegation)
    document.getElementById('weekStrip').addEventListener('click', (e) => {
      const card = e.target.closest('.day-card');
      if (!card) return;
      const dayId = card.getAttribute('data-day-id');
      const dayIndex = Number(card.getAttribute('data-day-index'));
      if (dayId) {
        state.workouts.activeDayId = dayId;
        state.ui.selectedWeekDayIndex = dayIndex;
        saveState();
        renderWorkouts();
      }
    });

    // Exercise list delegation
    document.getElementById('exerciseList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const dayId = btn.getAttribute('data-day-id');
      const exId = btn.getAttribute('data-ex-id');
      const exerciseId = btn.getAttribute('data-exercise-id');

      if (action === 'toggle-exercise') {
        toggleExerciseExpanded(dayId, exId);
      } else if (action === 'toggle-set') {
        const setIndex = Number(btn.getAttribute('data-set-index'));
        toggleSet(dayId, exId, setIndex);
      } else if (action === 'toggle-favorite-ex') {
        toggleFavoriteExercise(exerciseId);
      } else if (action === 'swap-exercise') {
        swapExercise(dayId, exId);
      }
    });

    // Exercise set inputs (delegation)
    document.getElementById('exerciseList').addEventListener('input', (e) => {
      const input = e.target.closest('.set-input');
      if (!input) return;
      const action = input.getAttribute('data-action');
      const dayId = input.getAttribute('data-day-id');
      const exId = input.getAttribute('data-ex-id');
      const setIndex = Number(input.getAttribute('data-set-index'));
      if (action === 'set-reps') updateSetData(dayId, exId, setIndex, 'reps', input.value);
      if (action === 'set-weight') updateSetData(dayId, exId, setIndex, 'weight', input.value);
    });

    // Session notes
    document.getElementById('saveSessionNoteBtn').addEventListener('click', () => {
      const day = getSelectedPlanDay();
      if (!day) return;
      day.sessionNote = document.getElementById('sessionNote').value.trim();
      saveState();
      showToast('Заметка сохранена', 'success');
    });

    // Timer
    document.getElementById('timerStartPauseBtn').addEventListener('click', () => {
      if (timerRunning) stopTimer();
      else startTimer();
    });
    document.getElementById('timerMinusBtn').addEventListener('click', () => {
      timerRemainingSec = Math.max(0, timerRemainingSec - 15);
      renderSessionPanel();
    });
    document.getElementById('timerPlusBtn').addEventListener('click', () => {
      timerRemainingSec = timerRemainingSec + 15;
      renderSessionPanel();
    });
    document.querySelectorAll('.chip-btn[data-rest]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.chip-btn[data-rest]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        resetTimer(Number(btn.getAttribute('data-rest')));
      });
    });

    // Chat
    document.getElementById('sendChatBtn').addEventListener('click', handleSendChat);
    document.getElementById('chatInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendChat();
      }
    });
    document.getElementById('chatInput').addEventListener('input', autoResizeChatInput);
    document.getElementById('clearChatBtn').addEventListener('click', () => {
      if (!confirm('Очистить историю чата?')) return;
      state.chat.messages = [];
      if (!state.profile.onboardingDone) {
        // Restart onboarding flow cleanly
        state.chat.onboardingStep = 0;
        const first = getOnboardingPrompt(0);
        state.chat.messages.push({
          id: uid('msg'),
          role: 'assistant',
          content: first,
          ts: Date.now()
        });
      }
      saveState();
      renderChat();
      showToast('Чат очищен', 'success');
    });
    document.getElementById('chatEditProfileBtn').addEventListener('click', openProfileModal);

    // Nutrition
    document.getElementById('generateMenuBtn').addEventListener('click', generateNutritionPlan);
    document.getElementById('recalcNutritionBtn').addEventListener('click', recalcNutritionTargets);
    document.getElementById('askMenuSwapBtn').addEventListener('click', () => {
      setActiveTab('chat');
      setChatInputValue('Предложи замены для моего меню на сегодня с учётом моего КБЖУ и ограничений по питанию.');
    });

    // Meal list delegation
    document.getElementById('mealList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const mealId = btn.getAttribute('data-meal-id');
      if (action === 'toggle-meal') toggleMeal(mealId);
      if (action === 'swap-meal') swapMeal(mealId, btn.getAttribute('data-meal-type'));
    });

    // Shopping list
    document.getElementById('addShoppingItemBtn').addEventListener('click', () => {
      const row = document.getElementById('shoppingAddRow');
      row.style.display = row.style.display === 'none' ? 'flex' : 'none';
      if (row.style.display === 'flex') document.getElementById('shoppingInput').focus();
    });
    document.getElementById('shoppingSaveBtn').addEventListener('click', addShoppingItem);
    document.getElementById('shoppingInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); addShoppingItem(); }
    });
    document.getElementById('clearCheckedShoppingBtn').addEventListener('click', () => {
      state.nutrition.shoppingList = (state.nutrition.shoppingList || []).filter(i => !i.checked);
      saveState();
      renderShoppingList();
    });
    document.getElementById('shoppingList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const itemId = btn.getAttribute('data-item-id');
      if (action === 'toggle-shopping') {
        const item = state.nutrition.shoppingList.find(i => i.id === itemId);
        if (item) { item.checked = !item.checked; saveState(); renderShoppingList(); }
      }
      if (action === 'remove-shopping') {
        state.nutrition.shoppingList = state.nutrition.shoppingList.filter(i => i.id !== itemId);
        saveState();
        renderShoppingList();
      }
    });

    // Progress
    document.getElementById('addWeightBtn').addEventListener('click', openAddWeightModal);
    document.getElementById('addMeasurementBtn').addEventListener('click', openAddMeasurementModal);
    document.getElementById('editMeasurementsBtn').addEventListener('click', openAddMeasurementModal);

    // Modal
    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalState.open) closeModal();
    });

    // Handle resize for chat scroll
    window.addEventListener('resize', debounce(() => {
      if (state.ui.activeTab === 'chat') scrollChatToBottom(false);
    }, 150));
  }

  function addShoppingItem() {
    const input = document.getElementById('shoppingInput');
    const value = input.value.trim();
    if (!value) return;
    // Split by comma
    const parts = value.split(',').map(s => s.trim()).filter(Boolean);
    parts.forEach(name => {
      if (!state.nutrition.shoppingList.find(i => i.name.toLowerCase() === name.toLowerCase())) {
        state.nutrition.shoppingList.push({ id: uid('shop'), name, checked: false });
      }
    });
    input.value = '';
    saveState();
    renderShoppingList();
  }

  // --------------------------------------------------
  // PWA / SERVICE WORKER
  // --------------------------------------------------
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch((err) => {
          console.log('SW registration failed:', err);
        });
      });
    }
  }

  // --------------------------------------------------
  // INIT
  // --------------------------------------------------
  function init() {
    injectIcons(document);
    bindEvents();

    // Default: show today
    setActiveTab(state.ui.activeTab || 'today', { scrollTop: false });

    // If no chat messages and onboarding not done, seed with a welcome + first question prompt
    // but keep it gentle: show welcome message that invites to onboarding.
    if (state.chat.messages.length === 0 && !state.profile.onboardingDone) {
      // Seed the chat with the first onboarding question so it's ready when they open chat.
      // This matches "assistant asks me everything in the app".
      state.chat.messages.push({
        id: uid('msg'),
        role: 'assistant',
        content: getOnboardingPrompt(0),
        ts: Date.now()
      });
      state.chat.onboardingStep = 0;
      saveState();
    }

    // Initial render
    render();

    // Set today's date pill
    document.getElementById('todayDatePill').textContent = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });

    // Hide splash
    setTimeout(() => {
      document.getElementById('splash').classList.add('hidden');
    }, 500);

    // Register SW
    registerServiceWorker();

    // If opened directly on chat tab and onboarding active, make sure it's visible
    if (state.ui.activeTab === 'chat') {
      scrollChatToBottom(false);
    }
  }

  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
