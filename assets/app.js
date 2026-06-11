(function () {
  const categories = window.CSES_CATEGORIES || [];
  const problems = (window.CSES_PROBLEMS || []).map((problem) => {
    const solution = (window.CSES_SOLUTIONS || {})[problem.id];
    return {
      ...problem,
      ...solution,
      difficulty: solution?.difficulty || problem.difficulty || "Unknown",
      solved: Boolean(solution?.code),
      searchText: [
        problem.id,
        problem.title,
        problem.officialCategory,
        categories.find((category) => category.id === problem.category)?.title,
        ...(problem.keywords || [])
      ].join(" ").toLowerCase()
    };
  });

  const state = {
    query: "",
    category: "all",
    difficulty: "all",
    status: "all"
  };

  const app = document.querySelector("#app");
  const nav = document.querySelector("#nav-links");
  const themeToggle = document.querySelector("#theme-toggle");

  function init() {
    applyTheme(localStorage.getItem("cses-theme") || "light");
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("cses-theme", next);
      applyTheme(next);
    });
    window.addEventListener("hashchange", render);
    renderNav();
    render();
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
  }

  function renderNav() {
    const links = [
      ["#/", "Home"],
      ["#/search", "Search"],
      ...categories.slice(0, 6).map((category) => [`#/category/${category.id}`, category.title])
    ];
    nav.innerHTML = links
      .map(([href, label]) => `<a href="${href}" data-nav="${href}">${escapeHtml(label)}</a>`)
      .join("");
  }

  function render() {
    const hash = location.hash || "#/";
    const [, route, value] = hash.split("/");
    setActiveNav(hash);

    if (!route) return renderHome();
    if (route === "category") return renderCategory(value);
    if (route === "problem") return renderProblem(value);
    if (route === "search") return renderSearch();
    renderHome();
  }

  function setActiveNav(hash) {
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const href = link.getAttribute("data-nav");
      const active = hash === href || (href.startsWith("#/category") && hash.startsWith(href));
      link.toggleAttribute("aria-current", active);
    });
  }

  function renderHome() {
    setMeta("CSES Problem Set Solutions", "Searchable C++17 solutions for the official CSES Problem Set.");
    const totals = getTotals();
    app.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow">C++17 solution repository</div>
          <h1>CSES Problem Set Solutions</h1>
          <p class="lead">Concise explanations, accepted C++17 implementations, official links, and progress tracking for the CSES Problem Set. The catalog follows the official problem list, while solved counts only include fully authored entries.</p>
        </div>
        ${renderSearchPanel()}
        ${renderStats(totals)}
      </section>
      <section class="section">
        <h2>Categories</h2>
        <div class="category-grid">
          ${categories.map(renderCategoryCard).join("")}
        </div>
      </section>
      <section class="section">
        <h2>Recently Authored</h2>
        <div class="problem-grid">
          ${problems.filter((problem) => problem.solved).slice(0, 8).map(renderProblemCard).join("")}
        </div>
      </section>
      <p class="footer-note">Official task list sourced from CSES Problem Set on 2026-06-10. CSES is the source for problem statements; this site stores original explanations and C++17 solutions.</p>
    `;
    bindSearchPanel();
  }

  function renderSearch() {
    setMeta("Search CSES Solutions", "Search CSES solutions by title, category, difficulty, and solved status.");
    app.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow">Search</div>
          <h1>Find a CSES problem</h1>
          <p class="lead">Search by title, category, keyword, difficulty, or solution status.</p>
        </div>
        ${renderSearchPanel()}
      </section>
      <section class="section">
        <h2>Results</h2>
        <div class="problem-grid" id="results"></div>
      </section>
    `;
    bindSearchPanel();
    updateResults();
  }

  function renderCategory(categoryId) {
    const category = categories.find((item) => item.id === categoryId) || categories[0];
    const scoped = problems.filter((problem) => problem.category === category.id);
    const solved = scoped.filter((problem) => problem.solved).length;
    const percent = percentage(solved, scoped.length);
    setMeta(`${category.title} | CSES Solutions`, `${category.title} CSES solutions and progress.`);
    app.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow">Category</div>
          <h1>${escapeHtml(category.title)}</h1>
          <p class="lead">${escapeHtml(category.description)}</p>
        </div>
        <div class="panel search-panel">
          <div class="card-meta">
            <span class="chip solved">${solved} solved</span>
            <span class="chip">${scoped.length} official tasks</span>
            <span class="chip">${percent}% complete</span>
          </div>
          <div class="progress" aria-label="${percent}% complete"><span style="--value:${percent}%"></span></div>
        </div>
      </section>
      <section class="section">
        <h2>Problems</h2>
        <div class="problem-grid">
          ${scoped.map(renderProblemCard).join("")}
        </div>
      </section>
    `;
  }

  function renderProblem(idOrSlug) {
    const problem = problems.find((item) => item.id === idOrSlug || item.slug === idOrSlug);
    if (!problem) {
      app.innerHTML = `<div class="empty-state">Problem not found.</div>`;
      return;
    }

    const category = categories.find((item) => item.id === problem.category);
    setMeta(`${problem.title} | CSES Solution`, `${problem.title} C++17 solution and explanation.`);

    if (!problem.solved) {
      app.innerHTML = `
        <section class="hero">
          <div>
            <div class="eyebrow">${escapeHtml(category.title)}</div>
            <h1>${escapeHtml(problem.title)}</h1>
            <p class="lead">This official task is tracked in the catalog, but a complete accepted solution entry has not been authored yet.</p>
          </div>
          <div class="empty-state">
            <strong>Remaining coverage</strong><br>
            The page is intentionally not filled with generated filler. Add a real entry in <code>assets/solutions.js</code> for this task to unlock the full solution template.
          </div>
        </section>
      `;
      return;
    }

    app.innerHTML = `
      <section class="problem-layout">
        <article class="article">
          <section class="hero">
            <div>
              <div class="eyebrow">${escapeHtml(category.title)}</div>
              <h1>${escapeHtml(problem.title)}</h1>
              <div class="chips">
                <span class="chip solved">Solved</span>
                <span class="chip">${escapeHtml(problem.difficulty)}</span>
                <span class="chip">C++17</span>
              </div>
            </div>
          </section>
          ${renderTextBlock("Short Problem Summary", [problem.summary])}
          ${renderTextBlock("Core Crux", [problem.crux])}
          ${renderTextBlock("Explanation", problem.explanation)}
          <section class="content-block">
            <h2>Complexity</h2>
            <p><strong>Time:</strong> ${escapeHtml(problem.timeComplexity)}</p>
            <p><strong>Memory:</strong> ${escapeHtml(problem.memoryComplexity)}</p>
          </section>
          <section class="content-block">
            <h2>Complete Accepted C++17 Solution</h2>
            ${renderCode(problem.code)}
          </section>
          <section class="content-block">
            <h2>Runnable Code</h2>
            ${renderRunner(problem)}
          </section>
        </article>
        <aside class="sidebar">
          <section class="content-block">
            <h2>Problem</h2>
            <dl class="meta-list">
              <div><dt>Title</dt><dd>${escapeHtml(problem.title)}</dd></div>
              <div><dt>Category</dt><dd>${escapeHtml(category.title)}</dd></div>
              <div><dt>Difficulty</dt><dd>${escapeHtml(problem.difficulty)}</dd></div>
              <div><dt>CSES</dt><dd><a href="${problem.csesLink}" rel="noreferrer">Original problem</a></dd></div>
              ${problem.source ? `<div><dt>Source</dt><dd>${escapeHtml(problem.source)}</dd></div>` : ""}
            </dl>
          </section>
          <section class="content-block">
            <h2>Status</h2>
            <div class="chips">
              <span class="chip solved">Complete</span>
              <span class="chip">ID ${escapeHtml(problem.id)}</span>
            </div>
          </section>
        </aside>
      </section>
    `;
    bindCodeActions();
    bindRunner(problem);
  }

  function renderSearchPanel() {
    return `
      <section class="panel search-panel" aria-label="Search and filters">
        <div class="search-row">
          <div class="field">
            <label for="search-input">Search</label>
            <input id="search-input" type="search" placeholder="Search by problem title, category, or keyword" value="${escapeHtml(state.query)}">
          </div>
        </div>
        <div class="filter-row">
          <div class="field">
            <label for="category-filter">Category</label>
            <select id="category-filter">
              <option value="all">All categories</option>
              ${categories.map((category) => `<option value="${category.id}" ${state.category === category.id ? "selected" : ""}>${escapeHtml(category.title)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="difficulty-filter">Difficulty</label>
            <select id="difficulty-filter">
              ${["all", "Easy", "Medium", "Hard", "Special", "Unknown"].map((value) => `<option value="${value}" ${state.difficulty === value ? "selected" : ""}>${value === "all" ? "All difficulties" : value}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="status-filter">Solved status</label>
            <select id="status-filter">
              <option value="all" ${state.status === "all" ? "selected" : ""}>All</option>
              <option value="solved" ${state.status === "solved" ? "selected" : ""}>Solved</option>
              <option value="remaining" ${state.status === "remaining" ? "selected" : ""}>Remaining</option>
            </select>
          </div>
        </div>
      </section>
    `;
  }

  function bindSearchPanel() {
    const input = document.querySelector("#search-input");
    const category = document.querySelector("#category-filter");
    const difficulty = document.querySelector("#difficulty-filter");
    const status = document.querySelector("#status-filter");
    if (!input) return;

    input.addEventListener("input", () => {
      state.query = input.value;
      updateResultsOrNavigate();
    });
    category.addEventListener("change", () => {
      state.category = category.value;
      updateResultsOrNavigate();
    });
    difficulty.addEventListener("change", () => {
      state.difficulty = difficulty.value;
      updateResultsOrNavigate();
    });
    status.addEventListener("change", () => {
      state.status = status.value;
      updateResultsOrNavigate();
    });
  }

  function updateResultsOrNavigate() {
    if ((location.hash || "#/") !== "#/search") {
      location.hash = "#/search";
      return;
    }
    updateResults();
  }

  function updateResults() {
    const results = document.querySelector("#results");
    if (!results) return;
    const filtered = getFilteredProblems();
    results.innerHTML = filtered.length
      ? filtered.map(renderProblemCard).join("")
      : `<div class="empty-state">No problems match the current filters.</div>`;
  }

  function getFilteredProblems() {
    const query = state.query.trim().toLowerCase();
    return problems.filter((problem) => {
      if (query && !problem.searchText.includes(query)) return false;
      if (state.category !== "all" && problem.category !== state.category) return false;
      if (state.difficulty !== "all" && problem.difficulty !== state.difficulty) return false;
      if (state.status === "solved" && !problem.solved) return false;
      if (state.status === "remaining" && problem.solved) return false;
      return true;
    });
  }

  function renderStats(totals) {
    return `
      <section class="stats-grid" aria-label="Progress">
        ${renderStat(totals.total, "Total official tasks")}
        ${renderStat(totals.solved, "Solved entries")}
        ${renderStat(totals.remaining, "Remaining")}
        ${renderStat(`${totals.percent}%`, "Overall completion")}
      </section>
    `;
  }

  function renderStat(value, label) {
    return `<div class="stat"><span class="stat-value">${escapeHtml(String(value))}</span><span class="stat-label">${escapeHtml(label)}</span></div>`;
  }

  function renderCategoryCard(category) {
    const scoped = problems.filter((problem) => problem.category === category.id);
    const solved = scoped.filter((problem) => problem.solved).length;
    const percent = percentage(solved, scoped.length);
    return `
      <a class="category-card" href="#/category/${category.id}">
        <h3>${escapeHtml(category.title)}</h3>
        <p>${escapeHtml(category.description)}</p>
        <div class="progress" aria-label="${percent}% complete"><span style="--value:${percent}%"></span></div>
        <div class="card-meta">
          <span class="chip">${scoped.length} tasks</span>
          <span class="chip solved">${solved} solved</span>
          <span class="chip">${percent}%</span>
        </div>
      </a>
    `;
  }

  function renderProblemCard(problem) {
    const category = categories.find((item) => item.id === problem.category);
    return `
      <a class="problem-card" href="#/problem/${problem.id}">
        <h3><span>${escapeHtml(problem.title)}</span><small>${escapeHtml(problem.id)}</small></h3>
        <div class="problem-meta">
          <span class="chip">${escapeHtml(category.title)}</span>
          <span class="chip">${escapeHtml(problem.difficulty)}</span>
          <span class="chip ${problem.solved ? "solved" : "pending"}">${problem.solved ? "Solved" : "Remaining"}</span>
        </div>
      </a>
    `;
  }

  function renderTextBlock(title, paragraphs) {
    return `
      <section class="content-block">
        <h2>${escapeHtml(title)}</h2>
        ${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
      </section>
    `;
  }

  function renderCode(code) {
    return `
      <div class="code-shell">
        <div class="code-header">
          <strong>solution.cpp</strong>
          ${document.querySelector("#code-toolbar-template").innerHTML}
        </div>
        <pre><code class="code-lines">${renderCodeLines(code)}</code></pre>
      </div>
    `;
  }

  function renderRunner(problem) {
    const runnerEnabled = Boolean(window.CSES_RUNNER_ENDPOINT);
    return `
      <div class="runner" data-problem="${problem.id}">
        <textarea id="runner-input" spellcheck="false" placeholder="Custom input"></textarea>
        <div class="card-meta">
          <button class="button primary" id="run-button" type="button" ${runnerEnabled ? "" : "disabled"}>${runnerEnabled ? "Run" : "Runner unavailable"}</button>
          <button class="button" id="copy-runner-code" type="button">Copy Code</button>
        </div>
        <div class="output" id="runner-output">${runnerEnabled ? "Ready." : "This static GitHub Pages build shows and copies accepted C++17 solutions, but does not bundle a C++ compiler. Configure window.CSES_RUNNER_ENDPOINT to enable execution."}</div>
      </div>
    `;
  }

  function bindCodeActions() {
    document.querySelectorAll(".code-shell").forEach((shell) => {
      const code = [...shell.querySelectorAll(".code-line")].map((line) => line.textContent).join("\n");
      shell.querySelector(".copy-code").addEventListener("click", async (event) => {
        await copyText(code);
        flashButton(event.currentTarget, "Copied");
      });
      shell.querySelector(".expand-code").addEventListener("click", (event) => {
        shell.classList.toggle("expanded");
        event.currentTarget.textContent = shell.classList.contains("expanded") ? "Collapse" : "Expand";
      });
    });
  }

  function bindRunner(problem) {
    const runButton = document.querySelector("#run-button");
    const copyButton = document.querySelector("#copy-runner-code");
    const output = document.querySelector("#runner-output");
    if (!runButton) return;

    runButton.addEventListener("click", async () => {
      if (!window.CSES_RUNNER_ENDPOINT) return;
      output.textContent = "Running...";
      try {
        const result = await runCppAdapter(problem.code, document.querySelector("#runner-input").value || "");
        output.textContent = formatRunResult(result);
      } catch (error) {
        output.textContent = `Runner error: ${error.message}`;
      }
    });
    copyButton.addEventListener("click", async (event) => {
      await copyText(problem.code);
      flashButton(event.currentTarget, "Copied");
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }

  async function runCppAdapter(code, input) {
    const response = await fetch(window.CSES_RUNNER_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: "cpp17", code, input })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }

  function formatRunResult(result) {
    const parts = [];
    if (result.status && result.status !== "finished") parts.push(`Status: ${result.status}`);
    if (result.output) parts.push(result.output.trimEnd());
    if (result.stderr) parts.push(`stderr:\n${result.stderr.trimEnd()}`);
    if (!parts.length) parts.push("(no output)");
    return parts.join("\n\n");
  }

  function flashButton(button, label) {
    const original = button.textContent;
    button.textContent = label;
    setTimeout(() => {
      button.textContent = original;
    }, 1100);
  }

  function getTotals() {
    const total = problems.length;
    const solved = problems.filter((problem) => problem.solved).length;
    return {
      total,
      solved,
      remaining: total - solved,
      percent: percentage(solved, total)
    };
  }

  function percentage(part, total) {
    return total ? Math.round((part / total) * 100) : 0;
  }

  function setMeta(title, description) {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector("#structured-data").textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: "https://m00nch1ldd.github.io/CSES_PSS/"
    });
  }

  function renderCodeLines(code) {
    return code.split("\n").map((line) => {
      return `<span class="code-line">${escapeHtml(line) || " "}</span>`;
    }).join("");
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  init();
})();
