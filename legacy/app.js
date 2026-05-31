/* =========================================================================
   MISSION CONTROL — app logic
   Multi-mission tracker: missions → tracks (learn/practice/build) → sections → items.
   Assembles data.js (ROADMAP, verified) + missions.js (MISSION_DATA) into one model.
   ========================================================================= */
(function () {
  "use strict";

  /* ---------------- storage ---------------- */
  var PK = "mc-progress-v1", MK = "mc-meta-v1", SK_OLD = "dsa-ascent-v1", MK_OLD = "dsa-ascent-meta-v1";
  var mem = {}, storageOK = true;
  try { var t = "__t"; localStorage.setItem(t, "1"); localStorage.removeItem(t); } catch (e) { storageOK = false; }
  function load(k, f) { if (!storageOK) return mem[k] !== undefined ? mem[k] : f; try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch (e) { return f; } }
  function save(k, v) { if (!storageOK) { mem[k] = v; return; } try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------------- data ---------------- */
  var ROADMAP = window.ROADMAP;
  var MD = window.MISSION_DATA || { meta: {}, algoLearn: { sections: [] }, missions: [], schedule: null, algoWeekMap: {} };
  var SCHED = MD.schedule || null;
  var WEEKMAP = MD.algoWeekMap || {};

  var MISSIONS = [], ALL_ITEMS = [], ITEM_BY_ID = {}, ALGO_GROUPS = [];

  function assemble() {
    // ALGORITHMS — practice from ROADMAP
    var practice = { id: "algo-practice", kind: "practice", name: "Practice", sections: [] };
    ROADMAP.phases.forEach(function (ph) {
      var grp = { id: ph.id, name: ph.name, tag: ph.tag, accent: ph.accent, blurb: ph.blurb };
      var groupRec = { id: ph.id, name: ph.name, accent: ph.accent, sections: [] };
      ph.topics.forEach(function (tp) {
        var wk = WEEKMAP[tp.id] || null;
        var sec = { id: "algo-" + tp.id, shortId: tp.id, name: tp.name, note: tp.note, group: grp, targetWeek: wk, items: [] };
        tp.problems.forEach(function (p) {
          sec.items.push({ id: "algo-pr-" + p.n, title: p.t, type: "problem", difficulty: p.d, source: "LeetCode", urls: { primary: "https://leetcode.com/problems/" + p.s + "/" }, num: p.n, hint: p.h, premium: p.p, targetWeek: wk });
        });
        practice.sections.push(sec); groupRec.sections.push(sec);
      });
      ALGO_GROUPS.push(groupRec);
    });
    var learn = { id: "algo-learn", kind: "learn", name: "Learn", sections: (MD.algoLearn && MD.algoLearn.sections) || [] };
    MISSIONS.push({ id: "algo", name: "Algorithms", tagline: "The 255-problem climb", icon: "⚡", accent: "#22d3ee", weekRange: "Wk 1–10", tracks: [learn, practice] });
    (MD.missions || []).forEach(function (m) { MISSIONS.push(m); });

    MISSIONS.forEach(function (m) {
      (m.tracks || []).forEach(function (tr) {
        (tr.sections || []).forEach(function (sec) {
          (sec.items || []).forEach(function (it) {
            it._mission = m; it._track = tr; it._section = sec; it._group = sec.group || null;
            if (it.targetWeek == null && sec.targetWeek != null) it.targetWeek = sec.targetWeek;
            ALL_ITEMS.push(it); ITEM_BY_ID[it.id] = it;
          });
        });
      });
    });
  }
  assemble();
  var TOTAL = ALL_ITEMS.length;
  var DAILY_TARGET = 5;

  /* ---------------- state + migration ---------------- */
  var progress = load(PK, null), migrationReport = null;
  if (progress === null) { var mg = migrateFromLegacy(); progress = mg.progress; save(PK, progress); migrationReport = mg; }
  progress = progress || {};
  var meta = load(MK, null);
  if (meta === null) { var om = load(MK_OLD, {}) || {}; meta = { rankIdx: om.rankIdx || 0, unlocked: (om.unlocked || []).slice(), ui: {}, targetDate: (MD.meta && MD.meta.targetDate) || "2026-08-04" }; save(MK, meta); }
  meta.unlocked = meta.unlocked || []; meta.ui = meta.ui || {};
  meta.ui.openGroups = meta.ui.openGroups || {}; meta.ui.collapsedSections = meta.ui.collapsedSections || {}; meta.ui.trackByMission = meta.ui.trackByMission || {};
  meta.targetDate = meta.targetDate || (MD.meta && MD.meta.targetDate) || "2026-08-04";

  function migrateFromLegacy() {
    var old = load(SK_OLD, null), p = {}, oldDone = 0;
    if (old && typeof old === "object") Object.keys(old).forEach(function (n) {
      var o = old[n] || {}, rec = {};
      if (o.done) { rec.status = "done"; oldDone++; if (o.date) rec.doneDate = o.date; }
      if (o.review) rec.revise = true;
      if (Object.keys(rec).length) p["algo-pr-" + n] = rec;
    });
    var newDone = 0; Object.keys(p).forEach(function (k) { if (p[k].status === "done") newDone++; });
    return { progress: p, oldDone: oldDone, newDone: newDone };
  }
  function ip(id) { return progress[id] || {}; }
  function writeProgress(id, rec) {
    var keep = rec && ((rec.status && rec.status !== "todo") || rec.revise || rec.favorite || rec.notes || rec.url || rec.startSeconds != null);
    if (keep) progress[id] = rec; else delete progress[id];
    save(PK, progress);
  }

  /* ---------------- active view ---------------- */
  var activeMissionId = meta.ui.activeMission || "algo";
  var activeTrackId = null;
  function missionById(id) { for (var i = 0; i < MISSIONS.length; i++) if (MISSIONS[i].id === id) return MISSIONS[i]; return MISSIONS[0]; }
  function trackById(m, id) { for (var i = 0; i < m.tracks.length; i++) if (m.tracks[i].id === id) return m.tracks[i]; return m.tracks[0]; }
  function defaultTrackId(m) {
    if (meta.ui.trackByMission[m.id]) return meta.ui.trackByMission[m.id];
    if (m.id === "algo") return "algo-practice";
    return m.tracks[0].id;
  }
  function activeMission() { return missionById(activeMissionId); }
  function activeTrack() { var m = activeMission(); return trackById(m, activeTrackId || defaultTrackId(m)); }

  /* ---------------- ranks (global, scaled to grand total) ---------------- */
  var RANK_NAMES = ["Brute Forcer", "Looper", "Pointer Wrangler", "Stack Ranger", "Recursion Adept", "Graph Walker", "Tree Whisperer", "DP Alchemist", "Segment Sorcerer", "Heap Overlord", "ASCENDED"];
  var RANK_FRAC = [0, .03, .08, .16, .25, .37, .50, .64, .78, .92, 1.0];
  var RANKS = RANK_NAMES.map(function (n, i) { return { name: n, min: i === RANK_NAMES.length - 1 ? TOTAL : Math.round(RANK_FRAC[i] * TOTAL) }; });
  function rankOf(done) { var idx = 0; for (var i = 0; i < RANKS.length; i++) if (done >= RANKS[i].min) idx = i; return idx; }
  // original Algorithms ladder (for the Algorithms mission card)
  var ALGO_RANKS = [{ min: 0, name: "Brute Forcer" }, { min: 8, name: "Looper" }, { min: 22, name: "Pointer Wrangler" }, { min: 41, name: "Stack Ranger" }, { min: 65, name: "Recursion Adept" }, { min: 95, name: "Graph Walker" }, { min: 130, name: "Tree Whisperer" }, { min: 165, name: "DP Alchemist" }, { min: 200, name: "Segment Sorcerer" }, { min: 235, name: "Heap Overlord" }, { min: 255, name: "ASCENDED" }];
  function algoRankName(done) { var n = ALGO_RANKS[0].name; ALGO_RANKS.forEach(function (r) { if (done >= r.min) n = r.name; }); return n; }

  /* ---------------- achievements (existing + cross-mission) ---------------- */
  function trackPct(s, id) { var t = s.track[id]; return t && t.t ? t.d / t.t : 0; }
  function sectionDone(s, id) { var x = s.section[id]; return x && x.t > 0 && x.d === x.t; }
  var ACH = [
    { id: "first", icon: "🩸", name: "First Blood", desc: "Solve your first", test: function (s) { return s.done >= 1; } },
    { id: "f25", icon: "🎯", name: "Quarter Century", desc: "25 done", test: function (s) { return s.done >= 25; } },
    { id: "f100", icon: "💯", name: "Centurion", desc: "100 done", test: function (s) { return s.done >= 100; } },
    { id: "f200", icon: "🏆", name: "Double Century", desc: "200 done", test: function (s) { return s.done >= 200; } },
    { id: "easeall", icon: "🌱", name: "Easy Money", desc: "All Easy cleared", test: function (s) { return s.eT > 0 && s.eD === s.eT; } },
    { id: "hard10", icon: "🔥", name: "Hard Mode", desc: "10 Hard solved", test: function (s) { return s.hD >= 10; } },
    { id: "hard30", icon: "☠️", name: "Hard Boiled", desc: "30 Hard solved", test: function (s) { return s.hD >= 30; } },
    { id: "graphs", icon: "🕸️", name: "Graph Lord", desc: "Clear the Graphs phase", test: function (s) { return s.groupDoneById["P3"]; } },
    { id: "dp", icon: "🧠", name: "DP God", desc: "Clear the DP phase", test: function (s) { return s.groupDoneById["P5"]; } },
    { id: "s7", icon: "🌟", name: "On Fire", desc: "7-day streak", test: function (s) { return s.streak >= 7; } },
    { id: "s14", icon: "👑", name: "Unstoppable", desc: "14-day streak", test: function (s) { return s.streak >= 14; } },
    { id: "target", icon: "🎖️", name: "Daily Driver", desc: "Hit 5 in a day", test: function (s) { return s.bestDay >= DAILY_TARGET; } },
    // cross-mission
    { id: "polyglot", icon: "🧭", name: "Polyglot", desc: "Progress in every mission", test: function (s) { return MISSIONS.every(function (m) { return s.mission[m.id] && s.mission[m.id].d >= 1; }); } },
    { id: "backendboss", icon: "🖧", name: "Backend Boss", desc: "Finish Backend Learn", test: function (s) { return trackPct(s, "be-learn") >= 1; } },
    { id: "schemasmith", icon: "🗄️", name: "Schema Smith", desc: "Finish DBMS Practice", test: function (s) { return trackPct(s, "db-practice") >= 1; } },
    { id: "matrixmind", icon: "📐", name: "Matrix Mind", desc: "Finish Math-III Learn", test: function (s) { return trackPct(s, "ma-learn") >= 1; } },
    { id: "shipit", icon: "🚢", name: "Ship It", desc: "First LazyBull milestone", test: function (s) { return s.section["lb-b-core"] && s.section["lb-b-core"].d >= 1; } },
    { id: "backprop", icon: "🤖", name: "Backprop", desc: "Finish Karpathy", test: function (s) { return sectionDone(s, "by-l-karpathy"); } },
    { id: "frontrunner", icon: "🏃", name: "Front-Runner", desc: "A course mission >50% before deadline", test: function (s) { var before = today() <= meta.targetDate; if (!before) return false; return ["backend", "dbms", "math", "lazybull", "beyond"].some(function (id) { var m = s.mission[id]; return m && m.t && m.d / m.t > 0.5; }); } },
    { id: "all", icon: "🚀", name: "Ascended", desc: "Everything 100%", test: function (s) { return s.done === s.total && s.total > 0; } }
  ];

  /* ---------------- dates ---------------- */
  function dstr(d) { var z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }
  function today() { return dstr(new Date()); }
  function parseISO(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function prettyDate(s) { return parseISO(s).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }); }
  function weekdayName(s) { return parseISO(s).toLocaleDateString(undefined, { weekday: "long" }); }
  function dayDiff(a, b) { return Math.round((parseISO(a) - parseISO(b)) / 86400000); }
  function currentWeek() {
    if (!SCHED) return 1;
    var d = dayDiff(today(), SCHED.summerStart);
    return Math.max(1, Math.min(SCHED.weeks, Math.floor(d / 7) + 1));
  }

  /* ---------------- stats ---------------- */
  function computeStats() {
    var s = { total: 0, done: 0, doing: 0, revise: 0, favorite: 0, eD: 0, eT: 0, mD: 0, mT: 0, hD: 0, hT: 0, group: {}, section: {}, mission: {}, track: {}, groupDoneById: {}, groupsDone: 0, streak: 0, todayN: 0, weekN: 0, bestDay: 0, dates: {} };
    var perDay = {}, tday = today(), wa = new Date(); wa.setDate(wa.getDate() - 6); var waS = dstr(wa);
    ALL_ITEMS.forEach(function (it) {
      s.total++;
      var gId = it._group ? it._group.id : null, secId = it._section.id, mId = it._mission.id, tId = it._track.id;
      if (gId) { if (!s.group[gId]) s.group[gId] = { d: 0, t: 0 }; s.group[gId].t++; }
      if (!s.section[secId]) s.section[secId] = { d: 0, t: 0 }; s.section[secId].t++;
      if (!s.mission[mId]) s.mission[mId] = { d: 0, t: 0 }; s.mission[mId].t++;
      if (!s.track[tId]) s.track[tId] = { d: 0, t: 0 }; s.track[tId].t++;
      if (it.difficulty === "E") s.eT++; else if (it.difficulty === "M") s.mT++; else if (it.difficulty === "H") s.hT++;
      var st = ip(it.id);
      if (st.revise) s.revise++;
      if (st.favorite) s.favorite++;
      if (st.status === "doing") s.doing++;
      if (st.status === "done") {
        s.done++;
        if (gId) s.group[gId].d++; s.section[secId].d++; s.mission[mId].d++; s.track[tId].d++;
        if (it.difficulty === "E") s.eD++; else if (it.difficulty === "M") s.mD++; else if (it.difficulty === "H") s.hD++;
        if (st.doneDate) { perDay[st.doneDate] = (perDay[st.doneDate] || 0) + 1; s.dates[st.doneDate] = (s.dates[st.doneDate] || 0) + 1; if (st.doneDate === tday) s.todayN++; if (st.doneDate >= waS) s.weekN++; }
      }
    });
    Object.keys(s.group).forEach(function (g) { var x = s.group[g]; var d = x.t > 0 && x.d === x.t; s.groupDoneById[g] = d; if (d) s.groupsDone++; });
    for (var k in perDay) if (perDay[k] > s.bestDay) s.bestDay = perDay[k];
    var cur = new Date(); if (!perDay[today()]) cur.setDate(cur.getDate() - 1);
    while (perDay[dstr(cur)]) { s.streak++; cur.setDate(cur.getDate() - 1); }
    s.pace = s.weekN / 7;
    return s;
  }

  /* ---------------- num anim ---------------- */
  function animateNum(el, to, opts) {
    opts = opts || {}; var from = parseFloat(el.getAttribute("data-v")) || 0;
    if (from === to) { el.textContent = (opts.suffix ? to + opts.suffix : to); el.setAttribute("data-v", to); return; }
    var dur = opts.dur || 700, start = null;
    function step(ts) { if (!start) start = ts; var p = Math.min((ts - start) / dur, 1), e = 1 - Math.pow(1 - p, 3), v = Math.round(from + (to - from) * e); el.textContent = opts.suffix ? v + opts.suffix : v; if (p < 1) requestAnimationFrame(step); else { el.textContent = opts.suffix ? to + opts.suffix : to; el.setAttribute("data-v", to); } }
    requestAnimationFrame(step);
  }

  /* ---------------- refs ---------------- */
  var $ = function (id) { return document.getElementById(id); };
  var roadmapEl = $("roadmap");
  var itemEls = {}, sectionEls = {}, groupEls = {};
  var CHECK_SVG = '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------------- row renderer ---------------- */
  // ---- video deep-link mechanism ----
  function isYouTube(u) { return /(?:youtube\.com|youtu\.be)/i.test(u); }
  function buildVideoHref(url, secs) {
    if (!url) return "";
    if (secs && secs > 0 && isYouTube(url) && !/[?&]t=/.test(url)) {
      return url + (url.indexOf("?") >= 0 ? "&" : "?") + "t=" + Math.round(secs) + "s";
    }
    return url; // non-YouTube / unknown host / no timestamp → as-is
  }
  // effective values: per-item user override (progress) → seeded item url → section base url
  function effUrl(it) { return ip(it.id).url || (it.urls && it.urls.primary) || (it._section && it._section.baseUrl) || ""; }
  function effStart(it) { var s = ip(it.id).startSeconds; return s != null ? s : (it.startSeconds != null ? it.startSeconds : null); }
  function fmtTime(s) { s = Math.max(0, Math.round(s)); var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60, pad = function (n) { return (n < 10 ? "0" : "") + n; }; return h > 0 ? h + ":" + pad(m) + ":" + pad(x) : m + ":" + pad(x); }
  function parseTime(str) { str = (str || "").trim(); if (!str) return null; if (/^\d+$/.test(str)) return +str; if (!/^\d{1,2}(:\d{1,2}){1,2}$/.test(str)) return null; var p = str.split(":").map(Number); if (p.some(isNaN)) return null; if (p.length === 2) return p[0] * 60 + p[1]; if (p.length === 3) return p[0] * 3600 + p[1] * 60 + p[2]; return null; }

  function videoControls(it) {
    var url = effUrl(it), start = effStart(it);
    if (!url) return '<button class="prob__addlink" data-act="addlink" title="Add a video link">+ link</button>';
    var t = '<button class="prob__time' + (start != null ? ' is-set' : '') + '" data-act="settime" title="Set start time (mm:ss)">' + (start != null ? fmtTime(start) : '⏲') + '</button>';
    var play = '<a class="prob__lc prob__play" href="' + esc(buildVideoHref(url, start)) + '" target="_blank" rel="noopener" title="Play from start time">▶</a>';
    return t + play;
  }
  function linkBtn(it, label) {
    var url = effUrl(it);
    if (url) return '<a class="prob__lc" href="' + esc(url) + '" target="_blank" rel="noopener" title="Open">' + label + '</a>';
    return '<button class="prob__addlink" data-act="addlink" title="Add a link">+ link</button>';
  }
  function ctrls(it) {
    return '<button class="prob__r" data-act="revise" title="Mark for revision">R</button>' +
           '<button class="prob__star" data-act="fav" title="Favorite">★</button>';
  }
  function head() { return '<button class="prob__dot" data-act="status" title="Cycle to-do → doing → done"></button><button class="prob__check" data-act="check" aria-label="Mark done" title="Mark done">' + CHECK_SVG + '</button>'; }

  function renderItemHTML(it) {
    var st = ip(it.id);
    if (it.type === "problem") {
      return head() +
        '<span class="prob__num">' + (it.num != null ? it.num : "") + '</span>' +
        '<div class="prob__main"><div class="prob__title">' + esc(it.title) + '</div>' +
          (it.hint ? '<span class="prob__hint">' + esc(it.hint) + '</span>' : '') +
          (it.premium ? '<span class="prob__premium">🔒 premium</span>' : '') + '</div>' +
        '<span class="prob__diff diff-' + it.difficulty + '">' + it.difficulty + '</span>' +
        ctrls(it) + linkBtn(it, "LC");
    }
    if (it.type === "video") {
      return head() +
        '<span class="prob__badge badge-video">▶</span>' +
        '<div class="prob__main"><div class="prob__title">' + esc(it.title) + '</div>' +
          '<span class="prob__src">' + esc(it.source || "") + '</span>' +
          (it.duration ? '<span class="prob__dur">' + esc(it.duration) + '</span>' : '') + '</div>' +
        ctrls(it) + videoControls(it);
    }
    if (it.type === "lab") {
      return head() +
        '<span class="prob__badge badge-lab">LAB</span>' +
        '<div class="prob__main"><div class="prob__title">' + esc(it.title) + '</div>' +
          '<span class="prob__src">' + esc(it.source || "") + '</span></div>' +
        ctrls(it) + linkBtn(it, "↗");
    }
    if (it.type === "milestone") {
      var subs = it.subtasks || [];
      var doneN = subs.filter(function (su) { return ip(su.id).status === "done"; }).length;
      var subHTML = subs.length ? '<ul class="subtasks">' + subs.map(function (su) {
        return '<li class="subtask' + (ip(su.id).status === "done" ? " is-done" : "") + '" data-act="subtask" data-sub="' + su.id + '"><span class="subtask__box"></span>' + esc(su.title) + '</li>';
      }).join("") + '</ul>' : "";
      return head() +
        '<span class="prob__badge badge-build">BUILD</span>' +
        '<div class="prob__main"><div class="prob__title">' + esc(it.title) +
          (subs.length ? ' <span class="prob__subcount">' + doneN + '/' + subs.length + '</span>' : '') + '</div>' +
          subHTML + '</div>' +
        ctrls(it) + linkBtn(it, "↗");
    }
    return head() + '<div class="prob__main"><div class="prob__title">' + esc(it.title) + '</div></div>' + ctrls(it);
  }

  /* ---------------- build active track ---------------- */
  function buildTrack(track, host) {
    var order = [], byGroup = {};
    track.sections.forEach(function (sec) { var gid = sec.group ? sec.group.id : "_flat"; if (!byGroup[gid]) { byGroup[gid] = { group: sec.group, sections: [] }; order.push(gid); } byGroup[gid].sections.push(sec); });
    order.forEach(function (gid) {
      var bucket = byGroup[gid], sectionHost = host;
      if (bucket.group) {
        var ph = bucket.group, phase = document.createElement("section");
        phase.className = "phase"; phase.style.setProperty("--acc", ph.accent); phase.dataset.group = ph.id;
        var headEl = document.createElement("div"); headEl.className = "phase__head";
        headEl.innerHTML = '<span class="phase__id">' + esc(ph.id) + '</span><div class="phase__titles"><h2 class="phase__name">' + esc(ph.name) + (ph.tag ? ' <span class="phase__tag">' + esc(ph.tag) + '</span>' : '') + '</h2>' + (ph.blurb ? '<p class="phase__blurb">' + esc(ph.blurb) + '</p>' : '') + '</div><div class="phase__meter"><div class="phase__pcttxt"><b data-pd>0</b>/<span data-pt>0</span></div><div class="phase__bar"><div class="phase__barfill"></div></div></div><span class="phase__chev">▼</span>';
        var body = document.createElement("div"); body.className = "phase__body";
        phase.appendChild(headEl); phase.appendChild(body); host.appendChild(phase);
        headEl.querySelector("[data-pt]").textContent = bucket.sections.reduce(function (a, sc) { return a + sc.items.length; }, 0);
        groupEls[ph.id] = { root: phase, body: body, barfill: headEl.querySelector(".phase__barfill"), pd: headEl.querySelector("[data-pd]") };
        (function (id, el) { headEl.addEventListener("click", function () { var o = el.classList.toggle("is-open"); meta.ui.openGroups[id] = o; save(MK, meta); }); })(ph.id, phase);
        sectionHost = body;
      }
      bucket.sections.forEach(function (sec) { buildSection(sec, sectionHost); });
    });
  }
  function buildSection(sec, host) {
    var topic = document.createElement("div"); topic.className = "topic"; topic.dataset.section = sec.id;
    var thead = document.createElement("div"); thead.className = "topic__head";
    thead.innerHTML = '<span class="topic__id">' + esc(sec.shortId || sec.id) + '</span><span class="topic__name">' + esc(sec.name) + '</span>' + (sec.note ? '<span class="topic__note">' + esc(sec.note) + '</span>' : '') + (sec.targetWeek ? '<span class="topic__wk">Wk ' + sec.targetWeek + '</span>' : '') + '<span class="topic__meter"><span class="topic__ring">0%</span><span class="topic__count">0/' + sec.items.length + '</span><span class="topic__chev">▼</span></span>';
    var grid = document.createElement("div"); grid.className = "problems";
    sec.items.forEach(function (it) { var el = document.createElement("div"); el.className = "prob prob--" + it.type; el.dataset.id = it.id; el.innerHTML = renderItemHTML(it); grid.appendChild(el); itemEls[it.id] = el; });
    topic.appendChild(thead); topic.appendChild(grid); host.appendChild(topic);
    sectionEls[sec.id] = { root: topic, count: thead.querySelector(".topic__count"), ring: thead.querySelector(".topic__ring"), group: sec.group ? sec.group.id : "_flat" };
    if (!sec.items.length) { grid.innerHTML = '<div class="topic__empty">— nothing here yet (add your own) —</div>'; }
    (function (id, el) { thead.addEventListener("click", function () { var c = el.classList.toggle("is-collapsed"); meta.ui.collapsedSections[id] = c; save(MK, meta); }); })(sec.id, topic);
  }

  function renderActiveTrack() {
    itemEls = {}; sectionEls = {}; groupEls = {};
    roadmapEl.innerHTML = "";
    var track = activeTrack();
    buildTrack(track, roadmapEl);
    // hide difficulty filter when this track has no graded problems
    var hasDiff = track.sections.some(function (sc) { return sc.items.some(function (it) { return it.difficulty; }); });
    $("diffFilter").style.display = hasDiff ? "" : "none";
    if (!hasDiff) { fDiff = "all"; $("diffFilter").querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("is-active", x.dataset.diff === "all"); }); }
    applyOpenState();
  }

  function rowClasses(id) {
    var el = itemEls[id]; if (!el) return; var st = ip(id);
    el.classList.toggle("is-done", st.status === "done");
    el.classList.toggle("is-doing", st.status === "doing");
    el.classList.toggle("is-review", !!st.revise);
    el.classList.toggle("is-fav", !!st.favorite);
  }
  function applyStateToDOM() { ALL_ITEMS.forEach(function (it) { if (itemEls[it.id]) rowClasses(it.id); }); }
  function applyOpenState() {
    Object.keys(groupEls).forEach(function (g) { var o = meta.ui.openGroups.hasOwnProperty(g) ? meta.ui.openGroups[g] : true; groupEls[g].root.classList.toggle("is-open", o); });
    Object.keys(sectionEls).forEach(function (s) { sectionEls[s].root.classList.toggle("is-collapsed", !!meta.ui.collapsedSections[s]); });
  }

  /* ---------------- mission grid + band ---------------- */
  function renderMissionGrid(s) {
    var host = $("missionGrid");
    if (!host.children.length) {
      MISSIONS.forEach(function (m) {
        var b = document.createElement("button");
        b.className = "mcard"; b.dataset.mission = m.id; b.style.setProperty("--acc", m.accent);
        b.innerHTML = '<div class="mcard__top"><span class="mcard__icon">' + m.icon + '</span><span class="mcard__pct">0%</span></div><div class="mcard__name">' + esc(m.name) + '</div><div class="mcard__bar"><div class="mcard__fill"></div></div><div class="mcard__meta"><span class="mcard__count">0/0</span><span class="mcard__wk">' + esc(m.weekRange) + '</span></div>';
        b.addEventListener("click", function () { setActiveMission(m.id, true); });
        host.appendChild(b);
      });
    }
    MISSIONS.forEach(function (m) {
      var ms = s.mission[m.id] || { d: 0, t: 0 }, pct = ms.t ? Math.round(ms.d / ms.t * 100) : 0;
      var b = host.querySelector('.mcard[data-mission="' + m.id + '"]');
      b.querySelector(".mcard__pct").textContent = pct + "%";
      b.querySelector(".mcard__fill").style.width = pct + "%";
      b.querySelector(".mcard__count").textContent = ms.d + "/" + ms.t;
      b.classList.toggle("is-active", m.id === activeMissionId);
    });
  }
  function renderBand(s) {
    var m = activeMission();
    $("bandIcon").textContent = m.icon; $("bandIcon").parentNode.parentNode.style.setProperty("--acc", m.accent);
    $("bandName").textContent = m.name; $("bandTagline").textContent = m.tagline;
    var tabs = $("trackTabs"); tabs.innerHTML = "";
    m.tracks.forEach(function (tr) {
      var ts = s.track[tr.id] || { d: 0, t: 0 }, pct = ts.t ? Math.round(ts.d / ts.t * 100) : 0;
      var b = document.createElement("button");
      b.className = "ttab" + (tr.id === activeTrack().id ? " is-active" : "");
      b.dataset.track = tr.id;
      b.innerHTML = esc(tr.name) + ' <span class="ttab__pct">' + ts.d + '/' + ts.t + '</span>';
      b.addEventListener("click", function () { setActiveTrack(tr.id); });
      tabs.appendChild(b);
    });
  }
  function setActiveMission(id, scroll) {
    activeMissionId = id; meta.ui.activeMission = id;
    activeTrackId = defaultTrackId(activeMission()); save(MK, meta);
    renderActiveTrack(); applyStateToDOM(); var s = refreshAll({ silent: true }); applyFilters();
    renderBand(s); renderMissionGrid(s);
    if (scroll) $("missionBand").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function setActiveTrack(id) {
    activeTrackId = id; meta.ui.trackByMission[activeMissionId] = id; save(MK, meta);
    renderActiveTrack(); applyStateToDOM(); var s = refreshAll({ silent: true }); applyFilters(); renderBand(s);
  }

  /* ---------------- dashboard ---------------- */
  var ringFill = $("ringFill"), RING_C = 603.18;
  function renderDashboard(s) {
    var pct = s.total ? Math.round(s.done / s.total * 100) : 0;
    ringFill.style.strokeDashoffset = RING_C * (1 - (s.total ? s.done / s.total : 0));
    animateNum($("ringPct"), pct, { suffix: "%" }); animateNum($("ringDone"), s.done); $("ringTotal").textContent = s.total;
    var ri = rankOf(s.done), cur = RANKS[ri], next = RANKS[ri + 1];
    $("rankName").textContent = cur.name;
    if (next) { var span = next.min - cur.min, prog = span > 0 ? Math.min((s.done - cur.min) / span, 1) : 1; $("xpFill").style.width = prog * 100 + "%"; $("xpText").textContent = (s.done - cur.min) + " / " + span + " XP"; $("rankNext").textContent = (next.min - s.done) + " more → " + next.name; }
    else { $("xpFill").style.width = "100%"; $("xpText").textContent = "MAX"; $("rankNext").textContent = "Peak reached. Legend."; }
    diffRow("d-e", "EASY", s.eD, s.eT); diffRow("d-m", "MED", s.mD, s.mT); diffRow("d-h", "HARD", s.hD, s.hT);
    animateNum($("streakNum"), s.streak); animateNum($("todayNum"), s.todayN); animateNum($("weekNum"), s.weekN);
    $("todayTarget").textContent = DAILY_TARGET; $("todayPct").textContent = Math.min(Math.round(s.todayN / DAILY_TARGET * 100), 100) + "%";
    renderMissionBarsCard(s); renderHeatmap(s); renderBadges(s);
    renderToday(); renderPace(s);
  }
  function diffRow(cls, label, d, t) {
    var host = $("diffRows"), row = host.querySelector("." + cls);
    if (!row) { row = document.createElement("div"); row.className = "diffrow " + cls; row.innerHTML = '<span class="diffrow__tag">' + label + '</span><div class="diffrow__track"><div class="diffrow__fill"></div></div><span class="diffrow__num"></span>'; host.appendChild(row); }
    row.querySelector(".diffrow__fill").style.width = (t ? d / t * 100 : 0) + "%"; row.querySelector(".diffrow__num").textContent = d + " / " + t;
  }
  function renderMissionBarsCard(s) {
    var host = $("phaseBars");
    if (!host.children.length) {
      MISSIONS.forEach(function (m) {
        var row = document.createElement("div"); row.className = "pbar"; row.dataset.mission = m.id;
        row.innerHTML = '<span class="pbar__name" style="color:' + m.accent + '">' + m.icon + ' ' + esc(m.name) + '</span><div class="pbar__track"><div class="pbar__fill" style="background:' + m.accent + ';box-shadow:0 0 10px ' + m.accent + '"></div></div><span class="pbar__num"></span>';
        row.addEventListener("click", function () { setActiveMission(m.id, true); });
        host.appendChild(row);
      });
    }
    MISSIONS.forEach(function (m) { var ms = s.mission[m.id] || { d: 0, t: 0 }, row = host.querySelector('.pbar[data-mission="' + m.id + '"]'); row.querySelector(".pbar__fill").style.width = (ms.t ? ms.d / ms.t * 100 : 0) + "%"; row.querySelector(".pbar__num").textContent = ms.d + "/" + ms.t; });
  }
  function renderHeatmap(s) {
    var host = $("heatmap"); host.innerHTML = ""; var weeks = 18, end = new Date(), dow = end.getDay(), start = new Date(end); start.setDate(end.getDate() - dow - (weeks - 1) * 7); var tdy = today();
    for (var w = 0; w < weeks; w++) for (var d = 0; d < 7; d++) { var cell = new Date(start); cell.setDate(start.getDate() + w * 7 + d); var ds = dstr(cell); var div = document.createElement("div"); div.className = "heatcell"; if (ds > tdy) { div.style.visibility = "hidden"; host.appendChild(div); continue; } var c = s.dates[ds] || 0; div.setAttribute("data-l", lvl(c)); if (ds === tdy) div.setAttribute("data-today", "1"); div.title = c + " done · " + prettyDate(ds); host.appendChild(div); }
    var key = $("heatKey"); if (!key.children.length) key.innerHTML = 'less <i data-l="0" class="heatcell"></i><i data-l="1" class="heatcell"></i><i data-l="2" class="heatcell"></i><i data-l="3" class="heatcell"></i><i data-l="4" class="heatcell"></i> more';
  }
  function lvl(c) { if (!c) return 0; if (c === 1) return 1; if (c <= 3) return 2; if (c <= 5) return 3; return 4; }
  function renderBadges(s) {
    var host = $("badges");
    if (!host.children.length) ACH.forEach(function (a) { var b = document.createElement("div"); b.className = "badge"; b.dataset.id = a.id; b.innerHTML = '<span class="badge__icon">' + a.icon + '</span><span class="badge__txt"><b>' + esc(a.name) + '</b><span>' + esc(a.desc) + '</span></span>'; host.appendChild(b); });
    var u = 0; ACH.forEach(function (a) { var b = host.querySelector('.badge[data-id="' + a.id + '"]'), on = !!a.test(s); if (on) u++; b.classList.toggle("is-unlocked", on); });
    $("achCount").textContent = u + " / " + ACH.length;
  }
  function renderMeters(s) {
    ALGO_GROUPS.forEach(function (g) {
      var ge = groupEls[g.id];
      if (ge) { var gs = s.group[g.id] || { d: 0, t: 0 }; ge.barfill.style.width = (gs.t ? gs.d / gs.t * 100 : 0) + "%"; ge.pd.textContent = gs.d; }
    });
    Object.keys(sectionEls).forEach(function (sid) {
      var se = sectionEls[sid], ss = s.section[sid] || { d: 0, t: 0 }, pct = ss.t ? Math.round(ss.d / ss.t * 100) : 0;
      se.ring.textContent = pct + "%"; se.count.textContent = ss.d + "/" + ss.t;
      var acc = (ITEM_BY_ID, sectionAccent(sid));
      se.ring.style.color = pct === 100 ? "var(--easy)" : acc;
    });
  }
  function sectionAccent(sid) {
    for (var i = 0; i < ALL_ITEMS.length; i++) if (ALL_ITEMS[i]._section.id === sid) return ALL_ITEMS[i]._mission.accent || "var(--cyan)";
    return "var(--cyan)";
  }

  /* ---------------- TODAY agenda ---------------- */
  function renderToday() {
    var host = $("todayPlan"), label = $("todayDate"), tdy = today();
    if (!SCHED) { host.innerHTML = ""; return; }
    var wk = currentWeek(), wm = SCHED.weekMeta[wk - 1];
    label.textContent = weekdayName(tdy) + " · " + prettyDate(tdy) + " · Wk " + wk + (wm ? " " + wm.title : "");
    var day = SCHED.days[tdy], rows = [];
    if (tdy < SCHED.summerStart) {
      var n = dayDiff(SCHED.summerStart, tdy);
      host.innerHTML = '<div class="agenda__pre">🚀 Launch in <b>' + n + ' day' + (n === 1 ? '' : 's') + '</b> — Week 1: <b>' + esc(SCHED.weekMeta[0].title) + '</b>. Line up your first set.</div>';
      return;
    }
    if (!day) { host.innerHTML = '<div class="agenda__pre">No scheduled block today — buffer / rest. ' + (tdy > "2026-08-07" ? "Summer plan complete — semester mode. 🎓" : "Light upsolve if you want.") + '</div>'; return; }
    if (day.rest) { host.innerHTML = '<div class="agenda__rest">😴 <b>REST DAY</b> — light only: upsolve 1–2 you struggled with, skim the week\'s notes.' + (day.note ? ' <span class="muted">(' + esc(day.note) + ')</span>' : '') + '</div>'; return; }
    var b = SCHED.dailyBudget || {};
    if (day.dsa) rows.push(line("DSA", "#22d3ee", esc(day.dsa.topic) + ' <b>×' + day.dsa.count + '</b>', b.dsa));
    if (day.math) rows.push(line("MATH", "#fbbf24", esc(day.math), b.math));
    if (day.build) rows.push(line("BUILD", "#fb7185", esc(day.build), b.build));
    if (day.dbms) rows.push(line("DBMS", "#34d399", esc(day.dbms), b.dbms));
    if (day.stretch) rows.push(line("STRETCH", "#60a5fa", esc(day.stretch), ""));
    if (day.note) rows.push('<div class="agenda__note">' + esc(day.note) + '</div>');
    host.innerHTML = rows.join("");
  }
  function line(tag, color, txt, budget) { return '<div class="agenda__line"><span class="agenda__tag" style="color:' + color + ';border-color:' + color + '">' + tag + '</span><span class="agenda__txt">' + txt + '</span>' + (budget ? '<span class="agenda__bud">' + budget + '</span>' : '') + '</div>'; }

  /* ---------------- pace vs target ---------------- */
  function renderPace(s) {
    var ti = $("targetInput"); if (ti && !ti.value) ti.value = meta.targetDate;
    var statusEl = $("paceStatus"), detailEl = $("paceDetail"), valveEl = $("releaseValve");
    var remaining = s.total - s.done, daysLeft = Math.max(0, dayDiff(meta.targetDate, today()));
    $("paceCard").classList.remove("pace--green", "pace--amber", "pace--red");
    if (remaining <= 0) { statusEl.textContent = "DONE ✓"; detailEl.textContent = "every mission conquered"; $("paceCard").classList.add("pace--green"); valveEl.hidden = true; return; }
    var reqPerDay = daysLeft > 0 ? (remaining / daysLeft) : remaining;
    var reqTxt = "need ~" + (Math.round(reqPerDay * 10) / 10) + "/day · " + remaining + " left · " + daysLeft + "d to " + prettyDate(meta.targetDate);
    if (s.pace <= 0) { statusEl.textContent = "SET THE PACE"; statusEl.className = "pace__status"; detailEl.textContent = reqTxt; $("paceCard").classList.add("pace--amber"); valveEl.hidden = true; return; }
    var ratio = reqPerDay > 0 ? s.pace / reqPerDay : 2;
    var cls, label;
    if (ratio >= 1) { cls = "pace--green"; label = "AHEAD / ON TRACK"; }
    else if (ratio >= 0.75) { cls = "pace--amber"; label = "SLIGHTLY BEHIND"; }
    else { cls = "pace--red"; label = "BEHIND"; }
    statusEl.textContent = label; detailEl.textContent = "pace " + (Math.round(s.pace * 10) / 10) + "/day · " + reqTxt;
    $("paceCard").classList.add(cls);
    if ((cls === "pace--amber" || cls === "pace--red") && SCHED && SCHED.releaseValve) {
      valveEl.hidden = false;
      valveEl.innerHTML = '<b>Release valve:</b> ' + SCHED.releaseValve.order.map(function (o, i) { return (i + 1) + ') ' + esc(o); }).join(' → ') + ' <span class="muted">' + esc(SCHED.releaseValve.never) + '</span>';
    } else valveEl.hidden = true;
  }

  /* ---------------- THIS WEEK ---------------- */
  function renderThisWeek() {
    var panel = $("thisWeekPanel"), wk = currentWeek(), wm = SCHED ? SCHED.weekMeta[wk - 1] : null;
    var byMission = {};
    ALL_ITEMS.forEach(function (it) { if (it.targetWeek === wk) { (byMission[it._mission.id] = byMission[it._mission.id] || []).push(it); } });
    var html = '<div class="tw__head"><span class="tw__wk">WEEK ' + wk + '</span><span class="tw__title">' + (wm ? esc(wm.title) : "") + '</span>' + (wm ? '<span class="tw__chk">🎯 ' + esc(wm.checkpoint) + '</span>' : '') + '<button class="tw__close" id="twClose">✕</button></div>';
    if (wm && wm.hard) html += '<div class="tw__hard">⚠ Hard week — the lighter tracks are deliberately easy. Watch the pace indicator.</div>';
    var any = false;
    MISSIONS.forEach(function (m) {
      var items = byMission[m.id]; if (!items || !items.length) return; any = true;
      html += '<div class="tw__mission" style="--acc:' + m.accent + '"><div class="tw__mname">' + m.icon + ' ' + esc(m.name) + '</div><div class="tw__items">';
      items.forEach(function (it) { var st = ip(it.id); var cls = st.status === "done" ? "is-done" : st.status === "doing" ? "is-doing" : ""; html += '<div class="tw__item ' + cls + '" data-jump="' + it.id + '"><span class="tw__box"></span>' + (it.num != null ? '<span class="tw__num">' + it.num + '</span>' : '') + esc(it.title) + (it.difficulty ? ' <span class="tw__d diff-' + it.difficulty + '">' + it.difficulty + '</span>' : '') + '</div>'; });
      html += '</div></div>';
    });
    if (!any) html += '<div class="tw__empty">No week-' + wk + ' items tagged. (DSA counts are guidance — pull from the current phase.)</div>';
    panel.innerHTML = html;
    $("twClose").addEventListener("click", function () { panel.hidden = true; });
    panel.querySelectorAll(".tw__item[data-jump]").forEach(function (el) {
      el.addEventListener("click", function () { jumpToItem(el.dataset.jump); });
    });
  }
  function jumpToItem(id) {
    var it = ITEM_BY_ID[id]; if (!it) return;
    if (it._mission.id !== activeMissionId || it._track.id !== activeTrack().id) {
      activeMissionId = it._mission.id; meta.ui.activeMission = activeMissionId;
      activeTrackId = it._track.id; meta.ui.trackByMission[activeMissionId] = activeTrackId; save(MK, meta);
      renderActiveTrack(); applyStateToDOM(); var s = refreshAll({ silent: true }); applyFilters(); renderBand(s); renderMissionGrid(s);
    }
    $("thisWeekPanel").hidden = true;
    var el = itemEls[id]; if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); setTimeout(function () { el.classList.remove("flash"); }, 1400); }
  }

  /* ---------------- gamification ---------------- */
  function checkProgressEvents(s) {
    var ri = rankOf(s.done);
    if (ri > (meta.rankIdx || 0)) { meta.rankIdx = ri; save(MK, meta); showRankUp(RANKS[ri].name); bigConfetti(); }
    else if (ri < (meta.rankIdx || 0)) { meta.rankIdx = ri; save(MK, meta); }
    ACH.forEach(function (a) {
      var on = !!a.test(s), had = meta.unlocked.indexOf(a.id) >= 0;
      if (on && !had) { meta.unlocked.push(a.id); save(MK, meta); var b = $("badges").querySelector('.badge[data-id="' + a.id + '"]'); if (b) { b.classList.add("pop"); setTimeout(function () { b.classList.remove("pop"); }, 700); } toast(a.icon + "  ACHIEVEMENT — " + a.name); }
      else if (!on && had) { meta.unlocked.splice(meta.unlocked.indexOf(a.id), 1); save(MK, meta); }
    });
  }
  function refreshAll(opts) { var s = computeStats(); renderDashboard(s); renderMeters(s); renderMissionGrid(s); if (!opts || !opts.silent) checkProgressEvents(s); return s; }

  /* ---------------- filtering ---------------- */
  var fSearch = "", fDiff = "all", fStatus = "all";
  function filtersActive() { return fSearch !== "" || fDiff !== "all" || fStatus !== "all"; }
  function applyFilters() {
    var active = filtersActive(), term = fSearch, track = activeTrack(), visTotal = 0, groupVis = {};
    track.sections.forEach(function (sec) {
      var secVis = 0;
      sec.items.forEach(function (it) {
        var el = itemEls[it.id]; if (!el) return; var st = ip(it.id);
        var mDiff = fDiff === "all" || it.difficulty === fDiff;
        var mStatus = fStatus === "all" || (fStatus === "todo" && st.status !== "done" && st.status !== "doing") || (fStatus === "doing" && st.status === "doing") || (fStatus === "done" && st.status === "done") || (fStatus === "revise" && !!st.revise) || (fStatus === "favorite" && !!st.favorite);
        var hay = ((it.num != null ? it.num : "") + " " + it.title + " " + (it.hint || "") + " " + (it.source || "") + " " + it._section.name + " " + (it._group ? it._group.name : "") + " " + (it.urls && it.urls.primary || "")).toLowerCase();
        var mSearch = term === "" || hay.indexOf(term) >= 0;
        var vis = mDiff && mStatus && mSearch; el.classList.toggle("is-hidden", !vis); if (vis) { secVis++; visTotal++; }
      });
      var se = sectionEls[sec.id]; if (se) se.root.style.display = secVis === 0 ? "none" : "";
      var gid = sec.group ? sec.group.id : "_flat"; groupVis[gid] = (groupVis[gid] || 0) + secVis;
    });
    Object.keys(groupEls).forEach(function (g) { var n = groupVis[g] || 0; groupEls[g].root.style.display = n === 0 ? "none" : ""; if (active && n > 0) groupEls[g].root.classList.add("is-open"); });
    if (!active) applyOpenState();
    var totalInTrack = track.sections.reduce(function (a, sc) { return a + sc.items.length; }, 0);
    $("resultCount").textContent = active ? "▸ showing " + visTotal + " of " + totalInTrack + " in " + activeMission().name + " · " + track.name : "";
  }

  /* ---------------- interactions ---------------- */
  function afterChange(id, opts) { rowClasses(id); var s = refreshAll(opts); applyFilters(); return s; }
  function toggleDone(id) {
    var r = Object.assign({}, ip(id));
    if (r.status === "done") { r.status = "todo"; delete r.doneDate; }
    else { r.status = "done"; r.doneDate = today(); }
    writeProgress(id, r);
    if (r.status === "done") { var el = itemEls[id]; burstAt(el.querySelector(".prob__check")); var ph = ["NICE.", "+1", "CLEAN.", "LOCKED IN.", "ONE DOWN.", "KEEP GOING.", "DONE.", "MOMENTUM."]; toast(ph[Math.floor(Math.random() * ph.length)]); }
    afterChange(id);
  }
  function cycleStatus(id) {
    var r = Object.assign({}, ip(id)), cur = r.status || "todo";
    if (cur === "todo") { r.status = "doing"; }
    else if (cur === "doing") { r.status = "done"; r.doneDate = today(); burstAt(itemEls[id].querySelector(".prob__check")); }
    else { r.status = "todo"; delete r.doneDate; }
    writeProgress(id, r); afterChange(id);
  }
  function toggleRevise(id) { var r = Object.assign({}, ip(id)); r.revise = !r.revise; writeProgress(id, r); rowClasses(id); refreshAll({ silent: true }); if (fStatus === "revise") applyFilters(); }
  function toggleFav(id) { var r = Object.assign({}, ip(id)); r.favorite = !r.favorite; writeProgress(id, r); rowClasses(id); refreshAll({ silent: true }); if (fStatus === "favorite") applyFilters(); }
  function addLink(id) {
    var it = ITEM_BY_ID[id]; var u = prompt("Paste a link for:\n" + it.title + (it.type === "video" ? "\n(YouTube links support a start time)" : ""), ip(id).url || "");
    if (u === null) return; u = u.trim();
    var r = Object.assign({}, ip(id)); if (u) r.url = u; else delete r.url; writeProgress(id, r);
    itemEls[id].innerHTML = renderItemHTML(it); rowClasses(id); toast(u ? "🔗 link saved" : "link removed");
  }
  function setTime(id) {
    var it = ITEM_BY_ID[id];
    if (!effUrl(it)) { toast("add a link first"); return; }
    var cur = effStart(it);
    var v = prompt("Start time for:\n" + it.title + "\n\nFormat: mm:ss  or  h:mm:ss  (blank to clear)", cur != null ? fmtTime(cur) : "");
    if (v === null) return; v = v.trim();
    var r = Object.assign({}, ip(id));
    if (v === "") { delete r.startSeconds; }
    else { var secs = parseTime(v); if (secs == null) { toast("⚠ use mm:ss or h:mm:ss"); return; } r.startSeconds = secs; }
    writeProgress(id, r); itemEls[id].innerHTML = renderItemHTML(it); rowClasses(id);
    toast(r.startSeconds != null ? "⏱ start " + fmtTime(r.startSeconds) + " saved" : "start time cleared");
  }
  function toggleSubtask(id, subId) {
    var r = Object.assign({}, ip(subId)); r.status = r.status === "done" ? "todo" : "done"; writeProgress(subId, r);
    var it = ITEM_BY_ID[id]; itemEls[id].innerHTML = renderItemHTML(it); rowClasses(id);
  }

  roadmapEl.addEventListener("click", function (e) {
    var act = e.target.closest("[data-act]"); if (!act) return;
    var row = e.target.closest(".prob"); if (!row) return; var id = row.dataset.id;
    e.preventDefault();
    var a = act.dataset.act;
    if (a === "check") toggleDone(id);
    else if (a === "status") cycleStatus(id);
    else if (a === "revise") toggleRevise(id);
    else if (a === "fav") toggleFav(id);
    else if (a === "addlink") addLink(id);
    else if (a === "settime") setTime(id);
    else if (a === "subtask") toggleSubtask(id, act.dataset.sub);
  });

  /* ---------------- controls ---------------- */
  var searchTimer;
  $("search").addEventListener("input", function (e) { clearTimeout(searchTimer); var v = e.target.value.trim().toLowerCase(); searchTimer = setTimeout(function () { fSearch = v; applyFilters(); }, 110); });
  $("diffFilter").addEventListener("click", function (e) { var c = e.target.closest(".chip"); if (!c) return; this.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("is-active"); }); c.classList.add("is-active"); fDiff = c.dataset.diff; applyFilters(); });
  $("statusFilter").addEventListener("click", function (e) { var c = e.target.closest(".chip"); if (!c) return; this.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("is-active"); }); c.classList.add("is-active"); fStatus = c.dataset.status; applyFilters(); });
  $("expandAll").addEventListener("click", function () { Object.keys(groupEls).forEach(function (g) { groupEls[g].root.classList.add("is-open"); meta.ui.openGroups[g] = true; }); Object.keys(sectionEls).forEach(function (s) { sectionEls[s].root.classList.remove("is-collapsed"); meta.ui.collapsedSections[s] = false; }); save(MK, meta); });
  $("collapseAll").addEventListener("click", function () { Object.keys(groupEls).forEach(function (g) { groupEls[g].root.classList.remove("is-open"); meta.ui.openGroups[g] = false; }); save(MK, meta); });
  $("thisWeekBtn").addEventListener("click", function () { var p = $("thisWeekPanel"); if (p.hidden) { renderThisWeek(); p.hidden = false; p.scrollIntoView({ behavior: "smooth", block: "start" }); } else p.hidden = true; });
  $("targetInput").addEventListener("change", function (e) { if (e.target.value) { meta.targetDate = e.target.value; save(MK, meta); refreshAll({ silent: true }); toast("🎯 deadline set to " + prettyDate(meta.targetDate)); } });

  $("exportBtn").addEventListener("click", function () {
    var payload = { app: "mission-control", version: 2, exported: new Date().toISOString(), progress: progress, meta: { rankIdx: meta.rankIdx, unlocked: meta.unlocked, targetDate: meta.targetDate } };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = "mission-control-progress-" + today() + ".json"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000); toast("⬇ progress exported");
  });
  $("importBtn").addEventListener("click", function () { $("importFile").click(); });
  $("importFile").addEventListener("change", function (e) {
    var file = e.target.files[0]; if (!file) return; var reader = new FileReader();
    reader.onload = function (ev) {
      try {
        var data = JSON.parse(ev.target.result), prog = data.progress || data; if (typeof prog !== "object") throw 0;
        var legacy = data.app === "dsa-ascent" || isLegacyShape(prog);
        if (legacy) { var p = {}; Object.keys(prog).forEach(function (n) { var o = prog[n] || {}, rec = {}; if (o.done) { rec.status = "done"; if (o.date) rec.doneDate = o.date; } if (o.review) rec.revise = true; if (Object.keys(rec).length) p["algo-pr-" + n] = rec; }); progress = p; }
        else progress = prog;
        save(PK, progress);
        if (data.meta) { meta.unlocked = data.meta.unlocked || []; meta.rankIdx = data.meta.rankIdx || 0; if (data.meta.targetDate) meta.targetDate = data.meta.targetDate; save(MK, meta); }
        renderActiveTrack(); applyStateToDOM(); refreshAll({ silent: true }); applyFilters(); toast("⬆ progress imported");
      } catch (err) { toast("⚠ invalid file"); }
      e.target.value = "";
    };
    reader.readAsText(file);
  });
  function isLegacyShape(o) { var k = Object.keys(o); return k.length > 0 && k.every(function (x) { return /^\d+$/.test(x); }); }
  $("resetBtn").addEventListener("click", function () { if (!confirm("Wipe ALL progress across every mission? Export first to keep a backup.")) return; progress = {}; save(PK, progress); meta.rankIdx = 0; meta.unlocked = []; save(MK, meta); applyStateToDOM(); refreshAll({ silent: true }); applyFilters(); toast("progress reset"); });

  /* ---------------- modal / toast ---------------- */
  function showRankUp(name) { $("modalRank").textContent = name; $("modalMsg").textContent = "New rank across all missions. The grind is compounding — keep the streak alive."; $("rankModal").classList.add("is-open"); }
  $("modalClose").addEventListener("click", function () { $("rankModal").classList.remove("is-open"); });
  $("rankModal").addEventListener("click", function (e) { if (e.target === this) this.classList.remove("is-open"); });
  var toastTimer; function toast(m) { var t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 1700); }

  /* ---------------- confetti ---------------- */
  var fx = $("fxCanvas"), fctx = fx.getContext("2d"), parts = [], raf = null;
  var COLORS = ["#22d3ee", "#a78bfa", "#34d399", "#fbbf24", "#fb7185", "#60a5fa", "#5eead4"];
  function sizeFx() { fx.width = innerWidth; fx.height = innerHeight; } sizeFx(); addEventListener("resize", sizeFx);
  function burstAt(node) { if (reduceMotion() || !node) return; var r = node.getBoundingClientRect(); spawn(r.left + r.width / 2, r.top + r.height / 2, 26, 6); }
  function bigConfetti() { if (reduceMotion()) return; spawn(innerWidth / 2, innerHeight * 0.35, 160, 13); }
  function spawn(x, y, count, power) { for (var i = 0; i < count; i++) { var ang = Math.random() * Math.PI * 2, sp = Math.random() * power + 2; parts.push({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 3, g: .18 + Math.random() * .12, life: 1, dl: .012 + Math.random() * .02, size: 3 + Math.random() * 5, rot: Math.random() * 6, vr: (Math.random() - .5) * .4, c: COLORS[(Math.random() * COLORS.length) | 0], shape: Math.random() < .5 ? 0 : 1 }); } if (!raf) raf = requestAnimationFrame(tick); }
  function tick() { fctx.clearRect(0, 0, fx.width, fx.height); for (var i = parts.length - 1; i >= 0; i--) { var p = parts[i]; p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.rot += p.vr; p.life -= p.dl; if (p.life <= 0 || p.y > fx.height + 40) { parts.splice(i, 1); continue; } fctx.save(); fctx.globalAlpha = Math.max(p.life, 0); fctx.translate(p.x, p.y); fctx.rotate(p.rot); fctx.fillStyle = p.c; fctx.shadowColor = p.c; fctx.shadowBlur = 8; if (p.shape === 0) fctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.6); else { fctx.beginPath(); fctx.arc(0, 0, p.size / 1.5, 0, 7); fctx.fill(); } fctx.restore(); } if (parts.length) raf = requestAnimationFrame(tick); else { raf = null; fctx.clearRect(0, 0, fx.width, fx.height); } }
  function reduceMotion() { return matchMedia("(prefers-reduced-motion: reduce)").matches; }

  /* ---------------- ambient bg ---------------- */
  var bg = $("bgCanvas"), bctx = bg.getContext("2d"), stars = [];
  function sizeBg() { bg.width = innerWidth; bg.height = innerHeight; initStars(); }
  function initStars() { stars = []; var n = Math.min(90, Math.floor(innerWidth * innerHeight / 18000)); for (var i = 0; i < n; i++) stars.push({ x: Math.random() * bg.width, y: Math.random() * bg.height, r: Math.random() * 1.6 + .3, a: Math.random(), da: (Math.random() * .012 + .003) * (Math.random() < .5 ? 1 : -1), vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12, c: COLORS[(Math.random() * COLORS.length) | 0] }); }
  function bgTick() { bctx.clearRect(0, 0, bg.width, bg.height); for (var i = 0; i < stars.length; i++) { var s = stars[i]; s.a += s.da; if (s.a > 1 || s.a < .1) s.da *= -1; s.x += s.vx; s.y += s.vy; if (s.x < 0) s.x = bg.width; if (s.x > bg.width) s.x = 0; if (s.y < 0) s.y = bg.height; if (s.y > bg.height) s.y = 0; bctx.globalAlpha = s.a * .7; bctx.fillStyle = s.c; bctx.shadowColor = s.c; bctx.shadowBlur = 6; bctx.beginPath(); bctx.arc(s.x, s.y, s.r, 0, 7); bctx.fill(); } bctx.globalAlpha = 1; requestAnimationFrame(bgTick); }
  if (!reduceMotion()) { sizeBg(); addEventListener("resize", sizeBg); requestAnimationFrame(bgTick); }

  /* ---------------- quotes ---------------- */
  var QUOTES = ["“The point isn't the count. The point is leaving no topic untouched.”", "“Depth in graphs + DP is worth more than 50 more easy array problems.”", "“If it doesn't click in 30 min: editorial, understand cold, re-solve tomorrow.”", "“Math-III is the deepest pre-study — protect that block.”", "“Build the capstone by building it. LazyBull is the integration test.”", "“Hardest weeks are 5–6 and 8–9. The lighter track is your release valve.”", "“Walk into Sem 3 already ahead.”"];
  var qi = 0; setInterval(function () { qi = (qi + 1) % QUOTES.length; var el = $("motivation"); el.style.opacity = 0; setTimeout(function () { el.innerHTML = QUOTES[qi]; el.style.opacity = 1; }, 350); }, 7000);
  $("motivation").style.transition = "opacity .35s";

  /* ---------------- boot ---------------- */
  activeTrackId = defaultTrackId(activeMission());
  renderActiveTrack(); applyStateToDOM();
  var s0 = refreshAll({ silent: true });
  renderBand(s0); renderMissionGrid(s0);
  meta.rankIdx = rankOf(s0.done); save(MK, meta);
  applyFilters();
  if (!storageOK) toast("⚠ storage blocked — progress won't persist. Use a normal browser tab.");

  window.__MC__ = { stats: computeStats, missions: MISSIONS, items: ALL_ITEMS, progress: function () { return progress; }, migration: migrationReport, total: TOTAL, setMission: setActiveMission, setTrack: setActiveTrack, currentWeek: currentWeek, buildHref: buildVideoHref, parseTime: parseTime, fmtTime: fmtTime };
})();
