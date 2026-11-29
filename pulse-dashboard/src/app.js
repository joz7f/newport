const iconPaths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
  tasks: '<rect x="5" y="5" width="15" height="16" rx="2"/><path d="m3 17-1-11a2 2 0 0 1 2-2h11M9 12l2 2 5-5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  chart: '<path d="M3 3v18h18M7 14h4v5H7zM14 9h4v10h-4zM7 9h4v3H7zM14 4h4v3h-4z"/>',
  settings: '<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.8-.6-.2.1a8 8 0 0 1-1.3.8l-.2.1-.3 1.9h-3l-.3-1.9-.2-.1a8 8 0 0 1-1.3-.8l-.2-.1-1.8.6-1.5-2.6 1.4-1.1.1-.1a8 8 0 0 1 0-1.6l-.1-.1-1.4-1.1 1.5-2.6 1.8.6.2-.1a8 8 0 0 1 1.3-.8l.2-.1.3-1.9h3l.3 1.9.2.1a8 8 0 0 1 1.3.8l.2.1 1.8-.6 1.5 2.6-1.4 1.1-.1.1a8 8 0 0 1 0 1.6Z" transform="translate(-1 -2)"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 4a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4M19 3l1-1M5 3 4 2M12 2V1"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
  'arrow-down-right': '<path d="M7 7 17 17M7 17h10V7"/>',
  'arrow-up': '<path d="M12 19V5M5 12l7-7 7 7"/>',
  browser: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/>',
  pie: '<path d="M12 3v9h9A9 9 0 1 1 12 3Zm3-1.5V9h7.5A9 9 0 0 0 15 1.5Z"/>',
  bulb: '<path d="M9 18h6M10 22h4M8.2 14.5A7 7 0 1 1 15.8 14.5c-.8.7-1.3 1.6-1.5 2.5h-4.6c-.2-.9-.7-1.8-1.5-2.5Z"/>',
  stopwatch: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6M12 2v3M18 6l1.5-1.5"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8 13l2.5 2.5L16 10"/>',
  search: '<circle cx="10.8" cy="10.8" r="7.2"/><path d="m16 16 5 5"/>',
  hierarchy: '<rect x="9" y="3" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 9v3M5 16v-2h14v2"/>',
  loader: '<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"/>',
  'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m8 12 2.5 2.5L16 9"/>',
  hourglass: '<path d="M5 3h14M5 21h14M7 3v4a5 5 0 0 0 2 4l3 1 3-1a5 5 0 0 0 2-4V3M7 21v-4a5 5 0 0 1 2-4l3-1 3 1a5 5 0 0 1 2 4v4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12 21 3"/>',
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.target}</svg>`;
}

document.querySelectorAll("[data-icon]").forEach((node) => {
  node.innerHTML = icon(node.dataset.icon);
});

const navItems = [...document.querySelectorAll(".nav-item")];
const overviewPage = document.getElementById("overview-page");
const projectsPage = document.getElementById("projects-page");
const pages = Object.fromEntries(["overview", "projects", "tasks", "departments", "workforce", "reports"].map((name) => [name, document.getElementById(`${name}-page`)]));
const toast = document.getElementById("toast");
const popover = document.getElementById("popover");
let toastTimer;
let activeRole = "Owner";
const overviewPeriod = document.getElementById("overview-period");
if (overviewPeriod) overviewPeriod.textContent = new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric" }).format(new Date());

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2500);
}

navItems.forEach((button) => button.addEventListener("click", () => {
  const page = button.dataset.page;
  navItems.forEach((item) => item.classList.toggle("active", item === button));
  if (pages[page]) {
    Object.entries(pages).forEach(([key, node]) => { node.hidden = key !== page; });
    const titles = { overview: "Organization Overview", projects: "Projects", tasks: "My Workspace — Tasks", departments: "Departments", workforce: "Workforce", reports: "Reports" };
    document.title = `Pulse — ${titles[page] || page}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    showToast(`${button.querySelector(".nav-label").textContent} view is coming soon`);
    navItems.forEach((item) => item.classList.toggle("active", item.dataset.page === (overviewPage.hidden ? "projects" : "overview")));
  }
}));

document.querySelectorAll("[data-open-page]").forEach((button) => button.addEventListener("click", () => {
  const nav = navItems.find((item) => item.dataset.page === button.dataset.openPage);
  if (nav) nav.click();
}));
document.querySelectorAll('[role="link"][data-open-page]').forEach((card) => card.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); navItems.find((item) => item.dataset.page === card.dataset.openPage)?.click(); }
}));

function openPopover(title, body) {
  popover.innerHTML = `<button class="popover-close" aria-label="Close">×</button><h3>${title}</h3><p>${body}</p>`;
  popover.hidden = false;
  popover.querySelector(".popover-close").addEventListener("click", () => { popover.hidden = true; });
}

document.getElementById("chat-button").addEventListener("click", () => openPopover("Team chat", "3 unread team messages · Your workspace conversations are ready here."));
document.getElementById("notification-button").addEventListener("click", () => {
  openPopover("Notifications", "4 unread updates · CRM Platform is at risk, and Mobile Application has overdue tasks.");
  const markRead = document.createElement("button"); markRead.className = "text-button"; markRead.textContent = "Mark all as read"; popover.append(markRead);
  markRead.addEventListener("click", () => { document.querySelector("#notification-button .count-badge").remove(); document.getElementById("notification-button").setAttribute("aria-label", "Notifications"); popover.hidden = true; showToast("Notifications marked as read"); });
});
const roleAccess = { Owner: ["overview", "projects", "tasks", "departments", "workforce", "reports"], "Project Manager": ["overview", "projects", "tasks", "reports"], "Team Lead": ["overview", "tasks", "departments", "workforce", "reports"], "Team Member": ["tasks"] };
document.getElementById("profile-button").addEventListener("click", () => {
  popover.innerHTML = `<button class="popover-close" aria-label="Close">×</button><h3>Workspace & account</h3><label class="role-select-label">Workspace<select id="workspace-preview"><option>Pulse Studio</option><option>Northstar Labs</option></select></label><label class="role-select-label">View as<select id="role-preview"><option>Owner</option><option>Project Manager</option><option>Team Lead</option><option>Team Member</option></select></label>`;
  popover.hidden = false;
  document.getElementById("profile-button").setAttribute("aria-expanded", "true");
  popover.querySelector(".popover-close").addEventListener("click", () => { popover.hidden = true; document.getElementById("profile-button").setAttribute("aria-expanded", "false"); });
  const roleSelect = popover.querySelector("#role-preview");
  roleSelect.value = activeRole;
  roleSelect.addEventListener("change", () => {
    const role = roleSelect.value;
    activeRole = role;
    navItems.forEach((item) => { item.hidden = !roleAccess[role].includes(item.dataset.page); });
    const current = navItems.find((item) => item.classList.contains("active"));
    if (!current || !roleAccess[role].includes(current.dataset.page)) navItems.find((item) => item.dataset.page === (role === "Team Member" ? "tasks" : "overview")).click();
    showToast(`Previewing ${role} workspace`);
  });
});
document.getElementById("view-milestones").addEventListener("click", () => showToast("Showing the next three milestones"));
document.querySelector(".settings-button").addEventListener("click", () => showToast("Settings are coming soon"));

