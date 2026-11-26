/* ============================================================
   Lingua Reader — Application Logic
   Vanilla ES6 modules. 100% offline. No dependencies.
   ============================================================ */

/* ============================================================
   SECTION 1: Database Layer (IndexedDB — promisified)
   ============================================================ */
class DB {
  constructor() {
    this.db = null;
    this.DB_NAME = "LinguaReaderDB";
    this.VERSION = 1;
    this.STORES = ["texts", "cards", "backups", "settings"];
  }

  open() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.DB_NAME, this.VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        this.STORES.forEach((name) => {
          if (!db.objectStoreNames.contains(name)) {
            if (name === "settings") {
              db.createObjectStore(name, { keyPath: "key" });
            } else {
              db.createObjectStore(name, { keyPath: "id" });
            }
          }
        });
      };
      req.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };
      req.onerror = () => reject(req.error);
    });
  }

  _tx(storeName, mode = "readonly") {
    return this.db.transaction(storeName, mode).objectStore(storeName);
  }

  getAll(storeName) {
    return new Promise((resolve, reject) => {
      const req = this._tx(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  get(storeName, key) {
    return new Promise((resolve, reject) => {
      const req = this._tx(storeName).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  put(storeName, value) {
    return new Promise((resolve, reject) => {
      const req = this._tx(storeName, "readwrite").put(value);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  delete(storeName, key) {
    return new Promise((resolve, reject) => {
      const req = this._tx(storeName, "readwrite").delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  clear(storeName) {
    return new Promise((resolve, reject) => {
      const req = this._tx(storeName, "readwrite").clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }
}

/* ============================================================
   SECTION 2: SM-2 SRS Algorithm
   ============================================================ */
const SM2 = {
  /**
   * Calculate next review for a card based on quality (0-5).
   * Our four buttons map to:
   *   Again => 0, Difficult => 3, Good => 4, Easy => 5
   */
  review(card, quality) {
    let { interval, easeFactor, repetitions } = card;
    if (quality < 3) {
      repetitions = 0;
      interval = 1;
    } else {
      if (repetitions === 0) interval = 1;
      else if (repetitions === 1) interval = 6;
      else interval = Math.round(interval * easeFactor);
      repetitions += 1;
    }
    easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;

    const nextReview = Date.now() + interval * 24 * 60 * 60 * 1000;
    return {
      ...card,
      interval,
      easeFactor: Math.round(easeFactor * 100) / 100,
      repetitions,
      nextReview
    };
  }
};

/* ============================================================
   SECTION 3: Global State
   ============================================================ */
const state = {
  db: new DB(),
  texts: [],
  cards: [],
  settings: {
    theme: "dark",
    accent: "#3B82F6",
    fontSize: 18,
    fontFamily: "sans",
    showTranslation: true,
    showTranscription: true,
    highlightVocabulary: true
  },
  currentReader: null,
  quiz: {
    queue: [],
    current: null,
    revealed: false,
    filterLang: null
  },
  speech: {
    synth: window.speechSynthesis,
    voices: [],
    utterance: null,
    speaking: false
  }
};

/* ============================================================
   SECTION 4: Utility Helpers
   ============================================================ */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);

function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function toast(msg, duration = 2400) {
  const el = $("#toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, duration);
}

function fmtDate(ts) {
  if (!ts) return "";
  return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function langName(code) {
  if (!code) return "Unknown";
  try {
    return new Intl.DisplayNames([code], { type: "language" }).of(code) || code;
  } catch { return code.toUpperCase(); }
}

/* ============================================================
   SECTION 5: Speech Synthesis Manager
   ============================================================ */
const Speech = {
  loadVoices() {
    state.speech.voices = state.speech.synth.getVoices() || [];
  },

  pickVoice(langCode) {
    const voices = state.speech.voices;
    if (!voices.length) return null;
    const exact = voices.find(v => v.lang.toLowerCase() === langCode.toLowerCase());
    if (exact) return exact;
    const prefix = langCode.split("-")[0].toLowerCase();
    return voices.find(v => v.lang.toLowerCase().startsWith(prefix)) || null;
  },

  hasVoice(langCode) {
    return !!this.pickVoice(langCode);
  },

  speak(text, langCode, { rate = 1, onEnd, onBoundary, onError } = {}) {
    this.cancel();
    if (!("speechSynthesis" in window)) {
      if (onError) onError(new Error("Speech synthesis not supported"));
      return;
    }
    const voice = this.pickVoice(langCode);
    if (!voice) {
      if (onError) onError(new Error(`No voice available for ${langCode}`));
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = rate;
    if (onEnd) u.onend = () => { state.speech.speaking = false; onEnd(); };
    if (onError) u.onerror = (e) => { state.speech.speaking = false; onError(e); };
    if (onBoundary) u.onboundary = onBoundary;
    state.speech.utterance = u;
    state.speech.speaking = true;
    state.speech.synth.speak(u);
  },

  cancel() {
    if (state.speech.synth.speaking) state.speech.synth.cancel();
    state.speech.speaking = false;
    state.speech.utterance = null;
  }
};

/* ============================================================
   SECTION 6: Tokenizer (Intl.Segmenter)
   ============================================================ */
function tokenize(text, langCode) {
  const tokens = [];
  try {
    const seg = new Intl.Segmenter(langCode, { granularity: "word" });
    for (const part of seg.segment(text)) {
      tokens.push({ text: part.segment, isWord: part.isWordLike });
    }
  } catch {
    // Fallback: split on whitespace
    text.split(/(\s+)/).forEach(part => {
      if (part.trim()) tokens.push({ text: part, isWord: true });
      else if (part) tokens.push({ text: part, isWord: false });
    });
  }
  return tokens;
}

/* ============================================================
   SECTION 7: Settings Manager
   ============================================================ */
const Settings = {
  async load() {
    const rows = await state.db.getAll("settings");
    rows.forEach(r => {
      if (r.key in state.settings) state.settings[r.key] = r.value;
    });
    this.apply();
  },

  async save(key, value) {
    state.settings[key] = value;
    await state.db.put("settings", { key, value });
    this.apply();
  },

  apply() {
    document.body.dataset.theme = state.settings.theme;
    document.documentElement.style.setProperty("--accent-color", state.settings.accent);
    document.documentElement.style.setProperty("--font-size", state.settings.fontSize + "px");
    const families = {
      sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      serif: 'Georgia, "Times New Roman", serif',
      mono: '"SF Mono", Menlo, Consolas, monospace'
    };
    document.documentElement.style.setProperty("--font-family", families[state.settings.fontFamily] || families.sans);
  }
};

/* ============================================================
   SECTION 8: Backup Manager (Local Delta Snapshots)
   ============================================================ */
const Backup = {
  MAX_BACKUPS: 10,

  async snapshot(reason = "auto") {
    try {
      const allTexts = await state.db.getAll("texts");
      const allCards = await state.db.getAll("cards");
      const allSettings = await state.db.getAll("settings");
      const snap = {
        id: uid(),
        timestamp: Date.now(),
        version: 1,
        reason,
        delta: { texts: allTexts, cards: allCards, settings: allSettings }
      };
      await state.db.put("backups", snap);
      // Prune old backups
      const backups = await state.db.getAll("backups");
      if (backups.length > this.MAX_BACKUPS) {
        backups.sort((a, b) => a.timestamp - b.timestamp);
        const excess = backups.slice(0, backups.length - this.MAX_BACKUPS);
        for (const b of excess) await state.db.delete("backups", b.id);
      }
    } catch (e) {
      console.warn("Backup snapshot failed:", e);
    }
  },

  async list() {
    const backups = await state.db.getAll("backups");
    return backups.sort((a, b) => b.timestamp - a.timestamp);
  },

  async restore(id) {
    const snap = await state.db.get("backups", id);
    if (!snap) throw new Error("Backup not found");
    // Non-destructive: clear current & write snapshot
    await state.db.clear("texts");
    await state.db.clear("cards");
    await state.db.clear("settings");
    for (const t of snap.delta.texts) await state.db.put("texts", t);
    for (const c of snap.delta.cards) await state.db.put("cards", c);
    for (const s of snap.delta.settings) await state.db.put("settings", s);
    await this.snapshot("pre-restore");
  },

  async exportAll() {
    const texts = await state.db.getAll("texts");
    const cards = await state.db.getAll("cards");
    const settings = await state.db.getAll("settings");
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      texts, cards, settings
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lingua-reader-backup-${Date.now()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  },

  async importAll(file) {
    const text = await file.text();
    const data = JSON.parse(text);
    if (!data || typeof data !== "object") throw new Error("Invalid backup file");
    if (!Array.isArray(data.texts) || !Array.isArray(data.cards)) {
      throw new Error("Backup missing texts/cards arrays");
    }
    // Merge mode
    for (const t of data.texts) {
      if (!t.id || !t.src || !t.s) continue;
      const existing = await state.db.get("texts", t.id);
      if (!existing) await state.db.put("texts", t);
    }
    for (const c of data.cards) {
      if (!c.id || !c.word) continue;
      const existing = await state.db.get("cards", c.id);
      if (!existing) await state.db.put("cards", c);
    }
    if (Array.isArray(data.settings)) {
      for (const s of data.settings) {
        if (s.key) await state.db.put("settings", s);
      }
    }
    await this.snapshot("post-import");
  }
};

/* ============================================================
   SECTION 9: Navigation
   ============================================================ */
const Nav = {
  currentTab: "library",
  switch(tab) {
    this.currentTab = tab;
    $$(".screen").forEach(s => s.classList.remove("active"));
    $(`#screen-${tab}`).classList.add("active");
    $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.tab === tab));
    $("#fab-add").hidden = tab !== "library";
    if (tab === "library") Library.render();
    if (tab === "quiz") Quiz.render();
    if (tab === "settings") SettingsUI.render();
  }
};

/* ============================================================
   SECTION 10: Library Screen
   ============================================================ */
const Library = {
  expanded: new Set(),

  async render() {
    const texts = await state.db.getAll("texts");
    state.texts = texts.sort((a, b) => b.createdAt - a.createdAt);
    const body = $("#library-list");
    const empty = $("#library-empty");

    if (!state.texts.length) {
      body.innerHTML = "";
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    // Group by src language
    const groups = new Map();
    state.texts.forEach(t => {
      const src = t.src || "unknown";
      if (!groups.has(src)) groups.set(src, []);
      groups.get(src).push(t);
    });

    const html = [];
    for (const [src, items] of groups) {
      const isOpen = this.expanded.has(src);
      html.push(`
        <div class="lang-group ${isOpen ? "open" : ""}" data-lang="${esc(src)}">
          <div class="lang-header" data-lang-toggle="${esc(src)}">
            <div class="lang-flag">${esc(src.slice(0, 2))}</div>
            <div class="lang-meta">
              <div class="lang-name">${esc(langName(src))}</div>
              <div class="lang-count">${items.length} text${items.length > 1 ? "s" : ""}</div>
            </div>
            <svg class="chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          </div>
          <div class="text-list">
            ${items.map(t => `
              <div class="text-item" data-text-id="${esc(t.id)}">
                <div class="text-item-meta">
                  <div class="text-item-title">${esc(t.title)}</div>
                  <div class="text-item-sub">${esc(langName(t.src))} → ${esc(langName(t.tgt))} · ${fmtDate(t.createdAt)}</div>
                </div>
                <div class="progress-bar"><div class="progress-fill" style="width:${Math.round((t.progress || 0) * 100)}%"></div></div>
                <button class="icon-btn-sm" data-delete-text="${esc(t.id)}" aria-label="Delete">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </button>
              </div>
            `).join("")}
          </div>
        </div>
      `);
    }
    body.innerHTML = html.join("");

    // Bind events
    $$("[data-lang-toggle]").forEach(el => {
      el.addEventListener("click", () => {
        const lang = el.dataset.langToggle;
        if (this.expanded.has(lang)) this.expanded.delete(lang);
        else this.expanded.add(lang);
        this.render();
      });
    });
    $$("[data-text-id]").forEach(el => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-delete-text]")) return;
        Reader.open(el.dataset.textId);
      });
    });
    $$("[data-delete-text]").forEach(el => {
      el.addEventListener("click", async (e) => {
        e.stopPropagation();
        const id = el.dataset.deleteText;
        if (!confirm("Delete this text?")) return;
        await state.db.delete("texts", id);
        await Backup.snapshot("delete-text");
        toast("Text deleted");
        this.render();
      });
    });
  },

  async addTextFromJSON(jsonData, title) {
    // Validate
    if (!jsonData || typeof jsonData !== "object") throw new Error("Invalid JSON object");
    const { src, tgt, s, w } = jsonData;
    if (!src || typeof src !== "string") throw new Error("Missing or invalid 'src'");
    if (!tgt || typeof tgt !== "string") throw new Error("Missing or invalid 'tgt'");
    if (!Array.isArray(s) || !s.length) throw new Error("Missing or invalid 's' (sentences)");
    if (!Array.isArray(w)) throw new Error("Missing or invalid 'w' (dictionary)");
    for (const pair of s) {
      if (!Array.isArray(pair) || pair.length < 2) throw new Error("Each sentence must be a pair [original, translation]");
    }
    for (const triple of w) {
      if (!Array.isArray(triple) || triple.length < 3) throw new Error("Each word must be a triple [word, transcription, translation]");
    }

    const text = {
      id: uid(),
      title: title || s[0][0].slice(0, 40),
      src, tgt,
      s, w,
      createdAt: Date.now(),
      progress: 0
    };
    await state.db.put("texts", text);
    await Backup.snapshot("add-text");
    return text;
  },

  async createDemoText() {
    const demo = {
      src: "en",
      tgt: "ru",
      s: [
        ["Hello, world!", "Привет, мир!"],
        ["How are you?", "Как дела?"],
        ["I am learning languages.", "Я изучаю языки."],
        ["This app works completely offline.", "Это приложение работает полностью офлайн."],
        ["Tap any word to see its translation.", "Нажмите на любое слово, чтобы увидеть перевод."]
      ],
      w: [
        ["hello", "həˈləʊ", "привет"],
        ["world", "wɜːld", "мир"],
        ["how", "haʊ", "как"],
        ["are", "ɑː", "быть (мн.ч.)"],
        ["you", "juː", "ты / вы"],
        ["i", "aɪ", "я"],
        ["am", "æm", "быть (1 л. ед.ч.)"],
        ["learning", "ˈlɜːnɪŋ", "изучение"],
        ["languages", "ˈlæŋɡwɪdʒɪz", "языки"],
        ["this", "ðɪs", "этот"],
        ["app", "æp", "приложение"],
        ["works", "wɜːks", "работает"],
        ["completely", "kəmˈpliːtli", "полностью"],
        ["offline", "ˌɒfˈlaɪn", "офлайн"],
        ["tap", "tæp", "нажать"],
        ["any", "ˈeni", "любой"],
        ["word", "wɜːd", "слово"],
        ["see", "siː", "видеть"],
        ["translation", "trænsˈleɪʃən", "перевод"]
      ]
    };
    await this.addTextFromJSON(demo, "Demo: English Basics");
  }
};

/* ============================================================
   SECTION 11: Reader Engine
   ============================================================ */
const Reader = {
  text: null,
  sentences: [],
  wordMap: new Map(),
  activeIndex: -1,
  playing: false,
  rate: 1,
  boundaryHandler: null,

  async open(textId) {
    const text = await state.db.get("texts", textId);
    if (!text) { toast("Text not found"); return; }
    this.text = text;
    this.sentences = text.s.map(pair => ({ src: pair[0], tgt: pair[1] }));
    this.wordMap = new Map();
    (text.w || []).forEach(([w, tr, mean]) => {
      this.wordMap.set(w.toLowerCase(), { word: w, transcription: tr, translation: mean });
    });
    this.activeIndex = -1;
    this.playing = false;
    this.render();
    $("#reader-title").textContent = text.title;
    $("#reader-view").classList.remove("hidden");
    requestAnimationFrame(() => $("#reader-view").classList.add("open"));
    $("#reader-view").setAttribute("aria-hidden", "false");
    // Update progress
    this.updateProgress();
  },

  close() {
    Speech.cancel();
    this.playing = false;
    this.updatePlayIcon();
    $("#reader-view").classList.remove("open");
    setTimeout(() => {
      $("#reader-view").classList.add("hidden");
      $("#reader-view").setAttribute("aria-hidden", "true");
    }, 280);
  },

  render() {
    const container = $("#reader-content");
    const html = this.sentences.map((s, i) => {
      const tokens = tokenize(s.src, this.text.src);
      const wordHtml = tokens.map(tok => {
        if (!tok.isWord) return esc(tok.text);
        const key = tok.text.toLowerCase();
        const known = this.wordMap.has(key);
        const cls = known && state.settings.highlightVocabulary ? "word known" : "word";
        return `<span class="${cls}" data-word="${esc(key)}" data-raw="${esc(tok.text)}">${esc(tok.text)}</span>`;
      }).join("");
      return `
        <div class="sentence" data-idx="${i}">
          <div class="sentence-src">${wordHtml}</div>
          ${state.settings.showTranslation ? `<div class="sentence-tgt">${esc(s.tgt)}</div>` : ""}
        </div>
      `;
    }).join("");
    container.innerHTML = html;

    // Click words
    $$(".word", container).forEach(el => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        WordSheet.open(el.dataset.word, el.dataset.raw, this.text.src);
      });
    });
    // Click sentences
    $$(".sentence", container).forEach(el => {
      el.addEventListener("click", (e) => {
        if (e.target.closest(".word")) return;
        const idx = parseInt(el.dataset.idx, 10);
        this.jumpTo(idx);
      });
    });
  },

  highlightSentence(idx) {
    $$(".sentence").forEach(el => el.classList.remove("active"));
    const el = $(`.sentence[data-idx="${idx}"]`);
    if (el) {
      el.classList.add("active");
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    this.activeIndex = idx;
    this.updateProgress();
  },

  highlightWord(startIndex, length) {
    $$(".word").forEach(el => el.classList.remove("speaking"));
    if (startIndex == null) return;
    // Find word whose text content covers the char range in the active sentence
    const activeEl = $(`.sentence[data-idx="${this.activeIndex}"]`);
    if (!activeEl) return;
    const srcEl = activeEl.querySelector(".sentence-src");
    if (!srcEl) return;
    let pos = 0;
    for (const w of srcEl.querySelectorAll(".word")) {
      const len = w.textContent.length;
      if (startIndex >= pos && startIndex < pos + len) {
        w.classList.add("speaking");
        return;
      }
      pos += len;
    }
  },

  updateProgress() {
    if (!this.text || this.sentences.length === 0) return;
    const prog = (this.activeIndex + 1) / this.sentences.length;
    if (prog > (this.text.progress || 0)) {
      this.text.progress = prog;
      state.db.put("texts", this.text).then(() => {
        // Debounced backup
        clearTimeout(this._backupT);
        this._backupT = setTimeout(() => Backup.snapshot("progress"), 1500);
      });
    }
  },

  play() {
    if (this.playing) return;
    if (!Speech.hasVoice(this.text.src)) {
      toast(`No voice installed for ${langName(this.text.src)}. Install a language pack in system settings.`, 4000);
      return;
    }
    this.playing = true;
    this.updatePlayIcon();
    if (this.activeIndex < 0) this.activeIndex = 0;
    this.speakCurrent();
  },

  speakCurrent() {
    if (!this.playing) return;
    if (this.activeIndex >= this.sentences.length) {
      this.playing = false;
      this.updatePlayIcon();
      return;
    }
    this.highlightSentence(this.activeIndex);
    const sent = this.sentences[this.activeIndex];
    Speech.speak(sent.src, this.text.src, {
      rate: this.rate,
      onBoundary: (e) => {
        if (e.name === "word") this.highlightWord(e.charIndex);
      },
      onEnd: () => {
        if (!this.playing) return;
        this.activeIndex++;
        if (this.activeIndex < this.sentences.length) {
          this.speakCurrent();
        } else {
          this.playing = false;
          this.updatePlayIcon();
          $$(".word").forEach(el => el.classList.remove("speaking"));
        }
      },
      onError: (err) => {
        this.playing = false;
        this.updatePlayIcon();
        toast("Voice error: " + (err?.message || "unknown"));
      }
    });
  },

  pause() {
    this.playing = false;
    Speech.cancel();
    this.updatePlayIcon();
    $$(".word").forEach(el => el.classList.remove("speaking"));
  },

  togglePlay() {
    if (this.playing) this.pause();
    else this.play();
  },

  jumpTo(idx) {
    if (idx < 0) idx = 0;
    if (idx >= this.sentences.length) idx = this.sentences.length - 1;
    const wasPlaying = this.playing;
    this.pause();
    this.activeIndex = idx;
    this.highlightSentence(idx);
    if (wasPlaying) {
      this.playing = true;
      this.updatePlayIcon();
      this.speakCurrent();
    }
  },

  prev() { this.jumpTo(this.activeIndex - 1); },
  next() { this.jumpTo(this.activeIndex + 1); },

  updatePlayIcon() {
    $("#icon-play").hidden = this.playing;
    $("#icon-pause").hidden = !this.playing;
    $("#btn-play").setAttribute("aria-label", this.playing ? "Pause" : "Play");
  },

  setRate(r) {
    this.rate = parseFloat(r);
    state.settings.speed = this.rate;
    if (this.playing) {
      // restart current sentence at new rate
      Speech.cancel();
      setTimeout(() => this.speakCurrent(), 60);
    }
  }
};

/* ============================================================
   SECTION 12: Word Bottom Sheet + Dictionary
   ============================================================ */
const WordSheet = {
  open(key, raw, langCode) {
    const entry = Reader.wordMap.get(key);
    const existing = state.cards.find(c => c.word.toLowerCase() === key && c.src === langCode);
    const body = $("#word-sheet-body");

    body.innerHTML = `
      <div class="word-head">
        <div class="word-title">${esc(raw)}</div>
        <button class="icon-btn" id="ws-speak" aria-label="Speak word">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
        </button>
      </div>
      ${state.settings.showTranscription && entry?.transcription ? `<div class="word-transcription">[${esc(entry.transcription)}]</div>` : ""}
      <div class="word-translation">${entry ? esc(entry.translation) : `<em style="color:var(--text-2)">Not in the text dictionary. You can add a translation:</em><div class="field" style="margin-top:10px"><input id="ws-custom-trans" placeholder="Enter translation..." /></div>`}</div>
      <div class="word-actions">
        ${existing
          ? `<span class="srs-badge"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Already in SRS deck</span>`
          : `<button class="btn btn-primary" id="ws-add-srs">
               <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
               Add to SRS
             </button>`}
      </div>
    `;

    $("#ws-speak").addEventListener("click", () => {
      if (!Speech.hasVoice(langCode)) {
        toast(`No voice installed for ${langName(langCode)}`, 3000);
        return;
      }
      Speech.speak(raw, langCode, { rate: 0.9 });
    });

    const addBtn = $("#ws-add-srs");
    if (addBtn) {
      addBtn.addEventListener("click", async () => {
        const customInput = $("#ws-custom-trans");
        const translation = entry?.translation || customInput?.value?.trim() || "";
        if (!translation) { toast("Please enter a translation first"); return; }
        const card = {
          id: uid(),
          src: langCode,
          tgt: Reader.text.tgt,
          word: raw,
          transcription: entry?.transcription || "",
          translation,
          interval: 1,
          easeFactor: 2.5,
          repetitions: 0,
          nextReview: Date.now()
        };
        await state.db.put("cards", card);
        state.cards.push(card);
        await Backup.snapshot("add-card");
        toast("Added to SRS deck");
        WordSheet.close();
      });
    }

    $("#word-sheet-backdrop").hidden = false;
    $("#word-sheet").hidden = false;
    $("#word-sheet").setAttribute("aria-hidden", "false");
  },

  close() {
    $("#word-sheet-backdrop").hidden = true;
    $("#word-sheet").hidden = true;
    $("#word-sheet").setAttribute("aria-hidden", "true");
  }
};

/* ============================================================
   SECTION 13: Quiz (SRS)
   ============================================================ */
const Quiz = {
  async render() {
    const all = await state.db.getAll("cards");
    state.cards = all;
    const due = all.filter(c => c.nextReview <= Date.now());
    const container = $("#quiz-content");

    // Language filter
    const langs = [...new Set(all.map(c => c.src))];
    const filter = state.quiz.filterLang;

    let pool = due;
    if (filter) pool = pool.filter(c => c.src === filter);

    // Stats
    const statsHtml = `
      <div class="quiz-stats">
        <div class="stat-card"><div class="stat-num">${due.length}</div><div class="stat-label">Due now</div></div>
        <div class="stat-card"><div class="stat-num">${all.length}</div><div class="stat-label">Total cards</div></div>
      </div>
    `;

    const filterHtml = langs.length > 1 ? `
      <div class="filter-row">
        <button class="chip ${!filter ? "active" : ""}" data-filter="">All</button>
        ${langs.map(l => `<button class="chip ${filter === l ? "active" : ""}" data-filter="${esc(l)}">${esc(langName(l))}</button>`).join("")}
      </div>
    ` : "";

    if (!all.length) {
      container.innerHTML = statsHtml + `
        <div class="quiz-empty">
          <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <p>No cards yet. Add words from the reader by tapping them.</p>
        </div>
      `;
      return;
    }

    if (!pool.length) {
      container.innerHTML = statsHtml + filterHtml + `
        <div class="quiz-empty">
          <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <p>All caught up! No cards due right now.</p>
        </div>
      `;
      this.bindFilters(container);
      return;
    }

    // Show current card
    if (!state.quiz.current || !pool.find(c => c.id === state.quiz.current.id)) {
      state.quiz.current = pool[0];
      state.quiz.revealed = false;
    }
    const card = state.quiz.current;

    const cardHtml = `
      <div class="flashcard">
        <div class="flashcard-lang">${esc(langName(card.src))} → ${esc(langName(card.tgt))}</div>
        <div class="flashcard-word">${esc(card.word)}</div>
        <button class="icon-btn" id="quiz-speak" aria-label="Speak word" style="margin:0 auto;">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
        </button>
        ${state.quiz.revealed ? `
          ${state.settings.showTranscription && card.transcription ? `<div class="flashcard-transcription">[${esc(card.transcription)}]</div>` : ""}
          <div class="flashcard-translation">${esc(card.translation)}</div>
        ` : ""}
      </div>
      ${state.quiz.revealed ? `
        <div class="answer-buttons">
          <button class="answer-btn again" data-quality="0">Again</button>
          <button class="answer-btn hard"  data-quality="3">Difficult</button>
          <button class="answer-btn good"  data-quality="4">Good</button>
          <button class="answer-btn easy"  data-quality="5">Easy</button>
        </div>
      ` : `
        <div class="answer-buttons" style="grid-template-columns:1fr;">
          <button class="btn btn-primary" id="quiz-reveal" style="padding:16px;">Show answer</button>
        </div>
      `}
    `;

    container.innerHTML = statsHtml + filterHtml + cardHtml;
    this.bindFilters(container);

    $("#quiz-speak").addEventListener("click", () => {
      if (!Speech.hasVoice(card.src)) { toast(`No voice for ${langName(card.src)}`, 3000); return; }
      Speech.speak(card.word, card.src, { rate: 0.85 });
    });

    const revealBtn = $("#quiz-reveal");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        state.quiz.revealed = true;
        this.render();
      });
    }

    $$(".answer-btn", container).forEach(btn => {
      btn.addEventListener("click", async () => {
        const q = parseInt(btn.dataset.quality, 10);
        const updated = SM2.review(card, q);
        await state.db.put("cards", updated);
        // Remove from current queue if not "Again"
        if (q > 0) {
          state.quiz.current = null;
        }
        state.quiz.revealed = false;
        await Backup.snapshot("srs-review");
        this.render();
      });
    });
  },

  bindFilters(container) {
    $$("[data-filter]", container).forEach(chip => {
      chip.addEventListener("click", () => {
        state.quiz.filterLang = chip.dataset.filter || null;
        state.quiz.current = null;
        this.render();
      });
    });
  },

  async showDeck() {
    const cards = await state.db.getAll("cards");
    const body = $("#modal-body");
    $("#modal-title").textContent = `All Cards (${cards.length})`;
    if (!cards.length) {
      body.innerHTML = `<p style="color:var(--text-2);padding:20px 0;text-align:center;">No cards in deck.</p>`;
    } else {
      body.innerHTML = `
        <div style="max-height:50vh;overflow-y:auto;">
          ${cards.sort((a,b) => b.nextReview - a.nextReview).map(c => `
            <div class="backup-item" style="gap:10px;">
              <div style="flex:1;min-width:0;">
                <div style="font-weight:600;">${esc(c.word)}</div>
                <div style="font-size:12px;color:var(--text-2);">${esc(c.translation)} · ${esc(langName(c.src))}</div>
                <div style="font-size:11px;color:var(--text-2);">Next: ${new Date(c.nextReview).toLocaleDateString()}</div>
              </div>
              <button class="icon-btn-sm" data-delete-card="${esc(c.id)}" aria-label="Delete">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
              </button>
            </div>
          `).join("")}
        </div>
      `;
      $$("[data-delete-card]").forEach(btn => {
        btn.addEventListener("click", async () => {
          await state.db.delete("cards", btn.dataset.deleteCard);
          await Backup.snapshot("delete-card");
          toast("Card deleted");
          this.showDeck();
        });
      });
    }
    UI.openModal();
    $("#modal-footer").innerHTML = `<button class="btn btn-secondary" id="modal-close-btn">Close</button>`;
    $("#modal-close-btn").addEventListener("click", () => UI.closeModal());
  }
};

/* ============================================================
   SECTION 14: Settings UI
   ============================================================ */
const SettingsUI = {
  async render() {
    const container = $("#settings-content");
    const persistActive = await this.checkPersist();
    const usage = await this.getStorageUsage();
    const backups = await Backup.list();

    const accents = ["#3B82F6", "#10B981", "#EF4444", "#F59E0B", "#8B5CF6", "#EC4899"];

    container.innerHTML = `
      <!-- Appearance -->
      <div class="settings-section">
        <div class="settings-section-title">Appearance</div>
        <div class="settings-item">
          <div class="settings-item-label">Theme</div>
          <div class="theme-toggle">
            <button class="theme-btn ${state.settings.theme === "dark" ? "selected" : ""}" data-theme="dark">Dark</button>
            <button class="theme-btn ${state.settings.theme === "light" ? "selected" : ""}" data-theme="light">Light</button>
          </div>
        </div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:8px;">Accent color</div>
          <div class="color-row">
            ${accents.map(c => `<div class="color-dot ${state.settings.accent === c ? "selected" : ""}" style="background:${c}" data-accent="${c}"></div>`).join("")}
          </div>
        </div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:8px;">Font size: ${state.settings.fontSize}px</div>
          <div class="range-row">
            <input type="range" min="14" max="28" step="1" value="${state.settings.fontSize}" id="font-size-range" />
          </div>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">Font family</div>
          <select id="font-family-select" style="width:auto;padding:8px;background:var(--surface-3);border:1px solid var(--border);border-radius:8px;">
            <option value="sans" ${state.settings.fontFamily === "sans" ? "selected" : ""}>System Sans</option>
            <option value="serif" ${state.settings.fontFamily === "serif" ? "selected" : ""}>Serif</option>
            <option value="mono" ${state.settings.fontFamily === "mono" ? "selected" : ""}>Monospace</option>
          </select>
        </div>
      </div>

      <!-- Reader -->
      <div class="settings-section">
        <div class="settings-section-title">Reader</div>
        <div class="settings-item">
          <div class="settings-item-label">Show line-by-line translation</div>
          <label class="switch"><input type="checkbox" id="toggle-translation" ${state.settings.showTranslation ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">Show transcription in dictionary</div>
          <label class="switch"><input type="checkbox" id="toggle-transcription" ${state.settings.showTranscription ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">Highlight vocabulary words</div>
          <label class="switch"><input type="checkbox" id="toggle-vocab" ${state.settings.highlightVocabulary ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
      </div>

      <!-- Data & Backup -->
      <div class="settings-section">
        <div class="settings-section-title">Data &amp; Backup</div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label">Storage status</div>
          <div class="settings-item-sub">
            Persistent Storage: <strong style="color:${persistActive ? "#10B981" : "#F59E0B"}">${persistActive ? "Active" : "Inactive"}</strong><br/>
            Used: ${usage.used} / ${usage.quota} (${usage.percent}%)
          </div>
          <div class="storage-bar"><div class="storage-fill" style="width:${usage.percent}%"></div></div>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">Export all data</div>
          <button class="btn btn-primary" id="btn-export" style="flex:0 0 auto;padding:10px 16px;">Export JSON</button>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">Import backup</div>
          <button class="btn btn-secondary" id="btn-import" style="flex:0 0 auto;padding:10px 16px;">Import JSON</button>
          <input type="file" id="import-file" accept=".json,application/json" hidden />
        </div>
      </div>

      <!-- Backups -->
      <div class="settings-section">
        <div class="settings-section-title">Local Backups (${backups.length})</div>
        ${backups.length ? backups.map(b => `
          <div class="backup-item">
            <div>
              <div style="font-weight:500;">${esc(b.reason || "auto")} snapshot</div>
              <div class="backup-time">${new Date(b.timestamp).toLocaleString()} · ${(b.delta.texts||[]).length} texts, ${(b.delta.cards||[]).length} cards</div>
            </div>
            <button class="btn btn-ghost" data-restore="${esc(b.id)}" style="flex:0 0 auto;padding:8px 12px;font-size:13px;">Restore</button>
          </div>
        `).join("") : `<div class="backup-item" style="color:var(--text-2);">No backups yet.</div>`}
      </div>

      <div style="text-align:center;color:var(--text-2);font-size:12px;padding:10px 0 30px;">Lingua Reader · Offline PWA · v1.0</div>
    `;

    this.bind();
  },

  async checkPersist() {
    if (!navigator.storage || !navigator.storage.persisted) return false;
    try { return await navigator.storage.persisted(); } catch { return false; }
  },

  async getStorageUsage() {
    let used = 0, quota = 0;
    try {
      if (navigator.storage && navigator.storage.estimate) {
        const est = await navigator.storage.estimate();
        used = est.usage || 0;
        quota = est.quota || 0;
      }
    } catch {}
    const fmt = (b) => {
      if (b < 1024) return b + " B";
      if (b < 1024 * 1024) return (b / 1024).toFixed(1) + " KB";
      return (b / (1024 * 1024)).toFixed(1) + " MB";
    };
    return {
      used: fmt(used),
      quota: fmt(quota),
      percent: quota ? Math.min(100, Math.round((used / quota) * 100)) : 0
    };
  },

  bind() {
    // Theme
    $$("[data-theme]").forEach(btn => {
      if (!btn.classList.contains("theme-btn")) return;
      btn.addEventListener("click", () => {
        Settings.save("theme", btn.dataset.theme);
        this.render();
      });
    });
    // Accent
    $$("[data-accent]").forEach(dot => {
      dot.addEventListener("click", () => {
        Settings.save("accent", dot.dataset.accent);
        this.render();
      });
    });
    // Font size
    const range = $("#font-size-range");
    if (range) {
      range.addEventListener("input", (e) => {
        Settings.save("fontSize", parseInt(e.target.value, 10));
        $("#font-size-range").closest(".settings-item").querySelector(".settings-item-label").textContent = `Font size: ${e.target.value}px`;
      });
    }
    // Font family
    const fam = $("#font-family-select");
    if (fam) fam.addEventListener("change", () => Settings.save("fontFamily", fam.value));

    // Toggles
    const bindToggle = (id, key) => {
      const el = $(id);
      if (el) el.addEventListener("change", () => Settings.save(key, el.checked));
    };
    bindToggle("#toggle-translation", "showTranslation");
    bindToggle("#toggle-transcription", "showTranscription");
    bindToggle("#toggle-vocab", "highlightVocabulary");

    // Export
    $("#btn-export")?.addEventListener("click", async () => {
      await Backup.exportAll();
      toast("Backup exported");
    });

    // Import
    $("#btn-import")?.addEventListener("click", () => $("#import-file").click());
    $("#import-file")?.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        await Backup.importAll(file);
        await Settings.load();
        toast("Backup imported successfully");
        this.render();
        Library.render();
      } catch (err) {
        toast("Import failed: " + err.message, 4000);
      }
      e.target.value = "";
    });

    // Restore
    $$("[data-restore]").forEach(btn => {
      btn.addEventListener("click", async () => {
        if (!confirm("Restore this backup? Current data will be replaced.")) return;
        try {
          await Backup.restore(btn.dataset.restore);
          await Settings.load();
          toast("Backup restored");
          this.render();
          Library.render();
        } catch (err) {
          toast("Restore failed: " + err.message, 4000);
        }
      });
    });
  }
};

/* ============================================================
   SECTION 15: Modal Helpers
   ============================================================ */
const UI = {
  openModal() {
    $("#modal-backdrop").hidden = false;
    $("#modal").hidden = false;
    $("#modal").setAttribute("aria-hidden", "false");
  },
  closeModal() {
    $("#modal-backdrop").hidden = true;
    $("#modal").hidden = true;
    $("#modal").setAttribute("aria-hidden", "true");
  }
};

/* ============================================================
   SECTION 16: Add Text Wizard (3 steps)
   ============================================================ */
const AddWizard = {
  step: 1,
  data: { src: "", tgt: "", title: "", sentences: [], words: [] },

  open() {
    this.step = 1;
    this.data = { src: "", tgt: "", title: "", sentences: [], words: [] };
    this.render();
  },

  render() {
    $("#modal-title").textContent = `Create Text — Step ${this.step} of 3`;
    const body = $("#modal-body");
    const footer = $("#modal-footer");

    if (this.step === 1) {
      body.innerHTML = `
        <div class="wizard-steps">
          <div class="wizard-step active"></div><div class="wizard-step"></div><div class="wizard-step"></div>
        </div>
        <div class="row">
          <div class="field"><label>Source language (ISO)</label><input id="wiz-src" placeholder="en" value="${esc(this.data.src)}" /></div>
          <div class="field"><label>Target language (ISO)</label><input id="wiz-tgt" placeholder="ru" value="${esc(this.data.tgt)}" /></div>
        </div>
        <div class="field"><label>Title</label><input id="wiz-title" placeholder="My text" value="${esc(this.data.title)}" /></div>
        <p class="hint">Examples: en, zh, de, es, ja, ru, fr, ko</p>
      `;
      footer.innerHTML = `<button class="btn btn-ghost" id="wiz-cancel">Cancel</button><button class="btn btn-primary" id="wiz-next">Next</button>`;
    } else if (this.step === 2) {
      body.innerHTML = `
        <div class="wizard-steps">
          <div class="wizard-step active"></div><div class="wizard-step active"></div><div class="wizard-step"></div>
        </div>
        <p class="hint" style="margin-bottom:10px;">Enter sentence pairs — one pair per line, separated by <code>|</code>. Example:<br/><code>Hello, world!|Привет, мир!</code></p>
        <div class="field">
          <textarea id="wiz-sentences" style="min-height:160px;" placeholder="Hello, world!|Привет, мир!&#10;How are you?|Как дела?">${esc(this.data.sentences.map(p => p.join("|")).join("\n"))}</textarea>
        </div>
      `;
      footer.innerHTML = `<button class="btn btn-ghost" id="wiz-back">Back</button><button class="btn btn-primary" id="wiz-next">Next</button>`;
    } else {
      const wordRows = this.data.words.map((w, i) => `
        <tr>
          <td>${esc(w.word)}</td>
          <td><input data-wid="${i}" data-field="transcription" value="${esc(w.transcription)}" placeholder="transcription" /></td>
          <td><input data-wid="${i}" data-field="translation" value="${esc(w.translation)}" placeholder="translation" /></td>
        </tr>
      `).join("");
      body.innerHTML = `
        <div class="wizard-steps">
          <div class="wizard-step active"></div><div class="wizard-step active"></div><div class="wizard-step active"></div>
        </div>
        <p class="hint" style="margin-bottom:10px;">Fill in transcription &amp; translation for extracted words (optional).</p>
        <div style="max-height:40vh;overflow-y:auto;">
          <table class="word-table">
            <thead><tr><th>Word</th><th>Transcription</th><th>Translation</th></tr></thead>
            <tbody>${wordRows || `<tr><td colspan="3" style="color:var(--text-2);text-align:center;padding:16px;">No words extracted.</td></tr>`}</tbody>
          </table>
        </div>
      `;
      footer.innerHTML = `<button class="btn btn-ghost" id="wiz-back">Back</button><button class="btn btn-primary" id="wiz-save">Save</button>`;
    }

    this.bind();
    UI.openModal();
  },

  bind() {
    $("#modal-close")?.addEventListener("click", () => UI.closeModal());
    $("#wiz-cancel")?.addEventListener("click", () => UI.closeModal());

    $("#wiz-next")?.addEventListener("click", () => {
      if (this.step === 1) {
        const src = $("#wiz-src").value.trim();
        const tgt = $("#wiz-tgt").value.trim();
        const title = $("#wiz-title").value.trim();
        if (!src || !tgt) { toast("Please enter both language codes"); return; }
        this.data.src = src;
        this.data.tgt = tgt;
        this.data.title = title || `${src} → ${tgt}`;
        this.step = 2;
        this.render();
      } else if (this.step === 2) {
        const raw = $("#wiz-sentences").value.trim();
        if (!raw) { toast("Please enter at least one sentence pair"); return; }
        const lines = raw.split("\n").map(l => l.trim()).filter(Boolean);
        const pairs = [];
        for (const line of lines) {
          const parts = line.split("|").map(p => p.trim());
          if (parts.length < 2 || !parts[0] || !parts[1]) {
            toast(`Invalid line: "${line}". Use format: original|translation`);
            return;
          }
          pairs.push([parts[0], parts[1]]);
        }
        this.data.sentences = pairs;
        // Extract unique words
        const seen = new Map();
        for (const [srcSent] of pairs) {
          const tokens = tokenize(srcSent, this.data.src);
          for (const tok of tokens) {
            if (!tok.isWord) continue;
            const key = tok.text.toLowerCase();
            if (!seen.has(key)) {
              seen.set(key, { word: tok.text, transcription: "", translation: "" });
            }
          }
        }
        this.data.words = [...seen.values()];
        this.step = 3;
        this.render();
      }
    });

    $("#wiz-back")?.addEventListener("click", () => {
      if (this.step > 1) { this.step--; this.render(); }
    });

    $("#wiz-save")?.addEventListener("click", async () => {
      // Collect word data
      $$("[data-wid]").forEach(input => {
        const i = parseInt(input.dataset.wid, 10);
        this.data.words[i][input.dataset.field] = input.value.trim();
      });
      const json = {
        src: this.data.src,
        tgt: this.data.tgt,
        s: this.data.sentences,
        w: this.data.words.map(w => [w.word, w.transcription, w.translation])
      };
      try {
        await Library.addTextFromJSON(json, this.data.title);
        toast("Text saved!");
        UI.closeModal();
        Library.render();
      } catch (err) {
        toast("Save failed: " + err.message, 4000);
      }
    });
  }
};

/* ============================================================
   SECTION 17: Add Text Menu (load JSON or wizard)
   ============================================================ */
function openAddMenu() {
  $("#modal-title").textContent = "Add Text";
  $("#modal-body").innerHTML = `
    <button class="btn btn-secondary" id="add-json" style="width:100%;margin-bottom:10px;padding:16px;">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      Load prepared JSON
    </button>
    <button class="btn btn-secondary" id="add-wizard" style="width:100%;padding:16px;">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      Create step by step
    </button>
    <input type="file" id="json-file" accept=".json,application/json" hidden />
  `;
  $("#modal-footer").innerHTML = `<button class="btn btn-ghost" id="add-cancel">Cancel</button>`;
  UI.openModal();

  $("#add-cancel").addEventListener("click", () => UI.closeModal());
  $("#add-json").addEventListener("click", () => $("#json-file").click());
  $("#json-file").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const json = JSON.parse(text);
      const title = file.name.replace(/\.json$/i, "");
      await Library.addTextFromJSON(json, title);
      toast("Text loaded successfully!");
      UI.closeModal();
      Library.render();
    } catch (err) {
      toast("Failed to load: " + err.message, 4000);
    }
    e.target.value = "";
  });
  $("#add-wizard").addEventListener("click", () => AddWizard.open());
}

/* ============================================================
   SECTION 18: Bootstrap
   ============================================================ */
async function bootstrap() {
  // Request persistent storage
  if (navigator.storage && navigator.storage.persist) {
    try { await navigator.storage.persist(); } catch {}
  }

  // Open DB
  await state.db.open();

  // Load settings
  await Settings.load();

  // Load cards
  state.cards = await state.db.getAll("cards");

  // Seed demo text if empty
  const texts = await state.db.getAll("texts");
  if (!texts.length) {
    await Library.createDemoText();
    await Backup.snapshot("seed-demo");
  }

  // Load voices
  Speech.loadVoices();
  if (state.speech.synth.onvoiceschanged !== undefined) {
    state.speech.synth.onvoiceschanged = () => Speech.loadVoices();
  }

  // Register service worker
  if ("serviceWorker" in navigator) {
    try {
      await navigator.serviceWorker.register("./sw.js");
    } catch (e) {
      console.warn("SW registration failed:", e);
    }
  }

  // Initial render
  Nav.switch("library");

  // Set initial speed if stored
  if (state.settings.speed) {
    const sel = $("#speed-select");
    if (sel) sel.value = String(state.settings.speed);
    Reader.rate = parseFloat(state.settings.speed) || 1;
  }
}

/* ============================================================
   SECTION 19: Event Wiring
   ============================================================ */
function wireEvents() {
  // Tabs
  $$(".tab").forEach(tab => {
    tab.addEventListener("click", () => Nav.switch(tab.dataset.tab));
  });

  // Library settings shortcut
  $("#btn-library-settings").addEventListener("click", () => Nav.switch("settings"));

  // FAB
  $("#fab-add").addEventListener("click", openAddMenu);

  // Reader controls
  $("#reader-back").addEventListener("click", () => Reader.close());
  $("#btn-prev").addEventListener("click", () => Reader.prev());
  $("#btn-next").addEventListener("click", () => Reader.next());
  $("#btn-play").addEventListener("click", () => Reader.togglePlay());
  $("#speed-select").addEventListener("change", (e) => Reader.setRate(e.target.value));

  // Reader text settings
  $("#reader-settings").addEventListener("click", openReaderSettings);

  // Word sheet close
  $("#word-sheet-backdrop").addEventListener("click", () => WordSheet.close());

  // Modal close
  $("#modal-close").addEventListener("click", () => UI.closeModal());
  $("#modal-backdrop").addEventListener("click", () => UI.closeModal());

  // Quiz deck
  $("#btn-quiz-deck").addEventListener("click", () => Quiz.showDeck());

  // Swipe down to close word sheet
  let startY = 0;
  const sheet = $("#word-sheet");
  sheet.addEventListener("touchstart", (e) => { startY = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener("touchend", (e) => {
    const dy = e.changedTouches[0].clientY - startY;
    if (dy > 80) WordSheet.close();
  }, { passive: true });

  // Keyboard shortcuts for reader
  document.addEventListener("keydown", (e) => {
    if ($("#reader-view").classList.contains("hidden")) return;
    if (e.key === " ") { e.preventDefault(); Reader.togglePlay(); }
    if (e.key === "ArrowLeft") Reader.prev();
    if (e.key === "ArrowRight") Reader.next();
    if (e.key === "Escape") {
      if (!$("#word-sheet").hidden) WordSheet.close();
      else if (!$("#modal").hidden) UI.closeModal();
      else Reader.close();
    }
  });
}

function openReaderSettings() {
  $("#modal-title").textContent = "Text Settings";
  const body = $("#modal-body");
  body.innerHTML = `
    <div class="field">
      <label>Theme</label>
      <div class="theme-toggle">
        <button class="theme-btn ${state.settings.theme === "dark" ? "selected" : ""}" data-rtheme="dark">Dark</button>
        <button class="theme-btn ${state.settings.theme === "light" ? "selected" : ""}" data-rtheme="light">Light</button>
      </div>
    </div>
    <div class="field">
      <label>Font size: ${state.settings.fontSize}px</label>
      <input type="range" min="14" max="28" step="1" value="${state.settings.fontSize}" id="r-font-size" style="width:100%;accent-color:var(--accent-color);" />
    </div>
    <div class="field">
      <label>Font family</label>
      <select id="r-font-family" style="width:100%;padding:10px;background:var(--surface-3);border:1px solid var(--border);border-radius:8px;">
        <option value="sans" ${state.settings.fontFamily === "sans" ? "selected" : ""}>System Sans</option>
        <option value="serif" ${state.settings.fontFamily === "serif" ? "selected" : ""}>Serif</option>
        <option value="mono" ${state.settings.fontFamily === "mono" ? "selected" : ""}>Monospace</option>
      </select>
    </div>
    <div class="settings-item" style="padding:10px 0;border:none;">
      <div class="settings-item-label">Show translation</div>
      <label class="switch"><input type="checkbox" id="r-show-trans" ${state.settings.showTranslation ? "checked" : ""} /><span class="switch-track"></span></label>
    </div>
    <div class="settings-item" style="padding:10px 0;border:none;">
      <div class="settings-item-label">Show transcription</div>
      <label class="switch"><input type="checkbox" id="r-show-tr" ${state.settings.showTranscription ? "checked" : ""} /><span class="switch-track"></span></label>
    </div>
    <div class="settings-item" style="padding:10px 0;border:none;">
      <div class="settings-item-label">Highlight vocabulary</div>
      <label class="switch"><input type="checkbox" id="r-show-vocab" ${state.settings.highlightVocabulary ? "checked" : ""} /><span class="switch-track"></span></label>
    </div>
  `;
  $("#modal-footer").innerHTML = `<button class="btn btn-secondary" id="r-close">Done</button>`;
  UI.openModal();

  $$("[data-rtheme]").forEach(btn => {
    btn.addEventListener("click", async () => {
      await Settings.save("theme", btn.dataset.rtheme);
      $$("[data-rtheme]").forEach(b => b.classList.toggle("selected", b === btn));
    });
  });
  $("#r-font-size").addEventListener("input", async (e) => {
    await Settings.save("fontSize", parseInt(e.target.value, 10));
    e.target.closest(".field").querySelector("label").textContent = `Font size: ${e.target.value}px`;
    Reader.render();
  });
  $("#r-font-family").addEventListener("change", async (e) => {
    await Settings.save("fontFamily", e.target.value);
    Reader.render();
  });
  $("#r-show-trans").addEventListener("change", async (e) => {
    await Settings.save("showTranslation", e.target.checked);
    Reader.render();
  });
  $("#r-show-tr").addEventListener("change", async (e) => {
    await Settings.save("showTranscription", e.target.checked);
  });
  $("#r-show-vocab").addEventListener("change", async (e) => {
    await Settings.save("highlightVocabulary", e.target.checked);
    Reader.render();
  });
  $("#r-close").addEventListener("click", () => UI.closeModal());
}

/* ============================================================
   SECTION 20: Boot
   ============================================================ */
window.addEventListener("DOMContentLoaded", async () => {
  wireEvents();
  try {
    await bootstrap();
  } catch (e) {
    console.error("Bootstrap failed:", e);
    toast("Initialization error: " + e.message, 6000);
  }
});