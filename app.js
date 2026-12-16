/* Lumi — habit & goals dashboard. Vanilla JS, zero dependencies. */
(() => {
  'use strict';
  const LS_KEY = 'lumi.habits.v1';
  const LS_THEME = 'lumi.theme';
  const LS_NAME = 'lumi.name';
  const LS_LOCALE = 'lumi.locale';
  const LS_WELCOMED = 'lumi.welcomed';
  const SUPPORTED_LOCALES = ['en', 'uk'];
  const EMOJIS = ['💧','📚','🏃','🧘','💪','🛌','🍎','📝','🎸','🧠','🌅','🧹','💻','🎨','🌱','☕'];
  const COLORS = ['#3f3f46','#52525b','#63636e','#71717a','#27272a','#858894'];
  const DAY_MS = 86400000;

  const I18N = {
    en: {
      docTitle: 'Lumi — Habit & Goals Dashboard',
      splash: 'Welcome',
      navDashboard: 'Dashboard',
      navStats: 'Statistics',
      navSettings: 'Settings',
      sidebarTip: 'Daily note: small steady steps compound faster than rare bursts.',
      addBtn: 'New habit',
      toggleTheme: 'Toggle theme',
      switchLang: 'Switch language',
      greetNight: 'Good night',
      greetMorning: 'Good morning',
      greetAfternoon: 'Good afternoon',
      greetEvening: 'Good evening',
      subEmpty: 'Start with your first habit using "New habit".',
      subAllDone: (n) => `All ${n} habits completed for today.`,
      subProgress: (d, t) => `${d} of ${t} completed today · ${t - d} remaining`,
      statToday: 'Today',
      statBestStreak: 'Best streak',
      statAvg30: '30d average',
      statTotal: 'Total check-ins',
      daysUnit: 'd',
      todayLabel: 'Today',
      pctCompleted: (p) => `${p}% completed`,
      emptyTitle: 'No habits yet',
      emptyDesc: 'Create your first habit to start tracking daily progress.',
      emptyCta: '+ Create habit',
      dailyMeta: 'daily',
      activityTitle: 'Recent activity',
      less: 'Less',
      more: 'More',
      back: 'Back',
      curStreak: 'Current streak',
      bestStreak: 'Best streak',
      rate30: '30-day rate',
      totalDone: 'Total completed',
      weeklyTitle: 'Weekly breakdown',
      weeklySub: 'completion %',
      now: 'Now',
      weekAgo: (w) => `-${w}w`,
      editHabit: 'Edit habit',
      statsHabits: 'Habits',
      statsAvg: 'Average %',
      statsLeader: 'Leader',
      statsTotal: 'Total check-ins',
      rankingTitle: 'Habit ranking · 30 days',
      noData: 'No data yet.',
      overallActivity: 'Overall activity',
      settingsTitle: 'Settings',
      yourName: 'Your name',
      namePlaceholder: 'How should Lumi greet you?',
      themeLabel: 'Theme',
      themeDark: 'Dark',
      themeLight: 'Light',
      langLabel: 'Language',
      dataLabel: 'Data',
      exportJson: 'Export JSON',
      resetDemo: 'Reset demo data',
      privacyNote: 'Lumi stores all data locally in your browser (localStorage). Nothing is sent to a server.',
      modalEdit: 'Edit habit',
      modalNew: 'New habit',
      habitNameLabel: 'Name',
      habitNamePlaceholder: 'e.g. Read for 30 minutes',
      nameError: 'Enter a habit name',
      iconLabel: 'Icon',
      colorLabel: 'Color',
      cancel: 'Cancel',
      save: 'Save',
      add: 'Add',
      deleteHabit: 'Delete habit',
      toastAllDone: 'All habits for today completed.',
      toastChecked: (n) => `"${n}" checked off`,
      toastSaved: 'Changes saved',
      toastAdded: 'Habit added',
      toastDeleted: 'Habit deleted',
      toastExported: 'Data exported',
      toastReset: 'Demo data restored',
      seedNames: ['Drink water', 'Read 30 min', 'Workout', 'Meditation'],
      dateLocale: 'en-US',
    },
    uk: {
      docTitle: 'Lumi — Трекер звичок і цілей',
      splash: 'Вітаю',
      navDashboard: 'Огляд',
      navStats: 'Статистика',
      navSettings: 'Налаштування',
      sidebarTip: 'Порада дня: стабільні малі кроки працюють краще за рідкісні ривки.',
      addBtn: 'Нова звичка',
      toggleTheme: 'Змінити тему',
      switchLang: 'Змінити мову',
      greetNight: 'Доброї ночі',
      greetMorning: 'Доброго ранку',
      greetAfternoon: 'Доброго дня',
      greetEvening: 'Доброго вечора',
      subEmpty: 'Почніть із першої звички — натисніть «Нова звичка».',
      subAllDone: (n) => `Усі ${n} звичок на сьогодні виконано.`,
      subProgress: (d, t) => `Виконано ${d} із ${t} за сьогодні · залишилось ${t - d}`,
      statToday: 'Сьогодні',
      statBestStreak: 'Найкраща серія',
      statAvg30: 'Середній за 30 дн.',
      statTotal: 'Усього відміток',
      daysUnit: 'дн.',
      todayLabel: 'Сьогодні',
      pctCompleted: (p) => `${p}% виконано`,
      emptyTitle: 'Поки порожньо',
      emptyDesc: 'Створіть першу звичку та відстежуйте щоденний прогрес.',
      emptyCta: '+ Створити звичку',
      dailyMeta: 'щодня',
      activityTitle: 'Активність за останні тижні',
      less: 'Менше',
      more: 'Більше',
      back: 'Назад',
      curStreak: 'Поточна серія',
      bestStreak: 'Найкраща серія',
      rate30: '% за 30 днів',
      totalDone: 'Усього виконано',
      weeklyTitle: 'За тижнями',
      weeklySub: '% виконання',
      now: 'Зараз',
      weekAgo: (w) => `-${w}т`,
      editHabit: 'Редагувати звичку',
      statsHabits: 'Звичок',
      statsAvg: 'Середній %',
      statsLeader: 'Лідер',
      statsTotal: 'Відміток усього',
      rankingTitle: 'Рейтинг звичок · 30 днів',
      noData: 'Даних поки немає.',
      overallActivity: 'Загальна активність',
      settingsTitle: 'Налаштування',
      yourName: "Ваше ім'я",
      namePlaceholder: 'Як до вас звертатися?',
      themeLabel: 'Тема',
      themeDark: 'Темна',
      themeLight: 'Світла',
      langLabel: 'Мова',
      dataLabel: 'Дані',
      exportJson: 'Експорт JSON',
      resetDemo: 'Скинути демо-дані',
      privacyNote: 'Lumi зберігає всі дані локально у браузері (localStorage). Нічого не надсилається на сервер.',
      modalEdit: 'Редагувати звичку',
      modalNew: 'Нова звичка',
      habitNameLabel: 'Назва',
      habitNamePlaceholder: 'Наприклад: Читати 30 хвилин',
      nameError: 'Введіть назву звички',
      iconLabel: 'Іконка',
      colorLabel: 'Колір',
      cancel: 'Скасувати',
      save: 'Зберегти',
      add: 'Додати',
      deleteHabit: 'Видалити звичку',
      toastAllDone: 'Усі звички на сьогодні виконано.',
      toastChecked: (n) => `«${n}» відмічено`,
      toastSaved: 'Зміни збережено',
      toastAdded: 'Звичку додано',
      toastDeleted: 'Звичку видалено',
      toastExported: 'Дані експортовано',
      toastReset: 'Демо-дані відновлено',
      seedNames: ['Пити воду', 'Читати 30 хв', 'Тренування', 'Медитація'],
      dateLocale: 'uk-UA',
    }
  };

  function normalizeLocale(loc) {
    return SUPPORTED_LOCALES.includes(loc) ? loc : 'en';
  }

  let locale = normalizeLocale(localStorage.getItem(LS_LOCALE));
  if (localStorage.getItem(LS_LOCALE) && localStorage.getItem(LS_LOCALE) !== locale) {
    localStorage.setItem(LS_LOCALE, locale);
  }

  function t(key, ...args) {
    const dict = I18N[locale] || I18N.en;
    const val = dict[key];
    return typeof val === 'function' ? val(...args) : val;
  }

  /* ---------- state ---------- */
  let habits = load();
  let editingId = null;
  let pick = { emoji: EMOJIS[0], color: COLORS[0] };
  let currentView = 'dashboard';
  let detailId = null;

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_KEY));
      if (Array.isArray(raw) && raw.length) return raw;
    } catch (e) {}
    return seed();
  }
  function save() { localStorage.setItem(LS_KEY, JSON.stringify(habits)); }

  function seed() {
    const mk = (name, emoji, color, hist) => ({
      id: uid(), name, emoji, color, goal: 'daily', created: Date.now(), log: hist
    });
    const hist = (prob, includeToday) => {
      const o = {};
      for (let i = 39; i >= 0; i--) {
        if (i === 0 && !includeToday) continue;
        const k = daysAgoKey(i);
        if (Math.random() < prob) o[k] = true;
      }
      return o;
    };
    const names = (I18N[locale] || I18N.en).seedNames;
    return [
      mk(names[0], '💧', COLORS[0], hist(.82, true)),
      mk(names[1], '📚', COLORS[1], hist(.6, false)),
      mk(names[2], '💪', COLORS[2], hist(.5, false)),
      mk(names[3], '🧘', COLORS[3], hist(.7, true)),
    ];
  }

  /* ---------- date helpers ---------- */
  function dayKey(ts){ const d = new Date(ts); return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`; }
  function daysAgoKey(days){ const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate() - days); return dayKey(d.getTime()); }
  function todayKey(){ return dayKey(Date.now()); }
  function uid(){ return Math.random().toString(36).slice(2,9); }
  function safeColor(c){ return COLORS.includes(c) ? c : COLORS[0]; }

  function streak(h){
    let s = 0;
    for (let i = 0; i < 400; i++){
      const k = daysAgoKey(i);
      if (h.log[k]) s++;
      else if (i === 0) continue;
      else break;
    }
    return s;
  }
  function bestStreak(h){
    const keys = Object.keys(h.log).filter(k=>h.log[k])
      .map(k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).getTime();})
      .sort((a,b)=>a-b);
    let best=0,cur=0,prev=null;
    keys.forEach(t=>{ if(prev!==null && Math.round((t-prev)/DAY_MS)===1) cur++; else cur=1; best=Math.max(best,cur); prev=t; });
    return best;
  }
  function rate(h, days){
    let done=0; for(let i=0;i<days;i++){ if(h.log[daysAgoKey(i)]) done++; } return Math.round(done/days*100);
  }
  function totalDone(h){ return Object.values(h.log).filter(Boolean).length; }

  /* ---------- rendering ---------- */
  const root = document.getElementById('viewRoot');

  function applyStaticLocale() {
    document.documentElement.setAttribute('lang', locale);
    document.title = t('docTitle');
    const sp = document.getElementById('splash');
    if (sp) sp.setAttribute('aria-label', t('splash'));
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('navDashboard', t('navDashboard'));
    set('navStats', t('navStats'));
    set('navSettings', t('navSettings'));
    set('sidebarTip', t('sidebarTip'));
    set('addBtnLabel', t('addBtn'));
    const lb = document.getElementById('langBtn');
    if (lb) {
      lb.textContent = locale.toUpperCase();
      lb.setAttribute('aria-label', t('switchLang'));
      lb.setAttribute('title', t('switchLang'));
    }
    const tb = document.getElementById('themeBtn');
    if (tb) {
      tb.setAttribute('aria-label', t('toggleTheme'));
      tb.setAttribute('title', t('toggleTheme'));
    }
  }

  function render(){
    applyStaticLocale();
    if (currentView === 'dashboard') renderDashboard();
    else if (currentView === 'stats') renderStats();
    else if (currentView === 'settings') renderSettings();
    else if (currentView === 'detail') renderDetail();
    renderGreeting();
  }

  function renderGreeting(){
    const h = new Date().getHours();
    const name = localStorage.getItem(LS_NAME) || '';
    let g = t('greetAfternoon');
    if (h < 6) g = t('greetNight');
    else if (h < 12) g = t('greetMorning');
    else if (h < 18) g = t('greetAfternoon');
    else g = t('greetEvening');
    document.getElementById('greet').textContent = `${g}${name ? ', ' + name : ''}`;
    const tk = todayKey();
    const done = habits.filter(x=>x.log[tk]).length;
    const total = habits.length;
    let sub;
    if (total === 0) sub = t('subEmpty');
    else if (done === total) sub = t('subAllDone', total);
    else sub = t('subProgress', done, total);
    document.getElementById('subgreet').textContent = sub;
  }

  function ring(pct, color, size){
    const r = size/2 - 4, c = 2*Math.PI*r, off = c*(1-pct/100);
    return `<svg width="${size}" height="${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--ring-track)" stroke-width="5"/>`+
      `<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" style="transition:stroke-dashoffset .7s var(--ease)"/></svg>`;
  }

  function renderDashboard(){
    const tk = todayKey();
    const done = habits.filter(x=>x.log[tk]).length;
    const total = habits.length;
    const pct = total? Math.round(done/total*100):0;
    const topStreak = habits.reduce((m,h)=>Math.max(m,streak(h)),0);
    const avg = total? Math.round(habits.reduce((s,h)=>s+rate(h,30),0)/total):0;
    const totalAll = habits.reduce((s,h)=>s+totalDone(h),0);

    let html = `<div class="stat-row">
      <div class="stat"><div class="stat-label">${ic('check')}${t('statToday')}</div><div class="stat-value">${done}<small>/${total}</small></div></div>
      <div class="stat"><div class="stat-label">${ic('flame')}${t('statBestStreak')}</div><div class="stat-value">${topStreak}<small> ${t('daysUnit')}</small></div></div>
      <div class="stat"><div class="stat-label">${ic('chart')}${t('statAvg30')}</div><div class="stat-value">${avg}<small>%</small></div></div>
      <div class="stat"><div class="stat-label">${ic('star')}${t('statTotal')}</div><div class="stat-value">${totalAll}</div></div>
    </div>`;

    html += `<div class="section"><div class="section-head"><h3>${t('todayLabel')}, ${niceDate()}</h3><span>${t('pctCompleted', pct)}</span></div>`;
    if (!total){
      html += `<div class="empty"><h3>${t('emptyTitle')}</h3><p>${t('emptyDesc')}</p><button class="btn-primary" style="margin:0 auto" onclick="Lumi.openAdd()">${t('emptyCta')}</button></div>`;
    } else {
      html += `<div class="habit-grid">`;
      habits.forEach(h=>{
        const col = safeColor(h.color);
        const id = esc(h.id);
        const on = !!h.log[tk]; const st = streak(h); const r30 = rate(h,30);
        html += `<div class="habit-card ${on?'done':''}" style="--hc:${col};--hc-soft:${col}22" onclick="Lumi.openDetail('${id}')">
          <div class="habit-top">
            <div class="habit-emoji">${h.emoji}</div>
            <div class="habit-ring">${ring(r30,col,54)}<div class="habit-ring-label">${r30}%</div></div>
          </div>
          <div class="habit-name">${esc(h.name)}</div>
          <div class="habit-meta">${ic('cal')} ${t('dailyMeta')}</div>
          <div class="habit-foot">
            <div class="streak-chip">${ic('flame')} ${st} ${t('daysUnit')}</div>
            <button type="button" class="check-btn ${on?'on':''}" aria-label="${esc(h.name)}" aria-pressed="${on}" onclick="event.stopPropagation();Lumi.toggle('${id}')">${ic('tick')}</button>
          </div>
        </div>`;
      });
      html += `</div>`;
    }
    html += `</div>`;

    html += `<div class="section"><div class="section-head"><h3>${t('activityTitle')}</h3></div><div class="heatmap-card">${heatmap()}</div></div>`;
    root.innerHTML = html;
  }

  function heatmap(){
    const weeks = 18, cells = weeks*7;
    let cellsHtml = '';
    const total = habits.length || 1;
    for (let i = cells-1; i >= 0; i--){
      const k = daysAgoKey(i);
      const done = habits.filter(h=>h.log[k]).length;
      const frac = done/total;
      let bg = 'var(--ring-track)';
      if (frac>0) bg = `color-mix(in srgb, var(--accent) ${Math.round(25+frac*75)}%, transparent)`;
      cellsHtml += `<div class="hm-cell" style="background:${bg}" title="${k}: ${done}/${total}"></div>`;
    }
    return `<div class="heatmap">${cellsHtml}</div>
      <div class="hm-legend">${t('less')}
        <div class="hm-cell" style="background:var(--ring-track)"></div>
        <div class="hm-cell" style="background:color-mix(in srgb,var(--accent) 40%,transparent)"></div>
        <div class="hm-cell" style="background:color-mix(in srgb,var(--accent) 70%,transparent)"></div>
        <div class="hm-cell" style="background:var(--accent)"></div>${t('more')}</div>`;
  }

  function renderDetail(){
    const h = habits.find(x=>x.id===detailId);
    if (!h){ currentView='dashboard'; return render(); }
    const tk = todayKey(); const on=!!h.log[tk];
    const col = safeColor(h.color);
    let html = `<button class="back-btn" onclick="Lumi.go('dashboard')">${ic('back')} ${t('back')}</button>`;
    html += `<div class="section"><div class="section-head"><h3><span style="font-size:22px;margin-right:8px">${h.emoji}</span>${esc(h.name)}</h3>
      <button type="button" class="check-btn ${on?'on':''}" style="--hc:${col}" aria-label="${esc(h.name)}" aria-pressed="${on}" onclick="Lumi.toggle('${esc(h.id)}')">${ic('tick')}</button></div>
      <div class="detail-grid">
        <div class="mini-stat"><div class="l">${t('curStreak')}</div><div class="v">${streak(h)} ${t('daysUnit')}</div></div>
        <div class="mini-stat"><div class="l">${t('bestStreak')}</div><div class="v">${bestStreak(h)} ${t('daysUnit')}</div></div>
        <div class="mini-stat"><div class="l">${t('rate30')}</div><div class="v">${rate(h,30)}%</div></div>
        <div class="mini-stat"><div class="l">${t('totalDone')}</div><div class="v">${totalDone(h)}</div></div>
      </div></div>`;
    html += `<div class="section"><div class="section-head"><h3>${t('weeklyTitle')}</h3><span>${t('weeklySub')}</span></div><div class="heatmap-card"><div class="bars">`;
    for (let w=7; w>=0; w--){
      let done=0; for(let d=0; d<7; d++){ const k=daysAgoKey(w*7+d); if(h.log[k]) done++; }
      const p=Math.round(done/7*100);
      const lbl = w===0 ? t('now') : t('weekAgo', w);
      html += `<div class="bar" style="height:${Math.max(p,4)}%;background:${col}"><span>${lbl}</span></div>`;
    }
    html += `</div></div></div>`;
    html += `<div class="section"><button class="btn-ghost" style="width:auto;padding:0 20px" onclick="Lumi.openEdit('${esc(h.id)}')">${t('editHabit')}</button></div>`;
    root.innerHTML = html;
  }

  function renderStats(){
    const total = habits.length;
    const avg = total? Math.round(habits.reduce((s,h)=>s+rate(h,30),0)/total):0;
    const top = [...habits].sort((a,b)=>streak(b)-streak(a))[0];
    let html = `<div class="stat-row">
      <div class="stat"><div class="stat-label">${ic('star')}${t('statsHabits')}</div><div class="stat-value">${total}</div></div>
      <div class="stat"><div class="stat-label">${ic('chart')}${t('statsAvg')}</div><div class="stat-value">${avg}<small>%</small></div></div>
      <div class="stat"><div class="stat-label">${ic('flame')}${t('statsLeader')}</div><div class="stat-value" style="font-size:18px">${top?esc(top.name):'—'}</div></div>
      <div class="stat"><div class="stat-label">${ic('check')}${t('statsTotal')}</div><div class="stat-value">${habits.reduce((s,h)=>s+totalDone(h),0)}</div></div>
    </div>`;
    html += `<div class="section"><div class="section-head"><h3>${t('rankingTitle')}</h3></div><div class="heatmap-card">`;
    if(!total){ html+=`<p style="color:var(--text-2)">${t('noData')}</p>`; }
    [...habits].sort((a,b)=>rate(b,30)-rate(a,30)).forEach(h=>{
      const r=rate(h,30);
      const col=safeColor(h.color);
      html+=`<div style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:550;margin-bottom:7px"><span>${h.emoji} ${esc(h.name)}</span><span style="color:var(--text-2)">${r}%</span></div>
        <div style="height:9px;border-radius:6px;background:var(--ring-track);overflow:hidden"><div style="height:100%;width:${r}%;border-radius:6px;background:${col};transition:width .8s var(--ease)"></div></div>
      </div>`;
    });
    html += `</div></div>`;
    html += `<div class="section"><div class="section-head"><h3>${t('overallActivity')}</h3></div><div class="heatmap-card">${heatmap()}</div></div>`;
    root.innerHTML = html;
  }

  function renderSettings(){
    const name = localStorage.getItem(LS_NAME) || '';
    const theme = document.documentElement.getAttribute('data-theme') || 'light';
    const html = `<div class="section"><div class="section-head"><h3>${t('settingsTitle')}</h3></div>
      <div class="heatmap-card">
        <div class="field"><label for="nameInput">${t('yourName')}</label><input id="nameInput" value="${esc(name)}" placeholder="${t('namePlaceholder')}"></div>
        <div class="field"><label>${t('langLabel')}</label>
          <div style="display:flex;gap:10px">
            <button class="btn-ghost ${locale==='en'?'active-opt':''}" onclick="Lumi.setLocale('en')">English</button>
            <button class="btn-ghost ${locale==='uk'?'active-opt':''}" onclick="Lumi.setLocale('uk')">Українська</button>
          </div>
        </div>
        <div class="field"><label>${t('themeLabel')}</label>
          <div style="display:flex;gap:10px">
            <button class="btn-ghost ${theme==='light'?'active-opt':''}" onclick="Lumi.setTheme('light')">${t('themeLight')}</button>
            <button class="btn-ghost ${theme==='dark'?'active-opt':''}" onclick="Lumi.setTheme('dark')">${t('themeDark')}</button>
          </div>
        </div>
        <div class="field"><label>${t('dataLabel')}</label>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn-ghost" style="flex:none;padding:0 18px" onclick="Lumi.exportData()">${t('exportJson')}</button>
            <button class="btn-ghost" style="flex:none;padding:0 18px" onclick="Lumi.resetData()">${t('resetDemo')}</button>
          </div>
        </div>
      </div></div>
      <p style="color:var(--text-3);font-size:13px;margin-top:8px">${t('privacyNote')}</p>`;
    root.innerHTML = html;
    const ni = document.getElementById('nameInput');
    ni.addEventListener('input', e=>{ localStorage.setItem(LS_NAME, e.target.value.trim()); renderGreeting(); });
  }

  /* ---------- modal ---------- */
  function openModal(isEdit){
    const h = isEdit ? habits.find(x=>x.id===editingId) : null;
    pick = h ? {emoji:h.emoji,color:safeColor(h.color)} : {emoji:EMOJIS[0],color:COLORS[0]};
    const modal = document.getElementById('modal');
    modal.innerHTML = `<h3>${isEdit?t('modalEdit'):t('modalNew')}</h3>
      <div class="field"><label for="hName">${t('habitNameLabel')}</label>
        <input id="hName" maxlength="40" placeholder="${t('habitNamePlaceholder')}" value="${h?esc(h.name):''}">
        <div class="err-msg" id="nameErr">${t('nameError')}</div></div>
      <div class="field"><label>${t('iconLabel')}</label><div class="picker" id="emojiPick">${EMOJIS.map(e=>`<button type="button" class="pick ${e===pick.emoji?'sel':''}" data-e="${e}" aria-label="${e}">${e}</button>`).join('')}</div></div>
      <div class="field"><label>${t('colorLabel')}</label><div class="picker" id="colorPick">${COLORS.map(c=>`<button type="button" class="swatch ${c===pick.color?'sel':''}" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div></div>
      <div class="modal-foot"><button type="button" class="btn-ghost" onclick="Lumi.closeModal()">${t('cancel')}</button><button type="button" class="btn-save" onclick="Lumi.saveHabit()">${isEdit?t('save'):t('add')}</button></div>
      ${isEdit?`<button type="button" class="btn-del" onclick="Lumi.deleteHabit()">${t('deleteHabit')}</button>`:''}`;
    document.getElementById('overlay').classList.add('show');
    modal.querySelectorAll('#emojiPick .pick').forEach(b=>b.onclick=()=>{pick.emoji=b.dataset.e;modal.querySelectorAll('#emojiPick .pick').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');});
    modal.querySelectorAll('#colorPick .swatch').forEach(b=>b.onclick=()=>{pick.color=b.dataset.c;modal.querySelectorAll('#colorPick .swatch').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');});
    setTimeout(()=>document.getElementById('hName').focus(),120);
    document.getElementById('hName').addEventListener('input',e=>{ if(e.target.value.trim()){e.target.classList.remove('err');document.getElementById('nameErr').classList.remove('show');} });
  }

  /* ---------- confetti ---------- */
  function confetti(){
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = document.getElementById('confetti'); const ctx = cv.getContext('2d');
    cv.width = innerWidth; cv.height = innerHeight;
    const N=100, parts=[];
    for(let i=0;i<N;i++) parts.push({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*14,vy:Math.random()*-14-4,
      c:COLORS[i%COLORS.length],s:Math.random()*7+4,a:1,rot:Math.random()*6,vr:(Math.random()-.5)*.4});
    let frame=0;
    (function loop(){
      ctx.clearRect(0,0,cv.width,cv.height); frame++;
      parts.forEach(p=>{ p.vy+=.42; p.x+=p.vx; p.y+=p.vy; p.rot+=p.vr; p.a-=.012;
        ctx.save();ctx.globalAlpha=Math.max(p.a,0);ctx.translate(p.x,p.y);ctx.rotate(p.rot);
        ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);ctx.restore();});
      if(frame<120) requestAnimationFrame(loop); else ctx.clearRect(0,0,cv.width,cv.height);
    })();
  }

  function toast(msg){
    const tEl=document.getElementById('toast'); document.getElementById('toastMsg').textContent=msg;
    tEl.classList.add('show'); clearTimeout(tEl._t); tEl._t=setTimeout(()=>tEl.classList.remove('show'),2400);
  }

  /* ---------- icons ---------- */
  function ic(n){
    const s='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    const p={
      check:'<path d="M20 6 9 17l-5-5"/>',
      tick:'<path d="M20 6 9 17l-5-5"/>',
      flame:'<path d="M12 2s4 4 4 9a4 4 0 0 1-8 0c0-2 1-3 1-3s-2 1-2 4a6 6 0 0 0 12 0c0-6-7-10-7-10z"/>',
      chart:'<path d="M3 3v18h18"/><path d="M7 14l3-4 3 3 5-7"/>',
      star:'<path d="M12 2l3 6 6 .9-4.5 4.3 1 6.3L12 16.8 6.5 19.5l1-6.3L3 8.9 9 8z"/>',
      cal:'<rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M3 9h18M8 2v4M16 2v4"/>',
      back:'<path d="M15 18l-6-6 6-6"/>'
    };
    return s+(p[n]||'')+'</svg>';
  }
  function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function niceDate(){return new Date().toLocaleDateString((I18N[locale]||I18N.en).dateLocale,{day:'numeric',month:'long'});}

  /* ---------- splash ---------- */
  function initSplash() {
    const splash = document.getElementById('splash');
    const wordEl = document.getElementById('splashWord');
    if (!splash || !wordEl) return;
    if (localStorage.getItem(LS_WELCOMED)) {
      splash.classList.add('hidden');
      return;
    }
    const word = t('splash');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    wordEl.innerHTML = word.split('').map((ch, idx) =>
      `<span style="animation-delay:${idx * 90}ms">${esc(ch)}</span>`
    ).join('');
    splash.classList.remove('hidden');

    let timer = null;
    const dismiss = () => {
      if (timer) clearTimeout(timer);
      localStorage.setItem(LS_WELCOMED, '1');
      splash.classList.add('hidden');
      document.removeEventListener('keydown', onKey);
    };
    const onKey = (e) => { if (e.key === 'Escape') dismiss(); };
    splash.addEventListener('click', dismiss, { once: true });
    splash.addEventListener('touchstart', dismiss, { once: true, passive: true });
    document.addEventListener('keydown', onKey);
    timer = setTimeout(dismiss, reduced ? 400 : 2500);
  }

  /* ---------- public API ---------- */
  window.Lumi = {
    go(v){ currentView=v; document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===v)); render(); },
    openDetail(id){ detailId=id; currentView='detail'; document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active')); render(); },
    openAdd(){ editingId=null; openModal(false); },
    openEdit(id){ editingId=id; openModal(true); },
    closeModal(){ document.getElementById('overlay').classList.remove('show'); },
    toggle(id){
      const h=habits.find(x=>x.id===id); if(!h)return; const k=todayKey();
      if(h.log[k]) delete h.log[k]; else h.log[k]=true;
      save();
      const tk=todayKey(); const allDone = habits.length && habits.every(x=>x.log[tk]);
      render();
      if(h.log[k] && allDone){ confetti(); toast(t('toastAllDone')); }
      else if(h.log[k]) toast(t('toastChecked', h.name));
    },
    saveHabit(){
      const inp=document.getElementById('hName'); const name=inp.value.trim();
      if(!name){ inp.classList.add('err'); document.getElementById('nameErr').classList.add('show'); inp.focus(); return; }
      if(editingId){
        const h=habits.find(x=>x.id===editingId);
        if(h){ h.name=name; h.emoji=pick.emoji; h.color=safeColor(pick.color); toast(t('toastSaved')); }
      }
      else { habits.push({id:uid(),name,emoji:pick.emoji,color:safeColor(pick.color),goal:'daily',created:Date.now(),log:{}}); toast(t('toastAdded')); }
      save(); this.closeModal();
      if(currentView==='detail') render(); else this.go(currentView==='settings'?'dashboard':currentView);
    },
    deleteHabit(){ habits=habits.filter(x=>x.id!==editingId); save(); this.closeModal(); toast(t('toastDeleted')); this.go('dashboard'); },
    setTheme(th){ document.documentElement.setAttribute('data-theme',th); localStorage.setItem(LS_THEME,th); updateThemeBtn(); if(currentView==='settings') renderSettings(); },
    setLocale(loc){ locale = normalizeLocale(loc); localStorage.setItem(LS_LOCALE, locale); render(); },
    getLocale(){ return locale; },
    exportData(){
      const blob=new Blob([JSON.stringify(habits,null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a'); a.href=url; a.download='lumi-habits.json'; a.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      toast(t('toastExported'));
    },
    resetData(){ habits=seed(); save(); toast(t('toastReset')); this.go('dashboard'); }
  };

  function updateThemeBtn(){
    const dark = document.documentElement.getAttribute('data-theme')==='dark';
    document.getElementById('themeBtn').innerHTML = dark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  }

  /* ---------- init ---------- */
  const langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.onclick = () => Lumi.setLocale(locale === 'en' ? 'uk' : 'en');
  document.getElementById('themeBtn').onclick=()=>Lumi.setTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark');
  document.getElementById('addBtn').onclick=()=>Lumi.openAdd();
  document.getElementById('overlay').onclick=e=>{ if(e.target.id==='overlay') Lumi.closeModal(); };
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') Lumi.closeModal(); });
  document.querySelectorAll('.nav-item').forEach(n=>n.onclick=()=>Lumi.go(n.dataset.view));
  window.addEventListener('resize',()=>{const c=document.getElementById('confetti');c.width=innerWidth;c.height=innerHeight;});
  const savedTheme = localStorage.getItem(LS_THEME);
  document.documentElement.setAttribute('data-theme', savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light');
  updateThemeBtn();
  render();
  initSplash();
})();