const projectRows = document.getElementById("project-rows");
const searchInput = document.getElementById("project-search");
const departmentFilter = document.getElementById("department-filter");
const statusFilter = document.getElementById("status-filter");
let healthFilter = "all";
let mineOnly = false;
function filterProjects() {
  const query = searchInput.value.trim().toLowerCase();
  const department = departmentFilter.value;
  const status = statusFilter.value;
  let visible = 0;
  [...projectRows.rows].forEach((row) => {
    const matchesQuery = row.textContent.toLowerCase().includes(query);
    const matchesDepartment = department === "all" || row.dataset.department === department;
    const matchesStatus = status === "all" || row.dataset.status === status;
    const matchesHealth = healthFilter === "all" || (healthFilter === "attention" ? ["risk", "delayed"].includes(row.dataset.health) : row.dataset.health === healthFilter);
    const matchesMine = !mineOnly || row.cells[2].textContent.toLowerCase().includes("rahul");
    row.hidden = !(matchesQuery && matchesDepartment && matchesStatus && matchesHealth && matchesMine);
    if (!row.hidden) visible += 1;
  });
  document.getElementById("empty-state").hidden = visible > 0;
  const count = document.getElementById("project-result-count");
  if (count) count.textContent = `Showing ${visible} of ${projectRows.rows.length} project examples`;
  if (typeof renderProjectViews === "function") renderProjectViews();
}
searchInput.addEventListener("input", filterProjects);
departmentFilter.addEventListener("change", filterProjects);
statusFilter.addEventListener("change", () => { healthFilter = "all"; document.querySelectorAll(".health-filter").forEach((item) => { item.classList.remove("selected"); item.setAttribute("aria-pressed", "false"); }); filterProjects(); });

const projectDepartmentOptions = ["Design", "Development", "Marketing", "Sales"];
const projectDepartmentSelect = document.querySelector('#project-form select[name="department"]');
projectDepartmentSelect.replaceChildren(...projectDepartmentOptions.map((department) => new Option(department, department)));
projectRows.querySelectorAll("tr").forEach((row) => {
  const projectName = row.cells[0].querySelector("b").textContent;
  if (projectName === "CRM Platform" || projectName === "Mobile Application") {
    row.dataset.department = "Development";
    row.cells[1].textContent = "Development";
  }
});

