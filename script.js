// ═══════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════

const MATCHES = [
  // Babak 16 Besar (data tim dari Piala Dunia 2022)
  { id: 'r16_1', round: '16Besar', label: 'Babak 16 Besar', matchNum: 'M89', team1: { name: 'Belanda', flag: '<img src="https://flagcdn.com/h40/nl.png" class="flag-img">' }, team2: { name: 'Amerika Serikat', flag: '<img src="https://flagcdn.com/h40/us.png" class="flag-img">' }, date: '5 Jul 2026', time: '20:00', venue: 'Philadelphia', actual: null },
  { id: 'r16_2', round: '16Besar', label: 'Babak 16 Besar', matchNum: 'M90', team1: { name: 'Argentina', flag: '<img src="https://flagcdn.com/h40/ar.png" class="flag-img">' }, team2: { name: 'Australia', flag: '<img src="https://flagcdn.com/h40/au.png" class="flag-img">' }, date: '5 Jul 2026', time: '20:00', venue: 'Houston', actual: null },
  { id: 'r16_3', round: '16Besar', label: 'Babak 16 Besar', matchNum: 'M91', team1: { name: 'Prancis', flag: '<img src="https://flagcdn.com/h40/fr.png" class="flag-img">' }, team2: { name: 'Polandia', flag: '<img src="https://flagcdn.com/h40/pl.png" class="flag-img">' }, date: '6 Jul 2026', time: '00:00', venue: 'New York/NJ', actual: null },
  { id: 'r16_4', round: '16Besar', label: 'Babak 16 Besar', matchNum: 'M92', team1: { name: 'Inggris', flag: '<img src="https://flagcdn.com/h40/gb-eng.png" class="flag-img">' }, team2: { name: 'Senegal', flag: '<img src="https://flagcdn.com/h40/sn.png" class="flag-img">' }, date: '6 Jul 2026', time: '00:00', venue: 'Mexico City', actual: null },
  { id: 'r16_5', round: '16Besar', label: 'Babak 16 Besar', matchNum: 'M93', team1: { name: 'Jepang', flag: '<img src="https://flagcdn.com/h40/jp.png" class="flag-img">' }, team2: { name: 'Kroasia', flag: '<img src="https://flagcdn.com/h40/hr.png" class="flag-img">' }, date: '7 Jul 2026', time: '19:00', venue: 'Dallas', actual: null },
  { id: 'r16_6', round: '16Besar', label: 'Babak 16 Besar', matchNum: 'M94', team1: { name: 'Brasil', flag: '<img src="https://flagcdn.com/h40/br.png" class="flag-img">' }, team2: { name: 'Korea Selatan', flag: '<img src="https://flagcdn.com/h40/kr.png" class="flag-img">' }, date: '7 Jul 2026', time: '00:00', venue: 'Seattle', actual: null },
  { id: 'r16_7', round: '16Besar', label: 'Babak 16 Besar', matchNum: 'M95', team1: { name: 'Maroko', flag: '<img src="https://flagcdn.com/h40/ma.png" class="flag-img">' }, team2: { name: 'Spanyol', flag: '<img src="https://flagcdn.com/h40/es.png" class="flag-img">' }, date: '7 Jul 2026', time: '20:00', venue: 'Atlanta', actual: null },
  { id: 'r16_8', round: '16Besar', label: 'Babak 16 Besar', matchNum: 'M96', team1: { name: 'Portugal', flag: '<img src="https://flagcdn.com/h40/pt.png" class="flag-img">' }, team2: { name: 'Swiss', flag: '<img src="https://flagcdn.com/h40/ch.png" class="flag-img">' }, date: '9 Jul 2026', time: '20:00', venue: 'Vancouver', actual: null },
  // Perempat Final
  { id: 'qf_1', round: 'Perempat', label: 'Perempat Final', matchNum: 'M97', team1: { name: 'W89', flag: '🔵', tbd: true }, team2: { name: 'W90', flag: '🔴', tbd: true }, date: '10 Jul 2026', time: '19:00', venue: 'Boston', actual: null },
  { id: 'qf_2', round: 'Perempat', label: 'Perempat Final', matchNum: 'M98', team1: { name: 'W91', flag: '🟡', tbd: true }, team2: { name: 'W92', flag: '🟢', tbd: true }, date: '11 Jul 2026', time: '19:00', venue: 'Los Angeles', actual: null },
  { id: 'qf_3', round: 'Perempat', label: 'Perempat Final', matchNum: 'M99', team1: { name: 'W93', flag: '🔵', tbd: true }, team2: { name: 'W94', flag: '🔴', tbd: true }, date: '12 Jul 2026', time: '19:00', venue: 'Dallas', actual: null },
  { id: 'qf_4', round: 'Perempat', label: 'Perempat Final', matchNum: 'M100', team1: { name: 'W95', flag: '🟡', tbd: true }, team2: { name: 'W96', flag: '🟢', tbd: true }, date: '13 Jul 2026', time: '19:00', venue: 'Miami', actual: null },
  // Semi Final
  { id: 'sf_1', round: 'Semi', label: 'Semi Final', matchNum: 'M101', team1: { name: 'W97', flag: '🔵', tbd: true }, team2: { name: 'W98', flag: '🔴', tbd: true }, date: '15 Jul 2026', time: '20:00', venue: 'Atlanta', actual: null },
  { id: 'sf_2', round: 'Semi', label: 'Semi Final', matchNum: 'M102', team1: { name: 'W99', flag: '🟡', tbd: true }, team2: { name: 'W100', flag: '🟢', tbd: true }, date: '16 Jul 2026', time: '20:00', venue: 'New York/NJ', actual: null },
  // Final
  { id: 'final_1', round: 'Final', label: '🏆 FINAL', matchNum: 'M104', team1: { name: 'W101', flag: '🔵', tbd: true }, team2: { name: 'W102', flag: '🔴', tbd: true }, date: '19 Jul 2026', time: '20:00', venue: 'MetLife Stadium, NJ', actual: null },
];

