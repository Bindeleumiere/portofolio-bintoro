/* Detail proyek + penampil kode dari GitHub */
(function () {
  "use strict";

  /* ========== ISI DI SINI ==========
     Urutannya sama dengan urutan slide.
     repo : "username/nama-repo" (repo harus Public)
     demo : alamat website jika sudah online, kalau belum biarkan ""   */
   const LINKS = [
    { repo: "Bindeleumiere/Website_ulang_tahun", demo: "" },  // Website Ulang Tahun
    { repo: "Bindeleumiere/laundry-system", demo: "" },  // Dashboard Admin
    { repo: "Bindeleumiere/ShoeShoeGaze_Project", demo: "" }   // ShoeShoeGaze
  ];

  const SKIP_DIR = /(^|\/)(vendor|node_modules|\.git|storage|dist|build)\//;
  const SKIP_FILE = /(^|\/)\.env(\.(?!example$)[^\/]*)?$|\.(png|jpe?g|gif|webp|ico|svg|mp3|mp4|wav|ogg|pdf|zip|rar|woff2?|ttf|eot|otf|lock|min\.js|min\.css|map|sqlite|exe)$|package-lock\.json$/i;

  const style = document.createElement("style");
  style.textContent = `
    #pd{width:min(1100px,100% - 24px);height:88vh;max-height:88vh;overflow:hidden}
    #pd[open]{display:flex;flex-direction:column}
    .pd-head{display:flex;justify-content:space-between;gap:16px;padding:22px 24px 0}
    .pd-desc{color:var(--muted);padding:6px 24px 0}
    .pd-act{display:flex;flex-wrap:wrap;gap:10px;padding:14px 24px}
    .pd-act .btn{padding:8px 16px;font-size:.92rem}
    .pd-body{flex:1;min-height:0;display:grid;grid-template-columns:260px minmax(0,1fr);border-top:1px solid var(--line)}
    .pd-files{overflow:auto;border-right:1px solid var(--line);padding:8px}
    .pd-files button{display:block;width:100%;text-align:left;padding:6px 10px;border-radius:8px;font:400 .78rem/1.5 var(--mono);color:var(--muted)}
    .pd-files button:hover,.pd-files button[aria-current="true"]{background:var(--bg);color:var(--ink)}
    .pd-view{display:flex;flex-direction:column;min-width:0;min-height:0;background:#050507;color:#dbe2ff}
    .pd-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 16px;border-bottom:1px solid #222;font:400 .8rem var(--mono)}
    .pd-view pre{flex:1;overflow:auto;padding:16px;font:400 .8rem/1.7 var(--mono);white-space:pre;overflow-wrap:normal;tab-size:2}
    .pd-open{display:block;margin:24px auto 0;background:#f2ede1;color:#111}
    @media (max-width:700px){
      .pd-body{grid-template-columns:minmax(0,1fr);grid-template-rows:150px minmax(0,1fr)}
      .pd-files{border-right:0;border-bottom:1px solid var(--line)}
    }`;
  document.head.appendChild(style);

  const dlg = document.createElement("dialog");
  dlg.id = "pd";
  dlg.setAttribute("aria-labelledby", "pd-title");
  dlg.innerHTML = `
    <div class="pd-head"><h3 id="pd-title"></h3><button class="icon-btn" id="pd-close" aria-label="Tutup">✕</button></div>
    <p class="pd-desc" id="pd-desc"></p>
    <div class="pd-act">
      <a class="btn btn-primary" id="pd-repo" target="_blank" rel="noopener">Buka di GitHub</a>
      <a class="btn" id="pd-demo" target="_blank" rel="noopener">Buka demo</a>
    </div>
    <div class="pd-body">
      <div class="pd-files" id="pd-files"></div>
      <div class="pd-view">
        <div class="pd-bar"><span id="pd-name"></span><button id="pd-copy">Salin</button></div>
        <pre id="pd-code" tabindex="0"></pre>
      </div>
    </div>`;
  document.body.appendChild(dlg);

  const el = id => document.getElementById(id);
  const cache = {};
  let current = 0, request = 0;

  async function get(url, type) {
    const key = type + url;
    if (key in cache) return cache[key];
    const res = await fetch(url);
    if (!res.ok) throw new Error(
      res.status === 404 ? "Repo atau file tidak ditemukan. Pastikan repo Public." :
      res.status === 403 || res.status === 429 ? "Batas akses GitHub tercapai. Coba lagi nanti." :
      "Gagal memuat (kode " + res.status + ").");
    return (cache[key] = await res[type]());
  }

  async function showFile(repo, path, button) {
    const id = ++request;
    [...el("pd-files").children].forEach(b => b.setAttribute("aria-current", b === button));
    el("pd-name").textContent = path;
    el("pd-code").textContent = "Memuat...";
    let text;
    try {
      const safe = path.split("/").map(encodeURIComponent).join("/");
      text = await get(`https://raw.githubusercontent.com/${repo}/HEAD/${safe}`, "text");
    } catch (e) { text = e.message; }
    if (id !== request) return;
    el("pd-code").textContent = text;
    el("pd-code").scrollTo(0, 0);
  }

  async function open(index) {
    current = index;
    const id = ++request;
    const info = CONFIG.projects[index];
    const { repo, demo } = LINKS[index] || {};
    el("pd-title").textContent = info.title;
    el("pd-desc").textContent = info.desc;
    el("pd-repo").hidden = !repo;
    el("pd-demo").hidden = !demo;
    el("pd-repo").style.display = repo ? "" : "none";
    el("pd-demo").style.display = demo ? "" : "none";
    if (repo) el("pd-repo").href = "https://github.com/" + repo;
    if (demo) el("pd-demo").href = demo;
    el("pd-files").replaceChildren();
    el("pd-name").textContent = "";
    el("pd-code").textContent = repo ? "Memuat daftar file..." : "Kode proyek ini belum tersedia.";
    if (!dlg.open) dlg.showModal();
    if (!repo) return;

    try {
      const data = await get(`https://api.github.com/repos/${repo}/git/trees/HEAD?recursive=1`, "json");
      if (id !== request) return;
      const files = data.tree
        .filter(f => f.type === "blob" && f.size < 300000 && !SKIP_DIR.test(f.path) && !SKIP_FILE.test(f.path))
        .map(f => f.path);
      if (!files.length) { el("pd-code").textContent = "Tidak ada file kode yang bisa ditampilkan."; return; }
      el("pd-files").replaceChildren(...files.map(path => {
        const b = document.createElement("button");
        b.textContent = path;
        b.addEventListener("click", () => showFile(repo, path, b));
        return b;
      }));
      const first = Math.max(0, files.findIndex(p => /(^|\/)(index\.(html|php)|README\.md)$/i.test(p)));
      showFile(repo, files[first], el("pd-files").children[first]);
    } catch (e) {
      if (id === request) el("pd-code").textContent = e.message;
    }
  }

  el("pd-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  el("pd-copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(el("pd-code").textContent);
      el("pd-copy").textContent = "Tersalin";
    } catch (e) { el("pd-copy").textContent = "Gagal menyalin"; }
    setTimeout(() => (el("pd-copy").textContent = "Salin"), 1500);
  });

  /* Klik slide tengah membuka detail; slide samping hanya bergeser */
  let wasCenter = null;
  const carousel = document.getElementById("carousel");
  carousel.addEventListener("click", e => {
    const slide = e.target.closest(".slide");
    wasCenter = slide && slide.dataset.pos === "center" ? slide : null;
  }, true);
  carousel.addEventListener("click", () => {
    if (wasCenter && !swiped) open([...carousel.querySelectorAll(".slide")].indexOf(wasCenter));
    wasCenter = null;
  });

  /* Tombol di bawah daftar teknologi */
  const btn = document.createElement("button");
  btn.className = "btn pd-open";
  btn.textContent = "Lihat detail & kode";
  btn.addEventListener("click", () => open(active));
  document.getElementById("s-tech").after(btn);
})();