const projectContext = {
  "Website Redesign": { expected: "Expected 72% · 6 pp ahead", overdue: "0 overdue tasks · Review next milestone", deadlineDate: "Nov 30", updated: "Nov 16" },
  "CRM Platform": { expected: "Expected 55% · 10 pp behind", overdue: "4 overdue tasks · Review sprint scope", deadlineDate: "Dec 15", updated: "Nov 15" },
  "Mobile Application": { expected: "Expected 50% · 18 pp behind", overdue: "8 overdue tasks · Replan milestone", deadlineDate: "Dec 10", updated: "Nov 16" },
  "Marketing Automation": { expected: "Expected 100% · On plan", overdue: "0 overdue tasks · Archived", deadlineDate: "Nov 05", updated: "Nov 06" },
};
const projectHeaders = projectRows.closest("table").tHead.rows[0].cells;
["Project Owner", "Actual / expected", "Health / next step", "Deadline / updated"].forEach((label, index) => { projectHeaders[index + 2].textContent = label; });
[...projectRows.rows].forEach((row) => {
  ["Project Owner", "Actual / expected", "Health / next step", "Deadline / updated"].forEach((label, index) => { row.cells[index + 2].dataset.label = label; });
  const name = row.cells[0].querySelector("b").textContent;
  const context = projectContext[name];
  if (!context) return;
  const addDetail = (cell, content) => { const node = document.createElement("small"); node.className = "table-subtext"; node.textContent = content; cell.append(node); };
  const progressText = row.cells[3].querySelector(".progress-value");
  const actual = Number.parseInt(progressText.textContent, 10);
  addDetail(row.cells[3], context.expected); addDetail(row.cells[4], context.overdue);
  const deadlineDate = new Date(`${context.deadlineDate}, ${new Date().getFullYear()} 23:59:59`);
  const daysRemaining = Math.ceil((deadlineDate - new Date()) / 86400000);
  const deadlineCopy = daysRemaining < 0 ? `Delivered · Updated ${context.updated}` : `${daysRemaining} days left · Updated ${context.updated}`;
  addDetail(row.cells[5], deadlineCopy);
  const deadlineNode = row.cells[5].querySelector(".deadline");
  deadlineNode.title = `${context.deadlineDate}, ${new Date().getFullYear()}`;
  const calendarIcon = deadlineNode.querySelector("svg"); const relativeLabel = document.createElement("span");
  relativeLabel.textContent = daysRemaining < 0 ? actual === 100 ? "Delivered" : `${Math.abs(daysRemaining)} days overdue` : daysRemaining === 0 ? "Due today" : daysRemaining === 1 ? "Tomorrow" : `In ${daysRemaining} days`;
  deadlineNode.replaceChildren(calendarIcon, relativeLabel);
  row.cells[5].querySelector(".table-subtext").textContent = `Due ${context.deadlineDate}, ${new Date().getFullYear()} · Updated ${context.updated}`;
  const expected = Number.parseInt(context.expected.match(/Expected (\d+)/)?.[1] || actual, 10);
  const overdueCount = Number.parseInt(context.overdue.match(/(\d+)/)?.[1] || "0", 10);
  const completed = row.dataset.status === "Completed";
  const deadlineMissed = daysRemaining < 0 && actual < 100;
  row.dataset.health = completed || (actual >= expected && overdueCount === 0) ? "healthy" : (expected - actual > 15 || overdueCount > 5 || deadlineMissed) ? "delayed" : "risk";
  if (!completed) {
    row.dataset.status = row.dataset.health === "healthy" ? "On track" : row.dataset.health === "delayed" ? "Delayed" : "At risk";
    const chip = row.cells[4].querySelector(".status-chip");
    chip.className = `status-chip ${row.dataset.health === "healthy" ? "status-green" : row.dataset.health === "delayed" ? "status-delayed" : "status-orange"}`;
    chip.lastChild.textContent = row.dataset.status;
  }
  const statusIcon = row.cells[4].querySelector(".status-chip i"); statusIcon.textContent = row.dataset.health === "healthy" ? "✓" : row.dataset.health === "risk" ? "!" : "×"; statusIcon.setAttribute("aria-hidden", "true");
});
const drawer = document.getElementById("project-drawer");
function openProjectDrawer(row) {
  const name = row.cells[0].querySelector("b").textContent;
  const context = projectContext[name] || { expected: "Baseline not set", overdue: "No risk data yet" };
  const owner = row.cells[2].textContent.trim();
  const progress = row.cells[3].querySelector(".progress-value")?.textContent || "0%";
  document.getElementById("project-drawer-title").textContent = name;
  const content = document.getElementById("project-drawer-content"); content.replaceChildren();
  const details = [
    ["Health", row.dataset.status], ["Owner", owner], ["Actual progress", progress], ["Schedule baseline", context.expected], ["Task risk", context.overdue],
  ];
  details.forEach(([label, value]) => { const item = document.createElement("p"); const key = document.createElement("b"); key.textContent = `${label}: `; item.append(key, document.createTextNode(value)); content.append(item); });
  const timeline = document.createElement("div"); timeline.className = "drawer-timeline"; timeline.innerHTML = `<b>Timeline & risks</b><p>Current schedule variance and overdue tasks determine project health.</p><p>${context.overdue}</p><b>Next action</b><p>${context.overdue.split("·").at(-1).trim()}</p>`; content.append(timeline);
  drawer.showModal();
}
document.querySelectorAll("[data-close-drawer]").forEach((button) => button.addEventListener("click", () => drawer.close()));
[...projectRows.rows].forEach((row) => {
  row.tabIndex = 0; row.setAttribute("aria-label", `Open ${row.cells[0].querySelector("b").textContent} details`);
  const symbol = row.cells[0].querySelector(".project-symbol"); symbol.classList.add("project-initial"); symbol.textContent = row.cells[0].querySelector("b").textContent.trim().charAt(0);
  const select = document.createElement("input"); select.type = "checkbox"; select.className = "project-select-checkbox"; select.setAttribute("aria-label", `Select ${row.cells[0].querySelector("b").textContent}`); select.addEventListener("change", updateBulkActions); row.cells[0].prepend(select);
  const menu = document.createElement("details"); menu.className = "row-menu"; menu.innerHTML = `<summary aria-label="Project actions">⋯</summary><button type="button" data-menu-open>Open details</button><button type="button" data-menu-copy>Copy project name</button>`;
  menu.querySelector("[data-menu-open]").addEventListener("click", () => openProjectDrawer(row));
  menu.querySelector("[data-menu-copy]").addEventListener("click", async () => { await navigator.clipboard?.writeText(row.cells[0].querySelector("b").textContent); showToast("Project name copied"); menu.open = false; });
  row.cells[5].append(menu);
  row.addEventListener("click", (event) => { if (!event.target.closest("button,input,select,details,a")) openProjectDrawer(row); });
  row.addEventListener("keydown", (event) => { if ((event.key === "Enter" || event.key === " ") && !event.target.closest("button,input,select,details,a")) { event.preventDefault(); openProjectDrawer(row); } });
});
document.querySelectorAll(".project-table thead th").forEach((header, index) => {
  const label = header.textContent; const sort = document.createElement("button"); sort.type = "button"; sort.className = "sort-trigger"; sort.textContent = label; sort.setAttribute("aria-label", `Sort projects by ${label}`); header.replaceChildren(sort);
  sort.addEventListener("click", () => {
    const rows = [...projectRows.rows]; const ascending = sort.dataset.direction !== "asc"; sort.dataset.direction = ascending ? "asc" : "desc";
    rows.sort((a, b) => {
      let left = a.cells[index].textContent.trim().toLowerCase(); let right = b.cells[index].textContent.trim().toLowerCase();
      if (index === 3) { left = Number.parseInt(a.cells[index].querySelector(".progress-value")?.textContent || "0", 10); right = Number.parseInt(b.cells[index].querySelector(".progress-value")?.textContent || "0", 10); }
      return (left > right ? 1 : left < right ? -1 : 0) * (ascending ? 1 : -1);
    }); rows.forEach((row) => projectRows.append(row));
  });
});
function updateBulkActions() {
  const selected = [...document.querySelectorAll(".project-select-checkbox:checked")];
  document.getElementById("bulk-actions").hidden = selected.length === 0;
  document.getElementById("selected-project-count").textContent = `${selected.length} selected`;
}
document.getElementById("select-all-projects").addEventListener("change", (event) => {
  [...projectRows.rows].filter((row) => !row.hidden).forEach((row) => { row.querySelector(".project-select-checkbox").checked = event.target.checked; }); updateBulkActions();
});
document.getElementById("bulk-clear").addEventListener("click", () => { document.querySelectorAll(".project-select-checkbox").forEach((input) => { input.checked = false; }); updateBulkActions(); });
document.getElementById("bulk-export").addEventListener("click", () => { const names = [...document.querySelectorAll(".project-select-checkbox:checked")].map((input) => input.closest("tr").cells[0].querySelector("b").textContent); showToast(`Prepared ${names.length} selected projects`); });
document.querySelectorAll("[data-project-health]").forEach((button) => button.addEventListener("click", () => {
  mineOnly = false; statusFilter.value = "all"; healthFilter = button.dataset.projectHealth;
  document.querySelectorAll("[data-project-health]").forEach((item) => item.classList.toggle("active", item === button)); filterProjects();
}));
document.querySelector("[data-attention-view]").addEventListener("click", () => {
  mineOnly = false; statusFilter.value = "all"; healthFilter = "attention";
  document.querySelectorAll("[data-project-health]").forEach((item) => item.classList.toggle("active", item.dataset.projectHealth === "all"));
  filterProjects();
});
document.getElementById("saved-project-view").addEventListener("change", (event) => {
  mineOnly = event.target.value === "mine"; healthFilter = event.target.value === "attention" ? "attention" : "all"; statusFilter.value = "all";
  document.querySelectorAll("[data-project-health]").forEach((item) => item.classList.toggle("active", item.dataset.projectHealth === healthFilter)); filterProjects();
});
document.querySelectorAll("[data-project-view]").forEach((button) => button.addEventListener("click", () => {
  const view = button.dataset.projectView; document.querySelectorAll("[data-project-view]").forEach((item) => item.classList.toggle("active", item === button));
  document.querySelector(".project-table").hidden = view !== "list";
  document.getElementById("project-board").hidden = view !== "board";
  document.getElementById("project-timeline").hidden = view !== "timeline";
  renderProjectViews();
}));
function renderProjectViews() {
  const board = document.getElementById("project-board"); const timeline = document.getElementById("project-timeline");
  board.replaceChildren(); timeline.replaceChildren();
  ["Needs baseline", "On track", "At risk", "Delayed", "Completed"].forEach((status) => {
    const matchingRows = [...projectRows.rows].filter((row) => row.dataset.status === status && !row.hidden);
    if (!matchingRows.length) return;
    const column = document.createElement("section"); column.className = "project-board-column";
    const heading = document.createElement("h3"); heading.textContent = status; column.append(heading);
    matchingRows.forEach((row) => {
      const name = row.cells[0].querySelector("b").textContent.trim();
      const progress = row.cells[3].querySelector(".progress-value")?.textContent.trim() || "0%";
      const card = document.createElement("button"); card.type = "button"; card.className = "board-project";
      card.setAttribute("aria-label", `${name}, ${progress} complete, ${status}`);
      const top = document.createElement("span"); top.className = "board-project-top";
      const title = document.createElement("b"); title.textContent = name;
      const badge = row.cells[4].querySelector(".status-chip").cloneNode(true);
      badge.classList.add("board-project-status"); top.append(title, badge);
      const track = document.createElement("span"); track.className = "board-project-track";
      const fill = document.createElement("i"); fill.style.setProperty("--progress", progress); track.append(fill);
      const meta = document.createElement("small"); meta.textContent = `${progress} complete · ${row.cells[1].textContent.trim()}`;
      card.append(top, track, meta); card.addEventListener("click", () => openProjectDrawer(row)); column.append(card);
    });
    board.append(column);
  });
  if (!board.children.length) { const empty = document.createElement("p"); empty.className = "empty-state board-empty-state"; empty.textContent = "No projects match these filters."; board.append(empty); }
  [...projectRows.rows].filter((row) => !row.hidden).sort((a, b) => a.cells[5].textContent.localeCompare(b.cells[5].textContent)).forEach((row) => { const item = document.createElement("button"); item.className = "timeline-project"; item.textContent = `${row.cells[5].querySelector(".deadline").textContent} · ${row.cells[0].querySelector("b").textContent} · ${row.dataset.status}`; item.addEventListener("click", () => openProjectDrawer(row)); timeline.append(item); });
}
document.querySelectorAll(".health-legend span").forEach((legend) => {
  const button = document.createElement("button"); button.type = "button"; button.className = "health-filter"; button.innerHTML = legend.innerHTML;
  const label = legend.textContent.toLowerCase(); button.dataset.health = label.includes("healthy") ? "healthy" : label.includes("at risk") ? "risk" : "delayed";
  button.setAttribute("aria-pressed", "false");
  legend.replaceWith(button);
  button.addEventListener("click", () => {
    healthFilter = healthFilter === button.dataset.health ? "all" : button.dataset.health;
    document.querySelectorAll(".health-filter").forEach((item) => { const selected = item.dataset.health === healthFilter; item.classList.toggle("selected", selected); item.setAttribute("aria-pressed", String(selected)); });
    statusFilter.value = healthFilter === "healthy" ? "all" : healthFilter === "risk" ? "At risk" : healthFilter === "delayed" ? "Delayed" : "all";
    filterProjects();
  });
});

