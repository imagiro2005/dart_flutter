// ==========================================================================
// HỆ THỐNG ÔN THI LẬP TRÌNH ĐA NỀN TẢNG (DART & FLUTTER) - TS. NGUYỄN DUY NHẬT VIỄN
// Phiên bản 2.1: Chống nháy Theme, PWA Offline, Diacritics Search, JSON Import/Export,
// Resume Learning, Reload-proof Exam Draft, Full ARIA Accessibility & Clean Dart Code
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // ==========================================================================
  // STATE MANAGEMENT & STORAGE KEYS
  // ==========================================================================
  const PROGRESS_KEY = "ON_THI_DART_PROGRESS_V2";
  const BOOKMARKS_KEY = "ON_THI_DART_BOOKMARKS";
  const WRONGS_KEY = "ON_THI_DART_WRONGS_V2";
  const HISTORY_KEY = "ON_THI_DART_EXAM_HISTORY";
  const DRAFT_EXAM_KEY = "ON_THI_DART_EXAM_DRAFT";
  const LAST_POS_KEY = "ON_THI_DART_LAST_POSITION";
  const THEME_STORAGE_KEY = "ON_THI_DART_THEME";

  let currentCatId = "c1";
  let topicStats = {}; // { catId: { correct: 0, wrong: 0, answers: { qId: number | number[] } } }
  let pendingPracticeAnswers = {}; // { [qId]: number[] } - unchecked selections in Tab 1
  let bookmarkedQuestions = {}; // { [qId]: true }
  let wrongTimestamps = {}; // { [qId]: timestamp }
  let practiceFilter = "all"; // 'all' | 'theory' | 'unanswered' | 'wrong' | 'correct' | 'bookmarked' | 'spaced'
  let examHistory = []; // [ { id, date, preset, score, correct, total } ]

  // Exam States
  let activeExamQuestions = [];
  let examAnswers = {};     // { index: [optionIndex] }
  let examFlagged = {};     // { index: true/false }
  let examInstantChecked = {}; // { index: true } - checked questions in instant mode
  let examTimerInterval = null;
  let examRemainingSeconds = 0;
  let examMode = "strict";   // 'strict' (thi thật) | 'instant' (luyện thi)
  let lastExamResults = null;
  let isExamActive = false;
  let currentPresetTitle = "Đề Chuẩn Lý Thuyết Cơ Bản 40 câu";

  // Unified Answer Helpers (Single & Multi-select Exact Matching)
  function getCorrectList(q) {
    const raw = Array.isArray(q.answer) ? q.answer : (Array.isArray(q.answers) ? q.answers : [q.answer]);
    return raw.filter(v => v !== undefined && v !== null).map(Number).sort((a, b) => a - b);
  }

  function normalizeAnswerList(ans) {
    if (ans === undefined || ans === null) return [];
    const list = Array.isArray(ans) ? ans : [ans];
    return [...new Set(list.filter(v => v !== undefined && v !== null).map(Number))].sort((a, b) => a - b);
  }

  function isAnswerExact(userAns, q) {
    const correctList = getCorrectList(q);
    const userList = normalizeAnswerList(userAns);
    return userList.length === correctList.length && userList.every((val, i) => val === correctList[i]);
  }

  // Active question index for Keyboard Navigation & Mobile Bar
  let currentFocusedQIndex = 0;

  // DOM Elements - Navigation & Header
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");
  const btnThemeToggle = document.getElementById("btn-theme-toggle");
  const themeIconSun = document.getElementById("theme-icon-sun");
  const themeIconMoon = document.getElementById("theme-icon-moon");
  const segBarCorrect = document.getElementById("seg-bar-correct");
  const segBarWrong = document.getElementById("seg-bar-wrong");
  const globalProgressText = document.getElementById("global-progress-text");
  const metaThemeColor = document.getElementById("meta-theme-color");

  // DOM Elements - Tab 1: Learn & Practice
  const topicListContainer = document.getElementById("learn-topic-list");
  const theoryTitle = document.getElementById("theory-title");
  const currentCatBadge = document.getElementById("current-cat-badge");
  const theoryObjectives = document.getElementById("theory-objectives");
  const theoryContentBody = document.getElementById("theory-content-body");
  const topicQuizCount = document.getElementById("topic-quiz-count");
  const jumpQCount = document.getElementById("jump-q-count");
  const topicQuestionsContainer = document.getElementById("topic-questions-container");
  const btnJumpToQuiz = document.getElementById("btn-jump-to-quiz");
  const btnJumpToTop = document.getElementById("btn-jump-to-top");
  const btnResetTopicQuiz = document.getElementById("btn-reset-topic-quiz");
  const btnClearAllProgress = document.getElementById("btn-clear-all-progress");
  const practiceMiniPalette = document.getElementById("practice-mini-palette");
  const practiceFilterBar = document.getElementById("practice-filter-bar");
  const sidebarSearchInput = document.getElementById("sidebar-search-input");
  const sidebarTotalCatPill = document.getElementById("sidebar-total-cat-pill");
  const btnMobileSidebar = document.getElementById("btn-mobile-sidebar");
  const learnSidebar = document.getElementById("learn-sidebar");
  const mobileOverlay = document.getElementById("mobile-overlay");
  const mobileCurQ = document.getElementById("mobile-cur-q");
  const mobileTotalQ = document.getElementById("mobile-total-q");
  const btnMobilePrev = document.getElementById("btn-mobile-prev");
  const btnMobileNext = document.getElementById("btn-mobile-next");

  // Resume Banner & Storage Export/Import Elements
  const resumeBanner = document.getElementById("resume-banner");
  const resumeTitle = document.getElementById("resume-title");
  const resumeQLabel = document.getElementById("resume-q-label");
  const btnResumeAction = document.getElementById("btn-resume-action");
  const btnExportProgress = document.getElementById("btn-export-progress");
  const btnImportProgress = document.getElementById("btn-import-progress");
  const fileImportProgress = document.getElementById("file-import-progress");

  // DOM Elements - Tab 2: Exam Simulator
  const examSetup = document.getElementById("exam-setup");
  const examRunning = document.getElementById("exam-running");
  const examResult = document.getElementById("exam-result");
  const examPresetSelect = document.getElementById("exam-q-preset");
  const groupCustomCat = document.getElementById("group-custom-cat");
  const examSelectCat = document.getElementById("exam-select-cat");
  const btnStartExam = document.getElementById("btn-start-exam");
  const btnSubmitExam = document.getElementById("btn-submit-exam");
  const examTimerDisplay = document.getElementById("exam-timer-display");
  const examTimerBox = document.getElementById("exam-timer-box");
  const examAnsweredCount = document.getElementById("exam-answered-count");
  const examFlaggedCount = document.getElementById("exam-flagged-count");
  const examPalette = document.getElementById("exam-palette");
  const examQuestionsList = document.getElementById("exam-questions-list");
  const btnReviewExam = document.getElementById("btn-review-exam");
  const btnRestartExam = document.getElementById("btn-restart-exam");
  const btnRetryWrongs = document.getElementById("btn-retry-wrongs");
  const examReviewContainer = document.getElementById("exam-review-container");
  const examReviewList = document.getElementById("exam-review-list");
  const reviewFilterBar = document.getElementById("review-filter-bar");
  const catBreakdownContainer = document.getElementById("cat-breakdown-container");
  const examHistoryContainer = document.getElementById("exam-history-container");

  // DOM Elements - Tab 3: Cheatsheet
  const cheatsheetSearchInput = document.getElementById("cheatsheet-search-input");
  const btnPrintCheatsheet = document.getElementById("btn-print-cheatsheet");
  const cheatsheetCardsContainer = document.getElementById("cheatsheet-cards-container");

  // ==========================================================================
  // 1. VIETNAMESE DIACRITICS NORMALIZER
  // ==========================================================================
  function removeVietnameseTones(str) {
    if (!str) return "";
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .trim();
  }

  // ==========================================================================
  // 2. THEME SWITCHER (ANTI-FLICKER & DYNAMIC THEME-COLOR)
  // ==========================================================================
  function initTheme() {
    let savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (!savedTheme) {
      savedTheme = "light";
    }
    applyTheme(savedTheme);

    if (btnThemeToggle) {
      btnThemeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const nextTheme = current === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        showToast(nextTheme === "dark" ? "Đã bật giao diện tối (Dark Mode)" : "Đã bật giao diện sáng (Light Mode)", "🌗");
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", theme === "light" ? "#ffffff" : "#11141a");
    }
    if (themeIconSun && themeIconMoon) {
      if (theme === "light") {
        themeIconSun.style.display = "none";
        themeIconMoon.style.display = "block";
      } else {
        themeIconSun.style.display = "block";
        themeIconMoon.style.display = "none";
      }
    }
  }

  // ==========================================================================
  // 3. DART SYNTAX HIGHLIGHTER & FORMATTER
  // ==========================================================================
  function escapeHtml(text) {
    if (!text) return "";
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function highlightDartCode(rawCode) {
    let code = escapeHtml(rawCode);
    const placeholders = [];

    function saveLiteral(match) {
      placeholders.push(match);
      return `___DART_LIT_${placeholders.length - 1}___`;
    }

    // 1. Comments
    code = code.replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g, saveLiteral);

    // 2. Strings
    code = code.replace(/(r?'''[\s\S]*?'''|r?"""[\s\S]*?"""|r?'[^'\n]*'|r?"[^"\n]*")/g, saveLiteral);

    // 3. Annotations
    code = code.replace(/(@[a-zA-Z_]\w*)/g, '<span class="tok-meta">$1</span>');

    // 4. Keywords
    const keywords = /\b(abstract|as|assert|async|await|break|case|catch|class|const|continue|covariant|default|deferred|do|dynamic|else|enum|export|extends|extension|external|factory|false|final|finally|for|Function|get|hide|if|implements|import|in|interface|is|late|library|mixin|new|null|of|on|operator|part|rethrow|return|set|show|static|super|switch|sync|this|throw|true|try|typedef|var|void|while|with|yield)\b/g;
    code = code.replace(keywords, '<span class="tok-kw">$1</span>');

    // 5. Types & Flutter Classes
    const types = /\b(int|double|num|String|bool|List|Set|Map|Runes|Symbol|Object|Future|Stream|StreamController|StreamSubscription|Duration|DateTime|RegExp|Uri|Iterable|Iterator|Widget|StatelessWidget|StatefulWidget|State|BuildContext|Key|InheritedWidget|ChangeNotifier|ValueNotifier|Provider|Consumer|Scaffold|Container|Row|Column|Expanded|Flexible|Stack|Positioned)\b/g;
    code = code.replace(types, '<span class="tok-type">$1</span>');

    // 6. Numbers
    code = code.replace(/\b(0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');

    // 7. Restore Comments and Strings
    placeholders.forEach((lit, idx) => {
      let span;
      if (lit.startsWith("//") || lit.startsWith("/*")) {
        span = `<span class="tok-comment">${lit}</span>`;
      } else {
        span = `<span class="tok-str">${lit}</span>`;
      }
      code = code.replace(`___DART_LIT_${idx}___`, span);
    });

    return code;
  }

  function formatQuestionTitle(rawText) {
    if (!rawText) return "";

    const codeBlocks = [];
    let s = rawText.replace(/```(?:dart)?([\s\S]*?)```/g, (match, code) => {
      const trimmed = code.trim();
      const highlighted = highlightDartCode(trimmed);
      codeBlocks.push(`
        <div class="code-wrap" style="position: relative; margin: 8px 0;">
          <button class="btn-copy-code" aria-label="Sao chép mã" title="Sao chép mã nguồn">Sao chép</button>
          <pre class="code-block"><code>${highlighted}</code></pre>
        </div>
      `);
      return `___CODE_BLOCK_${codeBlocks.length - 1}___`;
    });

    const inlineCodes = [];
    s = s.replace(/`([^`]+)`/g, (match, inline) => {
      inlineCodes.push(`<code>${escapeHtml(inline)}</code>`);
      return `___INLINE_CODE_${inlineCodes.length - 1}___`;
    });

    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');

    inlineCodes.forEach((code, i) => {
      s = s.replace(`___INLINE_CODE_${i}___`, code);
    });

    codeBlocks.forEach((block, i) => {
      s = s.replace(`___CODE_BLOCK_${i}___`, block);
    });

    return s;
  }

  // Toast notification helper
  function showToast(message) {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 2400);
  }

  // ==========================================================================
  // 4. STORAGE & PROGRESS MANAGEMENT (EXPORT / IMPORT JSON)
  // ==========================================================================
  function saveProgressToStorage() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(topicStats));
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarkedQuestions));
      localStorage.setItem(WRONGS_KEY, JSON.stringify(wrongTimestamps));
    } catch (e) {
      console.warn("Lỗi lưu storage:", e);
    }
    updateGlobalHeaderProgress();
  }

  function loadProgressFromStorage() {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) topicStats = JSON.parse(saved);
      const savedBm = localStorage.getItem(BOOKMARKS_KEY);
      if (savedBm) bookmarkedQuestions = JSON.parse(savedBm);
      const savedWrongs = localStorage.getItem(WRONGS_KEY);
      if (savedWrongs) wrongTimestamps = JSON.parse(savedWrongs);
      const savedHist = localStorage.getItem(HISTORY_KEY);
      if (savedHist) examHistory = JSON.parse(savedHist);
    } catch (e) {
      console.warn("Lỗi đọc storage:", e);
    }
  }

  // Export Progress to JSON
  function exportProgressJSON() {
    const exportData = {
      version: "2.1",
      exportedAt: new Date().toISOString(),
      topicStats,
      bookmarkedQuestions,
      wrongTimestamps,
      examHistory
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tiendo_onthi_dart_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Đã xuất tiến độ ra file JSON thành công!", "📤");
  }

  // Import Progress from JSON
  function importProgressJSON(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!data || typeof data !== "object") throw new Error("File không đúng định dạng!");

        if (data.topicStats) topicStats = data.topicStats;
        if (data.bookmarkedQuestions) bookmarkedQuestions = data.bookmarkedQuestions;
        if (data.wrongTimestamps) wrongTimestamps = data.wrongTimestamps;
        if (data.examHistory) examHistory = data.examHistory;

        saveProgressToStorage();
        localStorage.setItem(HISTORY_KEY, JSON.stringify(examHistory));

        updateTopicStatsBadge(currentCatId);
        updateSidebarProgress();
        renderPracticeMiniPalette(currentCatId);
        renderTopicQuestions(currentCatId);
        renderExamHistory();

        showToast("Đã nhập tiến độ học tập thành công!", "📥");
      } catch (err) {
        alert("Lỗi khi đọc file JSON: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  if (btnExportProgress) {
    btnExportProgress.addEventListener("click", exportProgressJSON);
  }
  if (btnImportProgress && fileImportProgress) {
    btnImportProgress.addEventListener("click", () => fileImportProgress.click());
    fileImportProgress.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        importProgressJSON(e.target.files[0]);
        fileImportProgress.value = "";
      }
    });
  }

  // ==========================================================================
  // 5. RESUME LEARNING FROM LAST POSITION
  // ==========================================================================
  function saveLastPosition(catId, qId, qIndex) {
    try {
      const pos = {
        catId,
        qId,
        qIndex: qIndex !== undefined ? qIndex : 0,
        timestamp: Date.now()
      };
      localStorage.setItem(LAST_POS_KEY, JSON.stringify(pos));
    } catch (e) {}
  }

  function checkResumeBanner() {
    if (!resumeBanner) return;
    try {
      const saved = localStorage.getItem(LAST_POS_KEY);
      if (!saved) return;
      const pos = JSON.parse(saved);
      const catObj = APP_DATA.categories.find(c => c.id === pos.catId);
      if (!catObj) return;

      if (resumeTitle) resumeTitle.textContent = catObj.title.split(":")[0];
      if (resumeQLabel) resumeQLabel.textContent = `Câu ${pos.qIndex + 1}`;
      resumeBanner.classList.add("active");

      if (btnResumeAction) {
        btnResumeAction.onclick = () => {
          switchToLearnChapter(pos.catId);
          setTimeout(() => {
            const card = document.getElementById(`topic-q-card-${pos.qId}`);
            if (card) {
              card.scrollIntoView({ behavior: "smooth", block: "center" });
              highlightActiveKBCard(card);
            }
          }, 350);
        };
      }
    } catch (e) {}
  }

  // Tri-color Segmented Header Progress Bar
  function updateGlobalHeaderProgress() {
    let totalAnswered = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    const totalQuestions = (APP_DATA && APP_DATA.questions) ? APP_DATA.questions.length : 270;

    APP_DATA.categories.forEach(cat => {
      const stats = topicStats[cat.id];
      if (stats && stats.answers) {
        const answeredKeys = Object.keys(stats.answers);
        totalAnswered += answeredKeys.length;
        answeredKeys.forEach(qId => {
          const q = APP_DATA.questions.find(item => (item.id || item.qId) === qId);
          if (q) {
            if (isAnswerExact(stats.answers[qId], q)) {
              totalCorrect++;
            } else {
              totalWrong++;
            }
          }
        });
      }
    });

    const correctPct = (totalCorrect / totalQuestions) * 100;
    const wrongPct = (totalWrong / totalQuestions) * 100;

    if (segBarCorrect) segBarCorrect.style.width = `${correctPct.toFixed(1)}%`;
    if (segBarWrong) segBarWrong.style.width = `${wrongPct.toFixed(1)}%`;

    if (globalProgressText) {
      const totalPct = Math.round((totalAnswered / totalQuestions) * 100);
      globalProgressText.textContent = `Đúng: ${totalCorrect} | Sai: ${totalWrong} | Tiến độ: ${totalAnswered}/${totalQuestions} (${totalPct}%)`;
    }
  }

  // Sidebar with completion percentage & weak chapter indicator (<70%)
  function updateSidebarProgress() {
    APP_DATA.categories.forEach(cat => {
      const catQuestions = APP_DATA.questions.filter(q => q.cat === cat.id);
      const curStats = topicStats[cat.id] || { answers: {} };
      const answeredCount = Object.keys(curStats.answers || {}).length;

      let catCorrect = 0;
      Object.keys(curStats.answers || {}).forEach(qId => {
        const q = catQuestions.find(item => (item.id || item.qId) === qId);
        if (q && isAnswerExact(curStats.answers[qId], q)) catCorrect++;
      });

      const pctComplete = catQuestions.length > 0 ? Math.round((answeredCount / catQuestions.length) * 100) : 0;
      const accuracy = answeredCount > 0 ? Math.round((catCorrect / answeredCount) * 100) : 100;
      const isWeak = answeredCount >= 3 && accuracy < 70;

      const btnEl = document.getElementById(`sidebar-topic-${cat.id}`);
      if (btnEl) {
        btnEl.classList.toggle("weak-chapter", isWeak);
      }

      const badgeEl = document.getElementById(`sidebar-badge-${cat.id}`);
      if (badgeEl) {
        let pillClass = "";
        if (pctComplete === 100) pillClass = "good";
        else if (isWeak) pillClass = "weak";

        badgeEl.innerHTML = `
          <span class="pct-pill ${pillClass}">${pctComplete}%</span>
          <span>${answeredCount}/${catQuestions.length} câu</span>
          ${isWeak ? `<span style="color:var(--warning);font-size:0.75rem;font-weight:700;" title="Tỉ lệ đúng dưới 70%">Cần ôn</span>` : ""}
        `;
      }

      const checkEl = document.getElementById(`sidebar-check-${cat.id}`);
      if (checkEl) {
        checkEl.style.display = "none";
      }
    });
  }

  // ==========================================================================
  // 6. TAB 1: LEARN & PRACTICE PER CHAPTER
  // ==========================================================================
  function initLearnModule() {
    if (!topicListContainer) return;
    topicListContainer.innerHTML = "";

    if (sidebarTotalCatPill) {
      sidebarTotalCatPill.textContent = `${APP_DATA.categories.length} CHƯƠNG`;
    }

    APP_DATA.categories.forEach((cat) => {
      const qCount = APP_DATA.questions.filter(q => q.cat === cat.id).length;
      const btn = document.createElement("button");
      btn.className = `topic-item ${cat.id === currentCatId ? "active" : ""}`;
      btn.id = `sidebar-topic-${cat.id}`;
      btn.innerHTML = `
        <div class="title-wrap">
          <span class="title">${cat.title}</span>
          <span class="badge" id="sidebar-badge-${cat.id}">0/${qCount} câu</span>
        </div>
        <span class="check" id="sidebar-check-${cat.id}" style="display: none;"></span>
      `;

      btn.addEventListener("click", () => {
        document.querySelectorAll(".topic-item").forEach(el => el.classList.remove("active"));
        btn.classList.add("active");
        currentCatId = cat.id;
        practiceFilter = "all";
        if (practiceFilterBar) {
          practiceFilterBar.querySelectorAll(".filter-btn").forEach(b => {
            const isAll = (b.getAttribute("data-filter") === "all");
            b.classList.toggle("active", isAll);
            b.setAttribute("aria-pressed", isAll ? "true" : "false");
          });
        }
        renderFullTopic(cat.id);
        saveLastPosition(cat.id, `${cat.id}_1`, 0);
        closeMobileSidebar();
        document.querySelector(".theory-body")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      topicListContainer.appendChild(btn);
    });

    renderFullTopic(currentCatId);
    updateSidebarProgress();
    updateGlobalHeaderProgress();
    checkResumeBanner();
  }

  function renderFullTopic(catId) {
    const catObj = APP_DATA.categories.find(c => c.id === catId);
    const theoryData = APP_DATA.theory[catId];
    if (!theoryData || !catObj) return;

    if (currentCatBadge) currentCatBadge.textContent = catObj.title.split(":")[0] || "Chuyên đề";
    if (theoryTitle) theoryTitle.textContent = theoryData.title;

    if (theoryObjectives) {
      theoryObjectives.innerHTML = (theoryData.objectives || [])
        .map(item => `<li>${formatQuestionTitle(item)}</li>`)
        .join("");
    }

    if (theoryContentBody) theoryContentBody.innerHTML = theoryData.content;

    const topicQuestions = APP_DATA.questions.filter(q => q.cat === catId);
    if (topicQuizCount) topicQuizCount.textContent = topicQuestions.length;
    if (jumpQCount) jumpQCount.textContent = topicQuestions.length;
    if (mobileTotalQ) mobileTotalQ.textContent = topicQuestions.length;

    renderPracticeMiniPalette(catId);
    renderTopicQuestions(catId);
    updateTopicStatsBadge(catId);
  }

  // Interactive Mini Palette for Quick Navigation
  function renderPracticeMiniPalette(catId) {
    if (!practiceMiniPalette) return;
    practiceMiniPalette.innerHTML = "";

    const topicQuestions = APP_DATA.questions.filter(q => q.cat === catId);
    const curStats = topicStats[catId] || { answers: {} };

    topicQuestions.forEach((q, idx) => {
      const qId = q.id || `${catId}_${idx + 1}`;
      const savedAnswer = curStats.answers ? curStats.answers[qId] : undefined;
      const isAnswered = (savedAnswer !== undefined);
      const correctList = Array.isArray(q.answer) ? q.answer : (Array.isArray(q.answers) ? q.answers : [q.answer]);

      const pBtn = document.createElement("button");
      pBtn.className = "mini-p-btn";
      pBtn.textContent = idx + 1;
      pBtn.id = `mini-p-btn-${qId}`;

      if (isAnswered) {
        if (isAnswerExact(savedAnswer, q)) {
          pBtn.classList.add("correct");
        } else {
          pBtn.classList.add("wrong");
        }
      }

      pBtn.addEventListener("click", () => {
        const card = document.getElementById(`topic-q-card-${qId}`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          highlightActiveKBCard(card);
          currentFocusedQIndex = idx;
          if (mobileCurQ) mobileCurQ.textContent = idx + 1;
          saveLastPosition(catId, qId, idx);
        }
      });

      practiceMiniPalette.appendChild(pBtn);
    });
  }

  // Highlight card when focused via Palette or Keyboard
  function highlightActiveKBCard(card) {
    document.querySelectorAll(".question-card").forEach(c => c.classList.remove("active-kb-card"));
    if (card) card.classList.add("active-kb-card");
  }

  // Render Topic Questions with Bookmark & Spaced Repetition Logic
  function renderTopicQuestions(catId) {
    if (!topicQuestionsContainer) return;
    topicQuestionsContainer.innerHTML = "";

    const topicQuestions = APP_DATA.questions.filter(q => q.cat === catId);
    const curStats = topicStats[catId] || { correct: 0, wrong: 0, answers: {} };

    let unansweredCount = 0;
    let wrongCount = 0;
    let correctCount = 0;
    let bookmarkedCount = 0;
    let spacedCount = 0;
    let theoryCount = 0;
    let syntaxCount = 0;
    let multiCount = 0;

    topicQuestions.forEach((q, idx) => {
      const qId = q.id || `${catId}_${idx + 1}`;
      const savedAnswer = curStats.answers ? curStats.answers[qId] : undefined;
      const isAnswered = (savedAnswer !== undefined);
      const isBookmarked = !!bookmarkedQuestions[qId];
      const correctList = getCorrectList(q);
      const isMulti = correctList.length > 1;
      const isAnswerCorrect = isAnswered && isAnswerExact(savedAnswer, q);
      const pendingList = !isAnswered ? normalizeAnswerList(pendingPracticeAnswers[qId]) : [];
      const activeSelectedList = isAnswered ? normalizeAnswerList(savedAnswer) : pendingList;

      if (q.theory) theoryCount++;
      if (q.syntax) syntaxCount++;
      if (isMulti) multiCount++;

      let isSpaced = false;
      if (wrongTimestamps[qId]) {
        isSpaced = true;
      } else if (isAnswered && !isAnswerCorrect) {
        isSpaced = true;
      }

      if (isBookmarked) bookmarkedCount++;
      if (isSpaced) spacedCount++;

      let status = "unanswered";
      if (isAnswered) {
        if (isAnswerCorrect) {
          status = "correct";
          correctCount++;
        } else {
          status = "wrong";
          wrongCount++;
        }
      } else {
        unansweredCount++;
      }

      // Filter Check
      if (practiceFilter === "theory" && !q.theory) return;
      if (practiceFilter === "syntax" && !q.syntax) return;
      if (practiceFilter === "multi" && !isMulti) return;
      if (practiceFilter === "unanswered" && status !== "unanswered") return;
      if (practiceFilter === "wrong" && status !== "wrong") return;
      if (practiceFilter === "correct" && status !== "correct") return;
      if (practiceFilter === "bookmarked" && !isBookmarked) return;
      if (practiceFilter === "spaced" && !isSpaced) return;

      const card = document.createElement("div");
      card.className = "question-card";
      card.id = `topic-q-card-${qId}`;
      card.setAttribute("data-q-index", idx);
      card.setAttribute("data-qid", qId);

      const formattedTitle = formatQuestionTitle(q.question);
      const prefixes = ["A", "B", "C", "D"];

      let statusText = "Chưa làm";
      let statusColor = "var(--text-muted)";
      if (isAnswered) {
        if (isAnswerCorrect) {
          statusText = "Đúng";
          statusColor = "var(--success)";
        } else {
          statusText = "Sai";
          statusColor = "var(--error)";
        }
      }

      const defaultHint = isMulti
        ? (pendingList.length > 0 ? `Đã chọn ${pendingList.length} đáp án` : `Chọn ${correctList.length} đáp án rồi bấm kiểm tra`)
        : (pendingList.length > 0 ? `Đã chọn đáp án ${prefixes[pendingList[0]]}` : "Chọn một đáp án rồi bấm kiểm tra");

      card.innerHTML = `
        <div class="q-badge-row">
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span class="q-topic-tag">Câu ${idx + 1} / ${topicQuestions.length}</span>
            ${isMulti ? `<span class="q-topic-tag q-multiselect-badge">Chọn nhiều đáp án (${correctList.length} đáp án đúng)</span>` : ""}
            ${q.syntax ? `<span class="q-topic-tag q-tag-subtle">Syntax Dart cơ bản</span>` : `<span class="q-topic-tag q-tag-subtle">Lý thuyết nền tảng</span>`}
            <button class="btn-bookmark-card ${isBookmarked ? "bookmarked" : ""}" id="btn-bm-${qId}" title="Đánh dấu để ôn lại sau" aria-label="Đánh dấu câu hỏi này">
              ${isBookmarked ? "Đã lưu" : "Lưu lại"}
            </button>
          </div>
          <div style="display: flex; gap: 8px; align-items: center;">
            <span class="q-number" id="topic-q-status-${qId}" style="color: ${statusColor}; font-weight: 700;">${statusText}</span>
            ${isAnswered ? `<button class="btn-secondary btn-retry-card" data-qid="${qId}" style="font-size: 0.78rem; padding: 3px 9px;">Làm lại</button>` : ""}
          </div>
        </div>
        <div class="q-title">${formattedTitle}</div>
        <div class="options-container" id="topic-opts-${qId}"></div>
        ${!isAnswered ? `
          <div class="q-check-row" id="topic-check-row-${qId}">
            <span class="q-check-hint" id="topic-check-hint-${qId}">${defaultHint}</span>
            <button type="button" class="btn-primary btn-check-answer" id="btn-check-${qId}" ${pendingList.length === 0 ? "disabled" : ""}>
              Kiểm tra đáp án
            </button>
          </div>
        ` : ""}
        <div class="explain-box" id="topic-explain-${qId}" style="display: ${isAnswered ? "block" : "none"};">
          <div class="explain-title">
            Giải thích chi tiết:
          </div>
          <div>${formatQuestionTitle(q.explain || "Đáp án chính xác theo giáo trình môn Lập trình Đa nền tảng.")}</div>
        </div>
      `;

      // Bookmark Handler
      const bmBtn = card.querySelector(`#btn-bm-${qId}`);
      if (bmBtn) {
        bmBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (bookmarkedQuestions[qId]) {
            delete bookmarkedQuestions[qId];
            showToast("Đã hủy đánh dấu câu hỏi");
          } else {
            bookmarkedQuestions[qId] = true;
            showToast("Đã đánh dấu câu hỏi vào danh sách ôn lại sau!");
          }
          saveProgressToStorage();
          renderTopicQuestions(catId);
        });
      }

      const optsContainer = card.querySelector(`#topic-opts-${qId}`);
      const checkBtn = card.querySelector(`#btn-check-${qId}`);
      const checkHint = card.querySelector(`#topic-check-hint-${qId}`);

      q.options.forEach((optText, optIdx) => {
        const optBtn = document.createElement("button");
        optBtn.type = "button";
        optBtn.className = `option-btn ${isMulti ? "multi-opt" : "single-opt"}`;
        optBtn.setAttribute("data-opt-index", optIdx);
        optBtn.setAttribute("role", isMulti ? "checkbox" : "radio");

        const isSelected = activeSelectedList.includes(optIdx);
        const isRightOpt = correctList.includes(optIdx);

        optBtn.setAttribute("aria-checked", isSelected ? "true" : "false");
        if (isSelected) optBtn.classList.add("selected");

        let tagHtml = "";
        if (isAnswered) {
          if (isRightOpt) optBtn.classList.add("correct");
          if (isSelected && !isRightOpt) optBtn.classList.add("wrong");
          if (isMulti) {
            if (isSelected && isRightOpt) {
              tagHtml = `<span class="chk-tag correct">Bạn chọn đúng</span>`;
            } else if (isSelected && !isRightOpt) {
              tagHtml = `<span class="chk-tag wrong">Bạn chọn sai</span>`;
            } else if (!isSelected && isRightOpt) {
              tagHtml = `<span class="chk-tag missed">Đáp án đúng (bỏ sót)</span>`;
            }
          }
          optBtn.disabled = true;
        }

        const formattedOpt = formatQuestionTitle(optText);
        const indicatorHtml = isMulti
          ? `<span class="chk-indicator" aria-hidden="true">${isSelected ? "✓" : ""}</span>`
          : `<span class="radio-indicator" aria-hidden="true"></span>`;

        optBtn.innerHTML = `
          ${indicatorHtml}
          <div class="option-prefix">${prefixes[optIdx]}</div>
          <div class="option-text">${formattedOpt} ${tagHtml}</div>
        `;

        if (!isAnswered) {
          optBtn.addEventListener("click", () => {
            let currentSel = normalizeAnswerList(pendingPracticeAnswers[qId]);
            if (isMulti) {
              if (currentSel.includes(optIdx)) {
                currentSel = currentSel.filter(i => i !== optIdx);
              } else {
                currentSel.push(optIdx);
                currentSel.sort((a, b) => a - b);
              }
            } else {
              currentSel = [optIdx];
            }

            if (currentSel.length > 0) {
              pendingPracticeAnswers[qId] = currentSel;
            } else {
              delete pendingPracticeAnswers[qId];
            }

            // Update option states on this card without revealing answer
            optsContainer.querySelectorAll(".option-btn").forEach((btn, bIdx) => {
              const sel = currentSel.includes(bIdx);
              btn.classList.toggle("selected", sel);
              btn.setAttribute("aria-checked", sel ? "true" : "false");
              if (isMulti) {
                const chk = btn.querySelector(".chk-indicator");
                if (chk) chk.textContent = sel ? "✓" : "";
              }
            });

            if (checkBtn) checkBtn.disabled = currentSel.length === 0;
            if (checkHint) {
              if (currentSel.length === 0) {
                checkHint.textContent = isMulti
                  ? `Chọn ${correctList.length} đáp án rồi bấm kiểm tra`
                  : "Chọn một đáp án rồi bấm kiểm tra";
              } else if (isMulti) {
                checkHint.textContent = `Đã chọn ${currentSel.length} đáp án (${currentSel.map(i => prefixes[i]).join(", ")})`;
              } else {
                checkHint.textContent = `Đã chọn đáp án ${prefixes[currentSel[0]]}`;
              }
            }
          });
        }

        optsContainer.appendChild(optBtn);
      });

      // Per-question Check Answer Handler
      if (checkBtn) {
        checkBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const selectedList = normalizeAnswerList(pendingPracticeAnswers[qId]);
          if (selectedList.length === 0) return;

          if (!curStats.answers) curStats.answers = {};
          curStats.answers[qId] = isMulti ? selectedList : selectedList[0];
          delete pendingPracticeAnswers[qId];

          const isHit = isAnswerExact(curStats.answers[qId], q);
          if (isHit) {
            curStats.correct = (curStats.correct || 0) + 1;
            delete wrongTimestamps[qId];
            showToast("Chính xác! +1 câu đúng");
          } else {
            curStats.wrong = (curStats.wrong || 0) + 1;
            wrongTimestamps[qId] = Date.now();
            showToast("Chưa chính xác! Xem đáp án và lời giải bên dưới");
          }

          topicStats[catId] = curStats;
          saveProgressToStorage();
          saveLastPosition(catId, qId, idx);
          updateTopicStatsBadge(catId);
          updateSidebarProgress();
          renderPracticeMiniPalette(catId);
          renderTopicQuestions(catId);
          const updatedCard = document.getElementById(`topic-q-card-${qId}`);
          if (updatedCard) highlightActiveKBCard(updatedCard);
        });
      }

      // Individual Retry Handler
      const retryBtn = card.querySelector(".btn-retry-card");
      if (retryBtn) {
        retryBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          delete curStats.answers[qId];
          delete pendingPracticeAnswers[qId];
          delete wrongTimestamps[qId];
          topicStats[catId] = curStats;
          saveProgressToStorage();
          updateTopicStatsBadge(catId);
          updateSidebarProgress();
          renderPracticeMiniPalette(catId);
          renderTopicQuestions(catId);
        });
      }

      // Card Focus on Click
      card.addEventListener("click", () => {
        highlightActiveKBCard(card);
        currentFocusedQIndex = idx;
        if (mobileCurQ) mobileCurQ.textContent = idx + 1;
        saveLastPosition(catId, qId, idx);
      });

      topicQuestionsContainer.appendChild(card);
    });

    // Update Filter Counts Dynamically
    const elAll = document.getElementById("count-all");
    const elTheory = document.getElementById("count-theory");
    const elSyntax = document.getElementById("count-syntax");
    const elMulti = document.getElementById("count-multi");
    const elUnanswered = document.getElementById("count-unanswered");
    const elWrong = document.getElementById("count-wrong");
    const elCorrect = document.getElementById("count-correct");
    const elBookmarked = document.getElementById("count-bookmarked");
    const elSpaced = document.getElementById("count-spaced");

    if (elAll) elAll.textContent = topicQuestions.length;
    if (elTheory) elTheory.textContent = theoryCount;
    if (elSyntax) elSyntax.textContent = syntaxCount;
    if (elMulti) elMulti.textContent = multiCount;
    if (elUnanswered) elUnanswered.textContent = unansweredCount;
    if (elWrong) elWrong.textContent = wrongCount;
    if (elCorrect) elCorrect.textContent = correctCount;
    if (elBookmarked) elBookmarked.textContent = bookmarkedCount;
    if (elSpaced) elSpaced.textContent = spacedCount;

    if (topicQuestionsContainer.children.length === 0) {
      topicQuestionsContainer.innerHTML = `
        <div class="search-empty-state">
          <div>Không tìm thấy câu hỏi nào phù hợp với bộ lọc hiện tại.</div>
        </div>
      `;
    }
  }

  function updateTopicStatsBadge(catId) {
    const topicQuestions = APP_DATA.questions.filter(q => q.cat === catId);
    const curStats = topicStats[catId] || { answers: {} };

    let correct = 0;
    let wrong = 0;

    Object.keys(curStats.answers || {}).forEach(qId => {
      const q = topicQuestions.find(item => (item.id || item.qId) === qId);
      if (q) {
        if (isAnswerExact(curStats.answers[qId], q)) correct++;
        else wrong++;
      }
    });

    const elTotal = document.getElementById("topic-total-badge");
    const elCorrect = document.getElementById("topic-correct-badge");
    const elWrong = document.getElementById("topic-wrong-badge");

    if (elTotal) elTotal.textContent = `Tổng: ${topicQuestions.length} câu`;
    if (elCorrect) elCorrect.textContent = `Đúng: ${correct}`;
    if (elWrong) elWrong.textContent = `Sai: ${wrong}`;
  }

  // ==========================================================================
  // 7. TAB 2: MOCK EXAM SIMULATOR (DRAFT AUTO-SAVE, TIMER & BREAKDOWN)
  // ==========================================================================
  // Setup Custom Category Select
  if (examSelectCat) {
    examSelectCat.innerHTML = "";
    APP_DATA.categories.forEach(cat => {
      const opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = cat.title;
      examSelectCat.appendChild(opt);
    });
  }

  if (examPresetSelect) {
    examPresetSelect.addEventListener("change", () => {
      if (groupCustomCat) {
        groupCustomCat.style.display = (examPresetSelect.value === "custom_cat") ? "block" : "none";
      }
    });
  }

  // Mode Selection (Button-based with radio ARIA)
  document.querySelectorAll("button.mode-card").forEach(card => {
    card.addEventListener("click", () => {
      document.querySelectorAll("button.mode-card").forEach(c => {
        c.classList.remove("active");
        c.setAttribute("aria-checked", "false");
      });
      card.classList.add("active");
      card.setAttribute("aria-checked", "true");
      examMode = card.getAttribute("data-mode");
    });
  });

  // Save Exam Draft (Reload Protection)
  function saveExamDraft() {
    if (!isExamActive) return;
    try {
      const draft = {
        activeQuestions: activeExamQuestions,
        answers: examAnswers,
        flagged: examFlagged,
        remainingSeconds: examRemainingSeconds,
        mode: examMode,
        presetTitle: currentPresetTitle,
        timestamp: Date.now()
      };
      localStorage.setItem(DRAFT_EXAM_KEY, JSON.stringify(draft));
    } catch (e) {}
  }

  function clearExamDraft() {
    try {
      localStorage.removeItem(DRAFT_EXAM_KEY);
    } catch (e) {}
  }

  // Check and Restore Exam Draft on Load
  function checkExamDraftOnLoad() {
    try {
      const saved = localStorage.getItem(DRAFT_EXAM_KEY);
      if (!saved) return;
      const draft = JSON.parse(saved);
      if (draft && draft.remainingSeconds > 0 && (Date.now() - draft.timestamp < 3 * 3600 * 1000)) {
        const answered = Object.keys(draft.answers || {}).length;
        const total = (draft.activeQuestions || []).length;
        const mins = Math.floor(draft.remainingSeconds / 60);

        if (confirm(`Bạn có bài thi "${draft.presetTitle}" đang làm dở (${answered}/${total} câu, còn ~${mins} phút).\n\nBạn có muốn tiếp tục làm bài thi này không?`)) {
          resumeExamFromDraft(draft);
        } else {
          clearExamDraft();
        }
      } else {
        clearExamDraft();
      }
    } catch (e) {
      clearExamDraft();
    }
  }

  function resumeExamFromDraft(draft) {
    activeExamQuestions = draft.activeQuestions;
    examAnswers = draft.answers || {};
    examFlagged = draft.flagged || {};
    examInstantChecked = {};
    examRemainingSeconds = draft.remainingSeconds;
    examMode = draft.mode || "strict";
    currentPresetTitle = draft.presetTitle || "Đề thi";
    isExamActive = true;

    // Switch to Exam Tab
    tabButtons.forEach(b => {
      const isExam = (b.dataset.tab === "mock-exam");
      b.classList.toggle("active", isExam);
      b.setAttribute("aria-selected", isExam ? "true" : "false");
    });
    tabContents.forEach(c => c.classList.toggle("active", c.id === "mock-exam-tab"));

    window.addEventListener("beforeunload", beforeUnloadHandler);

    if (examSetup) examSetup.style.display = "none";
    if (examResult) examResult.style.display = "none";
    if (examRunning) examRunning.style.display = "block";

    renderExamPalette();
    renderExamQuestions();

    updateTimerDisplay();
    if (examTimerInterval) clearInterval(examTimerInterval);
    examTimerInterval = setInterval(() => {
      examRemainingSeconds--;
      saveExamDraft();
      updateTimerDisplay();
      if (examRemainingSeconds <= 0) {
        clearInterval(examTimerInterval);
        showToast("Đã hết thời gian làm bài thi!", "⏱️");
        finishExam();
      }
    }, 1000);

    showToast("Đã khôi phục bài thi đang làm dở!", "⚡");
  }

  // Start Exam
  if (btnStartExam) {
    btnStartExam.addEventListener("click", () => {
      const presetVal = examPresetSelect.value;
      let pool = [];
      let qCount = 40;
      let minutes = 30;
      currentPresetTitle = examPresetSelect.options[examPresetSelect.selectedIndex].text.split("(")[0].trim();

      if (presetVal === "custom_cat") {
        const selectedCat = examSelectCat.value;
        pool = APP_DATA.questions.filter(q => q.cat === selectedCat);
        qCount = pool.length;
        minutes = Math.max(15, Math.round(qCount * 0.75));
        currentPresetTitle = `Chuyên đề: ${selectedCat.toUpperCase()}`;
      } else if (presetVal === "40_30_final") {
        // Weighted Final Exam Simulation (Flutter/Async + 4 Slides Dart) without duplicates
        const shuffleArr = (arr) => [...arr].sort(() => 0.5 - Math.random());
        const flAll = APP_DATA.questions.filter(q => ["c7", "c8", "c9", "c10", "c11"].includes(q.cat));
        const flMulti = shuffleArr(flAll.filter(q => getCorrectList(q).length > 1));
        const flSingle = shuffleArr(flAll.filter(q => getCorrectList(q).length === 1));
        const pickedFl = [...flMulti.slice(0, 14), ...flSingle.slice(0, 12)];

        const dartAll = APP_DATA.questions.filter(q => ["c1", "c2", "c3", "c4", "c5", "c6"].includes(q.cat));
        const dartMulti = shuffleArr(dartAll.filter(q => getCorrectList(q).length > 1));
        const dartSingle = shuffleArr(dartAll.filter(q => getCorrectList(q).length === 1));
        const pickedDart = [...dartMulti.slice(0, 5), ...dartSingle.slice(0, 9)];

        const seen = new Set();
        pool = shuffleArr([...pickedFl, ...pickedDart]).filter(q => {
          if (seen.has(q.id)) return false;
          seen.add(q.id);
          return true;
        });
        qCount = Math.min(40, pool.length);
        minutes = 30;
      } else if (presetVal === "40_30_flutter") {
        // 40 Flutter Questions across all 15 Flutter topics (c8-c11)
        const flutterPool = APP_DATA.questions.filter(q => ["c8", "c9", "c10", "c11"].includes(q.cat));
        pool = flutterPool.length > 0 ? flutterPool : APP_DATA.questions;
        qCount = Math.min(40, pool.length);
        minutes = 30;
      } else if (presetVal === "30_20_multi") {
        // 30 Multi-select Questions (chọn nhiều đáp án)
        const multiPool = APP_DATA.questions.filter(q => getCorrectList(q).length > 1);
        pool = multiPool.length > 0 ? multiPool : APP_DATA.questions;
        qCount = Math.min(30, pool.length);
        minutes = 20;
      } else if (presetVal === "40_30_dart_all") {
        // 40 Questions covering all 4 Slides (c1-c7)
        const dartPool = APP_DATA.questions.filter(q => ["c1", "c2", "c3", "c4", "c5", "c6", "c7"].includes(q.cat));
        pool = dartPool.length > 0 ? dartPool : APP_DATA.questions;
        qCount = Math.min(40, pool.length);
        minutes = 30;
      } else if (presetVal === "all_flutter_theory") {
        const flAll = APP_DATA.questions.filter(q => ["c7", "c8", "c9", "c10", "c11"].includes(q.cat));
        pool = flAll.length > 0 ? flAll : APP_DATA.questions;
        qCount = pool.length;
        minutes = 0;
      } else if (presetVal === "all_bank") {
        pool = [...APP_DATA.questions];
        qCount = pool.length;
        minutes = 0;
      } else {
        const parts = presetVal.split("_");
        qCount = parseInt(parts[0], 10) || APP_DATA.questions.length;
        minutes = parseInt(parts[1], 10) || 0;
        pool = [...APP_DATA.questions];
      }

      startMockExam(pool, qCount, minutes);
    });
  }

  // Beforeunload Warning Guard
  function beforeUnloadHandler(e) {
    if (isExamActive) {
      saveExamDraft();
      e.preventDefault();
      e.returnValue = "Bài thi đang diễn ra. Tiến trình của bạn đã được tự động lưu tạm!";
      return e.returnValue;
    }
  }

  function startMockExam(questionPool, count, minutes) {
    const shuffled = [...questionPool].sort(() => 0.5 - Math.random());
    activeExamQuestions = shuffled.slice(0, Math.min(count, shuffled.length));
    examAnswers = {};
    examFlagged = {};
    examInstantChecked = {};
    isExamActive = true;
    currentFocusedQIndex = 0;

    window.addEventListener("beforeunload", beforeUnloadHandler);

    if (examSetup) examSetup.style.display = "none";
    if (examResult) examResult.style.display = "none";
    if (examRunning) examRunning.style.display = "block";

    renderExamPalette();
    renderExamQuestions();

    if (minutes > 0) {
      examRemainingSeconds = minutes * 60;
      saveExamDraft();
      updateTimerDisplay();
      if (examTimerInterval) clearInterval(examTimerInterval);
      examTimerInterval = setInterval(() => {
        examRemainingSeconds--;
        saveExamDraft();
        updateTimerDisplay();
        if (examRemainingSeconds <= 0) {
          clearInterval(examTimerInterval);
          showToast("Đã hết thời gian làm bài thi!", "⏱️");
          finishExam();
        }
      }, 1000);
    } else {
      if (examTimerDisplay) examTimerDisplay.textContent = "Không giới hạn";
      if (examTimerInterval) clearInterval(examTimerInterval);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Timer Display with 5m (amber) and 1m (red pulse) Warnings
  function updateTimerDisplay() {
    if (!examTimerDisplay || !examTimerBox) return;

    const mins = Math.floor(examRemainingSeconds / 60);
    const secs = examRemainingSeconds % 60;
    examTimerDisplay.textContent = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;

    if (examRemainingSeconds <= 60) {
      examTimerBox.classList.add("timer-critical");
      examTimerBox.classList.remove("timer-warning");
    } else if (examRemainingSeconds <= 300) {
      examTimerBox.classList.add("timer-warning");
      examTimerBox.classList.remove("timer-critical");
    } else {
      examTimerBox.classList.remove("timer-warning", "timer-critical");
    }
  }

  function renderExamPalette() {
    if (!examPalette) return;
    examPalette.innerHTML = "";

    activeExamQuestions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.className = "palette-btn";
      btn.id = `palette-btn-${idx}`;
      btn.textContent = idx + 1;

      const ans = examAnswers[idx];
      const isAnswered = Array.isArray(ans) ? ans.length > 0 : (ans !== undefined);

      if (isAnswered) btn.classList.add("answered");
      if (examFlagged[idx]) btn.classList.add("flagged");

      btn.addEventListener("click", () => {
        const card = document.getElementById(`exam-q-card-${idx}`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          highlightActiveKBCard(card);
          currentFocusedQIndex = idx;
        }
      });

      examPalette.appendChild(btn);
    });

    updateExamStatsDisplay();
  }

  function updatePaletteStatus(index) {
    const btn = document.getElementById(`palette-btn-${index}`);
    if (!btn) return;

    const ans = examAnswers[index];
    const isAnswered = Array.isArray(ans) ? ans.length > 0 : (ans !== undefined);

    if (isAnswered) {
      btn.classList.add("answered");
    } else {
      btn.classList.remove("answered");
    }

    if (examFlagged[index]) {
      btn.classList.add("flagged");
    } else {
      btn.classList.remove("flagged");
    }

    updateExamStatsDisplay();
    saveExamDraft();
  }

  function updateExamStatsDisplay() {
    const answeredCount = Object.keys(examAnswers).filter(k => {
      const ans = examAnswers[k];
      return Array.isArray(ans) ? ans.length > 0 : (ans !== undefined);
    }).length;

    if (examAnsweredCount) {
      examAnsweredCount.textContent = `Đã làm: ${answeredCount}/${activeExamQuestions.length}`;
    }

    const flaggedCount = Object.keys(examFlagged).filter(k => examFlagged[k]).length;
    if (examFlaggedCount) {
      if (flaggedCount > 0) {
        examFlaggedCount.style.display = "inline";
        examFlaggedCount.textContent = `${flaggedCount} câu cần xem lại`;
      } else {
        examFlaggedCount.style.display = "none";
      }
    }
  }

  function renderExamQuestions() {
    if (!examQuestionsList) return;
    examQuestionsList.innerHTML = "";
    const prefixes = ["A", "B", "C", "D"];

    activeExamQuestions.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = "question-card";
      card.id = `exam-q-card-${idx}`;
      card.setAttribute("data-exam-index", idx);

      const formattedTitle = formatQuestionTitle(q.question);
      const isFlagged = examFlagged[idx];

      const correctList = getCorrectList(q);
      const isMulti = correctList.length > 1;
      const isInstantChecked = (examMode === "instant" && !!examInstantChecked[idx]);
      const initSelected = normalizeAnswerList(examAnswers[idx]);

      const defaultHint = isMulti
        ? (initSelected.length > 0 ? `Đã chọn ${initSelected.length} đáp án (${initSelected.map(i => prefixes[i]).join(", ")})` : `Chọn ${correctList.length} đáp án rồi bấm kiểm tra`)
        : (initSelected.length > 0 ? `Đã chọn đáp án ${prefixes[initSelected[0]]}` : "Chọn một đáp án rồi bấm kiểm tra");

      card.innerHTML = `
        <div class="q-badge-row">
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span class="q-topic-tag">Câu ${idx + 1} / ${activeExamQuestions.length}</span>
            <span class="q-topic-tag q-multiselect-badge">${isMulti ? `Chọn nhiều đáp án (${correctList.length} đáp án đúng)` : "Chọn một đáp án đúng"}</span>
            <span class="q-topic-tag q-tag-subtle">Kỹ thuật cốt lõi</span>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="flag-btn ${isFlagged ? "flagged" : ""}" id="exam-flag-${idx}">
              ${isFlagged ? "Đã đánh dấu" : "Đánh dấu câu khó"}
            </button>
          </div>
        </div>
        <div class="q-title">${formattedTitle}</div>
        <div class="options-container" id="exam-opts-${idx}"></div>
        ${examMode === "instant" && !isInstantChecked ? `
          <div class="q-check-row" id="exam-check-row-${idx}">
            <span class="q-check-hint" id="exam-check-hint-${idx}">${defaultHint}</span>
            <button type="button" class="btn-primary btn-check-answer" id="exam-check-${idx}" ${initSelected.length === 0 ? "disabled" : ""}>
              Kiểm tra đáp án
            </button>
          </div>
        ` : ""}
        <div class="explain-box" id="exam-instant-explain-${idx}" style="display: ${isInstantChecked ? "block" : "none"};">
          <div class="explain-title">
            Giải thích chi tiết:
          </div>
          <div>${formatQuestionTitle(q.explain || "Đáp án chuẩn xác theo giáo trình.")}</div>
        </div>
      `;

      // Flag Button
      const flagBtn = card.querySelector(`#exam-flag-${idx}`);
      if (flagBtn) {
        flagBtn.addEventListener("click", () => {
          examFlagged[idx] = !examFlagged[idx];
          flagBtn.classList.toggle("flagged", examFlagged[idx]);
          flagBtn.textContent = examFlagged[idx] ? "Đã đánh dấu" : "Đánh dấu câu khó";
          updatePaletteStatus(idx);
        });
      }

      // Card Focus on Click
      card.addEventListener("click", () => {
        highlightActiveKBCard(card);
        currentFocusedQIndex = idx;
      });

      const optsContainer = card.querySelector(`#exam-opts-${idx}`);
      const examCheckBtn = card.querySelector(`#exam-check-${idx}`);
      const examCheckRow = card.querySelector(`#exam-check-row-${idx}`);
      const examCheckHint = card.querySelector(`#exam-check-hint-${idx}`);

      const applyInstantFeedback = (selectedList) => {
        optsContainer.querySelectorAll(".option-btn").forEach((btn, bIdx) => {
          const isCorrectOpt = correctList.includes(bIdx);
          const isUserSel = selectedList.includes(bIdx);
          btn.classList.remove("correct", "wrong");
          if (isCorrectOpt) btn.classList.add("correct");
          if (isUserSel && !isCorrectOpt) btn.classList.add("wrong");
          btn.disabled = true;

          if (isMulti) {
            const textEl = btn.querySelector(".option-text");
            if (textEl && !textEl.querySelector(".chk-tag")) {
              if (isUserSel && isCorrectOpt) {
                textEl.insertAdjacentHTML("beforeend", ` <span class="chk-tag correct">Bạn chọn đúng</span>`);
              } else if (isUserSel && !isCorrectOpt) {
                textEl.insertAdjacentHTML("beforeend", ` <span class="chk-tag wrong">Bạn chọn sai</span>`);
              } else if (!isUserSel && isCorrectOpt) {
                textEl.insertAdjacentHTML("beforeend", ` <span class="chk-tag missed">Đáp án đúng (bỏ sót)</span>`);
              }
            }
          }
        });
        const explainEl = card.querySelector(`#exam-instant-explain-${idx}`);
        if (explainEl) explainEl.style.display = "block";
        if (examCheckRow) examCheckRow.style.display = "none";
      };

      q.options.forEach((optText, optIdx) => {
        const optBtn = document.createElement("button");
        optBtn.type = "button";
        optBtn.className = `option-btn exam-opt ${isMulti ? "multi-opt" : "single-opt"}`;
        optBtn.id = `exam-opt-${idx}-${optIdx}`;
        optBtn.setAttribute("data-opt-index", optIdx);
        optBtn.setAttribute("role", isMulti ? "checkbox" : "radio");

        const isSelected = initSelected.includes(optIdx);
        optBtn.setAttribute("aria-checked", isSelected ? "true" : "false");
        if (isSelected) {
          optBtn.classList.add("selected");
        }

        const formattedOpt = formatQuestionTitle(optText);
        const indicatorHtml = isMulti
          ? `<span class="chk-indicator" aria-hidden="true">${isSelected ? "✓" : ""}</span>`
          : `<span class="radio-indicator" aria-hidden="true"></span>`;

        optBtn.innerHTML = `
          ${indicatorHtml}
          <div class="option-prefix">${prefixes[optIdx]}</div>
          <div class="option-text">${formattedOpt}</div>
        `;

        optBtn.addEventListener("click", () => {
          if (examMode === "instant" && examInstantChecked[idx]) return;

          let nowSelected = normalizeAnswerList(examAnswers[idx]);
          if (isMulti) {
            if (nowSelected.includes(optIdx)) {
              nowSelected = nowSelected.filter(i => i !== optIdx);
            } else {
              nowSelected.push(optIdx);
              nowSelected.sort((a, b) => a - b);
            }
          } else {
            nowSelected = [optIdx];
          }

          if (nowSelected.length === 0) {
            delete examAnswers[idx];
          } else {
            examAnswers[idx] = nowSelected;
          }

          updatePaletteStatus(idx);

          // Update UI for all options of this question (no premature answer reveal)
          optsContainer.querySelectorAll(".option-btn").forEach((btn, bIdx) => {
            const isBtnSel = nowSelected.includes(bIdx);
            btn.classList.toggle("selected", isBtnSel);
            btn.setAttribute("aria-checked", isBtnSel ? "true" : "false");
            if (isMulti) {
              const chk = btn.querySelector(".chk-indicator");
              if (chk) chk.textContent = isBtnSel ? "✓" : "";
            }
          });

          if (examCheckBtn) examCheckBtn.disabled = nowSelected.length === 0;
          if (examCheckHint) {
            if (nowSelected.length === 0) {
              examCheckHint.textContent = isMulti
                ? `Chọn ${correctList.length} đáp án rồi bấm kiểm tra`
                : "Chọn một đáp án rồi bấm kiểm tra";
            } else if (isMulti) {
              examCheckHint.textContent = `Đã chọn ${nowSelected.length} đáp án (${nowSelected.map(i => prefixes[i]).join(", ")})`;
            } else {
              examCheckHint.textContent = `Đã chọn đáp án ${prefixes[nowSelected[0]]}`;
            }
          }
        });

        optsContainer.appendChild(optBtn);
      });

      if (examCheckBtn) {
        examCheckBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const selectedList = normalizeAnswerList(examAnswers[idx]);
          if (selectedList.length === 0) return;

          examInstantChecked[idx] = true;
          applyInstantFeedback(selectedList);

          const isExact = isAnswerExact(selectedList, q);
          showToast(isExact ? "Chính xác!" : "Chưa chính xác! Xem đáp án và lời giải bên dưới");
        });
      }

      if (isInstantChecked) {
        applyInstantFeedback(initSelected);
      }

      examQuestionsList.appendChild(card);
    });
  }

  // Submit Exam with Confirmation
  if (btnSubmitExam) {
    btnSubmitExam.addEventListener("click", () => {
      const answeredCount = Object.keys(examAnswers).filter(k => {
        const ans = examAnswers[k];
        return Array.isArray(ans) ? ans.length > 0 : (ans !== undefined);
      }).length;
      const remainingCount = activeExamQuestions.length - answeredCount;

      if (remainingCount > 0) {
        if (!confirm(`⚠️ CẢNH BÁO: Bạn vẫn còn ${remainingCount} câu chưa chọn đáp án!\n\nBạn có chắc chắn muốn nộp bài thi ngay bây giờ không?`)) {
          return;
        }
      } else {
        if (!confirm("Bạn đã hoàn thành tất cả câu hỏi. Bạn có chắc chắn muốn nộp bài thi?")) {
          return;
        }
      }

      if (examTimerInterval) clearInterval(examTimerInterval);
      finishExam();
    });
  }

  // Finish Exam & Render Results
  function finishExam() {
    isExamActive = false;
    clearExamDraft();
    window.removeEventListener("beforeunload", beforeUnloadHandler);

    let correctCount = 0;
    const totalCount = activeExamQuestions.length;

    activeExamQuestions.forEach((q, idx) => {
      const userList = Array.isArray(examAnswers[idx]) ? examAnswers[idx] : (examAnswers[idx] !== undefined ? [examAnswers[idx]] : []);
      const correctList = Array.isArray(q.answer) ? q.answer : (Array.isArray(q.answers) ? q.answers : [q.answer]);
      const isExact = (userList.length === correctList.length) && userList.every(opt => correctList.includes(opt));
      if (isExact) {
        correctCount++;
      }
    });

    const wrongCount = totalCount - correctCount;
    const rawScore = (correctCount / totalCount) * 10;
    const finalScore = (Math.round(rawScore * 10) / 10).toFixed(1);

    lastExamResults = {
      correctCount,
      wrongCount,
      totalCount,
      finalScore,
      questions: activeExamQuestions,
      answers: examAnswers
    };

    // Update Result Score Display
    const elScore = document.getElementById("result-score-val");
    const elCorrect = document.getElementById("res-correct-count");
    const elWrong = document.getElementById("res-wrong-count");
    const elTotal = document.getElementById("res-total-count");

    if (elScore) elScore.textContent = finalScore;
    if (elCorrect) elCorrect.textContent = correctCount;
    if (elWrong) elWrong.textContent = wrongCount;
    if (elTotal) elTotal.textContent = totalCount;

    const resultMsg = document.getElementById("result-message");
    if (resultMsg) {
      if (rawScore >= 9.0) {
        resultMsg.textContent = "XUẤT SẮC! Bạn nắm cực kỳ vững 90%+ kiến thức đề thi cuối kỳ.";
        resultMsg.style.color = "var(--success)";
      } else if (rawScore >= 8.0) {
        resultMsg.textContent = "GIỎI! Kết quả rất tốt, sẵn sàng đạt điểm A môn Đa nền tảng.";
        resultMsg.style.color = "var(--success)";
      } else if (rawScore >= 6.5) {
        resultMsg.textContent = "KHÁ! Hãy xem lại các câu làm sai bên dưới để tối ưu điểm số.";
        resultMsg.style.color = "var(--primary)";
      } else {
        resultMsg.textContent = "CẦN ÔN TẬP THÊM! Hãy đọc lại phần lý thuyết và làm lại đề này.";
        resultMsg.style.color = "var(--error)";
      }
    }

    // 1. Render Category Breakdown
    renderExamCategoryBreakdown();

    // 2. Save and Render Exam History
    saveExamHistoryItem(currentPresetTitle, parseFloat(finalScore), correctCount, totalCount);
    renderExamHistory();

    if (examRunning) examRunning.style.display = "none";
    if (examResult) examResult.style.display = "block";
    if (examReviewContainer) examReviewContainer.style.display = "none";

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Render Category Breakdown (Stat Cards with Weak Chapter Flag)
  function renderExamCategoryBreakdown() {
    if (!catBreakdownContainer) return;
    catBreakdownContainer.innerHTML = "";

    const catStatsMap = {};
    activeExamQuestions.forEach((q, idx) => {
      const catId = q.cat || "c1";
      if (!catStatsMap[catId]) {
        catStatsMap[catId] = { total: 0, correct: 0 };
      }
      catStatsMap[catId].total++;

      const userList = Array.isArray(examAnswers[idx]) ? examAnswers[idx] : (examAnswers[idx] !== undefined ? [examAnswers[idx]] : []);
      const correctList = Array.isArray(q.answer) ? q.answer : (Array.isArray(q.answers) ? q.answers : [q.answer]);
      const isExact = (userList.length === correctList.length) && userList.every(opt => correctList.includes(opt));
      if (isExact) {
        catStatsMap[catId].correct++;
      }
    });

    Object.keys(catStatsMap).forEach(catId => {
      const catObj = APP_DATA.categories.find(c => c.id === catId);
      const title = catObj ? catObj.title : `Chương ${catId}`;
      const stat = catStatsMap[catId];
      const pct = Math.round((stat.correct / stat.total) * 100);
      const isWeak = pct < 70;
      const isExcellent = pct >= 80;

      const card = document.createElement("div");
      card.className = `cat-stat-card ${isWeak ? "weak" : ""}`;
      card.innerHTML = `
        <div style="flex: 1; min-width: 0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <span class="cat-name" title="${title}">${title}</span>
            <span class="cat-score" style="color: ${isWeak ? "var(--warning)" : "var(--success)"};">${stat.correct}/${stat.total} (${pct}%)</span>
          </div>
          <div style="width: 100%; height: 6px; background: var(--border-color); border-radius: 999px; overflow: hidden; margin-bottom: 8px;">
            <div style="width: ${pct}%; height: 100%; background: ${isWeak ? "var(--warning)" : (isExcellent ? "var(--success)" : "var(--primary)")}; border-radius: 999px;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 0.78rem; font-weight: 600; color: ${isWeak ? "var(--warning)" : (isExcellent ? "var(--success)" : "var(--text-muted)")};">
              ${isWeak ? "Cần ôn lại (<70%)" : (isExcellent ? "Rất vững" : "Đạt yêu cầu")}
            </span>
            <button class="btn-secondary btn-jump-cat-learn" data-cat="${catId}" style="font-size: 0.74rem; padding: 2px 8px;">
              Ôn chương này →
            </button>
          </div>
        </div>
      `;

      card.querySelector(".btn-jump-cat-learn").addEventListener("click", () => {
        switchToLearnChapter(catId);
      });

      catBreakdownContainer.appendChild(card);
    });
  }

  // Save Exam History
  function saveExamHistoryItem(preset, score, correct, total) {
    const item = {
      id: Date.now(),
      date: new Date().toLocaleDateString("vi-VN") + " " + new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
      preset,
      score,
      correct,
      total
    };
    examHistory.unshift(item);
    if (examHistory.length > 12) examHistory = examHistory.slice(0, 12);

    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(examHistory));
    } catch (e) {
      console.warn("Lỗi lưu lịch sử thi:", e);
    }
  }

  // Render Exam History with Progress Trendline
  function renderExamHistory() {
    if (!examHistoryContainer) return;
    examHistoryContainer.innerHTML = "";

    if (examHistory.length === 0) {
      examHistoryContainer.innerHTML = `
        <div style="text-align: center; padding: 16px; color: var(--text-muted); font-size: 0.86rem;">
          Chưa có lịch sử làm bài thi nào được ghi lại.
        </div>
      `;
      return;
    }

    // Mini Trendline SVG Chart
    const scores = examHistory.map(h => h.score).reverse();
    const svgWidth = 320;
    const svgHeight = 70;
    const padding = 16;
    const stepX = (scores.length > 1) ? (svgWidth - padding * 2) / (scores.length - 1) : 0;

    let points = "";
    scores.forEach((sc, i) => {
      const x = padding + i * stepX;
      const y = svgHeight - padding - (sc / 10) * (svgHeight - padding * 2);
      points += `${x},${y} `;
    });

    let chartHtml = `
      <div style="margin-bottom: 16px; background: var(--bg-elevated); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
        <div style="font-size: 0.84rem; font-weight: 600; color: var(--text-muted); margin-bottom: 6px;">Biểu đồ điểm số (${scores.length} lần thi gần nhất):</div>
        <svg viewBox="0 0 ${svgWidth} ${svgHeight}" style="width: 100%; max-height: 80px; overflow: visible;">
          <line x1="${padding}" y1="${svgHeight - padding - 0.5 * (svgHeight - padding * 2)}" x2="${svgWidth - padding}" y2="${svgHeight - padding - 0.5 * (svgHeight - padding * 2)}" stroke="rgba(148,163,184,0.2)" stroke-dasharray="3" />
          <line x1="${padding}" y1="${svgHeight - padding - 0.8 * (svgHeight - padding * 2)}" x2="${svgWidth - padding}" y2="${svgHeight - padding - 0.8 * (svgHeight - padding * 2)}" stroke="rgba(16,185,129,0.3)" stroke-dasharray="3" />
          <polyline fill="none" stroke="var(--primary)" stroke-width="2.5" points="${points}" stroke-linecap="round" stroke-linejoin="round" />
          ${scores.map((sc, i) => {
            const x = padding + i * stepX;
            const y = svgHeight - padding - (sc / 10) * (svgHeight - padding * 2);
            return `<circle cx="${x}" cy="${y}" r="3.5" fill="var(--primary)" stroke="var(--bg-main)" stroke-width="1.5" />
                    <text x="${x}" y="${y - 6}" font-size="9" fill="var(--text-main)" font-weight="700" text-anchor="middle">${sc}</text>`;
          }).join("")}
        </svg>
      </div>
    `;

    // History Table
    let tableHtml = `
      <div style="overflow-x: auto;">
        <table class="history-table">
          <thead>
            <tr>
              <th>Thời gian</th>
              <th>Đề thi</th>
              <th>Kết quả</th>
              <th>Điểm số</th>
            </tr>
          </thead>
          <tbody>
            ${examHistory.map(h => `
              <tr>
                <td style="color: var(--text-muted); font-size: 0.8rem;">${h.date}</td>
                <td style="font-weight: 600;">${h.preset}</td>
                <td>${h.correct}/${h.total}</td>
                <td><span style="font-weight: 700; color: ${h.score >= 8 ? "var(--success)" : (h.score >= 6.5 ? "var(--primary)" : "var(--error)")};">${h.score}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <div style="text-align: right; margin-top: 10px;">
        <button id="btn-clear-exam-hist" class="btn-secondary" style="font-size: 0.8rem; padding: 4px 10px; color: var(--error);">
          Xóa lịch sử thi
        </button>
      </div>
    `;

    examHistoryContainer.innerHTML = chartHtml + tableHtml;

    const btnClearHist = document.getElementById("btn-clear-exam-hist");
    if (btnClearHist) {
      btnClearHist.addEventListener("click", () => {
        if (confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch sử các lần thi thử không?")) {
          examHistory = [];
          localStorage.removeItem(HISTORY_KEY);
          renderExamHistory();
          showToast("Đã xóa lịch sử thi!", "🗑️");
        }
      });
    }
  }

  // Switch to Learn Chapter from Breakdown or Cheatsheet
  function switchToLearnChapter(catId) {
    tabButtons.forEach(b => {
      const isLearn = (b.dataset.tab === "learn");
      b.classList.toggle("active", isLearn);
      b.setAttribute("aria-selected", isLearn ? "true" : "false");
    });
    tabContents.forEach(c => c.classList.toggle("active", c.id === "learn-tab"));

    currentCatId = catId;
    document.querySelectorAll(".topic-item").forEach(el => el.classList.remove("active"));
    const targetBtn = document.getElementById(`sidebar-topic-${catId}`);
    if (targetBtn) targetBtn.classList.add("active");

    practiceFilter = "all";
    if (practiceFilterBar) {
      practiceFilterBar.querySelectorAll(".filter-btn").forEach(b => {
        const isAll = (b.getAttribute("data-filter") === "all");
        b.classList.toggle("active", isAll);
        b.setAttribute("aria-pressed", isAll ? "true" : "false");
      });
    }

    renderFullTopic(catId);
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(`Đã chuyển tới chuyên đề: ${catId.toUpperCase()}`, "📘");
  }

  // Review Exam Answers
  if (btnReviewExam) {
    btnReviewExam.addEventListener("click", () => {
      if (examReviewContainer) {
        examReviewContainer.style.display = "block";
        renderExamReviewList("all");
        examReviewContainer.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  function renderExamReviewList(filter = "all") {
    if (!lastExamResults || !examReviewList) return;
    examReviewList.innerHTML = "";
    const prefixes = ["A", "B", "C", "D"];

    lastExamResults.questions.forEach((q, idx) => {
      const rawUserAns = lastExamResults.answers[idx];
      const userList = Array.isArray(rawUserAns) ? rawUserAns : (rawUserAns !== undefined ? [rawUserAns] : []);
      const correctList = Array.isArray(q.answer) ? q.answer : (Array.isArray(q.answers) ? q.answers : [q.answer]);
      const isExact = (userList.length === correctList.length) && userList.every(opt => correctList.includes(opt));
      const isMulti = correctList.length > 1;

      if (filter === "wrong" && isExact) return;
      if (filter === "correct" && !isExact) return;

      const reviewCard = document.createElement("div");
      reviewCard.className = `question-card ${isExact ? "correct-card" : "wrong-card"}`;
      reviewCard.style.borderColor = isExact ? "rgba(16, 185, 129, 0.4)" : "rgba(239, 68, 68, 0.4)";

      const formattedTitle = formatQuestionTitle(q.question);

      let statusBadge = "";
      if (userList.length === 0) {
        statusBadge = `<span style="color: var(--text-muted); font-weight: 600;">Bỏ trống</span>`;
      } else if (isExact) {
        statusBadge = `<span style="color: var(--success); font-weight: 600;">Đúng hoàn toàn (${correctList.map(i => prefixes[i]).join(", ")})</span>`;
      } else {
        const userStr = userList.map(i => prefixes[i]).join(", ") || "Chưa chọn";
        const correctStr = correctList.map(i => prefixes[i]).join(", ");
        statusBadge = `<span style="color: var(--error); font-weight: 600;">Bạn chọn: [${userStr}] | Đúng: [${correctStr}]</span>`;
      }

      reviewCard.innerHTML = `
        <div class="q-badge-row">
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span class="q-topic-tag">Câu ${idx + 1} / ${lastExamResults.questions.length}</span>
            <span class="q-topic-tag q-multiselect-badge">${isMulti ? `Multi-select (${correctList.length} đáp án đúng)` : "Một đáp án đúng"}</span>
          </div>
          ${statusBadge}
        </div>
        <div class="q-title">${formattedTitle}</div>
        <div class="options-container" id="review-opts-${idx}"></div>
        <div class="explain-box" style="display: block;">
          <div class="explain-title">
            Giải thích chuẩn đề thi:
          </div>
          <div>${formatQuestionTitle(q.explain || "Đáp án chuẩn xác theo giáo trình Lập trình đa nền tảng.")}</div>
        </div>
      `;

      const optsBox = reviewCard.querySelector(`#review-opts-${idx}`);
      q.options.forEach((optText, optIdx) => {
        const optBtn = document.createElement("div");
        optBtn.className = "option-btn";

        const isUserChoice = userList.includes(optIdx);
        const isRightAnswer = correctList.includes(optIdx);

        if (isRightAnswer) optBtn.classList.add("correct");
        if (isUserChoice && !isRightAnswer) optBtn.classList.add("wrong");

        let tagHtml = "";
        if (isUserChoice && isRightAnswer) {
          tagHtml = `<span class="chk-tag correct">Bạn chọn đúng</span>`;
        } else if (isUserChoice && !isRightAnswer) {
          tagHtml = `<span class="chk-tag wrong">Bạn chọn sai</span>`;
        } else if (!isUserChoice && isRightAnswer) {
          tagHtml = `<span class="chk-tag missed">Đáp án đúng (bỏ sót)</span>`;
        }

        const formattedOpt = formatQuestionTitle(optText);

        optBtn.innerHTML = `
          <div class="option-prefix">${prefixes[optIdx]}</div>
          <div class="option-text">${formattedOpt} ${tagHtml}</div>
        `;
        optsBox.appendChild(optBtn);
      });

      examReviewList.appendChild(reviewCard);
    });

    if (examReviewList.children.length === 0) {
      examReviewList.innerHTML = `
        <div style="text-align: center; padding: 30px; color: var(--text-muted); background: var(--bg-card); border-radius: var(--radius-md);">
          Không có câu hỏi nào thuộc danh mục này.
        </div>
      `;
    }
  }

  // Review Filter Bar
  if (reviewFilterBar) {
    reviewFilterBar.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        reviewFilterBar.querySelectorAll(".filter-btn").forEach(b => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        renderExamReviewList(btn.getAttribute("data-review-filter"));
      });
    });
  }

  // Restart Exam
  if (btnRestartExam) {
    btnRestartExam.addEventListener("click", () => {
      clearExamDraft();
      if (examResult) examResult.style.display = "none";
      if (examSetup) examSetup.style.display = "block";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Retry Wrong Questions
  if (btnRetryWrongs) {
    btnRetryWrongs.addEventListener("click", () => {
      if (!lastExamResults) return;
      const wrongQuestions = lastExamResults.questions.filter((q, idx) => {
        const rawUserAns = lastExamResults.answers[idx];
        const userList = Array.isArray(rawUserAns) ? rawUserAns : (rawUserAns !== undefined ? [rawUserAns] : []);
        const correctList = Array.isArray(q.answer) ? q.answer : (Array.isArray(q.answers) ? q.answers : [q.answer]);
        const isExact = (userList.length === correctList.length) && userList.every(opt => correctList.includes(opt));
        return !isExact;
      });

      if (wrongQuestions.length === 0) {
        alert("Chúc mừng! Bạn đã làm đúng 100% các câu hỏi trong đề này, không có câu sai nào.");
        return;
      }

      const minutes = Math.max(10, Math.round(wrongQuestions.length * 0.8));
      currentPresetTitle = `Phục thù ${wrongQuestions.length} câu sai`;
      startMockExam(wrongQuestions, wrongQuestions.length, minutes);
      showToast(`Đã nạp ${wrongQuestions.length} câu làm sai để bạn phục thù!`, "🎯");
    });
  }

  // ==========================================================================
  // 8. SEARCH HANDLERS (VIETNAMESE DIACRITICS NORMALIZATION & EMPTY STATE)
  // ==========================================================================
  // Sidebar Search
  if (sidebarSearchInput) {
    sidebarSearchInput.addEventListener("input", (e) => {
      const q = removeVietnameseTones(e.target.value);
      document.querySelectorAll(".topic-item").forEach(btn => {
        const text = removeVietnameseTones(btn.textContent);
        btn.style.display = (!q || text.includes(q)) ? "flex" : "none";
      });
    });
  }

  // Cheatsheet Search with Diacritics Normalization & Empty State
  if (cheatsheetSearchInput && cheatsheetCardsContainer) {
    cheatsheetSearchInput.addEventListener("input", (e) => {
      const q = removeVietnameseTones(e.target.value);
      const cards = cheatsheetCardsContainer.querySelectorAll(".cheatsheet-card");
      let matchCount = 0;

      cards.forEach(card => {
        const keywords = removeVietnameseTones(card.getAttribute("data-keywords") || "");
        const text = removeVietnameseTones(card.textContent || "");
        if (!q || keywords.includes(q) || text.includes(q)) {
          card.style.display = "block";
          matchCount++;
        } else {
          card.style.display = "none";
        }
      });

      const existingEmpty = cheatsheetCardsContainer.querySelector(".search-empty-state");
      if (existingEmpty) existingEmpty.remove();

      if (matchCount === 0) {
        const emptyEl = document.createElement("div");
        emptyEl.className = "search-empty-state";
        emptyEl.innerHTML = `
          <div>Không tìm thấy bẫy cú pháp phù hợp với từ khóa <b>"${escapeHtml(e.target.value)}"</b>.</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">Gợi ý: Thử tìm theo từ khóa như <i>const, late, mixin, event loop, watch, read, null safety...</i></div>
        `;
        cheatsheetCardsContainer.appendChild(emptyEl);
      }
    });
  }

  // Cheatsheet Print
  if (btnPrintCheatsheet) {
    btnPrintCheatsheet.addEventListener("click", () => {
      window.print();
    });
  }

  // Cheatsheet Link Buttons to Practice Chapters
  document.querySelectorAll(".btn-cs-link").forEach(btn => {
    btn.addEventListener("click", () => {
      const catId = btn.getAttribute("data-jump-cat");
      if (catId) {
        switchToLearnChapter(catId);
        setTimeout(() => {
          document.getElementById("practice-anchor")?.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    });
  });

  // Code Copy Handlers (Delegated for both Cheatsheet and Question code blocks)
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest(".btn-copy-code");
    if (!copyBtn) return;

    e.preventDefault();
    e.stopPropagation();

    const parentWrap = copyBtn.closest(".code-wrap") || copyBtn.parentElement;
    const codeEl = parentWrap ? parentWrap.querySelector("code, pre") : null;

    if (codeEl) {
      const codeText = codeEl.innerText || codeEl.textContent;
      navigator.clipboard.writeText(codeText).then(() => {
        const origText = copyBtn.innerHTML;
        copyBtn.textContent = "Đã chép";
        copyBtn.style.color = "var(--success)";
        showToast("Đã sao chép mã nguồn vào bộ nhớ tạm!");
        setTimeout(() => {
          copyBtn.innerHTML = origText;
          copyBtn.style.color = "";
        }, 1800);
      }).catch(err => {
        console.warn("Lỗi sao chép:", err);
      });
    }
  });

  // ==========================================================================
  // 9. KEYBOARD NAVIGATION & STRICT SHORTCUT SUPPRESSION
  // ==========================================================================
  window.addEventListener("keydown", (e) => {
    // Strictly ignore when typing inside any text input or editable element
    const activeEl = document.activeElement;
    if (activeEl && (
      activeEl.tagName === "INPUT" ||
      activeEl.tagName === "TEXTAREA" ||
      activeEl.tagName === "SELECT" ||
      activeEl.isContentEditable ||
      activeEl.closest("input, textarea, [contenteditable]")
    )) {
      return;
    }

    // Ignore if Ctrl, Cmd, or Alt modifiers are pressed (e.g. Ctrl+A)
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key;

    // 1. Select Option: 1-4 or A-D
    const numKeys = ["1", "2", "3", "4"];
    const alphaKeys = ["a", "b", "c", "d"];
    let optIndex = -1;

    if (numKeys.includes(key)) {
      optIndex = parseInt(key, 10) - 1;
    } else if (alphaKeys.includes(key.toLowerCase())) {
      optIndex = alphaKeys.indexOf(key.toLowerCase());
    }

    if (optIndex >= 0 && optIndex <= 3) {
      // In Exam Mode
      if (examRunning && examRunning.style.display !== "none") {
        const focusedCard = document.getElementById(`exam-q-card-${currentFocusedQIndex}`) ||
                            document.querySelector(".question-card.active-kb-card") ||
                            document.querySelector(".question-card");
        if (focusedCard) {
          const optBtn = focusedCard.querySelector(`.option-btn[data-opt-index="${optIndex}"]`);
          if (optBtn) optBtn.click();
        }
      }
      // In Learn Mode
      else {
        const focusedCard = document.querySelector(".question-card.active-kb-card") ||
                            document.querySelector(".question-card");
        if (focusedCard) {
          const optBtn = focusedCard.querySelector(`.option-btn[data-opt-index="${optIndex}"]`);
          if (optBtn && !optBtn.disabled) optBtn.click();
        }
      }
    }

    // 1.5 Check Answer with Enter on focused card (when not focused directly on another button)
    if (key === "Enter" && activeEl && activeEl.tagName !== "BUTTON") {
      const focusedCard = (examRunning && examRunning.style.display !== "none")
        ? (document.getElementById(`exam-q-card-${currentFocusedQIndex}`) || document.querySelector(".question-card.active-kb-card"))
        : (document.querySelector(".question-card.active-kb-card") || document.querySelector(".question-card"));
      if (focusedCard) {
        const checkBtn = focusedCard.querySelector(".btn-check-answer");
        if (checkBtn && !checkBtn.disabled) {
          e.preventDefault();
          checkBtn.click();
          return;
        }
      }
    }

    // 2. Navigate Between Questions: Arrow Keys
    if (key === "ArrowDown" || key === "ArrowRight") {
      navigateQuestion(1);
    } else if (key === "ArrowUp" || key === "ArrowLeft") {
      navigateQuestion(-1);
    }
  });

  function navigateQuestion(direction) {
    if (examRunning && examRunning.style.display !== "none") {
      const total = activeExamQuestions.length;
      if (total === 0) return;
      currentFocusedQIndex = Math.max(0, Math.min(total - 1, currentFocusedQIndex + direction));
      const targetCard = document.getElementById(`exam-q-card-${currentFocusedQIndex}`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
        highlightActiveKBCard(targetCard);
      }
    } else {
      const cards = Array.from(document.querySelectorAll("#topic-questions-container .question-card"));
      if (cards.length === 0) return;
      currentFocusedQIndex = Math.max(0, Math.min(cards.length - 1, currentFocusedQIndex + direction));
      const targetCard = cards[currentFocusedQIndex];
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
        highlightActiveKBCard(targetCard);
        if (mobileCurQ) mobileCurQ.textContent = currentFocusedQIndex + 1;
        const qId = targetCard.getAttribute("data-qid");
        saveLastPosition(currentCatId, qId, currentFocusedQIndex);
      }
    }
  }

  // ==========================================================================
  // 10. MOBILE DRAWER & FLOATING BOTTOM BAR
  // ==========================================================================
  function openMobileSidebar() {
    if (learnSidebar) learnSidebar.classList.add("mobile-open");
    if (mobileOverlay) mobileOverlay.classList.add("active");
  }

  function closeMobileSidebar() {
    if (learnSidebar) learnSidebar.classList.remove("mobile-open");
    if (mobileOverlay) mobileOverlay.classList.remove("active");
  }

  if (btnMobileSidebar) {
    btnMobileSidebar.addEventListener("click", () => {
      if (learnSidebar && learnSidebar.classList.contains("mobile-open")) {
        closeMobileSidebar();
      } else {
        openMobileSidebar();
      }
    });
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener("click", closeMobileSidebar);
  }

  if (btnMobilePrev) {
    btnMobilePrev.addEventListener("click", () => navigateQuestion(-1));
  }
  if (btnMobileNext) {
    btnMobileNext.addEventListener("click", () => navigateQuestion(1));
  }

  // ==========================================================================
  // 11. COMMON CONTROLS & LISTENERS
  // ==========================================================================
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabContents.forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const targetTab = document.getElementById(`${btn.dataset.tab}-tab`);
      if (targetTab) targetTab.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  if (btnJumpToQuiz) {
    btnJumpToQuiz.addEventListener("click", () => {
      document.getElementById("practice-anchor")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (btnJumpToTop) {
    btnJumpToTop.addEventListener("click", () => {
      document.querySelector(".theory-body")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  if (btnResetTopicQuiz) {
    btnResetTopicQuiz.addEventListener("click", () => {
      if (confirm(`Bạn có chắc muốn xóa lịch sử làm bài của chuyên đề này để làm lại không?`)) {
        delete topicStats[currentCatId];
        APP_DATA.questions.filter(q => q.cat === currentCatId).forEach((q, idx) => {
          const qId = q.id || `${currentCatId}_${idx + 1}`;
          delete pendingPracticeAnswers[qId];
        });
        saveProgressToStorage();
        updateTopicStatsBadge(currentCatId);
        updateSidebarProgress();
        renderPracticeMiniPalette(currentCatId);
        renderTopicQuestions(currentCatId);
        showToast("Đã đặt lại chuyên đề thành công!", "🔄");
      }
    });
  }

  if (btnClearAllProgress) {
    btnClearAllProgress.addEventListener("click", () => {
      if (confirm("⚠️ CẢNH BÁO: Thao tác này sẽ xóa toàn bộ lịch sử và tiến độ đã làm của tất cả các chương.\n\n(Bạn có thể bấm 'Xuất JSON' ở trên để sao lưu trước khi xóa).\n\nBạn có chắc chắn muốn xóa không?")) {
        topicStats = {};
        pendingPracticeAnswers = {};
        wrongTimestamps = {};
        saveProgressToStorage();
        updateTopicStatsBadge(currentCatId);
        updateSidebarProgress();
        renderPracticeMiniPalette(currentCatId);
        renderTopicQuestions(currentCatId);
        showToast("Đã xóa sạch tiến độ học tập!", "🗑️");
      }
    });
  }

  if (practiceFilterBar) {
    practiceFilterBar.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        practiceFilterBar.querySelectorAll(".filter-btn").forEach(b => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        practiceFilter = btn.getAttribute("data-filter");
        renderTopicQuestions(currentCatId);
      });
    });
  }

  // PWA Service Worker Registration
  function initPWA() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").then(() => {
          console.log("PWA Service Worker registered.");
        }).catch((err) => {
          console.warn("PWA SW registration failed:", err);
        });
      });
    }
  }

  // ==========================================================================
  // INITIALIZATION
  // ==========================================================================
  initTheme();
  loadProgressFromStorage();
  initLearnModule();
  renderExamHistory();
  checkExamDraftOnLoad();
  initPWA();
});
