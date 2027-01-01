(function () {
  "use strict";
  const KEY = "tutor-ia.course-progress.v2";
  const MAX = 1024 * 1024;
  const M = window.COURSE_MANIFEST;
  const P = window.CourseProgress;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let state = P.emptyState(M.courseVersion);

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) state = P.sanitize(JSON.parse(raw), M);
    } catch (e) { state = P.emptyState(M.courseVersion); }
  }
  function save() { try { localStorage.setItem(KEY, P.serialize(state)); } catch (e) { /* sem armazenamento */ } }
  function say(text, bad) { const m = $("msg"); m.textContent = text; m.style.color = bad ? "var(--bad)" : "var(--ok)"; }

  const DOCS = new Set(window.COURSE_DOCS || []);
  const docHref = (path) => (DOCS.has(path) ? path.replace(/\.md$/, ".html") : path);

  function card(href, code, title, desc, extra, hl) {
    return `<li><a class="p-card${hl ? " p-hl" : ""}" href="${esc(href)}"><span class="p-code">${esc(code)}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p>${extra || ""}</a></li>`;
  }

  function revisaoCard() {
    let r = { n: 0, seq: 0 };
    try { if (window.RevisaoCard) r = window.RevisaoCard.resumo(); } catch (e) { /* sem dados */ }
    const desc = r.n > 0 ? `${r.n} ${r.n === 1 ? "item" : "itens"} para hoje` : "Nada vencido hoje. Novas perguntas entram quando você conclui uma aula da Trilha rápida.";
    const extra = `<span class="p-small">Sequência: ${r.seq} ${r.seq === 1 ? "dia" : "dias"}</span>`;
    return card("trilha-rapida/TR.html#revisao", "Revisão", "Revisão do dia", desc, extra, r.n > 0);
  }

  function featured() {
    const next = P.nextBlock(M, state);
    const started = Object.keys(state.blocks).length > 0 || state.lastVisited;
    const cont = next
      ? card(continueHref(next), started ? "Continuar" : "Começar", started ? "Continuar de onde parei" : "Começar o curso",
          `${next.unit.code} · ${next.block.title}`, "", true)
      : card("#phases", "Em breve", "Continuar de onde parei", "Os módulos estão em escrita.", "", true);
    $("featured").innerHTML = cont
      + card("trilha-rapida/TR.html", "Trilha rápida", "Trilha rápida: desenvolvimento com agentes", "Caminho curto para trabalhar com agentes de código antes de percorrer o currículo completo.")
      + card(docHref("docs/nivelamento.md"), "Nivelamento", "Nivelamento", "Descubra por onde começar de acordo com a sua experiência.")
      + revisaoCard()
      + card("diario/index.html", "Diário", "Diário de IA e engenharia", "Uma edição por dia sobre o que mudou em IA e engenharia, em calendário, com os módulos do curso sinalizados.")
      + card("ferramentas/FER.html", "Ferramentas", "Agentes de código, do zero ao avançado", "Claude Code, Codex, Cursor, Copilot, OpenCode e Gemini/Antigravity na prática, com fatos datados, mais o catálogo de MCPs, plugins e skills.")
      + card(docHref("kit/README.md"), "Kit", "Kit de arranque", "Modelos agnósticos para copiar no seu projeto: AGENTS.md, intent/spec/plan, hooks e esteira dev → cert → prod.");
  }

  // Bloco de um módulo: no interativo, a aula do bloco (aula=<cod>-bNN); senão, a âncora do texto.
  function continueHref(next) {
    const u = next.unit, b = next.block;
    if ((b.file || u.file) === u.file && u.fileInterativo) {
      const aula = `${u.code.toLowerCase()}-b${String(b.number).padStart(2, "0")}`;
      return `${u.fileInterativo}#aula=${encodeURIComponent(aula)}&aba=1`;
    }
    return `${b.file || u.file}#${b.anchor}`;
  }

  function unitCard(u) {
    const c = P.unitCounts(u, state);
    const st = P.unitStatus(u, state);
    const label = st === "writing" ? "Em escrita" : `${c.done} de ${c.total} blocos`;
    const pre = u.prerequisites.length ? u.prerequisites.join(", ") : "nenhum";
    const main = u.fileInterativo || u.file;
    const alt = u.fileInterativo ? `<a class="p-small p-alt" href="${esc(u.file)}">ler em texto</a>` : "";
    return `<li data-search="${esc([u.code, u.title, u.description, u.phase, ...(u.keywords || [])].join(" ").toLowerCase())}">
      <a class="p-card" href="${esc(main)}"><span class="p-code">${esc(u.numero)} · ${esc(u.code)}</span><h3>${esc(u.title)}</h3><p>${esc(u.description)}</p>
      <span class="p-small">≈ ${u.hours} h · pré-requisitos: ${esc(pre)}</span>
      <span class="p-bar" role="progressbar" aria-label="Progresso de ${esc(u.code)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${c.percent}"><span style="width:${c.percent}%"></span></span>
      <span class="p-small">${label}</span></a>${alt}</li>`;
  }

  function phases() {
    $("phases").innerHTML = M.phases.map((ph, i) => {
      const units = ph.units.map((code) => M.units.find((u) => u.code === code));
      return `<section class="p-phase" aria-labelledby="ph${i}"><h3 id="ph${i}">${esc(ph.name)}</h3><ul class="p-grid">${units.map(unitCard).join("")}</ul></section>`;
    }).join("");
    $("phase-nav").innerHTML = M.phases.map((ph, i) => `<a class="p-btn" href="#ph${i}">${esc(ph.name.split(" · ")[0])}</a>`).join("");
    $("all-body").innerHTML = M.units.map((u) => `<tr><td>${esc(u.numero)}</td><td><code>${esc(u.code)}</code></td><td><a href="${esc(u.fileInterativo || u.file)}">${esc(u.title)}</a></td><td>${esc(u.phase)}</td><td>${u.hours} h</td><td>${esc(u.prerequisites.join(", ") || "—")}</td></tr>`).join("");
    applyFilter();
  }

  function applyFilter() {
    const q = $("q").value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll(".p-phase").forEach((sec) => {
      let n = 0;
      sec.querySelectorAll("li[data-search]").forEach((li) => {
        const ok = !q || li.dataset.search.includes(q);
        li.hidden = !ok; if (ok) n += 1;
      });
      sec.hidden = n === 0; shown += n;
    });
    $("empty").hidden = shown !== 0;
  }

  function exportProgress() {
    const url = URL.createObjectURL(new Blob([P.serialize(state)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url; a.download = `progresso-curso-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    URL.revokeObjectURL(url);
    say("Progresso exportado.");
  }
  async function importProgress(file) {
    if (!file) return;
    if (file.size > MAX) throw new Error("O arquivo ultrapassa o limite de 1 MB.");
    state = P.sanitize(JSON.parse(await file.text()), M);
    save(); featured(); phases();
    say("Progresso importado com sucesso.");
  }

  function setupReset() {
    const dlg = $("reset-dialog"), form = $("reset-form"), sel = $("reset-unit");
    sel.innerHTML = M.units.map((u) => `<option value="${esc(u.code)}">${esc(u.numero)} ${esc(u.code)} · ${esc(u.title)}</option>`).join("");
    const scope = () => form.elements.scope.value;
    form.addEventListener("change", () => { sel.disabled = scope() !== "unit"; });
    let opener = null;
    function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); if (opener) opener.focus(); }
    $("reset").addEventListener("click", (e) => {
      opener = e.currentTarget;
      form.reset(); sel.disabled = true;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      form.elements.scope.value = "all";
      $("reset-cancel").focus();
    });
    $("reset-cancel").addEventListener("click", close);
    dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
    dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
    $("reset-export").addEventListener("click", (e) => { e.preventDefault(); exportProgress(); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const unitOnly = scope() === "unit", code = sel.value;
      try {
        if (unitOnly) P.resetUnit(localStorage, code); else P.resetAll(localStorage);
      } catch (err) { /* sem armazenamento */ }
      state = P.emptyState(M.courseVersion);
      load(); featured(); phases();
      close();
      say(unitOnly ? `Progresso apagado: ${code}.` : "Progresso apagado.");
    });
  }

  const total = M.units.length;
  $("hero-sub").textContent = `${total} módulos em cinco fases, cerca de ${M.totalHours} horas de estudo. Cada módulo abre com um diagnóstico rápido: acertou tudo, vá direto ao checkpoint.`;
  load(); featured(); phases();
  $("q").addEventListener("input", applyFilter);
  $("export").addEventListener("click", exportProgress);
  setupReset();
  $("import").addEventListener("change", async (e) => {
    try { await importProgress(e.target.files[0]); } catch (err) { say(err instanceof Error ? err.message : "Não foi possível importar.", true); }
    e.target.value = "";
  });
  window.addEventListener("pageshow", () => { load(); featured(); phases(); });
})();