const ALL_COUNTRIES = [
  { name: 'Argentina', flag: '🇦🇷', conf: 'CONMEBOL' },
  { name: 'Prancis', flag: '🇫🇷', conf: 'UEFA' },
  { name: 'Spanyol', flag: '🇪🇸', conf: 'UEFA' },
  { name: 'Brasil', flag: '🇧🇷', conf: 'CONMEBOL' },
  { name: 'Jerman', flag: '🇩🇪', conf: 'UEFA' },
  { name: 'Inggris', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', conf: 'UEFA' },
  { name: 'Portugal', flag: '🇵🇹', conf: 'UEFA' },
  { name: 'Belanda', flag: '🇳🇱', conf: 'UEFA' },
  { name: 'Belgia', flag: '🇧🇪', conf: 'UEFA' },
  { name: 'Italia', flag: '🇮🇹', conf: 'UEFA' },
  { name: 'Amerika Serikat', flag: '🇺🇸', conf: 'CONCACAF' },
  { name: 'Meksiko', flag: '🇲🇽', conf: 'CONCACAF' },
  { name: 'Kroasia', flag: '🇭🇷', conf: 'UEFA' },
  { name: 'Maroko', flag: '🇲🇦', conf: 'CAF' },
  { name: 'Uruguay', flag: '🇺🇾', conf: 'CONMEBOL' },
  { name: 'Jepang', flag: '🇯🇵', conf: 'AFC' },
  { name: 'Senegal', flag: '🇸🇳', conf: 'CAF' },
  { name: 'Korea Selatan', flag: '🇰🇷', conf: 'AFC' },
  { name: 'Australia', flag: '🇦🇺', conf: 'AFC' },
  { name: 'Kanada', flag: '🇨🇦', conf: 'CONCACAF' },
  { name: 'Swiss', flag: '🇨🇭', conf: 'UEFA' },
  { name: 'Denmark', flag: '🇩🇰', conf: 'UEFA' },
  { name: 'Polandia', flag: '🇵🇱', conf: 'UEFA' },
  { name: 'Swedia', flag: '🇸🇪', conf: 'UEFA' },
  { name: 'Norwegia', flag: '🇳🇴', conf: 'UEFA' },
  { name: 'Turki', flag: '🇹🇷', conf: 'UEFA' },
  { name: 'Kolumbia', flag: '🇨🇴', conf: 'CONMEBOL' },
  { name: 'Chili', flag: '🇨🇱', conf: 'CONMEBOL' },
  { name: 'Ekuador', flag: '🇪🇨', conf: 'CONMEBOL' },
  { name: 'Algeria', flag: '🇩🇿', conf: 'CAF' },
  { name: 'Nigeria', flag: '🇳🇬', conf: 'CAF' },
  { name: 'Mesir', flag: '🇪🇬', conf: 'CAF' },
  { name: 'Ghana', flag: '🇬🇭', conf: 'CAF' },
  { name: 'Iran', flag: '🇮🇷', conf: 'AFC' },
  { name: 'Arab Saudi', flag: '🇸🇦', conf: 'AFC' },
  { name: 'Qatar', flag: '🇶🇦', conf: 'AFC' },
  { name: 'Skotlandia', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', conf: 'UEFA' },
  { name: 'Austria', flag: '🇦🇹', conf: 'UEFA' },
  { name: 'Ukraina', flag: '🇺🇦', conf: 'UEFA' },
  { name: 'Kongo DR', flag: '🇨🇩', conf: 'CAF' },
  { name: 'Serbia', flag: '🇷🇸', conf: 'UEFA' },
  { name: 'Rumania', flag: '🇷🇴', conf: 'UEFA' },
  { name: 'Hungaria', flag: '🇭🇺', conf: 'UEFA' },
  { name: 'Pantai Gading', flag: '🇨🇮', conf: 'CAF' },
  { name: 'Kamerun', flag: '🇨🇲', conf: 'CAF' },
  { name: 'Meksiko', flag: '🇲🇽', conf: 'CONCACAF' },
  { name: 'Paraguay', flag: '🇵🇾', conf: 'CONMEBOL' },
];

const EXTRA_COUNTRIES = [
  { name: 'Aljazair', flag: '🇩🇿', conf: 'CAF' },
  { name: 'Angola', flag: '🇦🇴', conf: 'CAF' },
  { name: 'Bosnia dan Herzegovina', flag: '🇧🇦', conf: 'UEFA' },
  { name: 'Cape Verde', flag: '🇨🇻', conf: 'CAF' },
  { name: 'Cile', flag: '🇨🇱', conf: 'CONMEBOL' },
  { name: 'Ekuador', flag: '🇪🇨', conf: 'CONMEBOL' },
  { name: 'El Salvador', flag: '🇸🇻', conf: 'CONCACAF' },
  { name: 'Guinea', flag: '🇬🇳', conf: 'CAF' },
  { name: 'Irlandia', flag: '🇮🇪', conf: 'UEFA' },
  { name: 'Kepulauan Faroe', flag: '🇫🇴', conf: 'UEFA' },
  { name: 'Mali', flag: '🇲🇱', conf: 'CAF' },
  { name: 'Mauritania', flag: '🇲🇷', conf: 'CAF' },
  { name: 'Moldova', flag: '🇲🇩', conf: 'UEFA' },
  { name: 'Montenegro', flag: '🇲🇪', conf: 'UEFA' },
  { name: 'Niger', flag: '🇳🇪', conf: 'CAF' },
  { name: 'Pakistan', flag: '🇵🇰', conf: 'AFC' },
  { name: 'Republik Irlandia', flag: '🇮🇪', conf: 'UEFA' },
  { name: 'Selandia Baru', flag: '🇳🇿', conf: 'OFC' },
  { name: 'Sudan', flag: '🇸🇩', conf: 'CAF' },
  { name: 'Tanzania', flag: '🇹🇿', conf: 'CAF' },
  { name: 'Uzbekistan', flag: '🇺🇿', conf: 'AFC' },
  { name: 'Zimbabwe', flag: '🇿🇼', conf: 'CAF' },
];

// ═══════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════

let predictions = {}; // { matchId: [{ name, score1, score2, ts }] }
let championPreds = []; // [{ name, country, flag, ts }]
let bracketState = {}; // { matchId: { winner: teamNum } }
let currentMatchId = null;
let currentFilter = 'all';
let selectedCountry = null;

function loadState() {
  try {
    predictions = JSON.parse(localStorage.getItem('wc26_preds') || '{}');
    championPreds = JSON.parse(localStorage.getItem('wc26_champ') || '[]');
    bracketState = JSON.parse(localStorage.getItem('wc26_bracket') || '{}');
  } catch(e) {}
}

function saveState() {
  localStorage.setItem('wc26_preds', JSON.stringify(predictions));
  localStorage.setItem('wc26_champ', JSON.stringify(championPreds));
  localStorage.setItem('wc26_bracket', JSON.stringify(bracketState));
}

// ═══════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════

function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('nav button').forEach((b, i) => {
    b.classList.toggle('active', b.getAttribute('onclick').includes(id));
  });
  if (id === 'leaderboard') renderLeaderboard();
  if (id === 'bracket') renderBracket();
  if (id === 'tebak-skor') renderMatchesGrid();
  if (id === 'juara') renderChampionPreds();
  if (id === 'dashboard') renderDashboard();
}

// ═══════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════

function renderDashboard() {
  // Stats
  const allPreds = Object.values(predictions).flat();
  const players = [...new Set(allPreds.map(p => p.name.toLowerCase()))];
  document.getElementById('statPredictions').textContent = allPreds.length;
  document.getElementById('statPlayers').textContent = players.length;
  document.getElementById('statChampPreds').textContent = championPreds.length;

  // Upcoming
  const ul = document.getElementById('upcomingList');
  ul.innerHTML = MATCHES.filter(m => m.round === '16Besar').map(m => `
    <div class="upcoming-match">
      <div class="upcoming-date">📅 ${m.date}</div>
      <div class="upcoming-teams">
        ${m.team1.flag} <b>${m.team1.name}</b> <span style="color:var(--gray);font-size:0.7rem">vs</span> <b>${m.team2.name}</b> ${m.team2.flag}
      </div>
      <div class="upcoming-venue">🏟️ ${m.venue}</div>
    </div>
  `).join('');

  // Activity
  const feed = document.getElementById('activityFeed');
  const recent = allPreds.slice(-6).reverse();
  if (recent.length === 0) {
    feed.innerHTML = '<div class="empty-state"><div class="icon">📭</div><p>Belum ada aktivitas</p></div>';
  } else {
    feed.innerHTML = recent.map(p => {
      const match = MATCHES.find(m => Object.keys(predictions).find(k => predictions[k].includes(p) && k === m.id));
      return `
        <div class="activity-item">
          <div><span class="act-user">🧑 ${p.name}</span> menebak skor ${p.score1}–${p.score2}</div>
          <div class="act-time">🕐 ${new Date(p.ts).toLocaleString('id-ID')}</div>
        </div>
      `;
    }).join('');
  }
}

// ═══════════════════════════════════════════
// MATCHES GRID
// ═══════════════════════════════════════════

function renderMatchesGrid() {
  const grid = document.getElementById('matchesGrid');
  const filtered = currentFilter === 'all' ? MATCHES : MATCHES.filter(m => m.round === currentFilter);
  grid.innerHTML = filtered.map(m => {
    const preds = predictions[m.id] || [];
    const hasPred = preds.length > 0;
    const predDisplay = hasPred ? `<div class="prediction-display">💬 ${preds.length} Prediksi · Terbaru: <b>${preds[preds.length-1].name}</b> → ${preds[preds.length-1].score1}–${preds[preds.length-1].score2}</div>` : '';
    return `
      <div class="match-card ${hasPred ? 'has-prediction' : ''}" onclick="openModal('${m.id}')">
        <div class="match-round">${m.label} · ${m.matchNum}</div>
        <div class="match-teams">
          <div class="team">
            <div class="team-flag">${m.team1.flag}</div>
            <div class="team-name">${m.team1.name}</div>
          </div>
          <div class="vs-badge">VS</div>
          <div class="team">
            <div class="team-flag">${m.team2.flag}</div>
            <div class="team-name">${m.team2.name}</div>
          </div>
        </div>
        <div class="match-meta">
          <span>📅 ${m.date}</span>
          <span>🕐 ${m.time}</span>
          <span>🏟️ ${m.venue}</span>
        </div>
        ${predDisplay}
      </div>
    `;
  }).join('');
}

function filterMatches(round, btn) {
  currentFilter = round;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMatchesGrid();
}

// ═══════════════════════════════════════════
// MODAL
// ═══════════════════════════════════════════

function openModal(matchId) {
  currentMatchId = matchId;
  const m = MATCHES.find(x => x.id === matchId);
  document.getElementById('modalTitle').textContent = `TEBAK SKOR · ${m.matchNum}`;
  document.getElementById('modalSubtitle').textContent = `${m.label} · ${m.date} · ${m.venue}`;
  document.getElementById('modalTeams').innerHTML = `
    <div class="modal-team"><div class="flag">${m.team1.flag}</div><div class="name">${m.team1.name}</div></div>
    <span style="font-family:'Bebas Neue',sans-serif;font-size:1.5rem;color:var(--gray)">VS</span>
    <div class="modal-team"><div class="flag">${m.team2.flag}</div><div class="name">${m.team2.name}</div></div>
  `;
  document.getElementById('scoreLabel1').textContent = m.team1.name;
  document.getElementById('scoreLabel2').textContent = m.team2.name;
  document.getElementById('score1').value = 0;
  document.getElementById('score2').value = 0;

  // Existing
  const preds = predictions[matchId] || [];
  const existDiv = document.getElementById('existingPredictions');
  const existList = document.getElementById('existingPredList');
  if (preds.length > 0) {
    existDiv.style.display = 'block';
    existList.innerHTML = preds.map(p => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:rgba(255,255,255,0.04);border-radius:6px;margin-bottom:6px;font-size:0.78rem">
        <span>🧑 <b>${p.name}</b></span>
        <span style="font-family:'Bebas Neue',sans-serif;font-size:1rem;color:var(--gold)">${p.score1} – ${p.score2}</span>
        <span style="font-size:0.65rem;color:var(--gray)">${new Date(p.ts).toLocaleDateString('id-ID')}</span>
      </div>
    `).join('');
  } else {
    existDiv.style.display = 'none';
  }

  document.getElementById('predModal').classList.add('open');
}

function closeModal() {
  document.getElementById('predModal').classList.remove('open');
  currentMatchId = null;
}

function submitPrediction() {
  const name = document.getElementById('predName').value.trim();
  const s1 = parseInt(document.getElementById('score1').value) || 0;
  const s2 = parseInt(document.getElementById('score2').value) || 0;
  if (!name) { toast('⚠️ Masukkan nama kamu dulu!', 'error'); return; }
  if (!currentMatchId) return;
  if (!predictions[currentMatchId]) predictions[currentMatchId] = [];
  predictions[currentMatchId].push({ name, score1: s1, score2: s2, ts: Date.now() });
  saveState();
  renderMatchesGrid();
  renderDashboard();
  closeModal();
  toast(`✅ Prediksi ${name}: ${s1}–${s2} tersimpan!`);
}

// ═══════════════════════════════════════════
// BRACKET
// ═══════════════════════════════════════════

const BRACKET_ROUNDS = [
  { id: '16Besar', title: 'BABAK 16 BESAR', matches: [
    { id: 'b_r16_1', t1: 'Belanda', t2: 'Amerika Serikat', f1: '🇳🇱', f2: '🇺🇸' },
    { id: 'b_r16_2', t1: 'Argentina', t2: 'Australia', f1: '🇦🇷', f2: '🇦🇺' },
    { id: 'b_r16_3', t1: 'Prancis', t2: 'Polandia', f1: '🇫🇷', f2: '🇵🇱' },
    { id: 'b_r16_4', t1: 'Inggris', t2: 'Senegal', f1: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', f2: '🇸🇳' },
    { id: 'b_r16_5', t1: 'Jepang', t2: 'Kroasia', f1: '🇯🇵', f2: '🇭🇷' },
    { id: 'b_r16_6', t1: 'Brasil', t2: 'Korea Selatan', f1: '🇧🇷', f2: '🇰🇷' },
    { id: 'b_r16_7', t1: 'Maroko', t2: 'Spanyol', f1: '🇲🇦', f2: '🇪🇸' },
    { id: 'b_r16_8', t1: 'Portugal', t2: 'Swiss', f1: '🇵🇹', f2: '🇨🇭' },
  ]},
  { id: 'Perempat', title: 'PEREMPAT FINAL', matches: [
    { id: 'b_qf_1', t1: 'W89', t2: 'W90', f1: '🔵', f2: '🔴' },
    { id: 'b_qf_2', t1: 'W91', t2: 'W92', f1: '🟡', f2: '🟢' },
    { id: 'b_qf_3', t1: 'W93', t2: 'W94', f1: '🔵', f2: '🔴' },
    { id: 'b_qf_4', t1: 'W95', t2: 'W96', f1: '🟡', f2: '🟢' },
  ]},
  { id: 'Semi', title: 'SEMI FINAL', matches: [
    { id: 'b_sf_1', t1: 'W97', t2: 'W98', f1: '🔵', f2: '🔴' },
    { id: 'b_sf_2', t1: 'W99', t2: 'W100', f1: '🟡', f2: '🟢' },
  ]},
  { id: 'Final', title: 'GRAND FINAL 🏆', matches: [
    { id: 'b_final', t1: 'W101', t2: 'W102', f1: '🔵', f2: '🔴' },
  ]},
  { id: 'Champion', title: '👑 JUARA', matches: [
    { id: 'b_champ', t1: 'JUARA DUNIA', t2: '', f1: '🏆', f2: '' },
  ]},
];

function renderBracket() {
  const wrapper = document.getElementById('bracketWrapper');
  wrapper.innerHTML = BRACKET_ROUNDS.map(round => {
    const isChamp = round.id === 'Champion';
    const matchesHtml = round.matches.map(match => {
      const state = bracketState[match.id] || {};
      const t1Win = state.winner === 1;
      const t2Win = state.winner === 2;
      if (isChamp) {
        const champ = bracketState['b_final'] ? (bracketState['b_final'].winner === 1 ? bracketState['b_final'].t1name || '🏆 Pemenang Final' : bracketState['b_final'].t2name || '🏆 Pemenang Final') : '?';
        return `
          <div class="bracket-match" style="justify-content:center;align-items:center;padding:20px 8px">
            <div class="bracket-match-inner" style="text-align:center;padding:20px 12px;background:rgba(244,179,27,0.1);border-color:var(--gold)">
              <div style="font-size:2rem">🏆</div>
              <div style="font-family:'Bebas Neue',sans-serif;font-size:1rem;color:var(--gold);margin-top:8px;letter-spacing:1px">JUARA DUNIA</div>
              <div style="font-size:0.8rem;font-weight:700;color:var(--white);margin-top:6px">${champ}</div>
            </div>
          </div>
        `;
      }
      return `
        <div class="bracket-match">
          <div class="bracket-match-inner">
            <div class="bracket-team ${t1Win ? 'winner' : ''}" onclick="setBracketWinner('${match.id}', 1, '${match.t1}')">
              <span class="t-flag">${match.f1}</span>
              <span class="t-name">${match.t1}</span>
              ${t1Win ? '<span class="t-score">✓</span>' : ''}
            </div>
            <div class="bracket-team ${t2Win ? 'winner' : ''}" onclick="setBracketWinner('${match.id}', 2, '${match.t2}')">
              <span class="t-flag">${match.f2}</span>
              <span class="t-name">${match.t2}</span>
              ${t2Win ? '<span class="t-score">✓</span>' : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="bracket-round">
        <div class="bracket-round-title">${round.title}</div>
        <div class="bracket-slots">${matchesHtml}</div>
      </div>
    `;
  }).join('');
}

function setBracketWinner(matchId, teamNum, teamName) {
  bracketState[matchId] = { winner: teamNum, t1name: teamName };
  saveState();
  renderBracket();
}

function resetBracket() {
  if (confirm('Reset semua prediksi bracket?')) {
    bracketState = {};
    saveState();
    renderBracket();
    toast('🔄 Bracket direset');
  }
}

function saveBracketPrediction() {
  saveState();
  toast('💾 Prediksi bracket tersimpan!');
}

// ═══════════════════════════════════════════
// CHAMPION
// ═══════════════════════════════════════════

let filteredCountries = [...ALL_COUNTRIES, ...EXTRA_COUNTRIES];

function filterCountries() {
  const q = document.getElementById('countrySearch').value.toLowerCase();
  filteredCountries = [...ALL_COUNTRIES, ...EXTRA_COUNTRIES].filter(c => c.name.toLowerCase().includes(q));
  renderDropdown();
}

function openDropdown() {
  filteredCountries = [...ALL_COUNTRIES, ...EXTRA_COUNTRIES];
  renderDropdown();
  document.getElementById('countryDropdown').classList.add('open');
}

function renderDropdown() {
  const dd = document.getElementById('countryDropdown');
  dd.innerHTML = filteredCountries.map(c => `
    <div class="country-option" onclick="selectCountry(${JSON.stringify(c).replace(/"/g, '&quot;')})">
      <span class="flag">${c.flag}</span>
      <div>
        <div style="font-weight:600">${c.name}</div>
        <div style="font-size:0.65rem;color:var(--gray)">${c.conf}</div>
      </div>
    </div>
  `).join('');
  dd.classList.add('open');
}

function selectCountry(country) {
  selectedCountry = country;
  document.getElementById('countryDropdown').classList.remove('open');
  document.getElementById('countrySearchWrap').style.display = 'none';
  const disp = document.getElementById('selectedCountryDisplay');
  disp.classList.add('show');
  document.getElementById('selFlag').textContent = country.flag;
  document.getElementById('selCountryName').textContent = country.name;
  document.getElementById('selCountryConf').textContent = country.conf;
}

function clearCountrySelection() {
  selectedCountry = null;
  document.getElementById('countrySearchWrap').style.display = 'block';
  document.getElementById('selectedCountryDisplay').classList.remove('show');
  document.getElementById('countrySearch').value = '';
}

document.addEventListener('click', function(e) {
  if (!e.target.closest('#countrySearchWrap')) {
    const dd = document.getElementById('countryDropdown');
    if (dd) dd.classList.remove('open');
  }
});

function submitChampPrediction() {
  const name = document.getElementById('champName').value.trim();
  if (!name) { toast('⚠️ Masukkan nama kamu dulu!', 'error'); return; }
  if (!selectedCountry) { toast('⚠️ Pilih negara juara dulu!', 'error'); return; }
  championPreds.push({ name, country: selectedCountry.name, flag: selectedCountry.flag, conf: selectedCountry.conf, ts: Date.now() });
  saveState();
  renderChampionPreds();
  renderDashboard();
  toast(`👑 ${name} memilih ${selectedCountry.flag} ${selectedCountry.name} sebagai juara!`);
  document.getElementById('champName').value = '';
  clearCountrySelection();
}

function renderChampionPreds() {
  const container = document.getElementById('championPredsList');
  if (championPreds.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="icon">🔮</div><p>Belum ada prediksi juara. Jadilah yang pertama!</p></div>';
    return;
  }
  container.innerHTML = `<div class="champion-predictions-list">` + championPreds.slice().reverse().map(p => `
    <div class="champ-pred-card">
      <div class="flag">${p.flag}</div>
      <div class="pred-info">
        <div class="pred-name">🧑 ${p.name}</div>
        <div class="pred-country">🏆 ${p.country}</div>
        <div class="pred-time">🕐 ${new Date(p.ts).toLocaleString('id-ID')}</div>
      </div>
    </div>
  `).join('') + `</div>`;
}

// ═══════════════════════════════════════════
// LEADERBOARD
// ═══════════════════════════════════════════

function calcPoints(playerName) {
  let pts = 0;
  let exactScore = 0;
  let correctWinner = 0;

  Object.entries(predictions).forEach(([matchId, preds]) => {
    const match = MATCHES.find(m => m.id === matchId);
    if (!match || !match.actual) return;
    preds.filter(p => p.name.toLowerCase() === playerName.toLowerCase()).forEach(p => {
      const { s1, s2 } = match.actual;
      if (p.score1 === s1 && p.score2 === s2) { pts += 3; exactScore++; }
      else if ((p.score1 > p.score2 && s1 > s2) || (p.score1 < p.score2 && s1 < s2) || (p.score1 === p.score2 && s1 === s2)) { pts += 1; correctWinner++; }
    });
  });

  // Champion
  const champPred = championPreds.filter(c => c.name.toLowerCase() === playerName.toLowerCase());
  champPred.forEach(c => { /* Would add 5 pts if actual winner known */ });

  const totalPreds = Object.values(predictions).flat().filter(p => p.name.toLowerCase() === playerName.toLowerCase()).length;
  return { pts, exactScore, correctWinner, totalPreds };
}

function renderLeaderboard() {
  const allPreds = Object.values(predictions).flat();
  const champPredNames = championPreds.map(c => c.name.toLowerCase());
  const allPlayers = [...new Set([...allPreds.map(p => p.name.toLowerCase()), ...champPredNames])];

  document.getElementById('lbTotalPlayers').textContent = allPlayers.length;
  document.getElementById('lbTotalPredictions').textContent = allPreds.length;

  if (allPlayers.length === 0) {
    document.getElementById('leaderboardContent').innerHTML = '<div class="empty-state" style="padding:40px"><div class="icon">🏅</div><p>Belum ada data. Mulai buat prediksi!</p></div>';
    return;
  }

  const rows = allPlayers.map(pName => {
    const { pts, exactScore, correctWinner, totalPreds } = calcPoints(pName);
    const champCount = championPreds.filter(c => c.name.toLowerCase() === pName).length;
    const displayName = allPreds.find(p => p.name.toLowerCase() === pName)?.name || championPreds.find(c => c.name.toLowerCase() === pName)?.name || pName;
    return { displayName, pts, exactScore, correctWinner, totalPreds, champCount };
  }).sort((a, b) => b.pts - a.pts || b.totalPreds - a.totalPreds);

  document.getElementById('leaderboardContent').innerHTML = `
    <table class="leaderboard-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Nama</th>
          <th>Total Prediksi</th>
          <th>Skor Tepat</th>
          <th>Pemenang Benar</th>
          <th>Tebak Juara</th>
          <th>Poin</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map((r, i) => `
          <tr>
            <td><span class="rank-badge rank-${i < 3 ? i+1 : 'other'}">${i+1}</span></td>
            <td><b>${r.displayName}</b></td>
            <td>${r.totalPreds}</td>
            <td>${r.exactScore} <span style="color:var(--gold);font-size:0.7rem">×3</span></td>
            <td>${r.correctWinner} <span style="color:var(--teal);font-size:0.7rem">×1</span></td>
            <td>${r.champCount > 0 ? '👑' : '–'}</td>
            <td><span class="points-pill">${r.pts} poin</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

// ═══════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════

function toast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.background = type === 'error' ? 'var(--red)' : 'var(--teal)';
  t.style.color = 'var(--navy)';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ═══════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════

loadState();
renderDashboard();
renderMatchesGrid();
renderChampionPreds();