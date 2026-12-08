/* ITSS L3 RPL Prep — single-page app, no build step. */
(function () {
  "use strict";

  const EXAM_DATE = new Date("2026-12-12T09:00:00+06:00"); // Bangladesh time
  const TOPICS = {
    hw: "Hardware & Assembly", os: "Operating System", net: "Networking", office: "Office Apps",
    web: "Internet & Email", backup: "Backup & Recovery", trouble: "Troubleshooting",
    sec: "Security", soft: "Software Install", work: "Workplace & Support"
  };
  const $app = document.getElementById("app");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const fmtTime = (s) => { s = Math.max(0, s | 0); const m = Math.floor(s / 60), r = s % 60; return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`; };

  /* ---------- storage ---------- */
  const KEY = "itss-l3-prep-v1";
  const S = Object.assign({ mcq: {}, attempts: [], short: {}, demo: {}, viva: {}, mocks: [] }, JSON.parse(localStorage.getItem(KEY) || "{}"));
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 1800); }

  /* ---------- timers (one active at a time) ---------- */
  let tick = null;
  function stopTimer() { if (tick) clearInterval(tick); tick = null; }
  function startTimer(seconds, onTick, onEnd) {
    stopTimer(); let left = seconds; onTick(left);
    tick = setInterval(() => { left--; onTick(left); if (left <= 0) { stopTimer(); onEnd && onEnd(); } }, 1000);
    return () => left;
  }
  if ("speechSynthesis" in window) window.addEventListener("hashchange", () => speechSynthesis.cancel());

  /* ---------- stats ---------- */
  function stats() {
    const mcqIds = MCQ.map((q) => q.id);
    const mastered = mcqIds.filter((id) => S.mcq[id] && S.mcq[id].last === 1).length;
    const seen = mcqIds.filter((id) => S.mcq[id]).length;
    const best = S.attempts.filter((a) => a.mode === "exam").reduce((m, a) => Math.max(m, pct(a.score, a.total)), 0);
    const shortKnown = SHORTQ.filter((q) => S.short[q.id] === "k").length;
    const totalSteps = DEMO_JOBS.reduce((n, j) => n + j.tasks.reduce((m, t) => m + t.steps.length, 0), 0);
    const doneSteps = Object.values(S.demo).reduce((n, o) => n + Object.keys(o).filter((k) => o[k]).length, 0);
    const vivaKnown = VIVA.filter((_, i) => S.viva[i] === "k").length;
    const p = {
      mcq: pct(mastered, MCQ.length), short: pct(shortKnown, SHORTQ.length),
      demo: pct(doneSteps, totalSteps), viva: pct(vivaKnown, VIVA.length)
    };
    const confidence = Math.round(p.mcq * 0.3 + best * 0.15 + p.short * 0.2 + p.demo * 0.17 + p.viva * 0.18);
    return { mastered, seen, best, shortKnown, doneSteps, totalSteps, vivaKnown, p, confidence };
  }
  function topicAccuracy() {
    const t = {};
    MCQ.forEach((q) => { const r = S.mcq[q.id]; if (!r) return; t[q.t] = t[q.t] || { c: 0, n: 0 }; t[q.t].n++; if (r.last === 1) t[q.t].c++; });
    return t;
  }

  /* ---------- router ---------- */
  const routes = { "": home, mcq: mcqHome, short: shortPage, demo: demoPage, viva: vivaPage, mock: mockPage, tips: tipsPage };
  function router() {
    stopTimer(); document.onkeydown = null;
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const r = parts[0] || "";
    document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.r === (r || "home")));
    (routes[r] || home)(parts.slice(1));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", router);

  /* =========================================================
     HOME
     ========================================================= */
  function home() {
    const st = stats();
    const ms = EXAM_DATE - Date.now();
    const parts = [
      { n: 1, href: "#/mcq", ico: "✅", title: "MCQ Exam", desc: `${MCQ.length} questions incl. all NSDA suggestions, with answers & explanations`, p: st.p.mcq, sub: `${st.mastered} mastered · best exam ${st.best}%` },
      { n: 2, href: "#/short", ico: "✍️", title: "Short Questions", desc: `${SHORTQ.length} questions with model answers + written test mode`, p: st.p.short, sub: `${st.shortKnown} marked "I know it"` },
      { n: 3, href: "#/demo", ico: "🛠️", title: "Practical Demonstration", desc: `${DEMO_JOBS.length} official job sheets as step-by-step checklists with timers`, p: st.p.demo, sub: `${st.doneSteps}/${st.totalSteps} steps practised` },
      { n: 4, href: "#/viva", ico: "🎤", title: "Viva (Oral)", desc: `${VIVA.length} likely questions, spoken-style answers, flashcards & mock viva`, p: st.p.viva, sub: `${st.vivaKnown} confident` }
    ];
    const msg = st.confidence >= 80 ? "You are ready. Keep it warm with one mock a day. 💪" : st.confidence >= 50 ? "Great progress! Focus on your weakest part below." : "Start with one MCQ exam and the practical checklists. Small steps every day.";
    $app.innerHTML = `
    <section class="hero fadein">
      <div class="hero-grid">
        <div>
          <span class="tag" style="background:rgba(255,255,255,.18);color:#fff">NSDA · IT Support Service · Level 3 · RPL</span>
          <h1 class="mt">Walk in confident on 12 December.</h1>
          <p>Everything for all 4 parts of the assessment in one place: written MCQ, short questions, practical demonstration and viva, built from your official suggestion sheets and job sheets.</p>
          ${ms > 0 ? `<div class="countdown" id="cd"></div>` : `<p><b>Assessment day is here. You've got this! 🎯</b></p>`}
          <div class="row">
            <a class="btn" href="#/mock">🏆 Full mock assessment</a>
            <a class="btn ghost" href="#/mcq/run/exam/40">⏱️ Quick 40-MCQ exam</a>
          </div>
        </div>
        <div class="conf">
          <div class="ring" style="--p:${st.confidence}"><div><b>${st.confidence}%</b><small>Confidence</small></div></div>
          <p class="small center" style="max-width:260px">${msg}</p>
        </div>
      </div>
    </section>

    <div class="section-title"><div><h2>The 4 parts of your assessment</h2><p>Tap a part to practise. Your progress is saved on this device.</p></div></div>
    <div class="grid g2">
      ${parts.map((p) => `
      <a class="card part" href="${p.href}">
        <span class="num">0${p.n}</span>
        <div class="ico">${p.ico}</div>
        <h3>${p.title}</h3>
        <p class="muted small" style="margin:0">${p.desc}</p>
        <div class="bar mt"><i style="width:${p.p}%"></i></div>
        <div class="row between small muted"><span>${p.sub}</span><b>${p.p}%</b></div>
      </a>`).join("")}
    </div>

    <div class="section-title"><div><h2>Your 4-day plan</h2><p>About 3 hours a day. Tick off as you go.</p></div></div>
    <div class="card plan">${planHTML()}</div>

    ${weakHTML()}

    <div class="section-title"><div><h2>Exam-day essentials</h2></div><a class="btn ghost sm" href="#/tips">All tips & official PDFs →</a></div>
    <div class="grid g2">
      <div class="box ok"><b>✔ What assessors love to see</b><ul>
        <li>Safety first: PPE, power off, wrist band</li><li>Explaining each step out loud</li><li>Exact file names, sizes and formulas</li><li>Testing your work and cleaning up</li></ul></div>
      <div class="box warn"><b>⚡ Quick memory hooks</b><ul>
        <li>T568B: W-O, O, W-G, B, W-B, G, W-Br, Br</li><li>Troubleshoot: Identify → Theory → Test → Fix → Verify → Document</li>
        <li>MBR 2TB/4 partitions · GPT UEFI/128</li><li>Google DNS 8.8.8.8 · APIPA 169.254.x.x</li></ul></div>
    </div>`;
    if (ms > 0) {
      const cd = document.getElementById("cd");
      const draw = () => {
        let s = Math.max(0, (EXAM_DATE - Date.now()) / 1000 | 0);
        const d = s / 86400 | 0; s %= 86400; const h = s / 3600 | 0; s %= 3600; const m = s / 60 | 0;
        if (cd) cd.innerHTML = `<div><b>${d}</b><span>days</span></div><div><b>${h}</b><span>hours</span></div><div><b>${m}</b><span>min</span></div>`;
      };
      draw(); tick = setInterval(draw, 30000);
    }
  }

  function planHTML() {
    const days = [
      { date: "2026-12-09", t: ["MCQ: Hardware + OS topic practice (Part 1)", "Practical: Job 2 PC assembly & Job 3 OS install checklists", "Viva: Introduction + Hardware flashcards"] },
      { date: "2026-12-10", t: ["MCQ: Networking + Office topic practice", "Practical: Job 4 networking + Job 1.2 Excel formulas", "Short questions: read all, mark what you know"] },
      { date: "2026-12-11", t: ["Full mock assessment (all 4 parts)", "Review wrong MCQs + 'practice again' short questions", "Mock viva out loud, then sleep early 😴"] },
      { date: "2026-12-12", t: ["Light revision of memory hooks only", "Bring documents (see tips) and arrive early", "Breathe. You know this. 🎯"], exam: true }
    ];
    const nd = new Date(), today = `${nd.getFullYear()}-${String(nd.getMonth() + 1).padStart(2, "0")}-${String(nd.getDate()).padStart(2, "0")}`;
    return days.map((d) => {
      const dt = new Date(d.date + "T12:00:00");
      return `<div class="day ${d.exam ? "exam" : ""} ${d.date === today ? "today" : ""}">
        <div class="d">${dt.getDate()}<small>${dt.toLocaleString("en", { month: "short" })} ${d.exam ? "EXAM" : ""}</small></div>
        <div><b>${d.exam ? "Assessment day" : dt.toLocaleString("en", { weekday: "long" })}</b>${d.date === today ? ' <span class="tag">Today</span>' : ""}<ul class="small">${d.t.map((x) => `<li>${x}</li>`).join("")}</ul></div></div>`;
    }).join("");
  }

  function weakHTML() {
    const t = topicAccuracy();
    const rows = Object.keys(TOPICS).map((k) => ({ k, ...(t[k] || { c: 0, n: 0 }), total: MCQ.filter((q) => q.t === k).length }))
      .filter((r) => r.n >= 3).sort((a, b) => a.c / a.n - b.c / b.n);
    if (!rows.length) return "";
    return `<div class="section-title"><div><h2>Topic strength (MCQ)</h2><p>Lowest first. Tap a topic to practise it.</p></div></div>
      <div class="card">${rows.map((r) => { const p = pct(r.c, r.n); return `
        <a class="topic-row" style="text-decoration:none;color:inherit" href="#/mcq/run/topic/${r.k}"><span>${TOPICS[r.k]}</span>
        <div class="bar ${p >= 80 ? "ok" : p >= 60 ? "warn" : "bad"}"><i style="width:${p}%"></i></div><b>${p}%</b></a>`; }).join("")}</div>`;
  }

  /* =========================================================
     MCQ
     ========================================================= */
  function mcqHome(args) {
    if (args[0] === "run") return mcqRun(args[1], args[2]);
    const st = stats();
    const wrongN = MCQ.filter((q) => S.mcq[q.id] && S.mcq[q.id].last === 0).length;
    const unseen = MCQ.length - st.seen;
    const counts = {}; MCQ.forEach((q) => (counts[q.t] = (counts[q.t] || 0) + 1));
    $app.innerHTML = `
      <div class="section-title" style="margin-top:.5rem"><div><h2>✅ Part 1 · MCQ</h2><p>${MCQ.length} questions: all ${MCQ.filter((q) => q.id[0] === "s").length} unique NSDA suggestion MCQs with verified answers + ${MCQ.filter((q) => q.id[0] === "x").length} extra on networking, OS, backup & troubleshooting.</p></div></div>
      <div class="grid g4 mb">
        <div class="card stat"><b>${st.mastered}</b><span>Mastered</span></div>
        <div class="card stat"><b>${st.best}%</b><span>Best exam score</span></div>
        <div class="card stat"><b>${wrongN}</b><span>To review</span></div>
        <div class="card stat"><b>${unseen}</b><span>Not seen yet</span></div>
      </div>
      <div class="grid g2">
        <div class="card"><h3>⏱️ Timed exam</h3><p class="muted small">Real exam feel: 1 minute per question, answers revealed at the end with full review.</p>
          <div class="row">${[20, 40, 60].map((n) => `<a class="btn ${n === 40 ? "" : "ghost"}" href="#/mcq/run/exam/${n}">${n} Qs · ${n} min</a>`).join("")}</div></div>
        <div class="card"><h3>📚 Practice mode</h3><p class="muted small">Instant feedback with explanation and Bengali hints after every answer.</p>
          <div class="row"><a class="btn" href="#/mcq/run/practice/unseen">Unseen first</a><a class="btn ghost" href="#/mcq/run/practice/suggestion">NSDA suggestion in order</a></div></div>
        <div class="card"><h3>🔁 Fix your mistakes</h3><p class="muted small">Only questions you got wrong last time. Answer right to clear them.</p>
          <a class="btn ${wrongN ? "bad" : "ghost"}" ${wrongN ? "" : "disabled"} href="#/mcq/run/practice/wrong">Review ${wrongN} wrong</a></div>
        <div class="card"><h3>🎯 By topic</h3><div class="pill-list">${Object.keys(TOPICS).map((k) => `<a class="chip" href="#/mcq/run/topic/${k}">${TOPICS[k]} <span class="muted">${counts[k] || 0}</span></a>`).join("")}</div></div>
      </div>
      ${S.attempts.length ? `<div class="section-title"><h2>Recent exams</h2></div><div class="card">${S.attempts.slice(-6).reverse().map((a) => `
        <div class="row between small" style="padding:.4rem 0;border-bottom:1px solid var(--line)"><span>${new Date(a.d).toLocaleString("en", { dateStyle: "medium", timeStyle: "short" })} · ${a.mode}</span>
        <b class="tag ${pct(a.score, a.total) >= 80 ? "ok" : pct(a.score, a.total) >= 60 ? "warn" : "bad"}">${a.score}/${a.total} · ${pct(a.score, a.total)}%</b></div>`).join("")}</div>` : ""}`;
  }

  function pickMCQ(kind, arg) {
    if (kind === "exam") return shuffle(MCQ).slice(0, +arg || 40);
    if (kind === "topic") return shuffle(MCQ.filter((q) => q.t === arg)).slice(0, 25);
    if (arg === "wrong") return shuffle(MCQ.filter((q) => S.mcq[q.id] && S.mcq[q.id].last === 0));
    if (arg === "suggestion") return MCQ.filter((q) => q.id[0] === "s");
    const unseen = shuffle(MCQ.filter((q) => !S.mcq[q.id]));
    return unseen.concat(shuffle(MCQ.filter((q) => S.mcq[q.id]))).slice(0, 25);
  }

  function record(q, ok) {
    const r = S.mcq[q.id] || { c: 0, w: 0 };
    ok ? r.c++ : r.w++; r.last = ok ? 1 : 0; S.mcq[q.id] = r;
  }

  function mcqRun(kind, arg) {
    const qs = pickMCQ(kind, arg);
    if (!qs.length) { location.hash = "#/mcq"; return; }
    const exam = kind === "exam";
    const title = exam ? `Timed exam · ${qs.length} questions` : kind === "topic" ? `Topic: ${TOPICS[arg]}` : arg === "wrong" ? "Review wrong answers" : arg === "suggestion" ? "NSDA suggestion bank" : "Practice";
    quiz({ qs, exam, title, seconds: exam ? qs.length * 60 : 0, onFinish: (res) => {
      if (exam) { S.attempts.push({ d: Date.now(), mode: "exam", score: res.score, total: res.total }); save(); }
      mcqResult(res, title);
    } });
  }

  /* generic quiz engine, reused by mock assessment */
  function quiz({ qs, exam, title, seconds, onFinish, mount }) {
    const el = mount || $app;
    const ans = new Array(qs.length).fill(null), flags = new Set(), locked = new Set();
    let i = 0, getLeft = null;
    const order = qs.map((q) => shuffle(q.o.map((_, k) => k))); // shuffle options
    if (!exam) order.forEach((o, n) => (order[n] = qs[n].o.map((_, k) => k))); // keep order in practice for clarity
    function finish() {
      stopTimer();
      let score = 0;
      const items = qs.map((q, n) => { const ok = ans[n] === q.a; if (ok) score++; if (exam || !locked.has(n)) { if (ans[n] !== null || exam) record(q, ok); } return { q, pick: ans[n], ok }; });
      save();
      onFinish({ score, total: qs.length, items, used: seconds ? seconds - (getLeft ? getLeft() : 0) : 0 });
    }
    function draw() {
      const q = qs[i], showFb = !exam && locked.has(i);
      el.innerHTML = `<div class="qwrap fadein">
        <div class="qhead"><div><div class="muted small">${esc(title)}</div><b>Question ${i + 1} <span class="muted">/ ${qs.length}</span></b></div>
        <div class="row">${seconds ? `<span class="timer" id="tm">--:--</span>` : ""}<button class="btn ghost sm" id="flag">${flags.has(i) ? "🚩 Flagged" : "🏳️ Flag"}</button></div></div>
        <div class="bar"><i style="width:${pct(ans.filter((a) => a !== null).length, qs.length)}%"></i></div>
        <div class="card qcard mt">
          <div class="row"><span class="tag">${TOPICS[q.t]}</span><span class="tag warn">${q.src}</span></div>
          <div class="qtext">${esc(q.q)}</div>
          <div class="opts">${order[i].map((k, idx) => {
            let cls = ""; if (ans[i] === k) cls = "sel";
            if (showFb) { if (k === q.a) cls = "right"; else if (ans[i] === k) cls = "wrong"; }
            return `<button class="opt ${cls}" data-k="${k}" ${showFb ? "disabled" : ""}><span class="k">${"ABCD"[idx]}</span><span>${esc(q.o[k])}</span></button>`;
          }).join("")}</div>
          ${showFb ? `<div class="explain ${ans[i] === q.a ? "ok" : "bad"}"><b>${ans[i] === q.a ? "✔ Correct!" : "✘ Not quite. Correct answer: " + esc(q.o[q.a])}</b><div class="mt" style="margin-top:.4rem">${esc(q.e)}</div>${q.bn ? `<div class="hint bn">💡 ${esc(q.bn)}</div>` : ""}</div>` : ""}
          <div class="qnav">
            <button class="btn ghost" id="prev" ${i === 0 ? "disabled" : ""}>← Prev</button>
            <div class="row">${i < qs.length - 1 ? `<button class="btn" id="next">Next →</button>` : ""}<button class="btn ${i === qs.length - 1 ? "ok" : "ghost"}" id="done">${exam ? "Submit exam" : "Finish"}</button></div>
          </div>
        </div>
        <div class="dots">${qs.map((qq, n) => {
          let c = ""; if (!exam && locked.has(n)) c = ans[n] === qq.a ? "r" : "w"; else if (ans[n] !== null) c = "ans";
          return `<button data-go="${n}" class="${c} ${flags.has(n) ? "flag" : ""} ${n === i ? "cur" : ""}">${n + 1}</button>`;
        }).join("")}</div>
        ${exam ? `<p class="small muted center mt">Keyboard: <span class="kbd">1</span>–<span class="kbd">4</span> answer · <span class="kbd">→</span> next · <span class="kbd">←</span> prev</p>` : ""}
      </div>`;
      el.querySelectorAll(".opt").forEach((b) => b.onclick = () => choose(+b.dataset.k));
      el.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => { i = +b.dataset.go; draw(); });
      const g = (id) => el.querySelector("#" + id);
      g("prev").onclick = () => { i--; draw(); };
      if (g("next")) g("next").onclick = () => { i++; draw(); };
      g("flag").onclick = () => { flags.has(i) ? flags.delete(i) : flags.add(i); draw(); };
      g("done").onclick = () => {
        const left = ans.filter((a) => a === null).length;
        if (left && !confirmBox(`${left} question(s) unanswered. Submit anyway?`)) return;
        finish();
      };
      paintTimer();
    }
    function choose(k) {
      if (!exam && locked.has(i)) return;
      ans[i] = k;
      if (!exam) { locked.add(i); record(qs[i], k === qs[i].a); save(); }
      draw();
      if (exam && i < qs.length - 1) setTimeout(() => { i++; draw(); }, 220);
    }
    let lastLeft = seconds;
    function paintTimer() { const t = el.querySelector("#tm"); if (t) { t.textContent = fmtTime(lastLeft); t.classList.toggle("low", lastLeft < 60); } }
    if (seconds) getLeft = startTimer(seconds, (l) => { lastLeft = l; paintTimer(); }, () => { toast("⏰ Time's up! Submitting…"); finish(); });
    document.onkeydown = (e) => {
      if (!el.querySelector(".qcard .opts") || e.target.tagName === "TEXTAREA") return;
      if (["1", "2", "3", "4"].includes(e.key)) { const k = order[i][+e.key - 1]; if (k !== undefined) choose(k); }
      if (e.key === "ArrowRight" && i < qs.length - 1) { i++; draw(); }
      if (e.key === "ArrowLeft" && i > 0) { i--; draw(); }
    };
    draw();
  }
  function confirmBox(msg) { return window.confirm(msg); }

  function mcqResult(res, title, mount, extraButtons) {
    const el = mount || $app;
    const p = pct(res.score, res.total);
    const byT = {}; res.items.forEach((it) => { const t = it.q.t; byT[t] = byT[t] || { c: 0, n: 0 }; byT[t].n++; if (it.ok) byT[t].c++; });
    const wrong = res.items.filter((it) => !it.ok);
    const verdict = p >= 80 ? ["🎉 Excellent! Exam-ready.", "ok"] : p >= 60 ? ["👍 Good. Review the wrong ones below.", "warn"] : ["💪 Keep going. Practise weak topics.", "bad"];
    el.innerHTML = `<div class="qwrap fadein">
      <div class="card result-top">
        <div class="ring dark" style="--p:${p};--c:var(--${verdict[1] === "ok" ? "ok" : verdict[1] === "warn" ? "warn" : "bad"})"><div class="center"><b>${p}%</b><small class="muted">${res.score}/${res.total}</small></div></div>
        <div><div class="muted small">${esc(title)}</div><h2>${verdict[0]}</h2>
          ${res.used ? `<p class="muted">Time used: ${fmtTime(res.used)}</p>` : ""}
          <div class="row mt">${extraButtons || `<a class="btn" href="#/mcq/run/exam/${res.total >= 20 ? res.total : 40}">Try another exam</a><a class="btn ghost" href="#/mcq">MCQ home</a>`}</div></div>
      </div>
      <div class="card mt"><h3>By topic</h3>${Object.keys(byT).map((k) => { const tp = pct(byT[k].c, byT[k].n); return `<div class="topic-row"><span>${TOPICS[k]}</span><div class="bar ${tp >= 80 ? "ok" : tp >= 60 ? "warn" : "bad"}"><i style="width:${tp}%"></i></div><b>${byT[k].c}/${byT[k].n}</b></div>`; }).join("")}</div>
      <div class="card mt"><div class="row between"><h3>Review ${wrong.length ? `(${wrong.length} to learn)` : ""}</h3>
        <label class="small muted"><input type="checkbox" id="showall"> show all</label></div><div id="rv"></div></div></div>`;
    const draw = (all) => {
      const list = all ? res.items : wrong;
      el.querySelector("#rv").innerHTML = list.length ? list.map((it) => `<div class="review-item">
        <div class="row"><span class="tag ${it.ok ? "ok" : "bad"}">${it.ok ? "Correct" : it.pick === null ? "Skipped" : "Wrong"}</span><span class="tag">${TOPICS[it.q.t]}</span></div>
        <p style="margin:.5rem 0"><b>${esc(it.q.q)}</b></p>
        ${!it.ok && it.pick !== null ? `<div class="small" style="color:var(--bad)">Your answer: ${esc(it.q.o[it.pick])}</div>` : ""}
        <div class="small" style="color:#047857"><b>Answer: ${esc(it.q.o[it.q.a])}</b></div>
        <div class="small muted">${esc(it.q.e)}</div>${it.q.bn ? `<div class="hint bn">💡 ${esc(it.q.bn)}</div>` : ""}</div>`).join("") : `<p class="muted">Perfect: nothing to review! 🌟</p>`;
    };
    draw(false);
    el.querySelector("#showall").onchange = (e) => draw(e.target.checked);
  }

  /* =========================================================
     SHORT QUESTIONS
     ========================================================= */
  let shortFilter = { t: "all", q: "", st: "all" };
  function shortPage(args) {
    if (args[0] === "test") return shortTest();
    const known = SHORTQ.filter((q) => S.short[q.id] === "k").length;
    const prac = SHORTQ.filter((q) => S.short[q.id] === "p").length;
    $app.innerHTML = `
      <div class="section-title" style="margin-top:.5rem"><div><h2>✍️ Part 2 · Short Questions</h2>
      <p>All ${SHORTQ.filter((q) => q.id[0] === "q").length} NSDA suggestion questions + ${SHORTQ.filter((q) => q.id[0] === "e").length} extra likely ones. Open a question, answer it in your head, then check.</p></div>
      <a class="btn" href="#/short/test">📝 Written test (10 Qs)</a></div>
      <div class="grid g4 mb"><div class="card stat"><b>${known}</b><span>I know it</span></div><div class="card stat"><b>${prac}</b><span>Practise again</span></div><div class="card stat"><b>${SHORTQ.length - known - prac}</b><span>Not reviewed</span></div><div class="card stat"><b>${pct(known, SHORTQ.length)}%</b><span>Ready</span></div></div>
      <div class="toolbar">
        <input class="search" id="sq" placeholder="Search e.g. IPv4, partition, IF function…" value="${esc(shortFilter.q)}">
        <select id="st"><option value="all">All topics</option>${Object.keys(TOPICS).map((k) => `<option value="${k}" ${shortFilter.t === k ? "selected" : ""}>${TOPICS[k]}</option>`).join("")}</select>
        <select id="ss"><option value="all">All status</option><option value="p" ${shortFilter.st === "p" ? "selected" : ""}>Practise again</option><option value="n" ${shortFilter.st === "n" ? "selected" : ""}>Not reviewed</option><option value="k" ${shortFilter.st === "k" ? "selected" : ""}>I know it</option></select>
      </div>
      <div id="list"></div>`;
    const list = () => {
      const f = shortFilter, qq = f.q.toLowerCase();
      const items = SHORTQ.filter((q) => (f.t === "all" || q.t === f.t) && (!qq || (q.q + q.a).toLowerCase().includes(qq)) &&
        (f.st === "all" || (f.st === "n" ? !S.short[q.id] : S.short[q.id] === f.st)));
      document.getElementById("list").innerHTML = items.length ? items.map((q, n) => {
        const s = S.short[q.id];
        return `<details class="acc ${s === "k" ? "known" : s === "p" ? "practice" : ""}"><summary><span class="n">${n + 1}</span><span>${esc(q.q)}</span><span class="st">${s === "k" ? "✅" : s === "p" ? "🔁" : ""}</span></summary>
          <div class="body">${esc(q.a)}${q.bn ? `\n<span class="hint bn">💡 ${esc(q.bn)}</span>` : ""}
          <div class="row mt"><span class="tag">${TOPICS[q.t]}</span><span class="tag warn">${q.src}</span><span style="flex:1"></span>
          <button class="btn sm ok" data-m="k" data-id="${q.id}">I know it</button><button class="btn sm warn" data-m="p" data-id="${q.id}">Practise again</button></div></div></details>`;
      }).join("") : `<p class="muted center">No questions match.</p>`;
      document.querySelectorAll("[data-m]").forEach((b) => b.onclick = (e) => {
        e.preventDefault(); S.short[b.dataset.id] = b.dataset.m; save();
        const d = b.closest("details"); d.classList.remove("known", "practice"); d.classList.add(b.dataset.m === "k" ? "known" : "practice");
        d.querySelector(".st").textContent = b.dataset.m === "k" ? "✅" : "🔁"; d.open = false; toast(b.dataset.m === "k" ? "Marked as known ✅" : "Added to practice list 🔁");
      });
    };
    list();
    document.getElementById("sq").oninput = (e) => { shortFilter.q = e.target.value; list(); };
    document.getElementById("st").onchange = (e) => { shortFilter.t = e.target.value; list(); };
    document.getElementById("ss").onchange = (e) => { shortFilter.st = e.target.value; list(); };
  }

  /* typed answers + self grading; reused by mock */
  function writtenTest({ qs, mount, title, onFinish }) {
    const el = mount || $app;
    const answers = new Array(qs.length).fill(""), grade = new Array(qs.length).fill(null);
    let i = 0, revealed = false;
    function draw() {
      const q = qs[i];
      el.innerHTML = `<div class="qwrap fadein">
        <div class="qhead"><div><div class="muted small">${esc(title)}</div><b>Question ${i + 1} <span class="muted">/ ${qs.length}</span></b></div><span class="tag">${TOPICS[q.t]}</span></div>
        <div class="bar"><i style="width:${pct(i, qs.length)}%"></i></div>
        <div class="card qcard mt"><div class="qtext">${esc(q.q)}</div>
          <textarea id="ta" placeholder="Write your answer like in the exam: 1–3 clear sentences, key words, an example…" ${revealed ? "readonly" : ""}>${esc(answers[i])}</textarea>
          ${revealed ? `<div class="explain"><b>Model answer</b><div style="white-space:pre-line;margin-top:.3rem">${esc(q.a)}</div>${q.bn ? `<div class="hint bn">💡 ${esc(q.bn)}</div>` : ""}</div>
            <p class="mt"><b>How did you do?</b> Be honest. Compare key words.</p>
            <div class="row"><button class="btn ok" data-g="1">✔ Correct (1)</button><button class="btn warn" data-g="0.5">◐ Partly (½)</button><button class="btn bad" data-g="0">✘ Missed (0)</button></div>`
            : `<div class="qnav"><span></span><button class="btn" id="rev">Check answer</button></div>`}
        </div></div>`;
      const ta = el.querySelector("#ta"); ta.oninput = () => (answers[i] = ta.value); if (!revealed) ta.focus();
      if (!revealed) el.querySelector("#rev").onclick = () => { answers[i] = ta.value; revealed = true; draw(); };
      el.querySelectorAll("[data-g]").forEach((b) => b.onclick = () => {
        grade[i] = +b.dataset.g; S.short[q.id] = grade[i] === 1 ? "k" : "p"; save();
        revealed = false; if (i < qs.length - 1) { i++; draw(); } else onFinish({ score: grade.reduce((a, b) => a + b, 0), total: qs.length, items: qs.map((q, n) => ({ q, a: answers[n], g: grade[n] })) });
      });
    }
    draw();
  }
  function shortTest() {
    const pool = SHORTQ.filter((q) => S.short[q.id] !== "k");
    const qs = shuffle(pool.length >= 10 ? pool : SHORTQ).slice(0, 10);
    writtenTest({ qs, title: "Short question written test", onFinish: (r) => {
      const p = pct(r.score, r.total);
      $app.innerHTML = `<div class="qwrap fadein"><div class="card result-top"><div class="ring dark" style="--p:${p}"><div class="center"><b>${p}%</b><small class="muted">${r.score}/${r.total}</small></div></div>
        <div><h2>${p >= 80 ? "🎉 Great writing!" : p >= 60 ? "👍 Good. Polish the partial ones." : "💪 Read the model answers again."}</h2><p class="muted">Questions you missed are now in your "Practise again" list.</p>
        <div class="row"><a class="btn" href="#/short/test">Another test</a><a class="btn ghost" href="#/short">All short questions</a></div></div></div></div>`;
    } });
  }

  /* =========================================================
     DEMONSTRATION
     ========================================================= */
  function demoPage(args) {
    if (args[0]) return demoJob(args[0]);
    $app.innerHTML = `
      <div class="section-title" style="margin-top:.5rem"><div><h2>🛠️ Part 3 · Practical Demonstration</h2>
      <p>Your official job sheets turned into checklists. Practise each on a real PC with the timer, tick steps as you master them.</p></div></div>
      <div class="grid g3">${DEMO_JOBS.map((j) => {
        const total = j.tasks.reduce((n, t) => n + t.steps.length, 0), done = Object.values(S.demo[j.id] || {}).filter(Boolean).length;
        return `<a class="card job-card" href="#/demo/${j.id}"><div class="row between"><span class="ico">${j.icon}</span><span class="tag">${j.code} · ${j.minutes} min</span></div>
          <h3>${esc(j.title)}</h3><p class="small muted" style="margin:0">${esc(j.summary)}</p>
          <div class="bar mt ${done === total ? "ok" : ""}"><i style="width:${pct(done, total)}%"></i></div><div class="small muted">${done}/${total} steps</div></a>`;
      }).join("")}</div>
      <div class="box warn mt2"><b>🔑 Golden rules for every practical job</b><ul>
        <li>Read the full job sheet first. Ask the assessor if anything is unclear.</li>
        <li>Wear PPE and follow OSH: power off and unplug before opening any device.</li>
        <li>Talk while you work: say what you are doing and why.</li>
        <li>Show the assessor at every "Show task" point and before powering on.</li>
        <li>Finish by testing, shutting down properly and cleaning the workplace.</li></ul></div>`;
  }

  function demoJob(id) {
    const j = DEMO_JOBS.find((x) => x.id === id);
    if (!j) { location.hash = "#/demo"; return; }
    S.demo[j.id] = S.demo[j.id] || {};
    const st = S.demo[j.id];
    const total = j.tasks.reduce((n, t) => n + t.steps.length, 0);
    $app.innerHTML = `
      <a href="#/demo" class="small">← All practical jobs</a>
      <div class="card mt" style="background:var(--grad);color:#fff;border:0">
        <div class="row between"><span class="tag" style="background:rgba(255,255,255,.2);color:#fff">${j.code} · ${esc(j.unit)}</span><a href="${encodeURI(j.pdf)}" target="_blank" class="small" style="color:#fff">📄 Official job sheet</a></div>
        <h2 class="mt" style="font-size:1.6rem">${j.icon} ${esc(j.title)}</h2><p style="opacity:.92;margin:0">${esc(j.summary)}</p>${j.bn ? `<p class="bn" style="margin:.4rem 0 0;opacity:.95">💡 ${esc(j.bn)}</p>` : ""}
      </div>
      <div class="card mt sticky-timer"><div class="row between">
        <div class="row"><span class="timer" id="jt">${fmtTime(j.minutes * 60)}</span><button class="btn sm" id="js">▶ Start ${j.minutes}-min practice</button><button class="btn sm ghost" id="jr">Reset</button></div>
        <div class="row small muted"><span id="jp">${Object.values(st).filter(Boolean).length}/${total} steps</span><button class="btn sm ghost" id="jclear">Clear ticks</button></div></div></div>
      ${j.ppe ? `<div class="card mt"><h3>🦺 PPE / safety items</h3><div class="pill-list">${j.ppe.map((p) => `<span class="chip">${esc(p)}</span>`).join("")}</div></div>` : ""}
      ${j.tasks.map((t, ti) => `<div class="card task"><h3>${esc(t.title)}</h3>${t.steps.map((s, si) => {
        const k = ti + "-" + si; return `<label class="step ${st[k] ? "done" : ""}"><input type="checkbox" data-k="${k}" ${st[k] ? "checked" : ""}><span>${s}</span></label>`;
      }).join("")}</div>`).join("")}
      <div class="grid g2 mt">
        <div class="box ok"><b>👀 What the assessor checks</b><ul>${j.checks.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
        <div class="box bad"><b>⚠ Common mistakes</b><ul>${j.mistakes.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
      </div>`;
    const prog = () => (document.getElementById("jp").textContent = `${Object.values(st).filter(Boolean).length}/${total} steps`);
    $app.querySelectorAll(".step input").forEach((c) => c.onchange = () => { st[c.dataset.k] = c.checked; c.closest(".step").classList.toggle("done", c.checked); save(); prog(); });
    const jt = document.getElementById("jt");
    document.getElementById("js").onclick = (e) => { e.target.textContent = "⏳ Running…"; startTimer(j.minutes * 60, (l) => { jt.textContent = fmtTime(l); jt.classList.toggle("low", l < 300); }, () => toast("⏰ Time is up for this job!")); };
    document.getElementById("jr").onclick = () => { stopTimer(); jt.textContent = fmtTime(j.minutes * 60); jt.classList.remove("low"); document.getElementById("js").textContent = `▶ Start ${j.minutes}-min practice`; };
    document.getElementById("jclear").onclick = () => { S.demo[j.id] = {}; save(); demoJob(id); };
  }

  /* =========================================================
     VIVA
     ========================================================= */
  let vivaGroup = "All";
  function vivaPage(args) {
    if (args[0] === "mock") return vivaMock();
    const groups = ["All", ...new Set(VIVA.map((v) => v.g))];
    const idx = VIVA.map((v, n) => n).filter((n) => vivaGroup === "All" || VIVA[n].g === vivaGroup);
    let order = idx.slice(), p = 0;
    const known = VIVA.filter((_, n) => S.viva[n] === "k").length;
    $app.innerHTML = `
      <div class="section-title" style="margin-top:.5rem"><div><h2>🎤 Part 4 · Viva</h2><p>Tap the card to flip. Say your answer out loud first. Answers are written to be spoken.</p></div>
      <a class="btn" href="#/viva/mock">🎙️ Mock viva (assessor voice)</a></div>
      <div class="pill-list mb">${groups.map((g) => `<span class="chip ${g === vivaGroup ? "on" : ""}" data-g="${esc(g)}">${esc(g)}</span>`).join("")}</div>
      <div class="flash" id="fc"></div>
      <div class="row mt" style="justify-content:center">
        <button class="btn ghost" id="fp">←</button>
        <button class="btn warn" id="fpr">🔁 Practise again</button>
        <button class="btn ok" id="fk">✔ I'm confident</button>
        <button class="btn ghost" id="fn">→</button>
        <button class="btn ghost" id="fs" title="Shuffle">🔀</button>
      </div>
      <p class="center small muted" id="fcount"></p>
      <div class="card mt"><div class="row between"><b>Confident: ${known}/${VIVA.length}</b><span class="small muted">Tip: <span class="kbd">Space</span> flip · <span class="kbd">←</span><span class="kbd">→</span> move</span></div><div class="bar mt"><i style="width:${pct(known, VIVA.length)}%"></i></div></div>`;
    const fc = document.getElementById("fc");
    function draw() {
      const n = order[p], v = VIVA[n];
      fc.classList.remove("flipped");
      fc.innerHTML = `<div class="flash-inner"><div class="face front"><div class="lbl">${esc(v.g)} · Assessor asks</div><div class="q">${esc(v.q)}</div><div class="small" style="opacity:.8;margin-top:1.2rem">Tap to see a strong answer ${S.viva[n] === "k" ? "· ✅ confident" : S.viva[n] === "p" ? "· 🔁 practising" : ""}</div></div>
        <div class="face back"><div class="lbl" style="color:var(--pri)">Strong sample answer</div><div class="a">${esc(v.a)}</div>${v.bn ? `<div class="hint bn">💡 ${esc(v.bn)}</div>` : ""}</div></div>`;
      fc.querySelector(".flash-inner").onclick = () => fc.classList.toggle("flipped");
      document.getElementById("fcount").textContent = `Card ${p + 1} of ${order.length}`;
    }
    const mark = (m) => { S.viva[order[p]] = m; save(); toast(m === "k" ? "Nice! ✅" : "We'll come back to it 🔁"); if (p < order.length - 1) p++; draw(); };
    document.getElementById("fp").onclick = () => { if (p > 0) p--; draw(); };
    document.getElementById("fn").onclick = () => { if (p < order.length - 1) p++; draw(); };
    document.getElementById("fs").onclick = () => { order = shuffle(order); p = 0; draw(); };
    document.getElementById("fk").onclick = () => mark("k");
    document.getElementById("fpr").onclick = () => mark("p");
    document.querySelectorAll("[data-g]").forEach((c) => c.onclick = () => { vivaGroup = c.dataset.g; vivaPage([]); });
    document.onkeydown = (e) => {
      if (!document.getElementById("fc")) return;
      if (e.key === " ") { e.preventDefault(); fc.classList.toggle("flipped"); }
      if (e.key === "ArrowRight" && p < order.length - 1) { p++; draw(); }
      if (e.key === "ArrowLeft" && p > 0) { p--; draw(); }
    };
    draw();
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = 0.95;
    const v = speechSynthesis.getVoices().find((x) => /en-(GB|IN|US)/.test(x.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  }

  /* mock viva: assessor reads question, 60s to answer aloud, then reveal + self rate. Reused by mock exam. */
  function vivaSession({ qs, mount, title, onFinish }) {
    const el = mount || $app;
    let i = 0; const rate = [];
    function draw(revealed) {
      const v = VIVA[qs[i]];
      el.innerHTML = `<div class="qwrap fadein center">
        <div class="muted small">${esc(title)} · Question ${i + 1} of ${qs.length}</div>
        <div class="card mt" style="padding:2rem 1.4rem">
          <div class="mic ${revealed ? "" : "live"}">🎙️</div>
          <p class="muted small mt">${revealed ? "Compare with your answer" : "Answer out loud, like talking to the assessor"}</p>
          <h2 style="margin:.6rem auto 1rem;max-width:560px">${esc(v.q)}</h2>
          ${revealed ? `<div class="explain" style="text-align:left"><b>Strong answer</b><div style="margin-top:.3rem">${esc(v.a)}</div>${v.bn ? `<div class="hint bn">💡 ${esc(v.bn)}</div>` : ""}</div>
            <p class="mt"><b>How confident were you?</b></p><div class="row" style="justify-content:center"><button class="btn ok" data-r="1">😎 Confident</button><button class="btn warn" data-r="0.5">🙂 Okay</button><button class="btn bad" data-r="0">😕 Struggled</button></div>`
          : `<div class="row" style="justify-content:center"><span class="timer" id="vt">01:00</span><button class="btn ghost sm" id="rep">🔊 Repeat</button><button class="btn" id="done">I've answered → show model</button></div>`}
        </div></div>`;
      if (!revealed) {
        speak(v.q);
        el.querySelector("#rep").onclick = () => speak(v.q);
        el.querySelector("#done").onclick = () => { stopTimer(); window.speechSynthesis && window.speechSynthesis.cancel(); draw(true); };
        const vt = el.querySelector("#vt");
        startTimer(60, (l) => { vt.textContent = fmtTime(l); vt.classList.toggle("low", l < 15); }, () => draw(true));
      } else {
        el.querySelectorAll("[data-r]").forEach((b) => b.onclick = () => {
          rate[i] = +b.dataset.r; S.viva[qs[i]] = rate[i] === 1 ? "k" : "p"; save();
          if (i < qs.length - 1) { i++; draw(false); } else onFinish({ score: rate.reduce((a, b) => a + b, 0), total: qs.length });
        });
      }
    }
    draw(false);
  }
  function vivaMock() {
    const intro = VIVA.map((v, n) => n).filter((n) => VIVA[n].g === "Introduction").slice(0, 1);
    const rest = shuffle(VIVA.map((v, n) => n).filter((n) => !intro.includes(n))).slice(0, 7);
    $app.innerHTML = `<div class="qwrap center card fadein" style="padding:2rem"><div class="mic">🎙️</div><h2 class="mt">Mock viva · 8 questions</h2>
      <p class="muted">The assessor's voice will read each question (turn your volume up). You get 60 seconds to answer out loud, then compare with a strong answer.</p>
      <button class="btn lg" id="go">Start viva</button></div>`;
    document.getElementById("go").onclick = () => vivaSession({ qs: intro.concat(rest), title: "Mock viva", onFinish: (r) => {
      const p = pct(r.score, r.total);
      $app.innerHTML = `<div class="qwrap fadein"><div class="card result-top"><div class="ring dark" style="--p:${p}"><div class="center"><b>${p}%</b><small class="muted">confidence</small></div></div>
        <div><h2>${p >= 80 ? "🎉 You sound like a pro!" : "👍 Good practice. Repeat the hard ones."}</h2><p class="muted">Tip: speak slowly, give one example, and smile.</p>
        <div class="row"><a class="btn" href="#/viva/mock">Another mock viva</a><a class="btn ghost" href="#/viva">Flashcards</a></div></div></div></div>`;
    } });
  }

  /* =========================================================
     FULL MOCK ASSESSMENT
     ========================================================= */
  function mockPage() {
    const steps = ["MCQ", "Short Q", "Practical", "Viva", "Result"];
    const R = {};
    const stepper = (k) => `<div class="stepper">${steps.map((s, n) => `<div class="${n < k ? "done" : n === k ? "on" : ""}">${n < k ? "✔" : n + 1}. ${s}</div>`).join("")}</div><div id="stage"></div>`;
    $app.innerHTML = `<div class="qwrap card center fadein" style="padding:2rem">
      <div style="font-size:3rem">🏆</div><h2>Full mock assessment</h2>
      <p class="muted">A complete rehearsal of the RPL day in about 75 minutes:</p>
      <div class="grid g2" style="text-align:left">
        <div class="box"><b>1 · MCQ</b><br><span class="small muted">30 random questions · 30 minutes</span></div>
        <div class="box"><b>2 · Short questions</b><br><span class="small muted">6 written answers · self-graded</span></div>
        <div class="box"><b>3 · Practical</b><br><span class="small muted">A random job sheet · self-check against assessor criteria</span></div>
        <div class="box"><b>4 · Viva</b><br><span class="small muted">5 spoken questions · 60 s each</span></div>
      </div>
      <button class="btn lg mt" id="go">Start mock assessment</button>
      ${S.mocks.length ? `<p class="small muted mt">Previous mocks: ${S.mocks.slice(-5).map((m) => m.total + "%").join(" · ")}</p>` : ""}</div>`;
    document.getElementById("go").onclick = part1;
    function part1() {
      $app.innerHTML = stepper(0);
      quiz({ qs: shuffle(MCQ).slice(0, 30), exam: true, seconds: 30 * 60, title: "Mock · Part 1 MCQ", mount: document.getElementById("stage"), onFinish: (r) => {
        R.mcq = pct(r.score, r.total);
        mcqResult(r, "Mock · Part 1 MCQ result", document.getElementById("stage"), `<button class="btn" id="nx">Continue to Part 2 →</button>`);
        document.getElementById("nx").onclick = part2;
      } });
    }
    function part2() {
      $app.innerHTML = stepper(1);
      writtenTest({ qs: shuffle(SHORTQ).slice(0, 6), title: "Mock · Part 2 Short questions", mount: document.getElementById("stage"), onFinish: (r) => { R.short = pct(r.score, r.total); part3(); } });
    }
    function part3() {
      $app.innerHTML = stepper(2);
      const j = shuffle(DEMO_JOBS)[0];
      const st = document.getElementById("stage");
      st.innerHTML = `<div class="qwrap fadein"><div class="card"><span class="tag">${j.code}</span><h2 class="mt">${j.icon} ${esc(j.title)}</h2><p class="muted">${esc(j.summary)}</p>
        <div class="box warn"><b>Do it for real if you have a PC nearby</b>, or explain each step out loud. Then honestly tick the criteria you would meet.</div>
        <div class="row mt"><span class="timer" id="pt">${fmtTime(j.minutes * 60)}</span><a class="btn ghost sm" href="#/demo/${j.id}" target="_blank">Open full checklist ↗</a></div>
        <h3 class="mt">Assessor's criteria</h3>${j.checks.map((c, n) => `<label class="step"><input type="checkbox" data-c="${n}"><span>${esc(c)}</span></label>`).join("")}
        <div class="qnav"><span></span><button class="btn" id="nx">Continue to Part 4 →</button></div></div></div>`;
      const pt = document.getElementById("pt");
      startTimer(j.minutes * 60, (l) => (pt.textContent = fmtTime(l)), () => toast("⏰ Practical time is up"));
      document.getElementById("nx").onclick = () => { stopTimer(); R.demo = pct(st.querySelectorAll("[data-c]:checked").length, j.checks.length); R.job = j.code; part4(); };
    }
    function part4() {
      $app.innerHTML = stepper(3);
      const qs = shuffle(VIVA.map((v, n) => n)).slice(0, 5);
      const st = document.getElementById("stage");
      st.innerHTML = `<div class="qwrap card center fadein" style="padding:2rem"><div class="mic">🎙️</div><h2 class="mt">Part 4 · Viva</h2><p class="muted">Volume up. The assessor will ask 5 questions.</p><button class="btn lg" id="go">Start viva</button></div>`;
      document.getElementById("go").onclick = () => vivaSession({ qs, mount: st, title: "Mock · Part 4 Viva", onFinish: (r) => { R.viva = pct(r.score, r.total); result(); } });
    }
    function result() {
      $app.innerHTML = stepper(4);
      const total = Math.round((R.mcq + R.short + R.demo + R.viva) / 4);
      S.mocks.push({ d: Date.now(), ...R, total }); save();
      const row = (l, v) => `<div class="topic-row"><span>${l}</span><div class="bar ${v >= 80 ? "ok" : v >= 60 ? "warn" : "bad"}"><i style="width:${v}%"></i></div><b>${v}%</b></div>`;
      const weakest = [["MCQ", R.mcq, "#/mcq"], ["Short questions", R.short, "#/short"], ["Practical", R.demo, "#/demo"], ["Viva", R.viva, "#/viva"]].sort((a, b) => a[1] - b[1])[0];
      document.getElementById("stage").innerHTML = `<div class="qwrap fadein"><div class="card result-top">
        <div class="ring dark" style="--p:${total};--c:var(--${total >= 80 ? "ok" : total >= 60 ? "warn" : "bad"})"><div class="center"><b>${total}%</b><small class="muted">overall</small></div></div>
        <div><h2>${total >= 80 ? "🏅 Competent: you're ready!" : total >= 60 ? "👍 Almost there" : "💪 Not yet. Keep practising"}</h2>
        <p class="muted">Focus next on <b>${weakest[0]}</b> (${weakest[1]}%).</p>
        <div class="row"><a class="btn" href="${weakest[2]}">Practise ${weakest[0]}</a><a class="btn ghost" href="#/">Home</a></div></div></div>
        <div class="card mt"><h3>Score card</h3>${row("Part 1 · MCQ", R.mcq)}${row("Part 2 · Short Q", R.short)}${row("Part 3 · Practical (" + R.job + ")", R.demo)}${row("Part 4 · Viva", R.viva)}</div></div>`;
    }
  }

  /* =========================================================
     TIPS & RESOURCES
     ========================================================= */
  function tipsPage() {
    const pdfs = [
      ["CS-ICT-ITSS-L3-EN-V1 (RPL).pdf", "Competency Standard (what is assessed)"],
      ["ITSS_L3_MCQ_Suggestion.pdf", "MCQ suggestion (original)"], ["ITSS_L3_Short_Question_Suggestion.pdf", "Short question suggestion (original)"],
      ["Demo_ITSS_L3_Job-1.1.pdf", "Job 1.1 Word"], ["Demo_ITSS-L3_Job-1.2.pdf", "Job 1.2 Excel"], ["Demo_ITSS_L3_Job-1.3.pdf", "Job 1.3 PowerPoint"],
      ["Demo ITSS-L3_Job-2to4.pdf", "Jobs 2–4: Assembly, OS, Network"],
      ...[1, 2, 3, 4, 5, 6, 7].map((n) => [`ITSS_L3_CBLM-${n}.pdf`, `CBLM learning module ${n}`])
    ];
    $app.innerHTML = `
      <div class="section-title" style="margin-top:.5rem"><div><h2>🎯 Exam-day tips</h2><p>Read this the night before and the morning of the assessment.</p></div></div>
      <div class="grid g2"><div class="card"><h3>🎒 Bring with you</h3><ul>${EXAM_DAY.bring.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
      <div class="card"><h3>🧠 How to perform</h3><ul>${EXAM_DAY.tips.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div></div>
      <div class="section-title"><div><h2>📄 Official materials</h2><p>The original NSDA documents in this repository.</p></div></div>
      <div class="grid g3">${pdfs.map(([f, l]) => `<a class="card job-card" href="${encodeURI(f)}" target="_blank"><span class="ico">📄</span><b>${esc(l)}</b><span class="small muted">${esc(f)}</span></a>`).join("")}</div>
      <div class="card mt"><h3>Reset progress</h3><p class="small muted">Clears all saved answers and ticks on this device.</p><button class="btn bad sm" id="reset">Reset everything</button></div>`;
    document.getElementById("reset").onclick = () => { if (confirmBox("Delete all progress on this device?")) { localStorage.removeItem(KEY); location.hash = "#/"; location.reload(); } };
  }

  router();
})();
