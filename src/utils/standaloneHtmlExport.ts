import { LocalNote, SoftwareProject, TechnicalSkill } from '../types/dashboard';

function escapeForInlineScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function generateStandaloneVanillaHtml(payload: {
  projects: SoftwareProject[];
  skills: TechnicalSkill[];
  notes: LocalNote[];
}): string {
  const embeddedJson = escapeForInlineScript(payload);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DRACO10101 · Draco10101 Cyber Lab (Offline Dashboard)</title>
  <style>
    :root {
      --bg: #0b0f0d;
      --surface: #121815;
      --surface-2: #18201b;
      --border: #233029;
      --ink: #eef4f0;
      --muted: #9fb0a6;
      --accent: #059669;
      --accent-bright: #34d399;
      --danger: #f87171;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.5;
    }
    .layout {
      max-width: 1120px;
      margin: 0 auto;
      padding: 20px 16px 48px;
    }
    header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 20px;
    }
    h1 { font-size: 20px; margin: 0; letter-spacing: -0.01em; }
    .sub { font-size: 13px; color: var(--muted); margin: 2px 0 0; }
    .tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      padding: 4px;
      border-radius: 8px;
    }
    .tab-btn {
      border: 0;
      background: transparent;
      color: var(--muted);
      padding: 8px 14px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .tab-btn.active {
      background: var(--accent);
      color: #ffffff;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 18px;
      margin-bottom: 16px;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 12px;
    }
    label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: var(--muted);
      margin-bottom: 4px;
    }
    input, select, textarea {
      width: 100%;
      padding: 9px 11px;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 14px;
      font-family: inherit;
      background: var(--bg);
      color: var(--ink);
    }
    textarea { min-height: 90px; resize: vertical; }
    .mono { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 12px; }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .btn {
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--ink);
      padding: 8px 14px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-primary {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
    }
    .btn-danger {
      color: var(--danger);
      border-color: #4c1d1d;
    }
    .item {
      border-top: 1px solid var(--border);
      padding: 14px 0;
    }
    .item:first-child { border-top: 0; padding-top: 0; }
    .meta { font-size: 12px; color: var(--muted); }
    .hidden { display: none; }
    pre {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px;
      overflow-x: auto;
      white-space: pre-wrap;
      margin: 8px 0 0;
      color: #d1fae5;
    }
  </style>
