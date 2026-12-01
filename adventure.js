/**
 * Flashcard Fight - Adventure Layer  [Merge 261125, Jaemin]
 *
 * Ported from the Korean RPG prototype (flashcard_fight.html) onto Philipp's
 * battle app. Everything here is an add-on:
 *   - It never changes damage, combo, grading, card order, or the Ruby shop rules.
 *   - It only listens to three events that app.js dispatches:
 *       ff:answer         { correct, typo, cardId, folderId }
 *       ff:boss-defeated  { level, bossName }
 *       ff:card-shown     { cardId }
 *   - It reads the shared globals from app.js (folders, activeFolderId,
 *     getActiveDeck, getAcceptedAnswers, gradeAnswer, shopState, saveShop, renderShop).
 *   - Its own data lives in one localStorage key, so deleting it resets only this layer.
 *
 * Features: story dialogue (Prologue + chapter beats), study-based Guardian stats
 * (radar), daily study streak + daily quests (Ruby rewards), exam D-day,
 * two mini-games that use the active folder (Matching Ruins, Memory Bridge),
 * and optional sound effects.
 */
(function () {
  "use strict";

  // [Merge 261125] English / Korean text (language is chosen in i18n.js)
  const KO = Boolean(window.FF_I18N && window.FF_I18N.lang === "ko");
  const L = (en, ko) => (KO ? ko : en);

  const ADV_KEY = "flashcard-fight-adventure-v1";
  const HISTORY_MAX = 300;
  const STATS_WINDOW = 50;
  const MASTERED_STREAK = 3;
  const DAILY_QUESTS = [
    { id: "q_review", title: L("Answer 10 cards", "카드 10장 풀기"), target: 10, metric: "reviews", reward: 2 },
    { id: "q_correct", title: L("Get 8 answers right", "정답 8번 맞히기"), target: 8, metric: "corrects", reward: 2 },
    { id: "q_clear", title: L("Defeat a boss or clear a mini-game", "보스 1마리 처치 또는 미니게임 1판 클리어"), target: 1, metric: "clears", reward: 3 }
  ];
  const CHAPTER_SIZE = 3; // one chapter = one full round of the dragon roster

  /* ---------------- Utilities ---------------- */
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const pad = (n) => String(n).padStart(2, "0");
  const dayStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (base, n) => { const d = new Date(base + "T00:00:00"); d.setDate(d.getDate() + n); return dayStr(d); };
  const daysBetween = (a, b) => Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 86400000);
  const reducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Storage ---------------- */
  function defaultAdv() {
    return {
      version: 1,
      muted: false,
      history: [],            // { ts, date, key, correct, ms }
      cardStats: {},          // "folderId::cardId" -> { right, wrong, run }
      streak: { count: 0, lastDate: "" },
      dailyLog: {},           // date -> { reviews, corrects, clears }
      quests: { date: dayStr(), claimed: {} },
      story: { prologueDone: false, seen: {}, maxLevel: 1, affinity: { lumen: 0, kai: 0, moa: 0 } },
      exam: { title: L("Midterm", "중간고사"), date: addDays(dayStr(), 14), prepReviews: 0 }
    };
  }
  function loadAdv() {
    const base = defaultAdv();
    try {
      const s = JSON.parse(localStorage.getItem(ADV_KEY));
      if (!s || s.version !== 1) return base;
      const merged = {
        ...base, ...s,
        history: Array.isArray(s.history) ? s.history.slice(-HISTORY_MAX) : [],
        cardStats: s.cardStats && typeof s.cardStats === "object" ? s.cardStats : {},
        streak: { ...base.streak, ...(s.streak || {}) },
        dailyLog: s.dailyLog && typeof s.dailyLog === "object" ? s.dailyLog : {},
        quests: { ...base.quests, ...(s.quests || {}) },
        story: { ...base.story, ...(s.story || {}), affinity: { ...base.story.affinity, ...((s.story && s.story.affinity) || {}) } },
        exam: { ...base.exam, ...(s.exam || {}) }
      };
      if (!merged.story.seen || typeof merged.story.seen !== "object") merged.story.seen = {};
      if (!Number.isSafeInteger(merged.story.maxLevel)) merged.story.maxLevel = 1;
      if (merged.quests.date !== dayStr()) merged.quests = { date: dayStr(), claimed: {} };
      return merged;
    } catch (_) {
      return base;
    }
  }
  let adv = loadAdv();
  function saveAdv() { try { localStorage.setItem(ADV_KEY, JSON.stringify(adv)); } catch (_) {} }
  function todayLog() {
    const t = dayStr();
    if (!adv.dailyLog[t]) adv.dailyLog[t] = { reviews: 0, corrects: 0, clears: 0 };
    // keep the log small: last 60 days
    const keys = Object.keys(adv.dailyLog).sort();
    while (keys.length > 60) delete adv.dailyLog[keys.shift()];
    return adv.dailyLog[t];
  }

  /* ---------------- Ruby bridge (uses Philipp's shop state) ---------------- */
  function giveRubies(n) {
    if (typeof shopState === "undefined") return;
    shopState.rubies += n;
    if (typeof saveShop === "function") saveShop();
    if (typeof renderShop === "function") renderShop();
  }

  /* ---------------- Sound (spec: Could - audio SFX) ---------------- */
  const Sfx = {
    ctx: null,
    unlock() {
      if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    },
    tone(freq, dur, type = "sine", gain = 0.12, delay = 0, slideTo = null) {
      if (adv.muted) return;
      this.unlock();
      if (!this.ctx) return;
      const t = this.ctx.currentTime + delay;
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t + dur);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(gain, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(this.ctx.destination);
      o.start(t); o.stop(t + dur + 0.02);
    },
    play(kind) {
      if (adv.muted) return;
      switch (kind) {
        case "click": this.tone(520, 0.06, "triangle", 0.07, 0, 640); break;
        case "type": this.tone(680 + Math.random() * 140, 0.03, "square", 0.03); break;
        case "hit": this.tone(320, 0.2, "sawtooth", 0.09, 0, 880); this.tone(640, 0.16, "triangle", 0.1, 0.06, 1280); break;
        case "miss": this.tone(150, 0.18, "sawtooth", 0.13, 0, 52); break;
        case "victory": [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.22, "triangle", 0.12, i * 0.1)); break;
        case "reward": [440, 554, 659, 880].forEach((f, i) => this.tone(f, 0.18, "sine", 0.12, i * 0.07)); break;
      }
    }
  };

  /* ---------------- Learning record ---------------- */
  let cardShownAt = performance.now();
  function cardKey(folderId, cardId) { return `${folderId}::${cardId}`; }

  function recordAnswer({ correct, key, ms }) {
    const t = dayStr();
    adv.history.push({ ts: Date.now(), date: t, key, correct: !!correct, ms: Math.round(clamp(ms || 0, 200, 120000)) });
    if (adv.history.length > HISTORY_MAX) adv.history = adv.history.slice(-HISTORY_MAX);

    const st = adv.cardStats[key] || { right: 0, wrong: 0, run: 0 };
    if (correct) { st.right += 1; st.run += 1; } else { st.wrong += 1; st.run = 0; }
    adv.cardStats[key] = st;

    // daily study streak (consecutive days with at least one answer)
    if (adv.streak.lastDate !== t) {
      const diff = adv.streak.lastDate ? daysBetween(adv.streak.lastDate, t) : 99;
      adv.streak.count = diff === 1 ? adv.streak.count + 1 : 1;
      if (adv.streak.count >= 3) storyEvent("streak3", 1200);
      if (adv.streak.count >= 7) storyEvent("streak7", 1200);
      adv.streak.lastDate = t;
    }
    const log = todayLog();
    log.reviews += 1;
    if (correct) log.corrects += 1;
    if (adv.exam.date && adv.exam.date >= t) adv.exam.prepReviews = (adv.exam.prepReviews || 0) + 1;
    saveAdv();
    refreshHeaderChip();
  }
  function recordClear() { todayLog().clears += 1; saveAdv(); refreshHeaderChip(); }

  function computeStats() {
    const recent = adv.history.slice(-STATS_WINDOW);
    const n = recent.length;
    const right = recent.filter((h) => h.correct).length;
    const accuracy = n ? Math.round((right / n) * 100) : 0;
    const avgMs = n ? Math.round(recent.reduce((a, h) => a + h.ms, 0) / n) : 0;
    const agi = n ? clamp(Math.round(100 - (avgMs - 1500) / 85), 10, 100) : 0;
    const mastered = Object.values(adv.cardStats).filter((s) => s.run >= MASTERED_STREAK).length;
    const days = adv.streak.lastDate && daysBetween(adv.streak.lastDate, dayStr()) <= 1 ? adv.streak.count : 0;
    return {
      int: { value: accuracy, evidence: n ? L(`${right} of last ${n} answers correct (${accuracy}%)`, `최근 ${n}문항 중 ${right}개 정답 (${accuracy}%)`) : L("No answers yet", "아직 기록 없음") },
      agi: { value: agi, evidence: n ? L(`Average answer time ${(avgMs / 1000).toFixed(1)} s`, `평균 답변 시간 ${(avgMs / 1000).toFixed(1)}초`) : L("No answers yet", "아직 기록 없음") },
      wis: { value: clamp(mastered * 5, 0, 100), evidence: L(`${mastered} card(s) answered right ${MASTERED_STREAK}+ times in a row`, `${MASTERED_STREAK}번 연속 맞힌 카드 ${mastered}장`) },
      vit: { value: clamp(days * 10, 0, 100), evidence: L(`Studied ${days} day(s) in a row`, `${days}일 연속 공부`) },
      days, mastered
    };
  }

  /* ---------------- Story ---------------- */
  const NPC = {
    lumen: { name: L("Lumen the Librarian", "사서 마법사 루멘"), svg: `<svg viewBox="0 0 96 96" aria-hidden="true"><rect width="96" height="96" rx="18" fill="#1b2244"/><path d="M16 96 Q24 62 48 60 Q72 62 80 96 Z" fill="#2c3e75" stroke="#ffbe3b" stroke-width="2"/><circle cx="48" cy="42" r="20" fill="#ecc7a8"/><path d="M26 36 Q48 8 70 36 Z" fill="#263366" stroke="#38e8ff" stroke-width="1.8"/><path d="M32 54 Q48 84 64 54 Q48 64 32 54 Z" fill="#e8eefc"/><circle cx="41" cy="42" r="4.5" fill="none" stroke="#ffbe3b" stroke-width="1.8"/><circle cx="55" cy="42" r="4.5" fill="none" stroke="#ffbe3b" stroke-width="1.8"/><line x1="45.5" y1="42" x2="50.5" y2="42" stroke="#ffbe3b" stroke-width="1.6"/><circle cx="41" cy="42" r="1.8" fill="#182038"/><circle cx="55" cy="42" r="1.8" fill="#182038"/></svg>` },
    kai: { name: L("Kai the Rival", "라이벌 카이"), svg: `<svg viewBox="0 0 96 96" aria-hidden="true"><rect width="96" height="96" rx="18" fill="#25193d"/><path d="M18 96 Q26 66 48 64 Q70 66 78 96 Z" fill="#3a235e" stroke="#ff5c8a" stroke-width="2"/><circle cx="48" cy="44" r="19" fill="#f2c9ac"/><path d="M27 42 L33 18 L45 28 L55 15 L63 29 L71 22 L69 44 Q58 32 48 35 Q38 32 27 42 Z" fill="#1a1f36"/><rect x="30" y="33" width="36" height="5" rx="2" fill="#ff5c8a"/><path d="M38 45 L45 47 L39 49 Z M58 45 L51 47 L57 49 Z" fill="#141829"/><path d="M43 55 Q49 58 55 54" stroke="#8b4f42" stroke-width="2" fill="none" stroke-linecap="round"/></svg>` },
    moa: { name: L("Moa the Merchant", "상인 모아"), svg: `<svg viewBox="0 0 96 96" aria-hidden="true"><rect width="96" height="96" rx="18" fill="#2a2219"/><path d="M18 96 Q26 66 48 64 Q70 66 78 96 Z" fill="#704a1e" stroke="#ffbe3b" stroke-width="2"/><path d="M28 38 L31 16 L44 30 Z M68 38 L65 16 L52 30 Z" fill="#d99a5b" stroke="#fff3c4" stroke-width="1.5"/><circle cx="48" cy="46" r="19" fill="#f0c999"/><ellipse cx="41" cy="45" rx="3.4" ry="2.8" fill="#ffbe3b"/><ellipse cx="55" cy="45" rx="3.4" ry="2.8" fill="#ffbe3b"/><line x1="41" y1="42.5" x2="41" y2="47.5" stroke="#111" stroke-width="1.6"/><line x1="55" y1="42.5" x2="55" y2="47.5" stroke="#111" stroke-width="1.6"/><path d="M44 53 Q48 56 52 53" stroke="#6b3e26" stroke-width="1.8" fill="none"/><circle cx="48" cy="76" r="6" fill="#e11d48" stroke="#fff" stroke-width="1.4"/></svg>` },
    foglord: { name: L("The Fog Lord", "안개의 군주"), svg: `<svg viewBox="0 0 96 96" aria-hidden="true"><rect width="96" height="96" rx="18" fill="#140c24"/><path d="M12 96 Q20 44 48 22 Q76 44 84 96 Z" fill="#23123d" stroke="#a77bff" stroke-width="2"/><path d="M32 30 L38 12 L48 24 L58 12 L64 30 Z" fill="#ff477e"/><ellipse cx="48" cy="48" rx="15" ry="18" fill="#090512"/><path d="M38 46 L45 48 L39 50 Z M58 46 L51 48 L57 50 Z" fill="#ff477e"/><circle cx="48" cy="72" r="9" fill="none" stroke="#a77bff" stroke-width="2" stroke-dasharray="4 3"/></svg>` },
    nox: { name: L("Nox", "녹스"), svg: `<svg viewBox="0 0 96 96" aria-hidden="true"><rect width="96" height="96" rx="18" fill="#1d1a33"/><path d="M14 96 Q22 60 48 58 Q74 60 82 96 Z" fill="#3b2f63" stroke="#c4b5fd" stroke-width="2"/><circle cx="48" cy="42" r="19" fill="#e9c9ad"/><path d="M28 40 Q30 18 48 18 Q66 18 68 40 Q60 28 48 30 Q36 28 28 40 Z" fill="#cbd5e1"/><path d="M40 43 Q43 41 46 43 M50 43 Q53 41 56 43" stroke="#2a2340" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M44 52 Q48 54 52 52" stroke="#7c4a3a" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="48" cy="76" r="7" fill="none" stroke="#c4b5fd" stroke-width="2"/></svg>` }
  };

  /* ---------- Story engine: text lives in story.js (window.FF_STORY) ---------- */
  const STORY = window.FF_STORY || { prologue: [], chapters: [], epilogue: [], endless: [], events: {} };
  const STORY_LEVELS = STORY.chapters.length * CHAPTER_SIZE; // 15
  const BOSS_KO = { "Inferno Drake": "인페르노 드레이크", "Jade Wyrm": "비취 웜", "Dusk Colossus": "황혼의 거상" };
  const pick = (o) => (o ? (KO ? (o.ko || o.en) : (o.en || o.ko)) : "");
  function bossIndexForLevel(level) {
    const n = typeof BOSSES !== "undefined" ? BOSSES.length : 3;
    return (Math.max(1, level) - 1) % n;
  }
  // Turn story.js lines into Dialogue lines. `level` decides which dragon a "boss" line shows.
  function toLines(raw, level) {
    return (raw || []).map((l) => ({
      npc: l.npc,
      bossIdx: l.npc === "boss" ? bossIndexForLevel(level || currentLevel()) : null,
      text: pick(l),
      choices: l.choices ? l.choices.map((c) => ({ label: pick(c), affinity: c.affinity, reply: c.reply ? pick(c.reply) : "", replyNpc: (c.reply && c.reply.npc) || null })) : null
    }));
  }
  function seen(key) { return Boolean(adv.story.seen[key]); }
  function markSeen(key) { adv.story.seen[key] = true; }
  // Lines for the moment a boss of `level` appears (chapter intro on the first level of a chapter).
  function levelStartLines(level) {
    if (level > STORY_LEVELS) return [];
    const ch = Math.floor((level - 1) / CHAPTER_SIZE);
    const pos = (level - 1) % CHAPTER_SIZE;
    const chapter = STORY.chapters[ch];
    if (!chapter) return [];
    let out = [];
    if (pos === 0 && !seen(`ch${ch + 1}:intro`)) { markSeen(`ch${ch + 1}:intro`); out = out.concat(toLines(chapter.intro, level)); }
    if (!seen(`lv${level}`)) { markSeen(`lv${level}`); out = out.concat(toLines(chapter.bosses[pos], level)); }
    return out;
  }
  // Lines after the boss of `level` is defeated.
  function levelClearLines(level) {
    if (level % CHAPTER_SIZE !== 0) return [];
    const ch = level / CHAPTER_SIZE;
    if (ch <= STORY.chapters.length) {
      let out = [];
      if (!seen(`ch${ch}:clear`)) { markSeen(`ch${ch}:clear`); out = out.concat(toLines(STORY.chapters[ch - 1].clear, level)); }
      if (ch === STORY.chapters.length && !seen("epilogue")) { markSeen("epilogue"); out = out.concat(toLines(STORY.epilogue, level)); }
      return out;
    }
    const pool = STORY.endless || [];
    return pool.length ? toLines([pool[Math.floor(Math.random() * pool.length)]], level) : [];
  }
  function chapterTitle(i) { return pick(STORY.chapters[i] && STORY.chapters[i].title); }

  const Dialogue = {
    queue: [], idx: 0, timer: null, full: "", shown: 0, onDone: null,
    isOpen() { return !dlgLayer.hidden; },
    start(lines, onDone) {
      if (!lines || !lines.length) { if (onDone) onDone(); return; }
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      this.queue = lines.map((l) => ({ ...l }));
      this.idx = 0;
      this.onDone = onDone || null;
      dlgLayer.hidden = false;
      this.render();
    },
    render() {
      clearInterval(this.timer);
      const line = this.queue[this.idx];
      if (!line) { this.close(); return; }
      let who = NPC[line.npc] || NPC.lumen;
      if (line.npc === "boss" && typeof BOSSES !== "undefined" && BOSSES[line.bossIdx]) {
        const b = BOSSES[line.bossIdx];
        who = { name: KO ? (BOSS_KO[b.name] || b.name) : b.name, svg: b.svg };
      }
      this.full = line.text;
      this.shown = 0;
      dlgLayer.innerHTML = `
        <div class="adv-dlg-box" role="dialog" aria-label="${L("Story", "스토리")}">
          <div class="adv-dlg-row">
            <div class="adv-dlg-portrait ${line.npc === "boss" ? "is-boss" : ""}">${who.svg}</div>
            <div class="adv-dlg-body">
              <div class="adv-dlg-name">${esc(who.name)}</div>
              <p class="adv-dlg-text" id="adv-dlg-text"></p>
            </div>
          </div>
          <div class="adv-dlg-choices" id="adv-dlg-choices"></div>
          <div class="adv-dlg-foot"><button type="button" class="btn" id="adv-dlg-skip">${L("Skip story", "스토리 건너뛰기")}</button><span id="adv-dlg-hint">${L("Click to continue ▸", "클릭하면 계속 ▸")}</span></div>
        </div>`;
      const textEl = document.getElementById("adv-dlg-text");
      const finishTyping = () => { clearInterval(this.timer); this.shown = this.full.length; textEl.textContent = this.full; this.showChoices(); };
      if (reducedMotion()) finishTyping();
      else {
        this.timer = setInterval(() => {
          this.shown += 2;
          if (this.shown >= this.full.length) finishTyping();
          else { textEl.textContent = this.full.slice(0, this.shown); if (this.shown % 6 === 0) Sfx.play("type"); }
        }, 22);
      }
      document.getElementById("adv-dlg-skip").addEventListener("click", (e) => { e.stopPropagation(); this.close(); });
      dlgLayer.querySelector(".adv-dlg-box").addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        if (this.shown < this.full.length) finishTyping();
        else if (!line.choices) { Sfx.play("click"); this.idx += 1; this.render(); }
      });
    },
    showChoices() {
      const line = this.queue[this.idx];
      if (!line || !line.choices) return;
      document.getElementById("adv-dlg-hint").textContent = L("Choose an answer", "선택지를 골라주세요");
      const box = document.getElementById("adv-dlg-choices");
      box.innerHTML = line.choices.map((c, i) => `<button type="button" class="btn adv-choice" data-i="${i}">${esc(c.label)}</button>`).join("");
      box.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
        const c = line.choices[Number(b.dataset.i)];
        Sfx.play("click");
        Object.entries(c.affinity || {}).forEach(([k, v]) => { adv.story.affinity[k] = (adv.story.affinity[k] || 0) + v; });
        saveAdv();
        if (c.reply) this.queue.splice(this.idx + 1, 0, { npc: c.replyNpc || line.npc, bossIdx: line.bossIdx, text: c.reply });
        this.idx += 1;
        this.render();
      }));
      box.querySelector("button").focus();
    },
    close() {
      clearInterval(this.timer);
      dlgLayer.hidden = true;
      dlgLayer.innerHTML = "";
      const cb = this.onDone; this.onDone = null;
      if (cb) cb();
      const input = document.getElementById("answer-input");
      if (input && !input.disabled) input.focus();
    }
  };

  /* ---------------- DOM: header button, dialog, dialogue layer ---------------- */
  const headerStats = document.querySelector(".header-stats");
  const advButton = document.createElement("button");
  advButton.type = "button";
  advButton.className = "btn adv-launcher";
  advButton.id = "btn-open-adventure";
  advButton.setAttribute("aria-label", L("Open Guardian journal", "수호자 일지 열기"));
  // [261126] Journal + D-day live in the battle toolbar (next to Import) so the app keeps
  // Philipp's one-screen height; the header only gets two small icon buttons.
  // Right side of the toolbar (the shop stand is centred, the Ruby counter is at the far right).
  const advGroup = document.createElement("div");
  advGroup.className = "adv-toolbar-group";
  document.getElementById("btn-open-import").insertAdjacentElement("afterend", advGroup);
  advGroup.appendChild(advButton);

  const muteButton = document.createElement("button");
  muteButton.type = "button";
  muteButton.className = "btn adv-mute";
  muteButton.id = "btn-adv-mute";
  headerStats.appendChild(muteButton);

  const examBanner = document.createElement("button");
  examBanner.type = "button";
  examBanner.className = "btn adv-exam-pill";
  examBanner.id = "adv-exam-banner";
  advGroup.appendChild(examBanner);
  examBanner.addEventListener("click", () => { advTab = "exam"; Sfx.unlock(); advDialog.showModal(); renderAdvDialog(); });

  const advDialog = document.createElement("dialog");
  advDialog.className = "import-dialog adv-dialog";
  advDialog.id = "adventure-dialog";
  advDialog.setAttribute("aria-labelledby", "adv-title");
  document.getElementById("game-app").appendChild(advDialog);

  const dlgLayer = document.createElement("div");
  dlgLayer.className = "adv-dlg-layer";
  dlgLayer.hidden = true;
  document.body.appendChild(dlgLayer); // body, not #game-app: its backdrop-filter would trap position:fixed

  let advTab = "journal";

  function refreshHeaderChip() {
    const s = computeStats();
    const claimable = DAILY_QUESTS.filter((q) => !adv.quests.claimed[q.id] && (todayLogPeek()[q.metric] || 0) >= q.target).length;
    advButton.title = L(`Guardian Journal - studied ${s.days} day(s) in a row`, `수호자 일지 - ${s.days}일 연속 공부`);
    advButton.innerHTML = `📖 ${L("Journal", "일지")}${claimable ? ` <span class="adv-dot" aria-label="${L(`${claimable} reward(s) ready`, `받을 보상 ${claimable}개`)}">${claimable}</span>` : ""}`;
    muteButton.textContent = adv.muted ? "🔇" : "🔊";
    muteButton.setAttribute("aria-label", adv.muted ? L("Turn sound effects on", "효과음 켜기") : L("Mute sound effects", "효과음 끄기"));
    const t = dayStr();
    const dday = adv.exam.date ? daysBetween(t, adv.exam.date) : null;
    if (dday === null || dday < 0) { examBanner.hidden = true; }
    else {
      examBanner.hidden = false;
      examBanner.textContent = dday === 0 ? "📅 D-DAY" : `📅 D-${dday}`;
      examBanner.title = dday === 0
        ? L(`${adv.exam.title}: today! You reviewed ${adv.exam.prepReviews} cards to prepare. Good luck!`, `${adv.exam.title} D-DAY! 지금까지 ${adv.exam.prepReviews}장 복습했어요. 화이팅!`)
        : L(`${adv.exam.title} in ${dday} day(s) · ${adv.exam.prepReviews} cards reviewed so far`, `${adv.exam.title} D-${dday} · 지금까지 ${adv.exam.prepReviews}장 복습`);
      examBanner.setAttribute("aria-label", examBanner.title);
    }
  }
  function todayLogPeek() { return adv.dailyLog[dayStr()] || { reviews: 0, corrects: 0, clears: 0 }; }

  function renderAdvDialog() {
    const tabs = [["journal", L("Guardian", "수호자")], ["story", L("Chronicle", "연대기")], ["quests", L("Daily Quests", "일일 퀘스트")], ["games", L("Mini-games", "미니게임")], ["exam", L("Exam D-day", "시험 D-day")]];
    advDialog.innerHTML = `
      <div class="import-dialog-header"><h2 id="adv-title">${L("Guardian Journal", "수호자 일지")}</h2><button type="button" class="btn" id="btn-close-adventure" aria-label="${L("Close journal", "일지 닫기")}">×</button></div>
      <div class="adv-tabs" role="tablist">${tabs.map(([id, label]) => `<button type="button" role="tab" class="btn adv-tab" aria-selected="${advTab === id}" data-tab="${id}">${label}</button>`).join("")}</div>
      <div class="adv-body" id="adv-body"></div>`;
    advDialog.querySelector("#btn-close-adventure").addEventListener("click", () => advDialog.close());
    advDialog.querySelectorAll(".adv-tab").forEach((b) => b.addEventListener("click", () => { advTab = b.dataset.tab; Sfx.play("click"); renderAdvDialog(); }));
    const body = advDialog.querySelector("#adv-body");
    if (advTab === "journal") renderJournal(body);
    else if (advTab === "story") renderChronicle(body);
    else if (advTab === "quests") renderQuests(body);
    else if (advTab === "games") renderGames(body);
    else renderExam(body);
  }

  function renderJournal(body) {
    const s = computeStats();
    const aff = adv.story.affinity;
    body.innerHTML = `
      <p class="adv-muted">${L("Stats come only from how you study - they cannot be bought. They are shown here for motivation and do not change battle damage.", "스탯은 오직 공부 기록으로만 올라가요(구매 불가). 동기부여용이라 전투 데미지에는 영향이 없어요.")}</p>
      <canvas id="adv-radar" width="320" height="220" class="adv-radar" aria-label="${L("Guardian stats radar", "수호자 스탯 레이더")}"></canvas>
      <ul class="adv-stat-list">
        <li><strong>${L("Intellect", "지능")} ${s.int.value}</strong> - ${esc(s.int.evidence)}</li>
        <li><strong>${L("Agility", "민첩")} ${s.agi.value}</strong> - ${esc(s.agi.evidence)}</li>
        <li><strong>${L("Wisdom", "지혜")} ${s.wis.value}</strong> - ${esc(s.wis.evidence)}</li>
        <li><strong>${L("Vitality", "체력")} ${s.vit.value}</strong> - ${esc(s.vit.evidence)}</li>
      </ul>
      <div class="adv-row adv-affinity"><span>${L("Lumen", "루멘")} ♥ ${aff.lumen || 0}</span><span>${L("Kai", "카이")} ♥ ${aff.kai || 0}</span><span>${L("Moa", "모아")} ♥ ${aff.moa || 0}</span></div>
      <span class="adv-muted">${currentLevel() <= STORY_LEVELS ? esc(chapterTitle(chapterOf(currentLevel()) - 1)) : L("Endless Archive", "끝없는 서고")} · ${L(`a new chapter every ${CHAPTER_SIZE} bosses`, `보스 ${CHAPTER_SIZE}마리마다 새 챕터`)}</span>`;
    drawRadar(body.querySelector("#adv-radar"), s);
  }

  // Chronicle: replay any part of the story you have reached.
  function renderChronicle(body) {
    const maxLv = Math.max(adv.story.maxLevel || 1, currentLevel());
    const entries = [{ id: "prologue", title: L("Prologue · The Fog Rolls In", "프롤로그 · 안개가 밀려오다"), open: true }];
    STORY.chapters.forEach((c, i) => {
      const start = i * CHAPTER_SIZE + 1;
      entries.push({ id: `ch${i}`, title: pick(c.title), open: maxLv >= start, done: maxLv > start + CHAPTER_SIZE - 1, lockHint: L(`Reach Level ${start}`, `레벨 ${start} 도달 시 열림`) });
    });
    entries.push({ id: "epilogue", title: L("Epilogue · Morning Mist", "에필로그 · 아침 안개"), open: maxLv > STORY_LEVELS, lockHint: L(`Defeat the Level ${STORY_LEVELS} boss`, `레벨 ${STORY_LEVELS} 보스 처치 시 열림`) });
    body.innerHTML = `
      <p class="adv-muted">${L("The Chronicle of Archaia. A new chapter begins every 3 bosses; the story ends at Level 15, then the Endless Archive opens.", "아카이아 연대기. 보스 3마리마다 새 챕터가 열리고, 레벨 15에서 이야기가 끝난 뒤 '끝없는 서고'가 열려요.")}</p>
      <ul class="adv-chronicle">${entries.map((e) => `
        <li class="adv-chapter ${e.open ? "" : "locked"}">
          <div><strong>${esc(e.title)}</strong><div class="adv-muted">${e.open ? (e.done ? L("Cleared", "클리어") : (e.id === "prologue" || e.id === "epilogue" ? L("Unlocked", "열림") : L("In progress", "진행 중"))) : esc(e.lockHint)}</div></div>
          <button type="button" class="btn" data-replay="${e.id}" ${e.open ? "" : "disabled"}>${e.open ? L("▶ Replay", "▶ 다시 보기") : "🔒"}</button>
        </li>`).join("")}</ul>`;
    body.querySelectorAll("[data-replay]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.replay;
      let lines = [];
      if (id === "prologue") lines = toLines(STORY.prologue, 1);
      else if (id === "epilogue") lines = toLines(STORY.epilogue, STORY_LEVELS);
      else {
        const i = Number(id.slice(2)), c = STORY.chapters[i], start = i * CHAPTER_SIZE + 1;
        lines = toLines(c.intro, start);
        c.bosses.forEach((bl, k) => { if (maxLv >= start + k) lines = lines.concat(toLines(bl, start + k)); });
        if (maxLv > start + CHAPTER_SIZE - 1) lines = lines.concat(toLines(c.clear, start + CHAPTER_SIZE - 1));
      }
      advDialog.close();
      Story.play(lines);
    }));
  }

  function drawRadar(canvas, s) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.34;
    const css = getComputedStyle(document.documentElement);
    const textColor = css.getPropertyValue("--text-main").trim() || "#f8fafc";
    const axes = [
      { label: `${L("INT", "지능")} ${s.int.value}`, v: s.int.value / 100, a: -Math.PI / 2 },
      { label: `${L("AGI", "민첩")} ${s.agi.value}`, v: s.agi.value / 100, a: 0 },
      { label: `${L("WIS", "지혜")} ${s.wis.value}`, v: s.wis.value / 100, a: Math.PI / 2 },
      { label: `${L("VIT", "체력")} ${s.vit.value}`, v: s.vit.value / 100, a: Math.PI }
    ];
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(148,163,184,0.35)";
    [0.25, 0.5, 0.75, 1].forEach((lv) => {
      ctx.beginPath();
      axes.forEach((ax, i) => { const x = cx + Math.cos(ax.a) * r * lv, y = cy + Math.sin(ax.a) * r * lv; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.closePath(); ctx.stroke();
    });
    ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = textColor;
    axes.forEach((ax) => ctx.fillText(ax.label, cx + Math.cos(ax.a) * (r + 26), cy + Math.sin(ax.a) * (r + 16)));
    ctx.beginPath();
    axes.forEach((ax, i) => { const k = Math.max(0.06, ax.v), x = cx + Math.cos(ax.a) * r * k, y = cy + Math.sin(ax.a) * r * k; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.closePath();
    ctx.fillStyle = "rgba(245,158,11,0.25)"; ctx.fill();
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.5; ctx.stroke();
  }

  function renderQuests(body) {
    const log = todayLogPeek();
    body.innerHTML = `
      <p class="adv-muted">${L(`Study streak: <strong>${computeStats().days} day(s)</strong>. Quests reset every day. Rewards go into the same Ruby wallet as the Shop.`, `연속 공부: <strong>${computeStats().days}일</strong>. 퀘스트는 매일 초기화돼요. 보상 루비는 상점 지갑으로 들어가요.`)}</p>
      <ul class="adv-quest-list">${DAILY_QUESTS.map((q) => {
        const cur = Math.min(q.target, log[q.metric] || 0);
        const claimed = !!adv.quests.claimed[q.id];
        const ready = cur >= q.target && !claimed;
        return `<li class="adv-quest"><div><strong>${esc(q.title)}</strong><div class="adv-muted">${cur} / ${q.target} · ${L(`reward ${q.reward} Rubies`, `보상 루비 ${q.reward}개`)}</div>
          <div class="adv-bar"><span style="width:${Math.round((cur / q.target) * 100)}%"></span></div></div>
          <button type="button" class="btn ${ready ? "btn-attack" : ""}" data-claim="${q.id}" ${ready ? "" : "disabled"}>${claimed ? L("Claimed", "받음") : ready ? L("Claim", "받기") : L("In progress", "진행 중")}</button></li>`;
      }).join("")}</ul>`;
    body.querySelectorAll("[data-claim]").forEach((b) => b.addEventListener("click", () => {
      const q = DAILY_QUESTS.find((x) => x.id === b.dataset.claim);
      if (!q || adv.quests.claimed[q.id]) return;
      adv.quests.claimed[q.id] = true;
      saveAdv();
      giveRubies(q.reward);
      Sfx.play("reward");
      storyEvent("firstQuest", 0);
      refreshHeaderChip();
      renderAdvDialog();
    }));
  }

  function renderExam(body) {
    body.innerHTML = `
      <p class="adv-muted">${L("Set your exam date. Every card you answer before then counts as preparation.", "시험 날짜를 정하세요. 그날까지 푸는 카드가 전부 시험 준비로 집계돼요.")}</p>
      <form class="adv-exam-form" id="adv-exam-form">
        <label for="adv-exam-title">${L("Exam name", "시험 이름")}</label>
        <input id="adv-exam-title" class="manager-input" maxlength="40" value="${esc(adv.exam.title)}">
        <label for="adv-exam-date">${L("Exam date", "시험 날짜")}</label>
        <input id="adv-exam-date" class="manager-input" type="date" value="${esc(adv.exam.date)}">
        <button type="submit" class="btn btn-attack">${L("Save D-day", "D-day 저장")}</button>
      </form>
      <p class="adv-muted">${L("Cards reviewed for this exam:", "이 시험을 위해 복습한 카드:")} <strong>${adv.exam.prepReviews}</strong></p>`;
    body.querySelector("#adv-exam-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = body.querySelector("#adv-exam-title").value.trim() || L("Exam", "시험");
      const date = body.querySelector("#adv-exam-date").value || dayStr();
      if (title !== adv.exam.title || date !== adv.exam.date) adv.exam.prepReviews = 0;
      adv.exam.title = title; adv.exam.date = date;
      saveAdv(); refreshHeaderChip(); Sfx.play("click"); renderAdvDialog();
    });
  }

  /* ---------------- Mini-games (use the active folder) ---------------- */
  function activeCards() {
    return (typeof getActiveDeck === "function" ? getActiveDeck() : []).filter((c) => c && c.question && c.answer);
  }
  function activeFolderKey() { return typeof activeFolderId !== "undefined" ? activeFolderId : "folder"; }
  function displayAnswer(card) {
    return typeof getAcceptedAnswers === "function" ? getAcceptedAnswers(card).join(" / ") : String(card.answer);
  }

  function renderGames(body) {
    const n = activeCards().length;
    body.innerHTML = `
      <p class="adv-muted">${L(`Both games use the cards in your active folder (${n} card${n === 1 ? "" : "s"}) and count toward stats and quests. A win pays 2 Rubies.`, `두 게임 모두 지금 선택된 폴더의 카드(${n}장)로 진행되고, 스탯·퀘스트에 반영돼요. 이기면 루비 2개.`)}</p>
      <article class="adv-game-card"><h3>🧩 ${L("Matching Ruins", "짝 찾기 유적")}</h3><p class="adv-muted">${L("Flip tiles and match each question with its answer. Good for learning new cards.", "타일을 뒤집어 질문과 정답을 짝지으세요. 새 카드 외우기에 좋아요.")}</p>
        <button type="button" class="btn btn-attack" id="adv-go-ruins" ${n < 2 ? "disabled" : ""}>${L("Explore the ruins", "유적 탐험 시작")}</button></article>
      <article class="adv-game-card"><h3>🌉 ${L("Memory Bridge", "기억의 다리")}</h3><p class="adv-muted">${L("Run across the bridge and steer into the gate with the right answer. It gets faster!", "다리를 달리며 정답이 적힌 문으로 레인을 옮기세요. 점점 빨라져요!")}</p>
        <button type="button" class="btn btn-attack" id="adv-go-bridge" ${n < 3 ? "disabled" : ""}>${L("Cross the bridge", "기억의 다리 달리기")}</button></article>
      ${n < 3 ? `<p class="adv-muted">${L("Add more cards to this folder to unlock both games (Ruins needs 2, Bridge needs 3).", "카드를 더 추가하면 두 게임이 열려요 (유적 2장, 다리 3장 이상).")}</p>` : ""}
      <div id="adv-game-area"></div>`;
    const area = body.querySelector("#adv-game-area");
    const goRuins = body.querySelector("#adv-go-ruins");
    const goBridge = body.querySelector("#adv-go-bridge");
    // While a game runs, only the game is shown (keeps the dialog within one screen).
    const focusGame = () => { body.classList.add("adv-playing"); advDialog.classList.add("adv-wide"); };
    goRuins.addEventListener("click", () => { focusGame(); MatchingRuins.start(area); });
    goBridge.addEventListener("click", () => { focusGame(); MemoryBridge.start(area); });
  }

  // Each game start / quit gets a new id, so timers from a quit game can't redraw over the next one.
  let gameRun = 0;
  function leaveGame(area) {
    gameRun += 1;
    const body = area.closest(".adv-body");
    if (body) body.classList.remove("adv-playing");
    advDialog.classList.remove("adv-wide");
  }

  function gameResult(area, { title, won, right, total, missed, onRetry }) {
    const reward = won ? 2 : 0;
    if (won) { recordClear(); giveRubies(reward); Sfx.play("victory"); storyEvent("firstGame", 0); } else Sfx.play("miss");
    const uniq = [...new Map(missed.map((c) => [String(c.id), c])).values()];
    area.innerHTML = `
      <div class="adv-result ${won ? "win" : "lose"}">
        <h3>${won ? L("Cleared!", "클리어!") : L("The fog pushed you back...", "안개에 밀려 후퇴...")}</h3>
        <p>${esc(title)} · ${L(`${right} / ${total} correct`, `${total}번 중 ${right}번 정답`)}${reward ? L(` · +${reward} Rubies`, ` · 루비 +${reward}`) : ""}</p>
        ${uniq.length ? `<div class="adv-missed"><strong>${L("Review these:", "다시 볼 카드:")}</strong><ul>${uniq.map((c) => `<li><strong>${esc(c.question)}</strong> - ${esc(displayAnswer(c))}</li>`).join("")}</ul></div>` : ""}
        <div class="adv-row"><button type="button" class="btn btn-attack" id="adv-retry">${L("Play again", "다시 하기")}</button><button type="button" class="btn" id="adv-done">${L("Done", "닫기")}</button></div>
      </div>`;
    area.querySelector("#adv-retry").addEventListener("click", onRetry);
    area.querySelector("#adv-done").addEventListener("click", () => { area.innerHTML = ""; leaveGame(area); });
    refreshHeaderChip();
  }

  const MatchingRuins = {
    start(area) {
      const deck = activeCards();
      const pairs = shuffle(deck).slice(0, Math.min(6, deck.length));
      const folderKey = activeFolderKey();
      // [261126] No more cutting long text: tiles grow, and long decks get 3 wider columns.
      const tiles = shuffle(pairs.flatMap((c) => [
        { card: c, side: "q", text: String(c.question) },
        { card: c, side: "a", text: displayAnswer(c) }
      ]));
      const longest = Math.max(...tiles.map((t) => t.text.length));
      const cols = longest > 45 ? 3 : 4;
      const sizeClass = longest > 90 ? "xl" : longest > 45 ? "lg" : "";
      const run = ++gameRun;
      let first = null, lock = false, matches = 0, tries = 0, mistakes = 0;
      const missed = [];
      const startedAt = performance.now();
      const draw = () => {
        if (run !== gameRun) return;
        area.innerHTML = `
          <div class="adv-row adv-muted"><button type="button" class="btn" id="ruins-quit">${L("Quit", "그만하기")}</button><span>${L("Pairs", "짝")} ${matches}/${pairs.length}</span><span>${L("Tries", "시도")} ${tries}</span><span>${L("Mistakes", "실수")} ${mistakes}</span></div>
          <div class="adv-ruins ${sizeClass}" style="--ruin-cols:${cols}">${tiles.map((t, i) => `
            <button type="button" class="adv-tile ${t.open ? "open" : ""} ${t.done ? "done" : ""} ${t.bad ? "bad" : ""} ${t.side === "a" ? "ans" : ""}" data-i="${i}" ${t.done ? "disabled" : ""}
              aria-label="${t.open || t.done ? esc(t.text) : L("Hidden tile", "뒤집힌 타일")}">${t.open || t.done ? esc(t.text) : "◆"}</button>`).join("")}</div>`;
        area.querySelectorAll(".adv-tile").forEach((b) => b.addEventListener("click", () => flip(Number(b.dataset.i))));
        area.querySelector("#ruins-quit").addEventListener("click", () => { area.innerHTML = ""; leaveGame(area); });
      };
      const flip = (i) => {
        const t = tiles[i];
        if (lock || t.open || t.done) return;
        t.open = true; Sfx.play("click");
        if (first === null) { first = i; draw(); return; }
        tries += 1;
        const p = tiles[first];
        if (p.card === t.card && p.side !== t.side) {
          p.done = t.done = true; matches += 1; first = null;
          recordAnswer({ correct: true, key: cardKey(folderKey, t.card.id), ms: Math.min(8000, performance.now() - startedAt) });
          Sfx.play("hit"); draw();
          if (matches === pairs.length) {
            setTimeout(() => run === gameRun && gameResult(area, { title: L("Matching Ruins", "짝 찾기 유적"), won: true, right: matches, total: Math.max(matches, tries), missed, onRetry: () => MatchingRuins.start(area) }), 350);
          }
        } else {
          mistakes += 1; p.bad = t.bad = true; lock = true; Sfx.play("miss");
          [p.card, t.card].forEach((c) => missed.push(c));
          draw();
          setTimeout(() => { p.open = t.open = p.bad = t.bad = false; first = null; lock = false; draw(); }, 800);
        }
      };
      draw();
    }
  };

  const MemoryBridge = {
    raf: null, keyHandler: null,
    stop() {
      cancelAnimationFrame(this.raf); this.raf = null;
      if (this.keyHandler) { window.removeEventListener("keydown", this.keyHandler); this.keyHandler = null; }
    },
    start(area) {
      this.stop();
      gameRun += 1;
      const deck = activeCards();
      const folderKey = activeFolderKey();
      const WAVES = 8; // cards repeat in small decks
      // [261126] Faster gates, timed in seconds (same speed on 60 Hz and 120 Hz screens):
      // the first gate takes 1.7 s to reach you, then 0.12 s less each gate, never under 0.9 s.
      const gateSeconds = (wave) => Math.max(0.9, 1.7 - wave * 0.12);
      const st = { hp: 3, lane: 1, wave: 0, gateY: -70, speed: 0, last: 0, paused: false, right: 0, total: 0, missed: [], q: null, choices: [], correctLane: 0, t0: 0, road: 0 };
      let order = shuffle(deck);
      const nextCard = () => { if (!order.length) order = shuffle(deck); return order.pop(); };

      area.innerHTML = `
        <div class="adv-row"><span class="adv-muted" id="mb-hud"></span><button type="button" class="btn" id="mb-quit">${L("Quit", "그만하기")}</button></div>
        <p class="adv-bridge-q" id="mb-q"></p>
        <div class="adv-bridge-wrap"><canvas id="mb-canvas" width="520" height="250"></canvas><div class="adv-bridge-banner" id="mb-banner" hidden></div></div>
        <div class="adv-row adv-lanes"><button type="button" class="btn" data-lane="0">◀ ${L("Lane 1", "1번 레인")}</button><button type="button" class="btn" data-lane="1">${L("Lane 2", "2번 레인")}</button><button type="button" class="btn" data-lane="2">${L("Lane 3", "3번 레인")} ▶</button></div>
        <p class="adv-muted">${L("Use ← / → keys, click a lane, or the buttons.", "← / → 키, 레인 클릭, 아래 버튼으로 움직여요.")}</p>`;
      const canvas = area.querySelector("#mb-canvas");
      const ctx = canvas.getContext("2d");
      const hud = area.querySelector("#mb-hud");
      const qEl = area.querySelector("#mb-q");
      const banner = area.querySelector("#mb-banner");
      area.querySelector("#mb-quit").addEventListener("click", () => { this.stop(); area.innerHTML = ""; leaveGame(area); });
      area.querySelectorAll("[data-lane]").forEach((b) => b.addEventListener("click", () => { st.lane = Number(b.dataset.lane); }));
      canvas.addEventListener("pointerdown", (e) => {
        const r = canvas.getBoundingClientRect();
        st.lane = clamp(Math.floor(((e.clientX - r.left) / r.width) * 3), 0, 2);
      });
      this.keyHandler = (e) => {
        if (!area.isConnected) { this.stop(); return; }
        if (e.key === "ArrowLeft") { st.lane = Math.max(0, st.lane - 1); e.preventDefault(); }
        if (e.key === "ArrowRight") { st.lane = Math.min(2, st.lane + 1); e.preventDefault(); }
      };
      window.addEventListener("keydown", this.keyHandler);

      const finish = () => {
        this.stop();
        gameResult(area, { title: L("Memory Bridge", "기억의 다리"), won: st.hp > 0, right: st.right, total: st.total, missed: st.missed, onRetry: () => MemoryBridge.start(area) });
      };
      const loadWave = () => {
        if (st.wave >= WAVES || st.hp <= 0) { finish(); return false; }
        const card = nextCard();
        const answer = displayAnswer(card);
        const others = shuffle(deck.filter((c) => c !== card).map(displayAnswer).filter((a) => a !== answer));
        const three = shuffle([answer, ...[...new Set(others)].slice(0, 2)]);
        st.q = card; st.choices = three; st.correctLane = three.indexOf(answer);
        st.gateY = -70; st.t0 = performance.now(); st.last = st.t0;
        st.speed = (canvas.height - 46 - 16 - 58 + 70) / gateSeconds(st.wave); // px per second
        qEl.textContent = card.question;
        hud.textContent = `${L("Gate", "구간")} ${st.wave + 1}/${WAVES} · HP ${"♥".repeat(st.hp)}${"♡".repeat(3 - st.hp)}`;
        return true;
      };
      const wrapText = (text, x, y, maxW) => {
        const words = String(text).split(/\s+/);
        const lines = []; let line = "";
        words.forEach((w) => { const test = line ? line + " " + w : w; if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test; });
        if (line) lines.push(line);
        const shown = lines.slice(0, 3);
        if (lines.length > 3) shown[2] = shown[2].slice(0, -1) + "…";
        shown.forEach((l, i) => ctx.fillText(l, x, y + (i - (shown.length - 1) / 2) * 13));
      };
      if (!loadWave()) return;
      const loop = (now = performance.now()) => {
        if (!canvas.isConnected) { this.stop(); return; }
        const w = canvas.width, h = canvas.height, laneW = w / 3, py = h - 46;
        const dt = Math.min(0.05, Math.max(0, (now - (st.last || now)) / 1000));
        st.last = now;
        if (!st.paused) {
          st.road = (st.road + st.speed * dt * 3) % 36;
          st.gateY += st.speed * dt;
          if (st.gateY + 58 >= py - 16) {
            st.paused = true;
            const ok = st.lane === st.correctLane;
            st.total += 1;
            recordAnswer({ correct: ok, key: cardKey(folderKey, st.q.id), ms: performance.now() - st.t0 });
            if (ok) {
              st.right += 1; st.wave += 1; Sfx.play("hit");
              st.paused = false;
              if (!loadWave()) return;
            } else {
              st.hp -= 1; st.missed.push(st.q); Sfx.play("miss");
              banner.hidden = false;
              banner.innerHTML = `<div><strong>${L("Wrong gate! -1 ♥", "오답 문 충돌! -1 ♥")}</strong><br>${L("Answer:", "정답:")} ${esc(displayAnswer(st.q))}</div>`;
              setTimeout(() => {
                if (!canvas.isConnected) return;
                banner.hidden = true; st.wave += 1; st.paused = false;
                if (loadWave()) { st.last = performance.now(); this.raf = requestAnimationFrame(loop); }
              }, 1800);
              return;
            }
          }
        }
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "#0d1226"; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(56,232,255,0.25)"; ctx.lineWidth = 2; ctx.setLineDash([14, 22]); ctx.lineDashOffset = -st.road;
        [1, 2].forEach((i) => { ctx.beginPath(); ctx.moveTo(laneW * i, 0); ctx.lineTo(laneW * i, h); ctx.stroke(); });
        ctx.setLineDash([]);
        for (let i = 0; i < 3; i++) {
          const gx = i * laneW + 6, gw = laneW - 12;
          ctx.fillStyle = st.lane === i ? "rgba(245,158,11,0.25)" : "rgba(167,123,255,0.18)";
          ctx.strokeStyle = st.lane === i ? "#f59e0b" : "#a77bff";
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(gx, st.gateY, gw, 58, 10); else ctx.rect(gx, st.gateY, gw, 58);
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#f8fafc"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
          wrapText(st.choices[i] || "", gx + gw / 2, st.gateY + 29, gw - 10);
        }
        const px = st.lane * laneW + laneW / 2;
        ctx.save(); ctx.translate(px, py);
        ctx.fillStyle = "rgba(245,158,11,0.22)"; ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(14, 13); ctx.lineTo(0, 7); ctx.lineTo(-14, 13); ctx.closePath(); ctx.fill();
        ctx.restore();
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    }
  };

  advDialog.addEventListener("close", () => { MemoryBridge.stop(); advDialog.classList.remove("adv-wide"); });
  advDialog.addEventListener("click", (e) => { if (e.target === advDialog) advDialog.close(); });

  /* ---------------- Story player ---------------- */
  // Plays lines now, or appends them if a scene is already running, or waits until the
  // Journal / Shop / Import dialog closes (a story overlay cannot sit above a modal dialog).
  const Story = {
    pending: [],
    play(lines) {
      if (!lines || !lines.length) return;
      if (document.querySelector("dialog[open]")) { this.pending = this.pending.concat(lines); return; }
      if (Dialogue.isOpen()) { Dialogue.queue = Dialogue.queue.concat(lines); return; }
      Dialogue.start(lines);
    },
    flush() {
      if (!this.pending.length || document.querySelector("dialog[open]")) return;
      const lines = this.pending; this.pending = [];
      setTimeout(() => this.play(lines), 150);
    }
  };
  function storyEvent(key, delay) {
    if (seen(`ev:${key}`) || !(STORY.events && STORY.events[key])) return;
    markSeen(`ev:${key}`); saveAdv();
    const lines = toLines(STORY.events[key]);
    if (delay) setTimeout(() => Story.play(lines), delay); else Story.play(lines);
  }
  document.querySelectorAll("dialog").forEach((d) => d.addEventListener("close", () => Story.flush()));
  // No attacking while a scene is on screen (Enter would otherwise submit behind the overlay).
  document.addEventListener("submit", (e) => {
    if (Dialogue.isOpen() && e.target && e.target.id === "answer-form") { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  /* ---------------- Wiring to app.js events ---------------- */
  function currentLevel() { return typeof gameState !== "undefined" ? gameState.level : 1; }
  function chapterOf(level) { return Math.floor((level - 1) / CHAPTER_SIZE) + 1; }

  document.addEventListener("ff:card-shown", () => { cardShownAt = performance.now(); });
  document.addEventListener("ff:answer", (e) => {
    const d = e.detail || {};
    recordAnswer({ correct: d.correct, key: cardKey(d.folderId, d.cardId), ms: performance.now() - cardShownAt });
    Sfx.play(d.correct ? "hit" : "miss");
    if (!d.correct) storyEvent("firstMiss", 1600); // let the player read the revealed answer first
    else if (typeof gameState !== "undefined" && gameState.streak + 1 >= 3) storyEvent("firstCombo", 1300);
  });
  document.addEventListener("ff:boss-defeated", (e) => {
    const level = (e.detail && e.detail.level) || currentLevel();
    recordClear();
    Sfx.play("victory");
    adv.story.maxLevel = Math.max(adv.story.maxLevel || 1, level + 1);
    const lines = levelClearLines(level).concat(levelStartLines(level + 1));
    saveAdv();
    if (lines.length) setTimeout(() => Story.play(lines), 900); // after the 700 ms defeat transition
  });

  advButton.addEventListener("click", () => { Sfx.unlock(); advDialog.showModal(); renderAdvDialog(); });
  muteButton.addEventListener("click", () => { adv.muted = !adv.muted; saveAdv(); refreshHeaderChip(); if (!adv.muted) Sfx.play("click"); });
  document.addEventListener("pointerdown", () => Sfx.unlock(), { once: true });

  /* ---------------- Start ---------------- */
  refreshHeaderChip();
  const languageChosen = !window.FF_I18N || window.FF_I18N.chosen;
  adv.story.maxLevel = Math.max(adv.story.maxLevel || 1, currentLevel());
  if (languageChosen) {
    let lines = [];
    if (!adv.story.prologueDone) {
      adv.story.prologueDone = true; // shown once; can be replayed from the Chronicle
      lines = toLines(STORY.prologue, 1);
    }
    lines = lines.concat(levelStartLines(currentLevel()));
    const t = dayStr();
    if (adv.exam.date === t && !seen(`exam:${t}`)) { markSeen(`exam:${t}`); lines = lines.concat(toLines(STORY.events.examDay)); }
    saveAdv();
    if (lines.length) Story.play(lines);
  }
})();