const taskFilter = document.getElementById("task-filter");
const taskStatusClasses = { "Up next": "status-green", "In progress": "status-blue", Blocked: "status-orange", Overdue: "status-orange", Complete: "status-pale" };
function setTaskStatus(row, status) {
  const chip = row.querySelector(".status-chip");
  chip.className = `status-chip ${taskStatusClasses[status] || "status-green"}`;
  chip.lastChild.textContent = status;
  row.classList.toggle("task-done", status === "Complete");
}
if (taskFilter) {
  let taskRows = [...document.querySelectorAll(".task-row")];
  taskRows.forEach((row, index) => {
    row.dataset.dueGroup = row.classList.contains("overdue-task") ? "overdue" : index === 0 ? "today" : "upcoming";
    const due = row.querySelector(".task-due");
    const priority = document.createElement("span"); priority.className = "task-priority"; priority.textContent = index === 1 ? "High" : index === 0 ? "Medium" : "Low"; due.after(priority);
    const assignee = document.createElement("small"); assignee.className = "task-assignee"; assignee.textContent = ["Rahul", "Arjun Mehta", "Priya Shah", "Ananya Rao"][index]; row.dataset.assignee = assignee.textContent; priority.after(assignee);
    const currentStatus = row.querySelector(".status-chip").textContent.trim();
    const action = document.createElement("select"); action.className = "task-state"; action.setAttribute("aria-label", "Update task status");
    [currentStatus, ...["Up next", "In progress", "Blocked", "Overdue", "Complete"].filter((status) => status !== currentStatus)].forEach((status) => action.add(new Option(status, status)));
    action.value = currentStatus; row.append(action); setTaskStatus(row, currentStatus);
    action.addEventListener("change", () => { setTaskStatus(row, action.value); showToast(`Task updated: ${action.value}`); renderTaskBoard(); });
  });
  window.applyTaskFilter = (employee = null) => {
    taskRows.forEach((row) => {
      const matchesAssignee = employee ? row.dataset.assignee === employee : taskFilter.value !== "my" || row.dataset.assignee === "Rahul";
      const matchesDue = !["overdue", "today", "upcoming"].includes(taskFilter.value) || row.dataset.dueGroup === taskFilter.value;
      row.hidden = !matchesAssignee || !matchesDue;
    });
    const empty = document.getElementById("task-empty"); if (empty) empty.hidden = taskRows.some((row) => !row.hidden);
    renderTaskBoard();
  };
  window.addTaskToList = ({ name, project, due, priority: taskPriority, assignee }) => {
    const row = document.createElement("div"); row.className = "task-row";
    row.innerHTML = `<button class="task-check" aria-label="Mark task complete"></button><span><b></b><small></small></span><time class="task-due"></time><span class="task-priority"></span><small class="task-assignee"></small><span class="status-chip status-green"><i aria-hidden="true">✓</i>Up next</span><select class="task-state" aria-label="Update task status"><option>Up next</option><option>In progress</option><option>Blocked</option><option>Complete</option></select>`;
    row.querySelector("span:nth-child(2) b").textContent = name; row.querySelector("span:nth-child(2) small").textContent = project;
    const dueDate = new Date(`${due}T00:00:00`); const today = new Date(); today.setHours(0, 0, 0, 0); const diff = Math.round((dueDate - today) / 86400000);
    row.dataset.dueGroup = diff < 0 ? "overdue" : diff === 0 ? "today" : "upcoming"; row.dataset.assignee = assignee; row.dataset.dueDate = due;
    if (diff < 0) row.classList.add("overdue-task");
    row.querySelector(".task-due").textContent = diff < 0 ? `${Math.abs(diff)} days overdue` : diff === 0 ? "Due today" : diff === 1 ? "Tomorrow" : `In ${diff} days`;
    row.querySelector(".task-priority").textContent = taskPriority; row.querySelector(".task-assignee").textContent = assignee;
    row.querySelector(".task-check").addEventListener("click", (event) => { row.classList.toggle("task-done"); event.currentTarget.setAttribute("aria-pressed", String(row.classList.contains("task-done"))); });
    row.querySelector(".task-state").addEventListener("change", (event) => { setTaskStatus(row, event.target.value); renderTaskBoard(); });
    document.getElementById("task-list").append(row); taskRows.push(row); taskFilter.value = "all"; window.applyTaskFilter();
  };
  taskFilter.addEventListener("change", () => window.applyTaskFilter()); window.applyTaskFilter();
}
function renderTaskBoard() {
  const board = document.getElementById("task-board"); if (!board) return;
  board.replaceChildren();
  ["Up next", "In progress", "Blocked", "Complete", "Overdue"].forEach((status) => {
    const column = document.createElement("section"); column.className = "task-board-column";
    const heading = document.createElement("h3"); heading.textContent = status; column.append(heading);
    const matchingRows = [...document.querySelectorAll(".task-row")].filter((row) => {
      const currentStatus = row.querySelector(".status-chip").textContent.trim();
      return !row.hidden && (currentStatus === status || (status === "Overdue" && currentStatus !== "Complete" && row.dataset.dueGroup === "overdue"));
    });
    matchingRows.forEach((row) => {
      const card = document.createElement("article"); card.className = "task-board-card"; card.innerHTML = `<b></b><small></small><span></span><button type="button">Mark complete</button>`;
      card.querySelector("b").textContent = row.querySelector("span:nth-child(2) b").textContent; card.querySelector("small").textContent = row.querySelector("span:nth-child(2) small").textContent; card.querySelector("span").textContent = `${row.querySelector(".task-priority")?.textContent || "Medium"} priority · ${row.dataset.assignee || "Rahul"}`;
      const action = card.querySelector("button");
      if (row.querySelector(".status-chip").textContent.trim() === "Complete") { action.textContent = "Completed"; action.disabled = true; card.classList.add("is-complete"); }
      else action.addEventListener("click", () => { const state = row.querySelector(".task-state"); if (state) { state.value = "Complete"; state.dispatchEvent(new Event("change", { bubbles: true })); } row.querySelector(".task-check")?.click(); });
      column.append(card);
    });
    if (!matchingRows.length) { const empty = document.createElement("p"); empty.className = "task-board-empty"; empty.textContent = "No tasks"; column.append(empty); }
    board.append(column);
  });
}
document.querySelectorAll("[data-task-view]").forEach((button) => button.addEventListener("click", () => {
  const boardView = button.dataset.taskView === "board"; document.querySelectorAll("[data-task-view]").forEach((item) => item.classList.toggle("active", item === button));
  document.getElementById("task-list").hidden = boardView; document.getElementById("task-board").hidden = !boardView; renderTaskBoard();
}));
document.querySelectorAll("[data-view-employee]").forEach((button) => button.addEventListener("click", () => {
  taskFilter.value = "all";
  window.applyTaskFilter?.(button.dataset.viewEmployee);
}));

