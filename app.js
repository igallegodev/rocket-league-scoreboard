(() => {
  const params = new URLSearchParams(location.search);
  const PORT = parseInt(params.get('port') || '49124', 10);
  const WS_URL = `ws://127.0.0.1:${PORT}`;
  // The docs say uu/s, but real speed values already arrive in km/h

  const $ = id => document.getElementById(id);

  // ---------- Language ----------
  // Only the panel's own texts are translated. Team names and play types
  // (StatfeedEvent.Type) are shown exactly as the game sends them, in the game's language.
  const I18N = {
    es: {
      title: 'Marcador RL', langGroup: 'Idioma',
      notConnected: 'Sin conexión', connecting: 'Conectando…', connected: 'Conectado al juego',
      retrying: 'Sin conexión, reintentando', demoStatus: 'Modo demo (datos simulados)',
      demo: 'Modo demo', record: 'Grabar registro', stopRecord: 'Detener grabación', logFull: 'Registro lleno',
      download: 'Descargar registro',
      recordTitle: 'Graba todo lo que envía el juego para poder descargarlo. Consume memoria: actívalo solo cuando lo necesites.',
      boardAria: 'Marcador', touchAria: 'Último toque del balón', lastTouch: 'Último toque',
      blue: 'Azul', orange: 'Naranja',
      helpTitle: 'Esperando al juego',
      help1: 'Abre Rocket League con la Stats API activada. El panel se conecta solo a {ws} y lo reintenta cada 2 segundos.',
      helpScriptLocal: 'Lo más fácil: con el juego cerrado, ejecuta <code>enable-stats-api.bat</code>, que está en esta misma carpeta. Busca el juego (Steam o Epic) y pregunta antes de cambiar nada. Puede que Windows avise porque viene de Internet.',
      helpScriptWeb: 'Lo más fácil: con el juego cerrado, descarga <a href="https://github.com/igallegodev/rocket-league-scoreboard/releases/latest/download/enable-stats-api.zip">enable-stats-api.zip</a>, descomprímelo y ejecuta <code>enable-stats-api.bat</code>. Busca el juego (Steam o Epic) y pregunta antes de cambiar nada. Puede que Windows avise porque viene de Internet.',
      help2: 'O a mano: edita <code>TAGame\\Config\\TAStatsAPI.ini</code> (o <code>DefaultStatsAPI.ini</code>) en la carpeta de instalación del juego, con el juego cerrado:',
      help3: '<code>Port=0</code> cierra el socket TCP (49123) que el juego abre además del WebSocket; el panel no lo usa.',
      help4: 'Pulsa “Modo demo” para ver el panel con datos simulados.',
      map: 'Mapa: {v}', youAre: 'Eres <strong>{v}</strong>', notDetected: 'Sin detectar quién eres', youBadge: 'Tú',
      winner: 'Ganador: {v}', replay: 'Repetición', overtime: 'Prórroga',
      hPlayer: 'Jugador', hScore: 'Puntos', hGoals: 'Goles', hAssists: 'Asist.', hSaves: 'Paradas', hShots: 'Tiros',
      hTouches: 'Toques', hDemos: 'Demos', hHit: 'Golpe máx.', hBoost: 'Boost',
      noPlayers: 'Sin jugadores todavía', noData: 'Sin dato',
      feedTitle: 'Jugadas', feedEmpty: 'Aquí aparecerán los goles, paradas y demoliciones.',
      fGoal: '<span class="goal">Gol</span> de {p}', fSpeed: ' a {v} km/h', fAssist: ', asistencia de {p}',
      fStat: '{label} de {p}', fDemoOn: ' a {p}', fBar: 'Larguero de {p}',
      fEnd: '<span class="goal">Fin del partido.</span> Gana {team}',
      sessTitle: 'Sesión', sessAria: 'Sesión', newSession: 'Nueva sesión',
      newSessionTitle: 'Borra el historial y empieza una sesión nueva',
      newSessionConfirm: '¿Empezar una sesión nueva? Se borrará el historial de esta sesión.',
      sessEmpty: 'Aquí aparecerán las partidas online que termines.',
      winLetter: 'V', lossLetter: 'D', win: 'Victoria', loss: 'Derrota', abandoned: 'Abandonada', abandonedShort: 'aband.',
      pct: '{n} %', streakW1: 'Racha: 1 victoria', streakWn: 'Racha: {n} victorias',
      streakL1: 'Racha: 1 derrota', streakLn: 'Racha: {n} derrotas', best: 'Mejor: {n}', matchesLine: 'Partidas: {n}',
      mvpLine: 'MVP: {n} · Tiros a gol: {v}', lastMatches: 'Últimas partidas', total: 'Total', perMatch: 'Por partida',
      avgShort: 'Media', matesN: 'Partidas', matesWL: 'V-D',
      sGoals: 'Goles', sShots: 'Tiros', sAssists: 'Asist.', sSaves: 'Paradas', sDemos: 'Demos', sYou: 'Tú', sTeam: 'Equipo',
      teamPartial: 'Tiros, asist., paradas y demos del equipo: de {n} de {m} partidas.',
      share: 'Compartir', shareTitle: 'Compartir la sesión como imagen', shareDlg: 'Compartir sesión', shareAlt: 'Resumen de la sesión',
      shareCopy: 'Copiar imagen', shareSave: 'Descargar', close: 'Cerrar',
      shareCopied: 'Imagen copiada. Pégala en Discord o WhatsApp.', shareCopyFail: 'No se ha podido copiar. Usa Descargar.',
      demoSave: 'Salvada', demoDemolish: 'Demolición',
    },
    en: {
      title: 'RL Scoreboard', langGroup: 'Language',
      notConnected: 'Not connected', connecting: 'Connecting…', connected: 'Connected to the game',
      retrying: 'Disconnected, retrying', demoStatus: 'Demo mode (simulated data)',
      demo: 'Demo mode', record: 'Record log', stopRecord: 'Stop recording', logFull: 'Log full',
      download: 'Download log',
      recordTitle: 'Records everything the game sends so you can download it. Uses memory: only turn it on when you need it.',
      boardAria: 'Scoreboard', touchAria: 'Last ball touch', lastTouch: 'Last touch',
      blue: 'Blue', orange: 'Orange',
      helpTitle: 'Waiting for the game',
      help1: 'Open Rocket League with the Stats API enabled. The panel connects to {ws} on its own and retries every 2 seconds.',
      helpScriptLocal: 'The easy way: with the game closed, run <code>enable-stats-api.bat</code>, which is in this same folder. It finds the game (Steam or Epic) and asks before changing anything. Windows may warn you because it comes from the Internet.',
      helpScriptWeb: 'The easy way: with the game closed, download <a href="https://github.com/igallegodev/rocket-league-scoreboard/releases/latest/download/enable-stats-api.zip">enable-stats-api.zip</a>, unzip it and run <code>enable-stats-api.bat</code>. It finds the game (Steam or Epic) and asks before changing anything. Windows may warn you because it comes from the Internet.',
      help2: 'Or by hand: edit <code>TAGame\\Config\\TAStatsAPI.ini</code> (or <code>DefaultStatsAPI.ini</code>) in the game\'s install folder, with the game closed:',
      help3: '<code>Port=0</code> closes the TCP socket (49123) that the game opens besides the WebSocket; the panel doesn\'t use it.',
      help4: 'Press “Demo mode” to see the panel with simulated data.',
      map: 'Map: {v}', youAre: 'You are <strong>{v}</strong>', notDetected: 'Couldn\'t detect who you are', youBadge: 'You',
      winner: 'Winner: {v}', replay: 'Replay', overtime: 'Overtime',
      hPlayer: 'Player', hScore: 'Score', hGoals: 'Goals', hAssists: 'Assists', hSaves: 'Saves', hShots: 'Shots',
      hTouches: 'Touches', hDemos: 'Demos', hHit: 'Max hit', hBoost: 'Boost',
      noPlayers: 'No players yet', noData: 'No data',
      feedTitle: 'Plays', feedEmpty: 'Goals, saves and demolitions will show up here.',
      fGoal: '<span class="goal">Goal</span> by {p}', fSpeed: ' at {v} km/h', fAssist: ', assisted by {p}',
      fStat: '{label} by {p}', fDemoOn: ' on {p}', fBar: 'Crossbar hit by {p}',
      fEnd: '<span class="goal">Match over.</span> {team} wins',
      sessTitle: 'Session', sessAria: 'Session', newSession: 'New session',
      newSessionTitle: 'Clears the history and starts a new session',
      newSessionConfirm: 'Start a new session? This session\'s history will be deleted.',
      sessEmpty: 'Online matches you finish will show up here.',
      winLetter: 'W', lossLetter: 'L', win: 'Win', loss: 'Loss', abandoned: 'Abandoned', abandonedShort: 'left',
      pct: '{n}%', streakW1: 'Streak: 1 win', streakWn: 'Streak: {n} wins',
      streakL1: 'Streak: 1 loss', streakLn: 'Streak: {n} losses', best: 'Best: {n}', matchesLine: 'Matches: {n}',
      mvpLine: 'MVP: {n} · Shooting: {v}', lastMatches: 'Last matches', total: 'Total', perMatch: 'Per match',
      avgShort: 'Avg', matesN: 'Matches', matesWL: 'W-L',
      sGoals: 'Goals', sShots: 'Shots', sAssists: 'Assists', sSaves: 'Saves', sDemos: 'Demos', sYou: 'You', sTeam: 'Team',
      teamPartial: 'Team shots, assists, saves and demos: from {n} of {m} matches.',
      share: 'Share', shareTitle: 'Share the session as an image', shareDlg: 'Share session', shareAlt: 'Session summary',
      shareCopy: 'Copy image', shareSave: 'Download', close: 'Close',
      shareCopied: 'Image copied. Paste it into Discord or WhatsApp.', shareCopyFail: 'Couldn\'t copy it. Use Download.',
      demoSave: 'Save', demoDemolish: 'Demolition',
    },
  };
  // ?lang=en|es, then the saved choice, then the browser language (English unless it is Spanish)
  const pickLang = l => (l in I18N ? l : null);
  let lang = pickLang(params.get('lang')) || pickLang(load('rl-lang')) || (/^es\b/i.test(navigator.language || '') ? 'es' : 'en');
  // Dictionary strings are trusted HTML; vars must already be escaped
  function t(key, vars) {
    let s = I18N[lang][key] ?? I18N.es[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
    return s;
  }

  // ---------- State ----------
  let state = freshState();
  // ?me=Name sets who you are and turns off auto-detection
  const meParam = params.get('me') || '';
  let me = meParam || load('rl-me') || '';
  // Team name exactly as the game sends it
  function teamName(i) { return state.teams[i]?.Name || t(i ? 'orange' : 'blue'); }

  // ---------- Team colors ----------
  // Uses the game's ColorPrimary. If a color blends into the background
  // (e.g. a black club color in dark mode), it is lightened or darkened just enough to be readable.
  const darkMQ = matchMedia('(prefers-color-scheme: dark)');
  const hexToRgb = h => { const m = /^#?([0-9a-f]{6})$/i.exec(h || ''); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const lum = ([r, g, b]) => { const f = c => { c /= 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  function readable(rgb) {
    const dark = darkMQ.matches;
    const bg = dark ? [24, 32, 43] : [255, 255, 255];
    const target = dark ? [255, 255, 255] : [0, 0, 0];
    const text = dark ? [232, 237, 244] : [24, 32, 43];
    const step = (c, to) => c.map((v, k) => Math.round(v + (to[k] - v) * .12));
    let c = rgb.slice();
    for (let i = 0; i < 20 && contrast(c, bg) < 3; i++) c = step(c, target);
    // If it blends into the text color (e.g. a near-black club in light mode), move it
    // toward the background without dropping below the minimum contrast, so it stands out in the feed.
    for (let i = 0; i < 20 && contrast(c, text) < 3; i++) {
      const n = step(c, bg);
      if (contrast(n, bg) < 3) break;
      c = n;
    }
    return c;
  }
  const appliedColors = ['', ''];
  function applyTeamColors(force) {
    const root = document.documentElement.style;
    [0, 1].forEach(i => {
      const hex = state.teams[i]?.Color || '';
      if (hex === appliedColors[i] && !force) return;
      appliedColors[i] = hex;
      const v = i ? 'orange' : 'blue';
      const rgb = hexToRgb(hex);
      if (!rgb) { root.removeProperty('--' + v); root.removeProperty('--' + v + '-soft'); return; }
      const c = readable(rgb);
      root.setProperty('--' + v, `rgb(${c.join(',')})`);
      root.setProperty('--' + v + '-soft', `rgba(${c.join(',')},.2)`);
    });
  }
  darkMQ.addEventListener?.('change', () => applyTeamColors(true));
  const log = [];
  let recording = false; // off by default to avoid piling up memory
  const LOG_MAX = 60000; // ~33 min at 30 messages/s, ~70 MB of JSON without repeated Loadouts
  let ws = null, retry = null, demo = null, realSession = null, realMe = '';

  function freshState() {
    return {
      players: [], teams: [null, null],
      time: 300, ot: false, ballTeam: 255, arena: '', winner: '', replay: false,
      maxHit: {}, feed: [], hasBoost: false, goalReplay: false, seen: {}, meLocked: false,
      guid: '', ended: false, mvp: false,
    };
  }
  function load(k) { try { return localStorage.getItem(k); } catch { return null; } }
  function save(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} }

  // ---------- Connection ----------
  let statusKind = 'bad', statusKey = 'notConnected';
  function setStatus(kind, key) {
    statusKind = kind; statusKey = key;
    $('dot').className = 'dot' + (kind === 'ok' ? ' ok' : kind === 'wait' ? ' wait' : '');
    $('statusText').textContent = t(key);
  }

  function connect() {
    if (demo) return;
    clearTimeout(retry);
    setStatus('wait', 'connecting');
    if (ws) { ws.onclose = ws.onmessage = ws.onopen = null; try { ws.close(); } catch {} }
    try { ws = new WebSocket(WS_URL); }
    catch { scheduleRetry(); return; }
    ws.onopen = () => { setStatus('ok', 'connected'); $('help').hidden = true; };
    ws.onmessage = e => handleRaw(e.data);
    ws.onclose = () => { if (!demo) { setStatus('bad', 'retrying'); $('help').hidden = false; scheduleRetry(); } };
    ws.onerror = () => {};
  }
  function scheduleRetry() { retry = setTimeout(connect, 2000); }

  // Each player's Loadout takes up most of the message and repeats in every
  // UpdateState: the log only keeps it the first time it appears.
  const loggedLoadout = new Set();
  function slim(msg) {
    const ps = msg.Event === 'UpdateState' && msg.Data?.Players;
    if (!Array.isArray(ps)) return msg;
    return { ...msg, Data: { ...msg.Data, Players: ps.map(p => {
      if (!('Loadout' in p)) return p;
      if (!loggedLoadout.has(p.Name)) { loggedLoadout.add(p.Name); return p; }
      const { Loadout, ...rest } = p;
      return rest;
    }) } };
  }

  // Messages generated by demo mode are not recorded in the log
  function handleRaw(raw, fromDemo) {
    if (typeof raw !== 'string') return;
    const rec = recording && !fromDemo;
    // In case several JSON objects arrive glued together in a single frame
    const chunks = raw.includes('}{') ? raw.replace(/}\s*{/g, '}\u0000{').split('\u0000') : [raw];
    for (const c of chunks) {
      let msg;
      try { msg = JSON.parse(c); } catch { continue; }
      if (msg && typeof msg.Data === 'string') { try { msg.Data = JSON.parse(msg.Data); } catch {} }
      if (rec && log.length < LOG_MAX) log.push({ t: Date.now(), ...slim(msg) });
      handle(msg);
    }
    if (rec) updateLogUI();
  }

  // ---------- Events ----------
  function handle(msg) {
    const d = msg.Data || {};
    switch (msg.Event) {
      case 'UpdateState': onUpdate(d); break;
      case 'MatchCreated':
      case 'MatchInitialized':
        if (msg.Event === 'MatchCreated') { state = freshState(); applyTeamColors(); }
        render(); break;
      case 'ClockUpdatedSeconds':
        state.time = d.TimeSeconds ?? state.time; state.ot = !!d.bOvertime; renderClock(); break;
      case 'BallHit': onHit(d); break;
      case 'GoalScored': onGoal(d); break;
      case 'StatfeedEvent': onStat(d); break;
      case 'MatchEnded':
        addFeed({ k: 'end', team: d.WinnerTeamNum, name: teamName(d.WinnerTeamNum) }, 'end', { always: true, window: 30000 });
        state.ended = true;
        recordMatch(d.WinnerTeamNum);
        break;
      // Destroyed without MatchEnded: you left before the end (unverified with a real log)
      case 'MatchDestroyed':
        if (!state.ended) recordMatch(null);
        break;
      case 'CrossbarHit': {
        const p = d.BallLastTouch?.Player;
        if (p) addFeed({ k: 'bar', p }, 'bar|' + p.Name, { window: 300, who: [p.Name] });
        break;
      }
      case 'GoalReplayStart': state.goalReplay = true; renderClock(); break;
      case 'GoalReplayEnd': case 'RoundStarted': case 'CountdownBegin': state.goalReplay = false; renderClock(); break;
    }
  }

  function onUpdate(d) {
    // MatchGuid only comes online; a new one means a new match even without MatchCreated
    if (d.MatchGuid && d.MatchGuid !== state.guid) Object.assign(state, { guid: d.MatchGuid, ended: false, mvp: false });
    if (Array.isArray(d.Players)) {
      state.players = d.Players;
      state.hasBoost = d.Players.some(p => typeof p.Boost === 'number');
    }
    const g = d.Game || {};
    let scored = false;
    if (Array.isArray(g.Teams)) {
      g.Teams.forEach(tm => {
        const old = state.teams[tm.TeamNum];
        if (tm.Score > (old?.Score ?? 0)) { flashGoal(tm.TeamNum); scored = true; }
        state.teams[tm.TeamNum] = { Name: tm.Name, Score: tm.Score, Color: tm.ColorPrimary };
      });
    }
    if (typeof g.TimeSeconds === 'number') state.time = g.TimeSeconds;
    state.ot = !!g.bOvertime;
    if (g.Ball && typeof g.Ball.TeamNum === 'number') state.ballTeam = g.Ball.TeamNum;
    if (g.Arena) state.arena = g.Arena;
    state.winner = g.bHasWinner ? g.Winner : '';
    state.replay = !!g.bReplay;
    detectMe(g);
    applyTeamColors();
    // A goal is drawn at once, in sync with its animation; the rest is throttled.
    // Boost is the exception: it is updated on every message.
    if (scored) render(); else { updateBoosts(); scheduleRender(); }
  }

  // Detects who you are: while you play, the camera follows you. Takes the
  // first player the camera follows in each match (outside replays) and
  // keeps it until the next match, so a demolition or a camera change
  // doesn't reassign you.
  function detectMe(g) {
    if (meParam || state.meLocked || !g.bHasTarget || g.bReplay || inReplay()) return;
    const name = g.Target?.Name;
    if (!name || !state.players.some(p => p.Name === name)) return;
    state.meLocked = true;
    // The demo's player isn't saved, so it doesn't replace your real name
    if (me !== name) { me = name; if (!demo) save('rl-me', me); drawFeed(); renderSession(); }
  }

  function onHit(d) {
    if (inReplay()) return;
    const speed = d.Ball?.PostHitSpeed;
    (d.Players || []).forEach(p => {
      if (typeof speed === 'number') {
        const kmh = speed;
        if (!state.maxHit[p.Name] || kmh > state.maxHit[p.Name]) state.maxHit[p.Name] = kmh;
      }
      state.ballTeam = p.TeamNum;
    });
    renderTouch();
  }

  function onGoal(d) {
    const s = d.Scorer;
    // Online, every goal replay ends with an extra GoalScored with no scorer and 0 km/h
    if (!s?.Name) return;
    const speed = typeof d.GoalSpeed === 'number' ? Math.round(d.GoalSpeed) : null;
    addFeed({ k: 'goal', p: s, assister: d.Assister || null, speed }, 'goal|' + s.Name,
      { window: 300, who: [s.Name, d.Assister?.Name] });
  }

  const STAT_SKIP = new Set(['Goal', 'Shot', 'Assist', 'Win']);

  function onStat(d) {
    if (!d.MainTarget || STAT_SKIP.has(d.EventName)) return;
    const isMvp = d.EventName === 'MVP';
    if (isMvp && d.MainTarget.Name === me) {
      state.mvp = true;
      // In the online log MVP arrives just before MatchEnded; if it ever comes after, fix the saved match
      const last = session.matches.at(-1);
      if (last && last.id === state.guid && !last.mvp) { last.mvp = true; saveSession(); renderSession(); }
    }
    // Text exactly as the game shows it (already in the game's language)
    const label = d.Type || d.EventName;
    const sec = d.SecondaryTarget && d.EventName === 'Demolish' ? d.SecondaryTarget : null;
    // Offline, the game can send the same stat event several times in the same
    // millisecond (up to 4 copies seen): only the first copy is kept.
    addFeed({ k: 'stat', label, p: d.MainTarget, sec },
      'stat|' + d.EventName + '|' + d.MainTarget.Name + '|' + (d.SecondaryTarget?.Name || ''),
      // MVP arrives at the very end, while the last goal replay is still flagged
      { window: 300, who: [d.MainTarget.Name], always: isMvp });
  }

  // ---------- Session ----------
  // Online matches you finish, kept in localStorage. A new session starts after
  // 6 h without playing or with the "New session" button.
  const SESSION_KEY = 'rl-session', SESSION_IDLE = 6 * 3600e3;
  const SESSION_LIST = 20; // results shown in "Last matches"; the stats use the whole session
  const newSession = () => ({ started: Date.now(), last: Date.now(), matches: [] });
  function loadSession() {
    try {
      const s = JSON.parse(load(SESSION_KEY));
      if (s && Array.isArray(s.matches) && Date.now() - s.last < SESSION_IDLE) return s;
    } catch {}
    return newSession();
  }
  let session = loadSession();
  let sessionPersist = true; // false in demo mode, which uses its own throwaway session
  function saveSession() { if (sessionPersist) save(SESSION_KEY, JSON.stringify(session)); }

  // winner: WinnerTeamNum from MatchEnded, or null if the match was abandoned.
  // Only online matches (they have a MatchGuid) where you were detected.
  function recordMatch(winner) {
    if (!state.guid || session.matches.some(m => m.id === state.guid)) return;
    const p = state.players.find(x => x.Name === me);
    if (!p) return;
    const tn = p.TeamNum;
    // Your team's totals, you included; team goals come from the score (my)
    const side = state.players.filter(x => x.TeamNum === tn);
    const teamSum = k => side.reduce((a, x) => a + (x[k] || 0), 0);
    // Teammates still in the match at the end, by platform ID (names can change). No bots.
    const mates = side.filter(x => x !== p && x.PrimaryId && x.PrimaryId !== 'Unknown|0|0').map(x => ({
      id: x.PrimaryId, name: x.Name, goals: x.Goals || 0, shots: x.Shots || 0, assists: x.Assists || 0, saves: x.Saves || 0, demos: x.Demos || 0,
    }));
    if (Date.now() - session.last >= SESSION_IDLE) session = newSession();
    session.matches.push({
      id: state.guid, at: Date.now(), won: winner === tn, abandoned: winner === null,
      my: state.teams[tn]?.Score ?? 0, opp: state.teams[1 - tn]?.Score ?? 0,
      goals: p.Goals || 0, assists: p.Assists || 0, saves: p.Saves || 0,
      shots: p.Shots || 0, demos: p.Demos || 0, score: p.Score || 0, mvp: state.mvp,
      team: { assists: teamSum('Assists'), saves: teamSum('Saves'), shots: teamSum('Shots'), demos: teamSum('Demos') },
      mates,
    });
    session.last = Date.now();
    saveSession();
    renderSession();
  }

  // [label key, stat key] of the stats shown for you, your team and your teammates
  const SESSION_STATS = [['sGoals', 'goals'], ['sShots', 'shots'], ['sAssists', 'assists'], ['sSaves', 'saves'], ['sDemos', 'demos']];
  const MATES_MIN = 2; // teammates show up from this many matches together (in practice, friends)

  // Teammates of this session grouped by platform ID, with their last seen name.
  // Only matches stored since teammates were added have them.
  function sessionMates() {
    const by = new Map();
    for (const m of session.matches) for (const x of m.mates || []) {
      const g = by.get(x.id) || { name: x.name, n: 0, wins: 0, goals: 0, shots: 0, assists: 0, saves: 0, demos: 0 };
      g.name = x.name; g.n++; if (m.won) g.wins++;
      SESSION_STATS.forEach(([, k]) => { g[k] += x[k] || 0; });
      by.set(x.id, g);
    }
    return [...by.values()].filter(g => g.n >= MATES_MIN).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
  }

  const fmt1 = n =>n.toLocaleString(lang === 'es' ? 'es-ES' : 'en-US', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  // The session's numbers and texts, shared by the session block and the share image.
  // Only called with at least one match. The texts have no markup.
  function sessionSummary() {
    const ms = session.matches, n = ms.length;
    const wins = ms.filter(m => m.won).length;
    let streak = 0;
    for (let i = n - 1; i >= 0 && ms[i].won === ms[n - 1].won; i--) streak++;
    let best = 0, run = 0;
    ms.forEach(m => { run = m.won ? run + 1 : 0; best = Math.max(best, run); });
    const sum = k => ms.reduce((a, m) => a + m[k], 0);
    const goals = sum('goals'), shots = sum('shots');
    // Team goals come from the score, so every match counts. The other team stats are only
    // stored since they were added, so their totals and averages use the matches that have them.
    const withTeam = ms.filter(m => m.team);
    const teamTotal = k => k === 'goals' ? sum('my') : withTeam.reduce((a, m) => a + m.team[k], 0);
    const teamN = k => k === 'goals' ? n : withTeam.length;
    const stats = SESSION_STATS.map(([label, k]) => ({
      label: t(label), you: sum(k), youAvg: fmt1(sum(k) / n),
      team: teamN(k) ? teamTotal(k) : '–', teamAvg: teamN(k) ? fmt1(teamTotal(k) / teamN(k)) : '–',
    }));
    const streakTxt = t((ms[n - 1].won ? 'streakW' : 'streakL') + (streak === 1 ? '1' : 'n'), { n: streak });
    const shooting = shots ? t('pct', { n: Math.round(goals / shots * 100) }) : '–';
    return {
      n, wins, losses: n - wins, pct: t('pct', { n: Math.round(wins / n * 100) }),
      matchesTxt: t('matchesLine', { n }), streakTxt: `${streakTxt} · ${t('best', { n: best })}`,
      mvpTxt: t('mvpLine', { n: sum('mvp'), v: shooting }),
      recent: ms.slice(-SESSION_LIST).reverse(), stats,
      partial: withTeam.length < n ? t('teamPartial', { n: withTeam.length, m: n }) : '',
    };
  }

  function renderSession() {
    $('sessShare').disabled = !session.matches.length;
    if (!session.matches.length) { $('sessBody').innerHTML = `<p class="sess-empty">${t('sessEmpty')}</p>`; return; }
    const s = sessionSummary();
    const list = s.recent.map(m =>
      `<li class="${m.won ? 'w' : 'l'}" title="${t(m.abandoned ? 'abandoned' : m.won ? 'win' : 'loss')} ${m.my}-${m.opp}">
        <b>${t(m.won ? 'winLetter' : 'lossLetter')}</b> ${m.my}-${m.opp}${m.abandoned ? ` <small>${t('abandonedShort')}</small>` : ''}${m.mvp ? ' <small>MVP</small>' : ''}</li>`).join('');
    // Summary and stats table side by side (the table drops below when it doesn't fit), and the
    // last results across the bottom
    $('sessBody').innerHTML = `
      <div class="sess-col">
        <div class="sess-wl"><span class="w">${s.wins}${t('winLetter')}</span><span class="l">${s.losses}${t('lossLetter')}</span><span class="pct">${s.pct}</span></div>
        <p class="sess-line">${s.matchesTxt}</p>
        <p class="sess-line">${s.streakTxt}</p>
        <p class="sess-line">${s.mvpTxt}</p>
      </div>
      ${statsTableHTML(s)}
      <div class="sess-recent"><h3>${t('lastMatches')}</h3><ol class="sess-list">${list}</ol></div>`;
  }

  // The stats table's rows, shared by the panel and the share image: you, the teammates with
  // MATES_MIN or more matches together, and your team as a totals row. Each stat has a total and
  // a per match average. Team includes the teammates who aren't listed, so it isn't the sum of
  // the rows above it. Your row shows your current name ("You" until you are detected). Names
  // are raw text: escape them for HTML.
  function sessionRows(s) {
    const wl = (n, wins) => `${wins}${t('winLetter')} ${n - wins}${t('lossLetter')}`;
    return [
      { cls: 'me', name: me || t('sYou'), n: s.n, wl: wl(s.n, s.wins), cells: s.stats.map(r => [r.you, r.youAvg]) },
      ...sessionMates().map(g => ({ cls: '', name: g.name, n: g.n, wl: wl(g.n, g.wins), cells: SESSION_STATS.map(([, k]) => [g[k], fmt1(g[k] / g.n)]) })),
      { cls: 'team', name: t('sTeam'), n: s.n, wl: wl(s.n, s.wins), cells: s.stats.map(r => [r.team, r.teamAvg]) },
    ];
  }

  function statsTableHTML(s) {
    const rows = sessionRows(s).map(r => `<tr class="${r.cls}"><th scope="row">${esc(r.name)}</th><td>${r.n}</td><td>${r.wl}</td>${
      r.cells.map(([tot, avg]) => `<td class="g2">${tot}</td><td>${avg}</td>`).join('')}</tr>`).join('');
    const groups = SESSION_STATS.map(([label]) => `<th scope="colgroup" colspan="2" class="g2">${t(label)}</th>`).join('');
    const sub = SESSION_STATS.map(() => `<th scope="col" class="g2">${t('total')}</th><th scope="col">${t('avgShort')}</th>`).join('');
    return `<div class="sess-table"><div class="sess-table-wrap"><table class="sess-stats"><thead>
      <tr class="grp"><th scope="col" rowspan="2"></th><th scope="col" rowspan="2">${t('matesN')}</th><th scope="col" rowspan="2">${t('matesWL')}</th>${groups}</tr>
      <tr>${sub}</tr></thead><tbody>${rows}</tbody></table></div>
      ${s.partial ? `<p class="sess-line">${s.partial}</p>` : ''}</div>`;
  }

  // ---------- Share the session as an image ----------
  // Drawn by hand on a canvas (no libraries), with the panel's current theme colours.
  // The stats table shows your name and your teammates' (see sessionRows).
  async function drawSessionCard() {
    const s = sessionSummary();
    const css = getComputedStyle(document.documentElement);
    const c = k => css.getPropertyValue('--' + k).trim();
    const COND = '"Barlow Condensed", "Arial Narrow", sans-serif', BODY = '"Barlow", "Segoe UI", sans-serif';
    // Canvas text only uses web fonts that have already loaded
    try { await Promise.all(['700 40px "Barlow Condensed"', '500 40px "Barlow Condensed"', '600 40px "Barlow Condensed"', '400 20px "Barlow"'].map(f => document.fonts.load(f))); } catch {}

    const W = 1200, M = 24, X0 = 64, X1 = W - 64, SCALE = 2;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const font = (w, px, fam = COND) => { ctx.font = `${w} ${px}px ${fam}`; };
    const text = (str, x, y, color, align = 'left') => { ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(String(str), x, y); };
    const round = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };

    // Stats table under the summary, full width: one row per player plus the team row
    const rows = sessionRows(s);
    const TOP = 384, HEAD = TOP + 64, RH = 40;
    const tableEnd = HEAD + rows.length * RH + 8;
    const partialY = tableEnd + 22;

    // Lay out the result chips first: their rows set the card's height
    const CH = 44, GAP = 10, PAD = 14, chipsY = (s.partial ? partialY : tableEnd) + 64;
    const chips = [];
    let cx = X0, cy = chipsY;
    for (const m of s.recent) {
      font(700, 26); const wLetter = ctx.measureText(t(m.won ? 'winLetter' : 'lossLetter')).width;
      font(500, 26); const wScore = ctx.measureText(` ${m.my}-${m.opp}`).width;
      const extra = [m.abandoned && t('abandonedShort'), m.mvp && 'MVP'].filter(Boolean).join(' ');
      font(500, 15, BODY); const wExtra = extra ? ctx.measureText(' ' + extra).width : 0;
      const w = PAD * 2 + wLetter + wScore + (wExtra && wExtra + 4);
      if (cx + w > X1 && cx > X0) { cx = X0; cy += CH + GAP; }
      chips.push({ m, x: cx, y: cy, w, wLetter, wScore, extra });
      cx += w + GAP;
    }
    const footY = cy + CH + 56;
    const H = footY + 28 + M;

    canvas.width = W * SCALE; canvas.height = H * SCALE;
    ctx.scale(SCALE, SCALE);
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = c('bg'); ctx.fillRect(0, 0, W, H);
    round(M, M, W - 2 * M, H - 2 * M, 16); ctx.fillStyle = c('surface'); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = c('line'); ctx.stroke();

    // Title and date
    font(600, 44); text(t('sessTitle'), X0, 96, c('text'));
    const date = new Date().toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    font(400, 22, BODY); text(date, X1, 92, c('muted'), 'right');

    // Wins, losses and win rate
    font(700, 104); const wTxt = s.wins + t('winLetter'), lTxt = s.losses + t('lossLetter');
    text(wTxt, X0, 214, c('ok'));
    let x = X0 + ctx.measureText(wTxt).width + 24;
    text(lTxt, x, 214, c('bad'));
    x += ctx.measureText(lTxt).width + 28;
    font(500, 40); text(s.pct, x, 210, c('muted'));
    font(400, 24, BODY);
    text(s.matchesTxt, X0, 266, c('muted'));
    text(s.streakTxt, X0, 302, c('muted'));
    text(s.mvpTxt, X0, 338, c('muted'));

    // Stats table, like the panel's: name, matches, W-L, then total and average for each stat.
    // Right edges of the columns; each stat group is 132 px wide.
    // The last average lands exactly on the right margin (X1)
    const NAME = X0 + 14, NMAX = 230, MATCHES = 360, WL = 446, GW = 132, G0 = X1 - 4 * GW - 122;
    const totX = i => G0 + i * GW + 56, avgX = i => G0 + i * GW + 122;
    ctx.fillStyle = c('line'); ctx.fillRect(X0, TOP - 24, X1 - X0, 2);
    font(600, 22, BODY);
    SESSION_STATS.forEach(([label], i) => text(t(label), (totX(i) - 40 + avgX(i)) / 2, TOP + 26, c('text'), 'center'));
    font(500, 17, BODY);
    text(t('matesN'), MATCHES, TOP + 54, c('muted'), 'right');
    text(t('matesWL'), WL, TOP + 54, c('muted'), 'right');
    SESSION_STATS.forEach((_, i) => { text(t('total'), totX(i), TOP + 54, c('muted'), 'right'); text(t('avgShort'), avgX(i), TOP + 54, c('muted'), 'right'); });
    // Long names are cut with an ellipsis so they never reach the numbers
    const fit = str => {
      if (ctx.measureText(str).width <= NMAX) return str;
      while (str.length > 1 && ctx.measureText(str + '…').width > NMAX) str = str.slice(0, -1);
      return str + '…';
    };
    rows.forEach((r, i) => {
      const top = HEAD + i * RH, y = top + 28;
      const color = c(r.cls === 'team' ? 'muted' : 'text');
      if (r.cls === 'me') {
        ctx.fillStyle = c('bg'); ctx.fillRect(X0, top, X1 - X0, RH);
        ctx.fillStyle = c('text'); ctx.fillRect(X0, top, 4, RH);
      }
      if (r.cls === 'team') { ctx.fillStyle = c('line'); ctx.fillRect(X0, top, X1 - X0, 2); }
      font(600, 21, BODY); text(fit(r.name), NAME, y, color);
      font(500, 26); text(r.n, MATCHES, y, color, 'right'); text(r.wl, WL, y, color, 'right');
      r.cells.forEach(([tot, avg], j) => { text(tot, totX(j), y, color, 'right'); text(avg, avgX(j), y, color, 'right'); });
    });
    if (s.partial) { font(400, 17, BODY); text(s.partial, X0, partialY, c('muted')); }

    // Last results
    font(500, 20, BODY); text(t('lastMatches'), X0, chipsY - 14, c('muted'));
    for (const ch of chips) {
      round(ch.x, ch.y, ch.w, CH, 8); ctx.lineWidth = 2; ctx.strokeStyle = c('line'); ctx.stroke();
      const by = ch.y + 31;
      font(700, 26); text(t(ch.m.won ? 'winLetter' : 'lossLetter'), ch.x + PAD, by, c(ch.m.won ? 'ok' : 'bad'));
      font(500, 26); text(` ${ch.m.my}-${ch.m.opp}`, ch.x + PAD + ch.wLetter, by, c('text'));
      if (ch.extra) { font(500, 15, BODY); text(' ' + ch.extra, ch.x + PAD + ch.wLetter + ch.wScore + 4, by - 2, c('muted')); }
    }

    // Footer: where it comes from
    font(600, 22); text(t('title'), X0, footY, c('muted'));
    font(400, 18, BODY); text('github.com/igallegodev/rocket-league-scoreboard', X1, footY, c('muted'), 'right');
    return canvas;
  }

  let shareBlob = null, shareUrl = '';
  $('sessShare').addEventListener('click', async () => {
    if (!session.matches.length) return;
    const canvas = await drawSessionCard();
    shareBlob = await new Promise(r => canvas.toBlob(r, 'image/png'));
    if (shareUrl) URL.revokeObjectURL(shareUrl);
    shareUrl = URL.createObjectURL(shareBlob);
    $('shareImg').src = shareUrl;
    $('shareMsg').textContent = '';
    // Copying images needs the async clipboard API; without it, only Download is offered
    $('shareCopy').hidden = !(navigator.clipboard && navigator.clipboard.write && window.ClipboardItem);
    $('shareDlg').showModal();
  });
  $('shareCopy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': shareBlob })]);
      $('shareMsg').textContent = t('shareCopied');
    } catch { $('shareMsg').textContent = t('shareCopyFail'); }
  });
  $('shareSave').addEventListener('click', () => {
    const d = new Date(), p = v => String(v).padStart(2, '0');
    const a = document.createElement('a');
    a.href = shareUrl;
    a.download = `rl-session-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.png`;
    a.click();
  });
  $('shareClose').addEventListener('click', () => $('shareDlg').close());
  $('sessReset').addEventListener('click', () => {
    if (!confirm(t('newSessionConfirm'))) return;
    session = newSession(); saveSession(); renderSession();
  });

  // ---------- Render ----------
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const teamSpan = (tn, txt) => `<span class="${tn === 0 ? 'b' : 'o'}">${esc(txt)}</span>`;
  const playerSpan = p => teamSpan(p.TeamNum, p.Name);

  // Platform from PrimaryId ("Steam|123|0"). Offline bots come as "Unknown|0|0".
  const PLATFORMS = { Steam: 'Steam', Epic: 'Epic', PS4: 'PS', PS5: 'PS', XboxOne: 'Xbox', Switch: 'Switch' };
  const platform = id => id === 'Unknown|0|0' ? 'Bot' : PLATFORMS[String(id || '').split('|')[0]] || '';

  function fmtClock(sec) {
    sec = Math.max(0, Math.floor(sec));
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  }

  function renderClock() {
    setText('clock', (state.ot ? '+' : '') + fmtClock(state.time));
    $('clock').classList.toggle('ot', state.ot);
    let sub = '';
    if (state.winner) {
      const i = state.teams.findIndex(tm => tm && tm.Name === state.winner);
      sub = t('winner', { v: i >= 0 ? teamName(i) : state.winner });
    }
    else if (inReplay()) sub = t('replay');
    else if (state.ot) sub = t('overtime');
    setText('sub', sub);
  }

  function renderTouch() {
    const mark = $('touchMark');
    const tn = state.ballTeam;
    const key = tn + '|' + teamName(tn);
    if (drawn.touch === key) return;
    drawn.touch = key;
    if (tn === 0) { mark.style.left = '0'; mark.style.background = 'var(--blue)'; $('touchText').textContent = teamName(0); }
    else if (tn === 1) { mark.style.left = '50%'; mark.style.background = 'var(--orange)'; $('touchText').textContent = teamName(1); }
    else { mark.style.left = '25%'; mark.style.background = 'transparent'; $('touchText').textContent = '—'; }
  }

  function headHTML() {
    return `<tr>
      <th scope="col">${t('hPlayer')}</th><th scope="col" class="c-num">${t('hScore')}</th><th scope="col" class="c-num">${t('hGoals')}</th>
      <th scope="col" class="c-num">${t('hAssists')}</th><th scope="col" class="c-num">${t('hSaves')}</th><th scope="col" class="c-num">${t('hShots')}</th>
      <th scope="col" class="c-num">${t('hTouches')}</th><th scope="col" class="c-num">${t('hDemos')}</th><th scope="col" class="c-hit">${t('hHit')}</th>
      <th scope="col" class="c-boost">${t('hBoost')}</th>
    </tr>`;
  }

  // The game omits fields that are 0: bHasCar without Boost means 0. No bHasCar
  // means no data (online, opponents outside replays).
  function boostOf(p) {
    const known = 'bHasCar' in p;
    const b = known && typeof p.Boost === 'number' ? Math.max(0, Math.min(100, Math.round(p.Boost))) : 0;
    return { known, b, key: known ? String(b) : '—' };
  }

  // withBoost=false gives the same rows without boost values: it is the key that decides
  // whether the table must be rebuilt, so boost changes alone never rebuild it.
  function rowsHTML(team, withBoost = true) {
    const list = state.players.filter(p => p.TeamNum === team).sort((a, b) => (b.Score || 0) - (a.Score || 0));
    const cols = 10;
    if (!list.length) return `<tr class="empty-row"><td colspan="${cols}">${t('noPlayers')}</td></tr>`;
    return list.map(p => {
      const hit = state.maxHit[p.Name];
      const plat = platform(p.PrimaryId);
      const { known, b } = withBoost ? boostOf(p) : { known: true, b: 0 };
      const boost = `<td class="boost-cell"${known ? '' : ` title="${t('noData')}"`}><div class="boost-wrap"><span class="boost"><i style="width:${known ? b : 0}%"></i></span><span class="boost-num">${known ? b : '—'}</span></div></td>`;
      return `<tr data-p="${esc(p.Name)}" class="${p.Name === me ? 'me' : ''}">
        <td><span class="name">${esc(p.Name)}</span>${plat ? `<span class="plat">${plat}</span>` : ''}</td>
        <td class="pts">${p.Score ?? 0}</td><td>${p.Goals ?? 0}</td><td>${p.Assists ?? 0}</td>
        <td>${p.Saves ?? 0}</td><td>${p.Shots ?? 0}</td><td>${p.Touches ?? 0}</td><td>${p.Demos ?? 0}</td>
        <td>${hit ? Math.round(hit) + ' km/h' : '–'}</td>${boost}
      </tr>`;
    }).join('');
  }

  // Boost changes on almost every UpdateState, so it is updated in place on every one
  // (bar width and number only) and a short CSS transition smooths the steps between packets.
  function updateBoosts() {
    const byName = new Map(state.players.map(p => [p.Name, p]));
    document.querySelectorAll('#rows0 tr[data-p], #rows1 tr[data-p]').forEach(tr => {
      const p = byName.get(tr.dataset.p);
      if (!p) return;
      const { known, b, key } = boostOf(p);
      const cell = tr.querySelector('.boost-cell');
      if (cell.dataset.v === key) return;
      cell.dataset.v = key;
      cell.querySelector('.boost i').style.width = b + '%';
      cell.querySelector('.boost-num').textContent = key;
      if (known) cell.removeAttribute('title'); else cell.title = t('noData');
    });
  }

  // UpdateState arrives ~30 times/s, but rebuilding the tables more than ~10 times/s
  // adds nothing visible and costs CPU on a PC that is running the game (and maybe OBS).
  const RENDER_MS = 100;
  let renderTimer = null, lastRender = 0;
  function scheduleRender() {
    if (renderTimer) return;
    renderTimer = setTimeout(render, Math.max(0, lastRender + RENDER_MS - performance.now()));
  }

  // Only touch the DOM when the content actually changes
  const drawn = {};
  function setHTML(id, html) { if (drawn[id] !== html) { drawn[id] = html; $(id).innerHTML = html; } }
  function setText(id, txt) { txt = String(txt); if (drawn[id] !== txt) { drawn[id] = txt; $(id).textContent = txt; } }

  function render() {
    clearTimeout(renderTimer); renderTimer = null;
    lastRender = performance.now();
    [0, 1].forEach(i => {
      setText('n' + i, teamName(i));
      setText('g' + i, state.teams[i]?.Score ?? 0);
      // Rebuilt rows are created with the current boost, so the bar doesn't animate from 0
      const key = rowsHTML(i, false);
      if (drawn['rows' + i] !== key) { drawn['rows' + i] = key; $('rows' + i).innerHTML = rowsHTML(i); }
    });
    updateBoosts();
    setText('arena', state.arena ? t('map', { v: state.arena }) : '');
    const inMatch = state.players.some(p => p.Name === me);
    setHTML('meStatus', me && inMatch ? t('youAre', { v: esc(me) })
      : state.players.length ? t('notDetected') : '');
    renderClock();
    renderTouch();
  }

  function inReplay() { return state.replay || state.goalReplay; }
  function recentlySeen(key, ms) { const ts = state.seen[key]; return ts && Date.now() - ts < ms; }

  // Avoids duplicates: ignores whatever happens during replays and
  // identical copies of the same event within the given window.
  // Plays are stored as data and turned into text on each draw, so they follow the language.
  function addFeed(item, key, opts = {}) {
    const win = opts.window || 1000;
    if (!opts.always && inReplay()) return;
    if (key && recentlySeen(key, win)) return;
    if (key) state.seen[key] = Date.now();
    state.feed.unshift({ time: (state.ot ? '+' : '') + fmtClock(state.time), item, key, at: Date.now(), who: opts.who || [] });
    drawFeed();
  }
  function feedHTML(it) {
    switch (it.k) {
      case 'goal':
        return t('fGoal', { p: playerSpan(it.p) })
          + (it.speed !== null ? t('fSpeed', { v: it.speed }) : '')
          + (it.assister ? t('fAssist', { p: playerSpan(it.assister) }) : '');
      case 'stat':
        return t('fStat', { label: esc(it.label), p: playerSpan(it.p) }) + (it.sec ? t('fDemoOn', { p: playerSpan(it.sec) }) : '');
      case 'bar': return t('fBar', { p: playerSpan(it.p) });
      case 'end': return t('fEnd', { team: teamSpan(it.team, it.name) });
    }
    return '';
  }
  function drawFeed() {
    state.feed = state.feed.slice(0, 12);
    // Your own plays are highlighted; checked on each draw because "you" may be detected later
    $('feed').innerHTML = state.feed.map(f =>
      `<li${me && f.who.includes(me) ? ' class="mine"' : ''}><time>${f.time}</time><span>${feedHTML(f.item)}</span></li>`).join('');
    $('feedEmpty').hidden = state.feed.length > 0;
  }

  function flashGoal(team) {
    const el = $('g' + team);
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }

  // Log download
  function updateLogUI() {
    $('logCount').textContent = log.length;
    $('logBtn').disabled = log.length === 0;
    const btn = $('recBtn');
    btn.setAttribute('aria-pressed', String(recording));
    btn.textContent = t(!recording ? 'record' : log.length >= LOG_MAX ? 'logFull' : 'stopRecord');
  }
  $('recBtn').addEventListener('click', () => {
    recording = !recording;
    // Starting a new recording discards the previous one
    if (recording) { log.length = 0; loggedLoadout.clear(); }
    updateLogUI();
  });

  $('logBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(log)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `rl-log-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  // ---------- Static texts and language switch ----------
  function applyLanguage() {
    const root = document.documentElement;
    root.lang = lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    // Opened from the zip (file://) the script sits next to index.html; from the web, link to its zip
    const htmlKey = k => k === 'helpScript' ? (location.protocol === 'file:' ? 'helpScriptLocal' : 'helpScriptWeb') : k;
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(htmlKey(el.dataset.i18nHtml), { ws: `<code>${esc(WS_URL)}</code>` }); });
    document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = t(el.dataset.i18nAlt); });
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    // The "You" badge is drawn by CSS (::after)
    root.style.setProperty('--me-label', JSON.stringify(t('youBadge')));
    [0, 1].forEach(i => { $('head' + i).innerHTML = headHTML(); });
    setStatus(statusKind, statusKey);
    updateLogUI();
    // Team fallback names and the "No data" tooltip depend on the language
    drawn.touch = drawn.rows0 = drawn.rows1 = null;
    render();
    drawFeed();
    renderSession();
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    save('rl-lang', lang);
    applyLanguage();
  }));

  // ---------- Demo mode ----------
  $('demoBtn').addEventListener('click', () => {
    if (demo) { stopDemo(); connect(); }
    else { if (ws) { ws.onclose = null; ws.close(); } clearTimeout(retry); startDemo(); }
  });

  function startDemo() {
    $('demoBtn').setAttribute('aria-pressed', 'true');
    $('help').hidden = true;
    setStatus('ok', 'demoStatus');
    // Demo mode uses its own throwaway session, seeded with a few results
    realSession = session; sessionPersist = false;
    // The demo's "you" is Nova; your real name comes back when it stops
    realMe = me; if (!meParam) me = 'Nova';
    session = newSession();
    // Teammates: Rafa_RL and Lucía (the demo match's) repeat and show up; a one-off one doesn't.
    // Their IDs match the live demo players below, so finished demo matches add to the same rows.
    const mate = (id, name, goals, shots, assists, saves, demos) => ({ id, name, goals, shots, assists, saves, demos });
    const rafa = (...v) => mate('Epic|1001|0', 'Rafa_RL', ...v), lucia = (...v) => mate('PS4|1002|0', 'Lucía', ...v);
    [[3, 1, 1, 1, 2, 3, 0, true, [rafa(1, 3, 1, 1, 1), lucia(1, 2, 0, 2, 0)]],
     [2, 4, 1, 0, 1, 4, 1, false, [rafa(1, 4, 0, 1, 0), mate('Steam|2001|0', 'Pixel', 0, 1, 1, 2, 1)]],
     [2, 1, 0, 2, 3, 1, 0, false, [rafa(1, 2, 1, 0, 1), lucia(1, 3, 0, 3, 0)]]].forEach(([my, opp, goals, assists, saves, shots, demos, mvp, mates], i) => {
      const teamSum = k => mates.reduce((a, x) => a + x[k], 0);
      session.matches.push({ id: 'demo-seed-' + i, at: Date.now(), won: my > opp, abandoned: false, my, opp, goals, assists, saves, shots, demos, score: 0, mvp,
        team: { assists: assists + teamSum('assists'), saves: saves + teamSum('saves'), shots: shots + teamSum('shots'), demos: demos + teamSum('demos') }, mates });
    });
    renderSession();
    // The game sends play types and team names in its own language: the demo uses the panel's
    const gameText = { save: t('demoSave'), demolish: t('demoDemolish'), orange: t('orange') };
    const names = [['Nova', 0, 'Steam'], ['Rafa_RL', 0, 'Epic'], ['Lucía', 0, 'PS4'], ['Kaiser', 1, 'XboxOne'], ['NoPressure', 1, 'Steam'], ['Turbo99', 1, 'Switch']];
    const P = names.map(([Name, TeamNum, plat], i) => ({ Name, PrimaryId: `${plat}|${1000 + i}|0`, TeamNum, Shortcut: i + 1, Score: 0, Goals: 0, Shots: 0, Assists: 0, Saves: 0, Touches: 0, CarTouches: 0, Demos: 0 }));
    const sim = { time: 300, ot: false, score: [0, 0], ticks: 0, match: 1 };
    const send = (Event, Data) => handleRaw(JSON.stringify({ Event, Data }), true);
    const ref = p => ({ Name: p.Name, Shortcut: p.Shortcut, TeamNum: p.TeamNum });
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    // Same order as online: MVP, then MatchEnded; then a new match with a new MatchGuid
    const endMatch = winner => {
      const mvp = P.filter(p => p.TeamNum === winner).sort((a, b) => b.Score - a.Score)[0];
      send('StatfeedEvent', { EventName: 'MVP', Type: 'MVP', MainTarget: ref(mvp) });
      send('MatchEnded', { WinnerTeamNum: winner });
      Object.assign(sim, { time: 300, ot: false, score: [0, 0], match: sim.match + 1 });
      P.forEach(p => Object.assign(p, { Score: 0, Goals: 0, Shots: 0, Assists: 0, Saves: 0, Touches: 0, Demos: 0 }));
      state.maxHit = {};
    };
    send('MatchCreated', {});
    demo = setInterval(() => {
      sim.ticks++;
      if (sim.ticks % 10 === 0) {
        if (!sim.ot) { sim.time -= 1; if (sim.time <= 0) { if (sim.score[0] === sim.score[1]) { sim.ot = true; sim.time = 0; } else endMatch(sim.score[0] > sim.score[1] ? 0 : 1); } }
        else sim.time += 1;
      }
      if (Math.random() < 0.25) {
        const p = pick(P); p.Touches++; p.Score += 2;
        send('BallHit', { Players: [ref(p)], Ball: { PreHitSpeed: 30, PostHitSpeed: 20 + Math.random() * 105, Location: { X: (Math.random() * 2 - 1) * 3600, Y: (p.TeamNum ? -1 : 1) * (Math.random() * 1.4 - 0.5) * 4600, Z: 100 } } });
      }
      if (Math.random() < 0.006) { const p = pick(P); p.Shots++; p.Score += 10; }
      if (Math.random() < 0.004) { const p = pick(P); p.Saves++; p.Score += 50; send('StatfeedEvent', { EventName: 'Save', Type: gameText.save, MainTarget: ref(p) }); }
      if (Math.random() < 0.003) { const a = pick(P), v = pick(P.filter(x => x.TeamNum !== a.TeamNum)); a.Demos++; a.Score += 15; send('StatfeedEvent', { EventName: 'Demolish', Type: gameText.demolish, MainTarget: ref(a), SecondaryTarget: ref(v) }); }
      if (Math.random() < 0.004) {
        const s = pick(P); s.Goals++; s.Shots++; s.Score += 100; sim.score[s.TeamNum]++;
        const mates = P.filter(x => x.TeamNum === s.TeamNum && x !== s);
        const as = Math.random() < 0.5 ? pick(mates) : null;
        if (as) { as.Assists++; as.Score += 50; }
        send('GoalScored', { GoalSpeed: 60 + Math.random() * 60, ImpactLocation: { X: (Math.random() * 2 - 1) * 800, Y: (s.TeamNum ? -1 : 1) * 5200, Z: 200 }, Scorer: ref(s), Assister: as ? ref(as) : undefined, BallLastTouch: { Player: ref(s), Speed: 100 } });
        if (sim.ot) endMatch(s.TeamNum);
      }
    }, 100);
    // UpdateState at ~30/s like PacketSendRate=30. Boost drains at ~33/s while boosting
    // and jumps up on pickups (+12 small pad, 100 big pad), so the bar moves like the real one.
    const FRAME_MS = 33;
    const frame = setInterval(() => {
      const dt = FRAME_MS / 1000;
      P.forEach(p => {
        p.boost ??= 33;
        if (!p.boosting && Math.random() < 0.02) p.boosting = true;
        if (p.boosting && (Math.random() < 0.03 || p.boost <= 0)) p.boosting = false;
        if (p.boosting) p.boost -= 33.3 * dt;
        if (Math.random() < 0.01) p.boost += 12;
        if (Math.random() < 0.002) p.boost = 100;
        p.boost = Math.max(0, Math.min(100, p.boost));
      });
      send('UpdateState', {
        MatchGuid: 'demo-' + sim.match,
        // Like online: car and boost only for your own team, and Boost omitted when 0
        Players: P.map(({ boost, boosting, ...o }) => {
          if (o.TeamNum === 0) {
            o.bHasCar = true;
            if (Math.round(boost)) o.Boost = Math.round(boost);
            if (boosting) o.bBoosting = true;
          }
          return o;
        }),
        Game: { Teams: [{ Name: 'Night Owls', TeamNum: 0, Score: sim.score[0], ColorPrimary: '7B2CBF', ColorSecondary: 'FFD60A' }, { Name: gameText.orange, TeamNum: 1, Score: sim.score[1], ColorPrimary: 'FF7F00', ColorSecondary: 'AA4400' }], TimeSeconds: sim.time, bOvertime: sim.ot, Ball: { Speed: 900, TeamNum: state.ballTeam }, bReplay: false, bHasWinner: false, Winner: '', Arena: 'Stadium_P', bHasTarget: true, Target: { Name: 'Nova', Shortcut: 1, TeamNum: 0 } },
      });
    }, FRAME_MS);
    demo = [demo, frame];
  }

  function stopDemo() {
    demo.forEach(clearInterval); demo = null;
    $('demoBtn').setAttribute('aria-pressed', 'false');
    state = freshState(); applyTeamColors();
    session = realSession; sessionPersist = true; me = realMe; renderSession();
    $('feed').innerHTML = ''; $('feedEmpty').hidden = false;
    render();
  }

  applyLanguage();
  if (params.has('demo')) startDemo(); else connect();
})();