</head>
<body>
  <div class="layout">
    <header>
      <div>
        <h1>DRACO10101 · Draco10101 Cyber Lab</h1>
        <p class="sub">Offline Vanilla JS Dashboard · Windows 8.1 & Termux Compatible · LocalStorage</p>
      </div>
      <div class="row">
        <div class="tabs" role="tablist">
          <button class="tab-btn active" data-tab="projects">Projects</button>
          <button class="tab-btn" data-tab="skills">Skills</button>
          <button class="tab-btn" data-tab="notes">Notes</button>
        </div>
        <button class="btn" id="exportJsonBtn" type="button">Backup .json</button>
      </div>
    </header>

    <section id="panel-projects"></section>
    <section id="panel-skills" class="hidden"></section>
    <section id="panel-notes" class="hidden"></section>
  </div>

  <script>
    (function () {
      var STORAGE_KEY = "draco10101_offline_dashboard_v1";
      var SEED = ${embeddedJson};
      var state;
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        state = raw ? JSON.parse(raw) : SEED;
      } catch (e) {
        state = SEED;
      }

      function save() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
      }

      function today() {
        return new Date().toISOString().slice(0, 10);
      }

      function esc(str) {
        return String(str || "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      var activeTab = "projects";
      document.querySelectorAll(".tab-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeTab = btn.getAttribute("data-tab");
          document.querySelectorAll(".tab-btn").forEach(function (b) {
            b.classList.toggle("active", b === btn);
          });
          ["projects", "skills", "notes"].forEach(function (id) {
            document.getElementById("panel-" + id).classList.toggle("hidden", id !== activeTab);
          });
        });
      });

      document.getElementById("exportJsonBtn").addEventListener("click", function () {
        var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "draco10101-offline-backup-" + today() + ".json";
        a.click();
        URL.revokeObjectURL(url);
      });

      function renderProjects() {
        var el = document.getElementById("panel-projects");
        var listHtml = state.projects.map(function (p) {
          return '<div class="item">' +
            '<div class="row">' +
              '<div>' +
                '<div class="meta">' + esc(p.status) + ' · ' + esc(p.platform) + ' · ' + esc(p.mode || "BUILDER") + ' · ' + esc(p.updatedAt) + '</div>' +
                '<strong>' + esc(p.name) + '</strong>' +
              '</div>' +
              '<button class="btn btn-danger" data-del-proj="' + esc(p.id) + '">Delete</button>' +
            '</div>' +
            '<p style="margin:6px 0;font-size:14px;">' + esc(p.summary) + '</p>' +
            '<div class="meta mono">Local: ' + esc(p.localPath) + ' | Backup: ' + esc(p.backupPath) + '</div>' +
            (p.documentation ? '<pre class="mono">' + esc(p.documentation) + '</pre>' : '') +
          '</div>';
        }).join("");

        el.innerHTML =
          '<div class="card">' +
            '<h2 style="margin:0 0 12px;font-size:16px;">Add Software Project</h2>' +
            '<form id="addProjForm">' +
              '<div class="grid-2">' +
                '<div><label>Project Name</label><input id="pName" required placeholder="e.g., Windows 8.1 Profile Script" /></div>' +
                '<div><label>Platform</label><select id="pPlat"><option>Windows 8.1 (Tecra A9)</option><option>Android / Termux (Mobicel P12)</option><option>Web / Cross-Platform</option></select></div>' +
                '<div><label>Local Path</label><input id="pPath" placeholder="C:\\\\DracoLab\\\\project" /></div>' +
                '<div><label>Backup Path</label><input id="pBackup" placeholder="D:\\\\DracoBackups\\\\project" /></div>' +
              '</div>' +
              '<div style="margin-top:10px;"><label>Summary</label><input id="pSummary" required placeholder="What it does and how it stays reversible" /></div>' +
              '<div style="margin-top:10px;"><label>Documentation</label><textarea id="pDocs" placeholder="Setup, commands, and rollback notes..."></textarea></div>' +
              '<div style="margin-top:12px;"><button class="btn btn-primary" type="submit">Save Project</button></div>' +
            '</form>' +
          '</div>' +
          '<div class="card">' + (listHtml || '<p class="meta">No projects saved yet.</p>') + '</div>';

        document.getElementById("addProjForm").addEventListener("submit", function (e) {
          e.preventDefault();
          state.projects.unshift({
            id: "prj-" + Date.now(),
            name: document.getElementById("pName").value.trim(),
            status: "Active",
            platform: document.getElementById("pPlat").value,
            mode: "BUILDER",
            localPath: document.getElementById("pPath").value.trim() || "Local folder",
            backupPath: document.getElementById("pBackup").value.trim() || "Local backup",
            summary: document.getElementById("pSummary").value.trim(),
            documentation: document.getElementById("pDocs").value.trim(),
            updatedAt: today()
          });
          save();
          renderProjects();
        });

        el.querySelectorAll("[data-del-proj]").forEach(function (b) {
          b.addEventListener("click", function () {
            var id = b.getAttribute("data-del-proj");
            state.projects = state.projects.filter(function (p) { return p.id !== id; });
            save();
            renderProjects();
          });
        });
      }

      function renderSkills() {
        var el = document.getElementById("panel-skills");
        var listHtml = state.skills.map(function (s) {
          return '<div class="item">' +
            '<div class="row">' +
              '<div>' +
                '<div class="meta">' + esc(s.category) + ' · ' + esc(s.stage) + ' · Practiced ' + esc(s.lastPracticed) + '</div>' +
                '<strong>' + esc(s.name) + '</strong>' +
              '</div>' +
              '<button class="btn btn-danger" data-del-skill="' + esc(s.id) + '">Delete</button>' +
            '</div>' +
            '<p style="margin:6px 0 0;font-size:14px;">' + esc(s.notes) + '</p>' +
          '</div>';
        }).join("");

        el.innerHTML =
          '<div class="card">' +
            '<h2 style="margin:0 0 12px;font-size:16px;">Track Technical Skill</h2>' +
            '<form id="addSkillForm">' +
              '<div class="grid-2">' +
                '<div><label>Skill Name</label><input id="sName" required placeholder="e.g., PowerShell Service Triage" /></div>' +
                '<div><label>Category</label><select id="sCat"><option>Windows & Hardware</option><option>Termux & Android</option><option>Networking</option><option>Web & Automation</option></select></div>' +
                '<div><label>Stage</label><select id="sStage"><option>Learning</option><option>Practicing</option><option>Dependable</option></select></div>' +
                '<div><label>Notes</label><input id="sNotes" placeholder="Practical evidence or commands practiced" /></div>' +
              '</div>' +
              '<div style="margin-top:12px;"><button class="btn btn-primary" type="submit">Add Skill</button></div>' +
            '</form>' +
          '</div>' +
          '<div class="card">' + (listHtml || '<p class="meta">No skills tracked yet.</p>') + '</div>';

        document.getElementById("addSkillForm").addEventListener("submit", function (e) {
          e.preventDefault();
          state.skills.unshift({
            id: "skl-" + Date.now(),
            name: document.getElementById("sName").value.trim(),
            category: document.getElementById("sCat").value,
            stage: document.getElementById("sStage").value,
            lastPracticed: today(),
            notes: document.getElementById("sNotes").value.trim()
          });
          save();
          renderSkills();
        });

        el.querySelectorAll("[data-del-skill]").forEach(function (b) {
          b.addEventListener("click", function () {
            var id = b.getAttribute("data-del-skill");
            state.skills = state.skills.filter(function (s) { return s.id !== id; });
            save();
            renderSkills();
          });
        });
      }

      function renderNotes() {
        var el = document.getElementById("panel-notes");
        var listHtml = state.notes.map(function (n) {
          return '<div class="item">' +
            '<div class="row">' +
              '<div>' +
                '<div class="meta">' + esc(n.topic) + ' · ' + esc(n.mode || "ADMIN") + ' · ' + esc(n.updatedAt) + '</div>' +
                '<strong>' + esc(n.title) + '</strong>' +
              '</div>' +
              '<button class="btn btn-danger" data-del-note="' + esc(n.id) + '">Delete</button>' +
            '</div>' +
            '<pre>' + esc(n.body) + '</pre>' +
          '</div>';
        }).join("");

        el.innerHTML =
          '<div class="card">' +
            '<h2 style="margin:0 0 12px;font-size:16px;">New Local Note</h2>' +
            '<form id="addNoteForm">' +
              '<div class="grid-2">' +
                '<div><label>Title</label><input id="nTitle" required placeholder="e.g., Shizuku rish verification" /></div>' +
                '<div><label>Topic</label><select id="nTopic"><option>Project Note</option><option>Termux & Shizuku</option><option>PowerShell & PC</option><option>Operations</option></select></div>' +
              '</div>' +
              '<div style="margin-top:10px;"><label>Content</label><textarea id="nBody" required placeholder="Write note..."></textarea></div>' +
              '<div style="margin-top:12px;"><button class="btn btn-primary" type="submit">Save Note</button></div>' +
            '</form>' +
          '</div>' +
          '<div class="card">' + (listHtml || '<p class="meta">No notes saved yet.</p>') + '</div>';

        document.getElementById("addNoteForm").addEventListener("submit", function (e) {
          e.preventDefault();
          state.notes.unshift({
            id: "note-" + Date.now(),
            title: document.getElementById("nTitle").value.trim(),
            topic: document.getElementById("nTopic").value,
            mode: "ADMIN",
            body: document.getElementById("nBody").value,
            pinned: false,
            updatedAt: today()
          });
          save();
          renderNotes();
        });

        el.querySelectorAll("[data-del-note]").forEach(function (b) {
          b.addEventListener("click", function () {
            var id = b.getAttribute("data-del-note");
            state.notes = state.notes.filter(function (n) { return n.id !== id; });
            save();
            renderNotes();
          });
        });
      }

      renderProjects();
      renderSkills();
      renderNotes();
    })();
  </script>
</body>
</html>`;
}