const departmentCards = [...document.querySelectorAll(".department-detail")];
const departmentMetrics = { Marketing: { score: 92, capacity: 76, people: 12 }, Sales: { score: 88, capacity: 81, people: 12 }, Development: { score: 80, capacity: 94, people: 18 }, Design: { score: 75, capacity: 92, people: 8 } };
function sortDepartmentCards(by = "productivity") {
  departmentCards.sort((a, b) => departmentMetrics[b.dataset.team][by === "headcount" ? "people" : by === "capacity" ? "capacity" : "score"] - departmentMetrics[a.dataset.team][by === "headcount" ? "people" : by === "capacity" ? "capacity" : "score"]).forEach((card) => card.parentElement.append(card));
}
document.getElementById("department-sort")?.addEventListener("change", (event) => sortDepartmentCards(event.target.value));
document.getElementById("department-compare-toggle")?.addEventListener("click", (event) => {
  const comparison = document.getElementById("department-comparison"); comparison.hidden = !comparison.hidden; event.currentTarget.textContent = comparison.hidden ? "Compare departments" : "Hide comparison";
  if (!comparison.hidden) {
    const rows = document.getElementById("department-comparison-rows"); rows.replaceChildren();
    [...departmentCards].sort((a, b) => departmentMetrics[b.dataset.team].score - departmentMetrics[a.dataset.team].score).forEach((card) => {
      const team = card.dataset.team; const values = departmentMetrics[team]; const row = document.createElement("div"); row.className = "department-compare-row";
      row.innerHTML = `<b></b><div class="progress-track"><i></i></div><strong></strong>`; row.querySelector("b").textContent = `${team} · ${values.people} people`; row.querySelector("i").style.setProperty("--progress", `${values.score}%`); row.querySelector("strong").textContent = `${values.score}%`; rows.append(row);
    });
  }
});
departmentCards.forEach((card) => {
  const action = document.createElement("button"); action.type = "button"; action.className = "text-button team-people-link"; action.textContent = "View people →"; action.dataset.team = card.dataset.team; card.append(action);
  action.addEventListener("click", () => { navItems.find((item) => item.dataset.page === "workforce")?.click(); const filter = document.getElementById("employee-department-filter"); filter.value = card.dataset.team; filter.dispatchEvent(new Event("change")); });
});

