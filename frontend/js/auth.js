/* =====================================================================
   auth.js — client-side session handling using localStorage
   (runs in the user's own browser once this project is deployed;
   this is a plain static-file frontend, not a Claude.ai artifact)
   ===================================================================== */

const Auth = {
  setUser(user) {
    localStorage.setItem("egec_user", JSON.stringify(user));
  },
  getUser() {
    const raw = localStorage.getItem("egec_user");
    return raw ? JSON.parse(raw) : null;
  },
  setAdmin(admin) {
    localStorage.setItem("egec_admin", JSON.stringify(admin));
  },
  getAdmin() {
    const raw = localStorage.getItem("egec_admin");
    return raw ? JSON.parse(raw) : null;
  },
  logout() {
    localStorage.removeItem("egec_user");
    localStorage.removeItem("egec_admin");
    window.location.href = "login.html";
  },
  requireStudent() {
    const user = this.getUser();
    if (!user) {
      window.location.href = "login.html";
    }
    return user;
  },
  requireAdmin() {
    const admin = this.getAdmin();
    if (!admin) {
      window.location.href = "admin-login.html";
    }
    return admin;
  },
  initials(name) {
    if (!name) return "?";
    return name.split(" ").map(p => p[0]).join("").substring(0, 2).toUpperCase();
  }
};

/** Renders the shared navbar into #navbar-slot, highlighting the active page. */
function renderNavbar(active) {
  const slot = document.getElementById("navbar-slot");
  if (!slot) return;
  const user = Auth.getUser();

  const links = [
    { href: "dashboard.html", label: "Dashboard", key: "dashboard" },
    { href: "eligible-exams.html", label: "Eligible Exams", key: "eligible" },
    { href: "exam-details.html", label: "Exam Hub", key: "exams" },
    { href: "study-planner.html", label: "Study Planner", key: "planner" },
    { href: "progress-tracker.html", label: "Progress", key: "progress" },
    { href: "weak-analysis.html", label: "Weak Areas", key: "weak" },
    { href: "application-tracker.html", label: "Applications", key: "apps" },
    { href: "profile.html", label: "Profile", key: "profile" }
  ];

  slot.innerHTML = `
    <div class="navbar">
      <a href="dashboard.html" class="logo">
        <span class="seal">GC</span> Exam Companion
        <span class="badge badge-neutral" style="margin-left:4px;vertical-align:2px;">Demo Mode</span>
      </a>
      <nav>
        ${links.map(l => `<a href="${l.href}" class="${active === l.key ? 'active' : ''}">${l.label}</a>`).join("")}
        <button onclick="Auth.logout()">Logout</button>
      </nav>
      <div class="user-chip">
        <span class="avatar">${Auth.initials(user ? user.name : '')}</span>
        <span>${user ? user.name : 'Guest'}</span>
      </div>
    </div>
  `;
}

/** Renders the admin navbar. */
function renderAdminNavbar() {
  const slot = document.getElementById("navbar-slot");
  if (!slot) return;
  const admin = Auth.getAdmin();
  slot.innerHTML = `
    <div class="navbar">
      <a href="admin-dashboard.html" class="logo">
        <span class="seal">GC</span> Exam Companion — Admin
        <span class="badge badge-neutral" style="margin-left:4px;vertical-align:2px;">Demo Mode</span>
      </a>
      <nav>
        <a href="admin-dashboard.html" class="active">Admin Dashboard</a>
      </nav>
      <div class="user-chip">
        <span class="avatar">${Auth.initials(admin ? admin.username : 'A')}</span>
        <span>${admin ? admin.username : 'Admin'}</span>
        <button onclick="Auth.logout()" style="margin-left:6px;">Logout</button>
      </div>
    </div>
  `;
}

function showAlert(containerId, message, type = "error") {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `<div class="alert alert-${type === 'error' ? 'error' : 'success'}">${message}</div>`;
}

function clearAlert(containerId) {
  const el = document.getElementById(containerId);
  if (el) el.innerHTML = "";
}

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}
