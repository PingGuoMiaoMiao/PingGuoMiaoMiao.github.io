(function () {
  "use strict";

  const STORAGE_KEY = "db-final-practice-v1";
  const moduleById = (id) => MODULES.find((m) => m.id === id);
  const escapeHtml = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

  function freshExam() {
    return {
      started: false,
      submitted: false,
      answers: {},
      sqlText: {},
      sqlRevealed: {},
      sqlSelf: {},
      startedAt: null,
      baseElapsed: 0
    };
  }

  function freshPaperState() {
    return { answers: {}, submitted: false, objectiveScore: 0, calcText: "", calcRevealed: false, calcSelf: undefined };
  }

  function freshState() {
    const state = {
      view: "module",
      currentModule: 1,
      currentPaper: 1,
      modules: {},
      exam: freshExam(),
      papers: {}
    };
    MODULES.forEach((m) => {
      state.modules[m.id] = { stage: 0, completed: false, answers: {}, submitted: false, score: 0 };
    });
    PAPERS.forEach((p) => {
      state.papers[p.id] = freshPaperState();
    });
    return state;
  }

  function loadState() {
    const base = freshState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      if (saved && typeof saved === "object") {
        if (saved.view === "exam" || saved.view === "module" || saved.view === "paper") base.view = saved.view;
        if (typeof saved.currentModule === "number" && moduleById(saved.currentModule)) base.currentModule = saved.currentModule;
        if (typeof saved.currentPaper === "number" && PAPERS.some((p) => p.id === saved.currentPaper)) base.currentPaper = saved.currentPaper;
        if (saved.modules) {
          MODULES.forEach((m) => {
            if (saved.modules[m.id] && typeof saved.modules[m.id] === "object") {
              Object.assign(base.modules[m.id], saved.modules[m.id]);
            }
          });
        }
        if (saved.exam && typeof saved.exam === "object") {
          Object.assign(base.exam, saved.exam);
        }
        if (saved.papers && typeof saved.papers === "object") {
          PAPERS.forEach((p) => {
            if (saved.papers[p.id] && typeof saved.papers[p.id] === "object") {
              Object.assign(base.papers[p.id], saved.papers[p.id]);
            }
          });
        }
      }
    } catch (e) {
      return base;
    }
    return base;
  }

  let state = loadState();
  let timerHandle = null;

  const main = document.getElementById("main");
  const moduleNav = document.getElementById("moduleNav");
  const examNav = document.getElementById("examNav");
  const paperNav = document.getElementById("paperNav");
  const progressLabel = document.getElementById("progressLabel");
  const progressFill = document.getElementById("progressFill");
  const examState = document.getElementById("examState");

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
  }

  function syncHost() {
    const done = MODULES.filter((m) => state.modules[m.id].completed).length;
    const papersDone = PAPERS.filter((p) => state.papers[p.id].submitted).length;
    try {
      window.openseekArtifact?.setState?.("数据库刷题 · " + done + "/10 关", {
        completed: done,
        currentModule: state.currentModule,
        examUnlocked: done === 10,
        examSubmitted: state.exam.submitted,
        papersDone: papersDone,
        currentPaper: state.currentPaper
      });
    } catch (e) { /* bridge unavailable */ }
  }

  function save() {
    persist();
    syncHost();
  }

  function completedCount() {
    return MODULES.filter((m) => state.modules[m.id].completed).length;
  }

  function allDone() {
    return completedCount() === MODULES.length;
  }

  function isUnlocked(id) {
    return id === 1 || state.modules[id - 1].completed;
  }

  function scrollToMain() {
    const target = document.querySelector(".main");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function updateTop() {
    const done = completedCount();
    progressLabel.textContent = done + " / " + MODULES.length + " 关";
    progressFill.style.width = (done / MODULES.length * 100) + "%";
    if (allDone()) {
      examState.textContent = state.exam.submitted ? "AC 题已完成" : "AC 题已解锁";
      examState.classList.add("open");
    } else {
      examState.textContent = "AC 题未解锁";
      examState.classList.remove("open");
    }
  }

  function renderNav() {
    moduleNav.innerHTML = MODULES.map((m) => {
      const st = state.modules[m.id];
      const unlocked = isUnlocked(m.id);
      const current = state.view === "module" && state.currentModule === m.id;
      const status = st.completed ? "已完成" : (current ? "学习中" : (unlocked ? "可学习" : "未解锁"));
      const cls = "nav-item" + (current ? " current" : "") + (st.completed ? " done" : "");
      return '<button type="button" class="' + cls + '" data-module="' + m.id + '"' + (unlocked ? "" : " disabled") + '>' +
        '<span class="nav-num">' + String(m.id).padStart(2, "0") + '</span>' +
        '<span class="nav-text"><b>' + escapeHtml(m.title) + '</b><small>' + status + '</small></span>' +
        '<span class="nav-mark">' + (st.completed ? "✓" : (unlocked ? "→" : "·")) + '</span>' +
        '</button>';
    }).join("");

    const ok = allDone();
    const current = state.view === "exam";
    const status = ok ? (state.exam.submitted ? "已完成" : (state.exam.started ? "进行中" : "已解锁")) : "完成 10 关后解锁";
    examNav.className = "exam-nav" + (ok ? " open" : "") + (current ? " current" : "");
    examNav.disabled = !ok;
    examNav.innerHTML = '<span class="nav-num">AC</span><span class="nav-text"><b>期末卷 AC 题</b><small>' + status + '</small></span><span class="nav-mark">' + (ok ? "→" : "·") + '</span>';

    paperNav.innerHTML = PAPERS.map((p) => {
      const st = state.papers[p.id];
      const current = state.view === "paper" && state.currentPaper === p.id;
      const status = st.submitted ? "已完成" : (current ? "作答中" : "可作答");
      const cls = "nav-item" + (current ? " current" : "") + (st.submitted ? " done" : "");
      return '<button type="button" class="' + cls + '" data-paper="' + p.id + '">' +
        '<span class="nav-num">' + p.id + '</span>' +
        '<span class="nav-text"><b>' + escapeHtml(p.title) + '</b><small>' + status + '</small></span>' +
        '<span class="nav-mark">' + (st.submitted ? "✓" : "→") + '</span>' +
        '</button>';
    }).join("");
  }

  function renderStepBar(m, st) {
    const steps = [
      { stage: 0, num: "01", title: "基础讲解", desc: "定义、分类、最小例子" },
      { stage: 1, num: "02", title: "进阶讲解", desc: "易错点、对比、解题步骤" },
      { stage: 2, num: "03", title: "随堂练习", desc: "做完本关题，完成打卡" }
    ];
    return '<div class="stepper" role="tablist" aria-label="本关学习步骤">' + steps.map((s) => {
      const accessible = s.stage <= st.stage || st.completed;
      const active = s.stage === st.stage;
      const done = s.stage < st.stage || st.completed;
      return '<button type="button" class="step-btn' + (active ? " active" : "") + (done ? " done" : "") + '" data-action="set-stage" data-stage="' + s.stage + '"' + (accessible ? "" : " disabled") + '>' +
        '<span class="step-num">' + (done && !active ? "✓" : s.num) + '</span>' +
        '<span class="step-text"><b>' + s.title + '</b><small>' + s.desc + '</small></span>' +
        '</button>';
    }).join("") + '</div>';
  }

  function renderQuestion(q, idx, st, submitted) {
    const chosen = st.answers[q.id];
    const isCorrect = submitted && chosen === q.answer;
    const cls = "q-card" + (submitted ? (isCorrect ? " correct" : " wrong") : "");
    let html = '<div class="' + cls + '">' +
      '<div class="q-head"><span class="q-no">Q' + (idx + 1) + '</span><p class="q-text">' + q.q + '</p></div>' +
      '<div class="options">';
    q.options.forEach((opt, i) => {
      let optCls = "opt";
      if (submitted && i === q.answer) optCls += " correct";
      if (submitted && i === chosen && i !== q.answer) optCls += " wrong";
      html += '<label class="' + optCls + '"><input type="radio" name="quiz-' + q.id + '" data-quiz="module" data-qid="' + q.id + '" value="' + i + '"' +
        (chosen === i ? " checked" : "") + (submitted ? " disabled" : "") + '><span>' + opt + '</span></label>';
    });
    html += '</div>';
    if (submitted) {
      html += '<div class="explain"><b>正确答案：</b>' + q.options[q.answer] + '<br>' + q.explain + '</div>';
    }
    html += '</div>';
    return html;
  }

  function renderQuiz(m, st) {
    if (!st.submitted) {
      const answered = Object.keys(st.answers).length;
      return '<div class="quiz-head"><h2>随堂练习</h2><p>共 ' + m.quiz.length + ' 题。全部作答后提交，提交后显示对错和解析。已答 ' + answered + ' / ' + m.quiz.length + '。</p></div>' +
        m.quiz.map((q, i) => renderQuestion(q, i, st, false)).join("") +
        '<div class="actions"><span class="msg" id="quizMsg"></span><button type="button" class="btn primary" data-action="submit-quiz">提交练习</button></div>';
    }
    const perfect = st.score === m.quiz.length;
    let html = m.quiz.map((q, i) => renderQuestion(q, i, st, true)).join("");
    html += '<div class="result-banner" style="margin:14px 0 0;"><div><b>' + st.score + ' / ' + m.quiz.length + '</b><span>本关得分</span></div><p>' +
      (perfect ? "全部答对，掌握得很稳。可以进入下一关。" : "已完成本关练习。建议先看错题解析，再进入下一关；也可以点“重新作答”再练一次。") +
      '</p></div>';
    html += '<div class="actions"><button type="button" class="btn ghost" data-action="retry-quiz">重新作答</button>';
    if (m.id < MODULES.length) {
      html += '<button type="button" class="btn primary" data-action="next-module">完成本关，进入下一关 →</button>';
    } else {
      html += '<button type="button" class="btn primary" data-action="go-exam">10 关完成，进入期末卷 AC 题 →</button>';
    }
    html += '</div>';
    return html;
  }

  function renderModule() {
    const m = moduleById(state.currentModule) || MODULES[0];
    const st = state.modules[m.id];
    if (!isUnlocked(m.id)) {
      state.currentModule = 1;
      renderModule();
      return;
    }
    const stage = st.stage;
    let body = "";
    if (stage === 0) {
      body = '<div class="lesson">' + m.basic + '</div>' +
        '<div class="stage-actions"><span></span><button type="button" class="btn primary" data-action="next-stage">学完基础，进入进阶讲解 →</button></div>';
    } else if (stage === 1) {
      body = '<div class="lesson">' + m.advanced + '</div>' +
        '<div class="stage-actions"><button type="button" class="btn ghost" data-action="prev-stage">← 回看基础</button><button type="button" class="btn primary" data-action="next-stage">进入随堂练习 →</button></div>';
    } else {
      body = renderQuiz(m, st);
    }

    main.innerHTML = '<section class="module-head">' +
      '<div class="kicker">第 ' + String(m.id).padStart(2, "0") + ' 关 / 共 ' + MODULES.length + ' 关</div>' +
      '<h1>' + m.title + '</h1>' +
      '<p class="lead">' + m.goal + '</p>' +
      '<div class="meta-row"><span class="pill">' + m.tag + '</span><span class="pill">建议 ' + m.time + '</span>' +
      '<span class="pill' + (st.completed ? " done" : "") + '">' + (st.completed ? "已完成" : "进行中") + '</span></div>' +
      '</section>' +
      renderStepBar(m, st) +
      '<section class="content-card">' + body + '</section>';
  }

  function renderExamQuestion(q, idx, e, submitted) {
    const chosen = e.answers[q.id];
    const isCorrect = submitted && chosen === q.answer;
    const cls = "q-card" + (submitted ? (isCorrect ? " correct" : " wrong") : "");
    let html = '<div class="' + cls + '">' +
      '<div class="q-head"><span class="q-no">A' + (idx + 1) + '</span><p class="q-text">' + q.q + '</p></div>' +
      '<div class="options">';
    q.options.forEach((opt, i) => {
      let optCls = "opt";
      if (submitted && i === q.answer) optCls += " correct";
      if (submitted && i === chosen && i !== q.answer) optCls += " wrong";
      html += '<label class="' + optCls + '"><input type="radio" name="exam-a-' + q.id + '" data-quiz="exam" data-qid="' + q.id + '" value="' + i + '"' +
        (chosen === i ? " checked" : "") + (submitted ? " disabled" : "") + '><span>' + opt + '</span></label>';
    });
    html += '</div>';
    if (submitted) {
      html += '<div class="explain"><b>正确答案：</b>' + q.options[q.answer] + '<br>' + q.explain + '</div>';
    }
    html += '</div>';
    return html;
  }

  function renderSqlQuestion(q, idx, e, submitted) {
    const self = e.sqlSelf[q.id];
    const text = e.sqlText[q.id] || "";
    const showAnswer = e.sqlRevealed[q.id] || submitted;
    let html = '<div class="q-card sql-q">' +
      '<div class="q-head"><span class="q-no">C' + (idx + 1) + '</span><p class="q-text">' + q.q + '</p></div>' +
      '<p class="hint">提示：' + q.hint + '</p>' +
      '<textarea class="sql-input" data-sql="' + q.id + '" placeholder="在这里写 SQL..."' + (submitted ? " disabled" : "") + '>' + escapeHtml(text) + '</textarea>' +
      '<div class="sql-tools"><button type="button" class="btn ghost small" data-action="toggle-answer" data-qid="' + q.id + '">' + (showAnswer ? "隐藏参考答案" : "查看参考答案") + '</button></div>';
    if (showAnswer) {
      html += '<pre class="sql answer">' + escapeHtml(q.answer) + '</pre>';
    }
    html += '<div class="self-check"><span>自查：</span>' +
      '<label><input type="radio" name="self-' + q.id + '" data-self="' + q.id + '" value="1"' + (self === 1 ? " checked" : "") + (submitted ? " disabled" : "") + '> 写对了 / 等价</label>' +
      '<label><input type="radio" name="self-' + q.id + '" data-self="' + q.id + '" value="0"' + (self === 0 ? " checked" : "") + (submitted ? " disabled" : "") + '> 需要再练</label>' +
      '</div></div>';
    return html;
  }

  function getElapsed() {
    const e = state.exam;
    if (e.submitted) return e.baseElapsed || 0;
    if (e.started && e.startedAt) return (e.baseElapsed || 0) + Math.floor((Date.now() - e.startedAt) / 1000);
    return 0;
  }

  function formatTime(total) {
    const m = Math.floor(total / 60);
    const s = total % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function updateTimerDisplay() {
    const el = document.getElementById("examTimer");
    if (!el) return;
    const sec = getElapsed();
    el.textContent = formatTime(sec);
    const bar = document.getElementById("timerBar");
    if (bar) bar.classList.toggle("over", sec > 1800);
  }

  function renderExamLocked() {
    const done = completedCount();
    const firstIncomplete = MODULES.find((m) => !state.modules[m.id].completed);
    const items = MODULES.filter((m) => !state.modules[m.id].completed).map((m) =>
      '<div class="incomplete-item"><span>第 ' + m.id + ' 关 · ' + m.title + '</span><b>' + (isUnlocked(m.id) ? "可学习" : "未解锁") + '</b></div>'
    ).join("");
    main.innerHTML = '<div class="locked-card">' +
      '<div class="locked-mark">AC</div>' +
      '<h1>期末卷 AC 题尚未解锁</h1>' +
      '<p>请先完成全部 10 个知识点的随堂练习。当前完成 <b>' + done + ' / ' + MODULES.length + '</b> 关。完成所有练习后，这里会自动开放 A 类选择题与 C 类数据库操作题。</p>' +
      '<div class="incomplete-list">' + items + '</div>' +
      '<div class="actions right" style="justify-content:center; margin-top:16px;">' +
      (firstIncomplete ? '<button type="button" class="btn primary" data-action="go-module" data-module="' + firstIncomplete.id + '">继续第 ' + firstIncomplete.id + ' 关</button>' : '') +
      '</div></div>';
  }

  function renderExamIntro() {
    main.innerHTML = '<section class="exam-intro">' +
      '<div class="kicker">FINAL · AC 题</div>' +
      '<h1>期末卷 AC 题</h1>' +
      '<p>你已经完成 10 关练习。现在进入期末卷 AC 训练：先做 A 类单项选择题，再做 C 类数据库操作；建议限时 30 分钟，写完再对照参考答案。</p>' +
      '<div class="exam-grid">' +
      '<div class="exam-box"><b>A 类 · 单项选择题</b><span>10 题 · 覆盖 10 个知识点 · 自动判分</span></div>' +
      '<div class="exam-box"><b>C 类 · 数据库操作</b><span>7 题 · 手写 SQL · 查看参考答案后自查</span></div>' +
      '</div>' +
      '<p class="note">说明：你提供的复习材料没有单独标注 A / C 卷编号，这里按“A 类选择题 + C 类数据库操作题”组织 AC 训练；题目均来自复习题与知识点清单。</p>' +
      '<div class="actions"><button type="button" class="btn ghost" data-action="back-to-module">← 返回复习</button><button type="button" class="btn primary" data-action="start-exam">开始 AC 题 →</button></div>' +
      '</section>';
  }

  function renderExam() {
    if (!allDone()) { renderExamLocked(); return; }
    const e = state.exam;
    if (!e.started) { renderExamIntro(); return; }

    if (e.submitted) {
      const aScore = EXAM_A.filter((q) => e.answers[q.id] === q.answer).length;
      const cSelf = EXAM_C.filter((q) => e.sqlSelf[q.id] === 1).length;
      let html = '<section class="exam-intro" style="margin-bottom:12px;">' +
        '<div class="kicker">AC 题结果</div><h1>AC 题已完成</h1>' +
        '<p>下面是本次作答结果与逐题解析。C 类为自查结果，建议把“需要再练”的题回到第 3 关重新写一遍。</p>' +
        '<div class="exam-summary">' +
        '<div class="summary-box"><b>' + aScore + ' / ' + EXAM_A.length + '</b><span>A 类选择题得分</span></div>' +
        '<div class="summary-box"><b>' + cSelf + ' / ' + EXAM_C.length + '</b><span>C 类 SQL 自评正确</span></div>' +
        '<div class="summary-box"><b>' + formatTime(e.baseElapsed || 0) + '</b><span>本次用时</span></div>' +
        '</div>' +
        '<div class="actions"><button type="button" class="btn ghost" data-action="back-to-module">← 返回复习</button><button type="button" class="btn primary" data-action="reset-exam">重做 AC 题</button></div>' +
        '</section>';

      html += '<section class="content-card">' +
        '<div class="exam-section"><h2>A 类 · 单项选择题</h2><p>共 10 题，自动判分。</p>' +
        EXAM_A.map((q, i) => renderExamQuestion(q, i, e, true)).join("") + '</div>' +
        '<div class="exam-section"><h2>C 类 · 数据库操作</h2><p>共 7 题，按参考答案自查。</p>' +
        EXAM_C.map((q, i) => renderSqlQuestion(q, i, e, true)).join("") + '</div>' +
        '</section>';
      main.innerHTML = html;
      return;
    }

    let html = '<section class="exam-intro" style="padding:14px 16px; margin-bottom:12px;">' +
      '<div class="kicker">AC 题进行中</div>' +
      '<h1 style="font-size:22px; margin-bottom:4px;">期末卷 AC 题</h1>' +
      '<p style="margin-bottom:10px;">A 类 10 题 + C 类 7 题。先完成 A 类，再写 C 类 SQL；全部作答并完成 C 类自查后交卷。</p>' +
      '<div class="timer-bar" id="timerBar"><span>已用时</span><b id="examTimer">00:00</b><span>建议 30 分钟</span></div>' +
      '</section>' +
      '<section class="content-card">' +
      '<div class="exam-section"><h2>A 类 · 单项选择题</h2><p>共 10 题，每题 1 个正确选项。</p>' +
      EXAM_A.map((q, i) => renderExamQuestion(q, i, e, false)).join("") + '</div>' +
      '<div class="exam-section"><h2>C 类 · 数据库操作</h2><p>共 7 题。先自己写 SQL，再点“查看参考答案”对照，最后完成自查。</p>' +
      EXAM_C.map((q, i) => renderSqlQuestion(q, i, e, false)).join("") + '</div>' +
      '<div class="actions"><span class="msg" id="examMsg"></span><button type="button" class="btn primary" data-action="submit-exam">交卷并查看结果</button></div>' +
      '</section>';
    main.innerHTML = html;
    updateTimerDisplay();
  }

  function paperById(id) {
    return PAPERS.find((p) => p.id === id) || PAPERS[0];
  }

  function renderPaperQuestion(q, st, submitted) {
    const chosen = st.answers[q.id];
    const isCorrect = submitted && chosen === q.answer;
    const cls = "q-card" + (submitted ? (isCorrect ? " correct" : " wrong") : "");
    let html = '<div class="' + cls + '">' +
      '<div class="q-head"><span class="q-no">第' + q.no + '题 · ' + q.points + '分</span><p class="q-text">' + q.q + '</p></div>' +
      '<div class="options">';
    q.options.forEach((opt, i) => {
      let optCls = "opt";
      if (submitted && i === q.answer) optCls += " correct";
      if (submitted && i === chosen && i !== q.answer) optCls += " wrong";
      html += '<label class="' + optCls + '"><input type="radio" name="paper-' + q.id + '" data-quiz="paper" data-qid="' + q.id + '" value="' + i + '"' +
        (chosen === i ? " checked" : "") + (submitted ? " disabled" : "") + '><span>' + opt + '</span></label>';
    });
    html += '</div>';
    if (submitted) {
      html += '<div class="explain"><b>正确答案：</b>' + q.options[q.answer] + '<br>' + q.explain + '</div>';
    }
    html += '</div>';
    return html;
  }

  function renderPaperCalc(q, st, submitted) {
    const showAnswer = st.calcRevealed || submitted;
    const self = st.calcSelf;
    let html = '<div class="q-card sql-q">' +
      '<div class="q-head"><span class="q-no">第' + q.no + '题 · ' + q.points + '分</span><p class="q-text">' + q.q + '</p></div>' +
      '<p class="hint">先自己写计算过程，再点“查看参考答案”对照，最后完成自查。</p>' +
      '<textarea class="sql-input" data-calc="' + q.id + '" placeholder="在这里写你的计算过程..."' + (submitted ? " disabled" : "") + '>' + escapeHtml(st.calcText || "") + '</textarea>' +
      '<div class="sql-tools"><button type="button" class="btn ghost small" data-action="toggle-paper-calc" data-qid="' + q.id + '">' + (showAnswer ? "隐藏参考答案" : "查看参考答案") + '</button></div>';
    if (showAnswer) {
      html += '<pre class="sql answer">' + escapeHtml(q.answer) + '</pre>';
    }
    html += '<div class="self-check"><span>自查：</span>' +
      '<label><input type="radio" name="paper-self-' + q.id + '" data-calc-self="' + q.id + '" value="1"' + (self === 1 ? " checked" : "") + (submitted ? " disabled" : "") + '> 写对了 / 等价</label>' +
      '<label><input type="radio" name="paper-self-' + q.id + '" data-calc-self="' + q.id + '" value="0"' + (self === 0 ? " checked" : "") + (submitted ? " disabled" : "") + '> 需要再练</label>' +
      '</div>';
    if (submitted) {
      html += '<div class="explain"><b>参考结论：</b>' + q.explain + '</div>';
    }
    html += '</div>';
    return html;
  }

  function renderPaper() {
    const p = paperById(state.currentPaper);
    const st = state.papers[p.id];
    const objectiveQs = p.questions.filter((q) => q.type !== "calc");
    const calcQs = p.questions.filter((q) => q.type === "calc");
    const totalPoints = p.questions.reduce((sum, q) => sum + q.points, 0);
    const objectiveTotal = objectiveQs.reduce((sum, q) => sum + q.points, 0);
    let html = '<section class="module-head">' +
      '<div class="kicker">期末真题 · 试卷 ' + p.id + ' / 共 ' + PAPERS.length + ' 套</div>' +
      '<h1>' + p.title + '</h1>' +
      '<p class="lead">' + p.desc + '。先做客观题，再写计算分析题；全部完成后交卷查看答案与解析。</p>' +
      '<div class="meta-row"><span class="pill">共 ' + totalPoints + ' 分</span><span class="pill">客观题 ' + objectiveQs.length + ' 题</span>' +
      (calcQs.length ? '<span class="pill">计算分析 ' + calcQs.length + ' 题</span>' : '') +
      '<span class="pill' + (st.submitted ? " done" : "") + '">' + (st.submitted ? "已完成" : "作答中") + '</span></div>' +
      '</section>';

    if (!st.submitted) {
      html += '<section class="content-card">' +
        '<div class="quiz-head"><h2>' + p.title + ' · 开始作答</h2><p>客观题直接选；计算分析题先写过程，再对照参考答案自查。全部完成后交卷。</p></div>' +
        objectiveQs.map((q) => renderPaperQuestion(q, st, false)).join("") +
        calcQs.map((q) => renderPaperCalc(q, st, false)).join("") +
        '<div class="actions"><span class="msg" id="paperMsg"></span><button type="button" class="btn primary" data-action="submit-paper">交卷并查看结果</button></div>' +
        '</section>';
    } else {
      const calcPoints = calcQs.reduce((sum, q) => sum + q.points, 0);
      const calcSelfPoints = calcQs.length && st.calcSelf === 1 ? calcPoints : 0;
      const estimated = st.objectiveScore + calcSelfPoints;
      html += '<section class="content-card">' +
        objectiveQs.map((q) => renderPaperQuestion(q, st, true)).join("") +
        calcQs.map((q) => renderPaperCalc(q, st, true)).join("") +
        '<div class="exam-summary" style="margin-top:14px;">' +
        '<div class="summary-box"><b>' + st.objectiveScore + ' / ' + objectiveTotal + '</b><span>客观题得分</span></div>' +
        (calcQs.length ? '<div class="summary-box"><b>' + (st.calcSelf === 1 ? "正确 / 等价" : "需要再练") + '</b><span>计算分析题自评</span></div>' : '') +
        '<div class="summary-box"><b>' + estimated + ' / ' + totalPoints + '</b><span>估算总分</span></div>' +
        '</div>' +
        '<div class="actions"><button type="button" class="btn ghost" data-action="retry-paper">重做本卷</button>' +
        (p.id < PAPERS.length ? '<button type="button" class="btn primary" data-action="next-paper">进入试卷 ' + (p.id + 1) + ' →</button>' : '<button type="button" class="btn primary" data-action="back-to-module">返回学习地图</button>') +
        '</div></section>';
    }
    main.innerHTML = html;
  }

  function submitPaper() {
    const p = paperById(state.currentPaper);
    const st = state.papers[p.id];
    const objectiveQs = p.questions.filter((q) => q.type !== "calc");
    const calcQs = p.questions.filter((q) => q.type === "calc");
    const missingObjective = objectiveQs.filter((q) => st.answers[q.id] === undefined).length;
    const missingCalc = calcQs.filter((q) => !(st.calcText || "").trim()).length;
    const missingCalcSelf = calcQs.filter((q) => st.calcSelf === undefined).length;
    if (missingObjective > 0 || missingCalc > 0 || missingCalcSelf > 0) {
      const msg = document.getElementById("paperMsg");
      let text = "还不能交卷：";
      if (missingObjective > 0) text += " 客观题还有 " + missingObjective + " 题未选；";
      if (missingCalc > 0) text += " 计算分析题还有 " + missingCalc + " 题未写；";
      if (missingCalcSelf > 0) text += " 计算分析题还有 " + missingCalcSelf + " 题未自查；";
      if (msg) msg.textContent = text;
      return;
    }
    st.objectiveScore = objectiveQs.reduce((sum, q) => sum + (st.answers[q.id] === q.answer ? q.points : 0), 0);
    st.submitted = true;
    save();
    render();
    setTimeout(() => {
      const target = document.querySelector(".exam-summary");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  function retryPaper() {
    const p = paperById(state.currentPaper);
    state.papers[p.id] = freshPaperState();
    save();
    render();
    scrollToMain();
  }

  function togglePaperCalc(qid) {
    const p = paperById(state.currentPaper);
    const st = state.papers[p.id];
    st.calcRevealed = !st.calcRevealed;
    save();
    render();
  }

  function nextPaper() {
    if (state.currentPaper < PAPERS.length) {
      state.currentPaper += 1;
      state.view = "paper";
      save();
      render();
      scrollToMain();
    }
  }

  function render() {
    updateTop();
    renderNav();
    if (state.view === "exam") {
      renderExam();
    } else if (state.view === "paper") {
      renderPaper();
    } else {
      renderModule();
    }
  }

  function submitQuiz() {
    const m = moduleById(state.currentModule);
    const st = state.modules[m.id];
    const missing = m.quiz.filter((q) => st.answers[q.id] === undefined).length;
    if (missing > 0) {
      const msg = document.getElementById("quizMsg");
      if (msg) msg.textContent = "还有 " + missing + " 题未作答，请先答完再提交。";
      return;
    }
    st.score = m.quiz.filter((q) => st.answers[q.id] === q.answer).length;
    st.submitted = true;
    st.completed = true;
    save();
    render();
    setTimeout(() => {
      const target = document.querySelector(".result-banner");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  function retryQuiz() {
    const m = moduleById(state.currentModule);
    const st = state.modules[m.id];
    st.answers = {};
    st.submitted = false;
    st.score = 0;
    save();
    render();
    scrollToMain();
  }

  function goNextModule() {
    const current = state.currentModule;
    if (current < MODULES.length) {
      const next = current + 1;
      if (isUnlocked(next)) {
        state.currentModule = next;
        state.view = "module";
        if (!state.modules[next].completed && state.modules[next].stage === 0) {
          state.modules[next].stage = 0;
        }
        save();
        render();
        scrollToMain();
      }
    }
  }

  function submitExam() {
    const e = state.exam;
    const missingA = EXAM_A.filter((q) => e.answers[q.id] === undefined).length;
    const missingSql = EXAM_C.filter((q) => !(e.sqlText[q.id] || "").trim()).length;
    const missingSelf = EXAM_C.filter((q) => e.sqlSelf[q.id] === undefined).length;
    if (missingA > 0 || missingSql > 0 || missingSelf > 0) {
      const msg = document.getElementById("examMsg");
      let text = "还不能交卷：";
      if (missingA > 0) text += " A 类还有 " + missingA + " 题未选；";
      if (missingSql > 0) text += " C 类还有 " + missingSql + " 题未写；";
      if (missingSelf > 0) text += " C 类还有 " + missingSelf + " 题未自查；";
      if (msg) msg.textContent = text;
      return;
    }
    e.baseElapsed = getElapsed();
    e.startedAt = null;
    e.submitted = true;
    save();
    render();
    setTimeout(() => {
      const target = document.querySelector(".exam-summary");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  function startExam() {
    const e = state.exam;
    e.started = true;
    e.submitted = false;
    e.startedAt = Date.now();
    e.baseElapsed = 0;
    e.answers = {};
    e.sqlText = {};
    e.sqlRevealed = {};
    e.sqlSelf = {};
    save();
    render();
    scrollToMain();
  }

  function resetExam() {
    state.exam = freshExam();
    save();
    render();
    scrollToMain();
  }

  function handleClick(e) {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === "next-stage") {
      const m = moduleById(state.currentModule);
      const st = state.modules[m.id];
      st.stage = Math.min(2, st.stage + 1);
      save();
      render();
      scrollToMain();
    } else if (action === "prev-stage") {
      const m = moduleById(state.currentModule);
      const st = state.modules[m.id];
      st.stage = Math.max(0, st.stage - 1);
      save();
      render();
      scrollToMain();
    } else if (action === "set-stage") {
      const m = moduleById(state.currentModule);
      const st = state.modules[m.id];
      const target = Number(btn.dataset.stage);
      if (target <= st.stage || st.completed) {
        st.stage = target;
        save();
        render();
        scrollToMain();
      }
    } else if (action === "submit-quiz") {
      submitQuiz();
    } else if (action === "retry-quiz") {
      retryQuiz();
    } else if (action === "next-module") {
      goNextModule();
    } else if (action === "go-exam") {
      if (allDone()) {
        state.view = "exam";
        save();
        render();
        scrollToMain();
      }
    } else if (action === "go-module") {
      const id = Number(btn.dataset.module);
      if (moduleById(id) && isUnlocked(id)) {
        state.view = "module";
        state.currentModule = id;
        save();
        render();
        scrollToMain();
      }
    } else if (action === "start-exam") {
      startExam();
    } else if (action === "submit-exam") {
      submitExam();
    } else if (action === "reset-exam") {
      resetExam();
    } else if (action === "back-to-module") {
      state.view = "module";
      save();
      render();
      scrollToMain();
    } else if (action === "toggle-answer") {
      const qid = btn.dataset.qid;
      const e = state.exam;
      e.sqlRevealed[qid] = !e.sqlRevealed[qid];
      save();
      render();
    } else if (action === "submit-paper") {
      submitPaper();
    } else if (action === "retry-paper") {
      retryPaper();
    } else if (action === "toggle-paper-calc") {
      togglePaperCalc(btn.dataset.qid);
    } else if (action === "next-paper") {
      nextPaper();
    }
  }

  function handleChange(e) {
    const t = e.target;
    if (!(t instanceof HTMLInputElement)) return;
    if (t.matches('input[data-quiz="module"]')) {
      const m = moduleById(state.currentModule);
      const st = state.modules[m.id];
      st.answers[t.dataset.qid] = Number(t.value);
      persist();
      const head = main.querySelector(".quiz-head p");
      if (head) {
        const answered = Object.keys(st.answers).length;
        head.textContent = "共 " + m.quiz.length + " 题。全部作答后提交，提交后显示对错和解析。已答 " + answered + " / " + m.quiz.length + "。";
      }
    } else if (t.matches('input[data-quiz="exam"]')) {
      state.exam.answers[t.dataset.qid] = Number(t.value);
      persist();
    } else if (t.matches("input[data-self]")) {
      state.exam.sqlSelf[t.dataset.self] = Number(t.value);
      persist();
    } else if (t.matches('input[data-quiz="paper"]')) {
      state.papers[state.currentPaper].answers[t.dataset.qid] = Number(t.value);
      persist();
    } else if (t.matches("input[data-calc-self]")) {
      state.papers[state.currentPaper].calcSelf = Number(t.value);
      persist();
    }
  }

  function handleInput(e) {
    const t = e.target;
    if (t instanceof HTMLTextAreaElement && t.matches("textarea[data-sql]")) {
      state.exam.sqlText[t.dataset.sql] = t.value;
      persist();
    } else if (t instanceof HTMLTextAreaElement && t.matches("textarea[data-calc]")) {
      state.papers[state.currentPaper].calcText = t.value;
      persist();
    }
  }

  moduleNav.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-module]");
    if (!btn || btn.disabled) return;
    const id = Number(btn.dataset.module);
    if (!isUnlocked(id)) return;
    state.view = "module";
    state.currentModule = id;
    save();
    render();
    scrollToMain();
  });

  examNav.addEventListener("click", () => {
    if (!allDone()) return;
    state.view = "exam";
    save();
    render();
    scrollToMain();
  });

  paperNav.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-paper]");
    if (!btn) return;
    state.view = "paper";
    state.currentPaper = Number(btn.dataset.paper);
    save();
    render();
    scrollToMain();
  });

  main.addEventListener("click", handleClick);
  main.addEventListener("change", handleChange);
  main.addEventListener("input", handleInput);

  // Start timer loop once. The loop only updates the timer text while an exam is running.
  if (!timerHandle) {
    timerHandle = setInterval(() => {
      if (state.exam.started && !state.exam.submitted) updateTimerDisplay();
    }, 1000);
  }

  render();
  syncHost();
})();