const employeeRows = [...document.querySelectorAll("#employee-list > div")];
employeeRows.forEach((row) => {
  const name = row.querySelector("b").textContent; const department = row.querySelector("span").textContent;
  const allocation = row.querySelector("span:nth-of-type(2) strong")?.textContent || "0%";
  const productivity = row.querySelector("span:nth-of-type(3) strong")?.textContent || "0%";
  row.dataset.department = department; row.dataset.allocation = Number.parseInt(allocation, 10); row.dataset.name = name.toLowerCase();
  const avatar = document.createElement("i"); avatar.className = "employee-avatar"; avatar.textContent = name.split(" ").map((part) => part[0]).join(""); row.prepend(avatar);
  const role = document.createElement("small"); role.className = "employee-role"; role.textContent = ({ Design: "Product designer", Development: "Software engineer", Marketing: "Marketing manager", Sales: "Account manager" })[department] || "Team member"; row.querySelector("span").append(role);
  const allocationValue = row.querySelector("span:nth-of-type(2)"); const bar = document.createElement("span"); bar.className = "employee-mini-bar"; bar.innerHTML = "<i></i>"; bar.querySelector("i").style.setProperty("--progress", allocation); allocationValue.append(bar);
  row.setAttribute("aria-label", `${name}, ${department}, ${allocation} allocated, ${productivity} productivity`);
});
function filterEmployees() {
  const query = document.getElementById("employee-search").value.toLowerCase().trim(); const department = document.getElementById("employee-department-filter").value; const availability = document.getElementById("employee-availability-filter").value; const skill = document.getElementById("employee-skill-filter").value;
  employeeRows.forEach((row) => { const text = row.textContent.toLowerCase(); row.hidden = !(text.includes(query) && (department === "all" || row.dataset.department === department) && (skill === "all" || row.dataset.skill === skill) && (availability === "all" || availability === "allocated")); });
  document.getElementById("available-team").hidden = availability === "allocated";
}
["employee-search", "employee-department-filter", "employee-availability-filter", "employee-skill-filter"].forEach((id) => document.getElementById(id)?.addEventListener(id === "employee-search" ? "input" : "change", filterEmployees));
document.getElementById("view-all-employees")?.addEventListener("click", () => { document.getElementById("employee-availability-filter").value = "all"; filterEmployees(); showToast("Showing the workforce directory sample and availability roster"); });
document.getElementById("reassign-work")?.addEventListener("click", () => { document.getElementById("employee-availability-filter").value = "available"; filterEmployees(); document.getElementById("available-team").scrollIntoView({ behavior: "smooth", block: "center" }); });

function downloadReportCsv() {
  const from = document.getElementById("report-from").value; const to = document.getElementById("report-to").value;
  const compare = document.getElementById("report-compare").value;
  const selectedDepartment = reportDepartment?.value || "all";
  const productivity = selectedDepartment === "all" ? "84%" : `${({ Marketing: 92, Development: 80, Design: 75, Sales: 88 })[selectedDepartment]}%`;
  const report = [["Metric", "Value", "Department", "From", "To", "Comparison"], ["Productivity", productivity, selectedDepartment, from, to, compare], ["Project completion", "68%", "Organization", from, to, compare], ["On-time delivery", "89%", "Organization", from, to, compare], ["Task completion", "94%", "Organization", from, to, compare]].map((line) => line.join(",")).join("\n");
  const link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([report], { type: "text/csv" })); link.download = "pulse-report.csv"; link.click(); URL.revokeObjectURL(link.href);
}
const reportFrom = document.getElementById("report-from"); const reportTo = document.getElementById("report-to");
const reportDepartment = document.getElementById("report-department"); const reportCompare = document.getElementById("report-compare");
function updateReportContext() {
  if (!reportFrom || !reportTo || !reportDepartment || !reportCompare) return;
  reportTo.min = reportFrom.value;
  if (reportTo.value < reportFrom.value) reportTo.value = reportFrom.value;
  const fromLabel = new Date(`${reportFrom.value}T00:00:00`).toLocaleDateString("en", { month: "short", year: "numeric" });
  const toLabel = new Date(`${reportTo.value}T00:00:00`).toLocaleDateString("en", { month: "short", year: "numeric" });
  const departmentScores = { Marketing: 92, Development: 80, Design: 75, Sales: 88 };
  const selected = reportDepartment.value;
  const scope = selected === "all" ? "All departments" : `${selected} · ${departmentScores[selected]}% productivity`;
  document.getElementById("report-period-summary").textContent = selected === "all" ? `Showing ${scope} · ${fromLabel}–${toLabel} · compared with ${reportCompare.value.toLowerCase()}.` : `Productivity comparison: ${scope}. Project, delivery and task cards remain organization-wide.`;
  const periodLabel = document.querySelector(".report-card small");
  if (periodLabel) periodLabel.textContent = `${fromLabel}–${toLabel} · selected period`;
  const productivityCard = document.querySelector(".report-card");
  if (productivityCard) {
    productivityCard.querySelector("strong").textContent = selected === "all" ? "84%" : `${departmentScores[selected]}%`;
    productivityCard.querySelector("p").textContent = selected === "all" ? "Organization average · up 5 percentage points from prior month (79%)." : `${selected} productivity for the selected period.`;
    productivityCard.querySelector(".report-spark").hidden = selected !== "all";
  }
}
[reportFrom, reportTo, reportDepartment, reportCompare].forEach((control) => control?.addEventListener("change", updateReportContext));
updateReportContext();
const previewDialog = document.getElementById("report-preview");
function openReportPreview(template = "Organization performance") {
  document.getElementById("preview-title").textContent = template;
  document.getElementById("preview-period").textContent = `${reportFrom.value} to ${reportTo.value} · ${reportDepartment.value === "all" ? "All departments" : reportDepartment.value} · ${reportCompare.value}`;
  previewDialog.showModal();
}
document.getElementById("preview-report")?.addEventListener("click", () => openReportPreview());
document.getElementById("export-report")?.addEventListener("click", () => openReportPreview("CSV report preview"));
document.getElementById("export-pdf")?.addEventListener("click", () => openReportPreview("PDF report preview"));
document.getElementById("download-preview-csv")?.addEventListener("click", () => { downloadReportCsv(); previewDialog.close(); });
document.getElementById("download-preview")?.addEventListener("click", () => window.print());
document.querySelectorAll("[data-close-preview]").forEach((button) => button.addEventListener("click", () => previewDialog.close()));
document.querySelectorAll("[data-template]").forEach((button) => button.addEventListener("click", () => openReportPreview(`${button.dataset.template} report preview`)));
document.querySelectorAll("[data-report-open]").forEach((button) => button.addEventListener("click", () => openReportPreview(button.dataset.reportOpen)));
document.getElementById("schedule-report")?.addEventListener("submit", (event) => { event.preventDefault(); showToast("Weekly report schedule saved for this workspace"); event.currentTarget.reset(); });
document.querySelectorAll(".report-card").forEach((card, index) => {
  const targetPage = ["departments", "projects", "projects", "tasks"][index];
  const action = document.createElement("button"); action.type = "button"; action.className = "text-button report-drilldown"; action.textContent = "Explore details →";
  action.addEventListener("click", () => navItems.find((item) => item.dataset.page === targetPage)?.click());
  card.append(action);
});

document.querySelectorAll("[data-project]").forEach((button) => button.addEventListener("click", () => {
  navItems.find((item) => item.dataset.page === "projects").click();
  searchInput.value = button.dataset.project;
  filterProjects();
}));
document.querySelectorAll("[data-task-filter]").forEach((button) => button.addEventListener("click", () => {
  navItems.find((item) => item.dataset.page === "tasks").click();
  taskFilter.value = button.dataset.taskFilter;
  window.applyTaskFilter?.();
}));

document.querySelectorAll(".milestone-row").forEach((row) => {
  const [, month, day] = row.querySelector(".milestone-date").textContent.match(/(\w+)\s*(\d+)/) || [];
  if (!month || !day) return;
  const year = new Date().getFullYear(); const date = new Date(`${month} ${day}, ${year} 00:00:00`);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const daysUntil = Math.round((date - today) / 86400000);
  const tag = row.querySelector(".milestone-tag");
  if (daysUntil < 0) { tag.textContent = "Overdue"; tag.className = "milestone-tag tag-orange"; }
  else if (daysUntil <= 2) { tag.textContent = "Due soon"; tag.className = "milestone-tag tag-orange"; }
  else { tag.textContent = "Upcoming"; tag.className = "milestone-tag tag-green"; }
  row.dataset.sortDate = String(date.getTime()); row.querySelector(".milestone-date").title = `${month} ${day}, ${year}`;
  const relative = document.createElement("small"); relative.className = "milestone-relative"; relative.textContent = daysUntil < 0 ? `${Math.abs(daysUntil)} days ago` : daysUntil === 0 ? "Today" : daysUntil === 1 ? "Tomorrow" : `In ${daysUntil} days`;
  row.querySelector(".milestone-copy").append(relative);
  const projectName = row.querySelector(".milestone-copy span").textContent;
  const ownerName = projectName === "Website Redesign" ? "Priya" : projectName === "CRM Platform" ? "Arjun" : "Rahul";
  const avatar = document.createElement("i"); avatar.className = "avatar milestone-owner"; avatar.textContent = ownerName[0]; avatar.title = `Owner: ${ownerName}`; row.append(avatar);
});
const milestoneList = document.querySelector(".milestone-list");
[...milestoneList.children].sort((a, b) => Number(a.dataset.sortDate) - Number(b.dataset.sortDate)).forEach((row) => milestoneList.append(row));

document.querySelectorAll(".task-check").forEach((button) => button.addEventListener("click", () => {
  const row = button.closest(".task-row");
  row.classList.toggle("task-done");
  button.setAttribute("aria-pressed", String(row.classList.contains("task-done")));
  showToast(row.classList.contains("task-done") ? "Task marked complete" : "Task reopened");
}));
const taskDialog = document.getElementById("task-dialog");
document.getElementById("add-task-button").addEventListener("click", () => taskDialog.showModal());
document.querySelectorAll("[data-close-task]").forEach((button) => button.addEventListener("click", () => taskDialog.close()));
document.getElementById("task-form").addEventListener("submit", (event) => {
  event.preventDefault(); const values = new FormData(event.currentTarget);
  window.addTaskToList({ name: String(values.get("name")).trim(), project: String(values.get("project")), due: String(values.get("due")), priority: String(values.get("priority")), assignee: String(values.get("assignee")) });
  taskDialog.close(); event.currentTarget.reset(); showToast("Task added to your list");
});

const dialog = document.getElementById("project-dialog");
document.getElementById("create-project-button").addEventListener("click", () => dialog.showModal());
document.getElementById("global-create-project-button").addEventListener("click", () => dialog.showModal());
document.querySelectorAll("[data-close-project]").forEach((button) => button.addEventListener("click", () => dialog.close()));
const projectError = document.getElementById("project-form-error");
document.getElementById("project-form").addEventListener("invalid", (event) => { projectError.textContent = `${event.target.labels?.[0]?.textContent.trim() || "This field"} is required. Please check the highlighted field.`; projectError.hidden = false; }, true);
document.getElementById("project-form").addEventListener("input", () => { projectError.hidden = true; });
const ownerSelect = document.querySelector('#project-form select[name="manager"]');
const ownerPicker = document.createElement("div"); ownerPicker.className = "people-picker"; ownerPicker.setAttribute("aria-label", "Choose project owner");
[...ownerSelect.options].filter((option) => option.value).forEach((option) => {
  const choice = document.createElement("button"); choice.type = "button"; choice.className = "people-choice"; choice.setAttribute("aria-label", `Assign to ${option.value}`); choice.innerHTML = `<i class="avatar">${option.value.charAt(0)}</i><span></span>`; choice.querySelector("span").textContent = option.value;
  choice.addEventListener("click", () => { ownerSelect.value = option.value; ownerPicker.querySelectorAll("button").forEach((item) => item.classList.toggle("selected", item === choice)); }); ownerPicker.append(choice);
});
ownerSelect.after(ownerPicker);
const searchDialog = document.getElementById("search-dialog");
const searchBox = document.getElementById("global-search-input");
const searchResults = document.getElementById("search-results");
function openGlobalSearch() { searchDialog.showModal(); searchBox.value = ""; searchResults.replaceChildren(); requestAnimationFrame(() => searchBox.focus()); }
document.getElementById("global-search-button").addEventListener("click", openGlobalSearch);
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openGlobalSearch(); }
});
searchBox.addEventListener("input", () => {
  const query = searchBox.value.trim().toLowerCase(); searchResults.replaceChildren();
  if (!query) return;
  const matches = [
    ...[...projectRows.rows].map((row) => ({ label: row.cells[0].textContent.trim(), type: "Project", page: "projects" })),
    ...[...document.querySelectorAll(".task-row")].map((row) => ({ label: row.querySelector("span:nth-child(2) b").textContent, type: "Task", page: "tasks" })),
    ...["Marketing", "Development", "Design", "Sales"].map((label) => ({ label, type: "Department", page: "departments" })),
    ...navItems.map((item) => ({ label: item.querySelector(".nav-label").textContent, type: "Page", page: item.dataset.page })),
  ].filter((item) => item.label.toLowerCase().includes(query)).slice(0, 8);
  if (!matches.length) { searchResults.textContent = "No matching results"; return; }
  matches.forEach((item) => {
    const result = document.createElement("button"); result.type = "button"; result.setAttribute("role", "option"); result.innerHTML = `<span></span><small></small>`;
    result.querySelector("span").textContent = item.label; result.querySelector("small").textContent = item.type;
    result.addEventListener("click", () => { searchDialog.close(); navItems.find((nav) => nav.dataset.page === item.page)?.click(); if (item.type === "Project") { searchInput.value = item.label; filterProjects(); } });
    searchResults.append(result);
  });
});
document.querySelectorAll("[data-range]").forEach((button) => button.addEventListener("click", () => {
  const range = button.dataset.range;
  document.querySelectorAll("[data-range]").forEach((item) => { item.classList.toggle("active", item === button); item.setAttribute("aria-pressed", String(item === button)); });
  const trendData = {
    "30D": { values: [78, 80, 82, 84], labels: ["Wk 1", "Wk 2", "Wk 3", "Now"] },
    "90D": { values: [75, 79, 82, 84], labels: ["Sep", "Oct", "Nov", "Now"] },
    "6M": { values: [70, 79, 77, 84, 81, 89, 84], labels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Now"] },
    "12M": { values: [68, 72, 75, 73, 78, 76, 80, 79, 83, 81, 89, 84], labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"] },
  }[range];
  const xs = trendData.values.map((_, index) => 54 + (614 * index) / (trendData.values.length - 1));
  const ys = trendData.values.map((value) => 156 - ((value - 60) / 40) * 132);
  document.querySelector(".chart-line").setAttribute("points", xs.map((x, index) => `${x},${ys[index]}`).join(" "));
  const pointGroup = document.querySelector(".chart-points"); pointGroup.replaceChildren();
  trendData.values.forEach((value, index) => {
    const point = document.createElementNS("http://www.w3.org/2000/svg", "circle"); point.setAttribute("cx", xs[index]); point.setAttribute("cy", ys[index]); point.setAttribute("r", index === trendData.values.length - 1 ? "7" : "4");
    if (index === trendData.values.length - 1) point.setAttribute("class", "highlight-point");
    point.setAttribute("tabindex", "0"); point.setAttribute("aria-label", `${trendData.labels[index]}: ${value} percent`);
    const title = document.createElementNS("http://www.w3.org/2000/svg", "title"); title.textContent = `${trendData.labels[index]} · ${value}%${index ? ` · ${value - trendData.values[index - 1] >= 0 ? "+" : ""}${value - trendData.values[index - 1]} points from previous` : ""}`; point.append(title); pointGroup.append(point);
  });
  const labelGroup = document.querySelector(".chart-x-labels"); labelGroup.replaceChildren();
  trendData.labels.forEach((label, index) => { const textNode = document.createElementNS("http://www.w3.org/2000/svg", "text"); textNode.setAttribute("x", xs[index]); textNode.setAttribute("y", "183"); textNode.setAttribute("text-anchor", "middle"); textNode.textContent = label === "Now" ? "Nov (MTD)" : label; labelGroup.append(textNode); });
  const latest = trendData.values.at(-1);
  document.querySelector(".trend-current-label").textContent = `${({ "30D": "Last 30 days", "90D": "Last 90 days", "6M": "Last 6 months", "12M": "Last 12 months" })[range]} · ${latest}%`;
}));
document.querySelector('[data-range="6M"]').click();
document.getElementById("project-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name")).trim();
  const department = String(formData.get("department"));
  const managerName = String(formData.get("manager") || "Rahul").trim();
  const deadlineRaw = String(formData.get("deadline") || "");
  const deadline = deadlineRaw ? new Date(`${deadlineRaw}T00:00:00`).toLocaleDateString("en", { month: "short", day: "2-digit" }) : "—";
  const row = document.createElement("tr");
  row.tabIndex = 0; row.classList.add("project-row");
  row.dataset.department = department;
  row.dataset.status = "Needs baseline"; row.dataset.health = "pending"; row.dataset.owner = managerName;
  row.innerHTML = `<td data-label="Project Name"><span class="project-symbol">◎</span><b></b></td><td data-label="Department"></td><td data-label="Project Manager"><span class="manager"><i class="avatar avatar-green"></i></span></td><td data-label="Progress"><span class="table-progress"><i style="--progress:0%"></i></span><span class="progress-value">0%</span></td><td data-label="Status"><span class="status-chip status-green"><i></i>On track</span></td><td data-label="Deadline"><span class="deadline">${icon("calendar")}<span></span></span></td>`;
  row.querySelector("td:nth-child(1) b").textContent = name;
  row.querySelector(".project-symbol").textContent = name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  row.querySelector("td:nth-child(2)").textContent = department;
  row.querySelector(".status-chip").className = "status-chip status-neutral";
  row.querySelector(".status-chip").lastChild.textContent = "Needs baseline";
  const baselineNote = document.createElement("small"); baselineNote.className = "table-subtext"; baselineNote.textContent = "Baseline needed"; row.cells[3].append(baselineNote);
  row.querySelector(".manager i").textContent = managerName.charAt(0).toUpperCase();
  row.querySelector(".manager").append(document.createTextNode(managerName));
  row.querySelector(".deadline span:last-child").textContent = deadline;
  projectRows.prepend(row);
  row.addEventListener("click", (clickEvent) => { if (!clickEvent.target.closest("button,input,select,a")) openProjectDrawer(row); });
  row.addEventListener("keydown", (keyEvent) => { if (keyEvent.key === "Enter" || keyEvent.key === " ") { keyEvent.preventDefault(); openProjectDrawer(row); } });
  event.currentTarget.reset();
  dialog.close();
  filterProjects();
  showToast("Project added to your portfolio");
});

document.addEventListener("click", (event) => {
  if (!popover.hidden && !popover.contains(event.target) && !event.target.closest(".topbar-actions")) { popover.hidden = true; document.getElementById("profile-button").setAttribute("aria-expanded", "false"); }
});
