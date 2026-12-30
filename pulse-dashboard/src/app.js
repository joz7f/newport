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

// Sample dates sit relative to today, so the prototype never goes stale.
const DAY = 86400000;
const today = new Date(); today.setHours(0, 0, 0, 0);
const dayFromToday = (offset) => { const date = new Date(today); date.setDate(date.getDate() + offset); return date; };
const shortDate = (date) => date.toLocaleDateString("en", { month: "short", day: "numeric" });
const daysUntil = (date) => Math.round((date - today) / DAY);
const plural = (count, noun) => `${count} ${noun}${count === 1 ? "" : "s"}`;
function relativeDay(days) {
  if (days < 0) return `${plural(-days, "day")} overdue`;
  return days === 0 ? "Today" : days === 1 ? "Tomorrow" : `In ${days} days`;
}

function showToast(message, undo) {
  toast.textContent = message;
  if (undo) {
    const button = document.createElement("button"); button.type = "button"; button.textContent = "Undo";
    button.addEventListener("click", () => { undo(); showToast("Undone"); }); toast.append(button);
  }
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), undo ? 8000 : 2500);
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
document.querySelector(".settings-button").addEventListener("click", () => showToast("Settings are coming soon"));

const projectRows = document.getElementById("project-rows");
const searchInput = document.getElementById("project-search");
const departmentFilter = document.getElementById("department-filter");
const statusFilter = document.getElementById("status-filter");
const TOTAL_PROJECTS = 50;
const SAMPLE_ROWS = projectRows.rows.length;
function filterProjects() {
  const query = searchInput.value.trim().toLowerCase();
  const department = departmentFilter.value;
  const status = statusFilter.value;
  let visible = 0;
  [...projectRows.rows].forEach((row) => {
    const matchesQuery = row.textContent.toLowerCase().includes(query);
    const matchesDepartment = department === "all" || row.dataset.department === department;
    const matchesStatus = status === "all" || (status === "attention" ? ["At risk", "Delayed"].includes(row.dataset.status) : row.dataset.status === status);
    row.hidden = !(matchesQuery && matchesDepartment && matchesStatus);
    if (!row.hidden) visible += 1;
  });
  document.getElementById("empty-state").hidden = visible > 0;
  document.querySelector(".project-table").hidden = visible === 0 || document.querySelector("[data-project-view].active").dataset.projectView !== "list";
  document.getElementById("project-result-count").textContent = visible ? `Showing ${visible} of ${TOTAL_PROJECTS + projectRows.rows.length - SAMPLE_ROWS} projects` : "";
  document.querySelectorAll(".health-filter").forEach((item) => { const selected = item.dataset.health === status; item.classList.toggle("selected", selected); item.setAttribute("aria-pressed", String(selected)); });
  renderProjectViews();
}
function showProjects({ query = "", department = "all", status = "all" } = {}) {
  navItems.find((item) => item.dataset.page === "projects").click();
  searchInput.value = query; departmentFilter.value = department; statusFilter.value = status;
  filterProjects();
}
searchInput.addEventListener("input", filterProjects);
departmentFilter.addEventListener("change", filterProjects);
statusFilter.addEventListener("change", filterProjects);
document.querySelectorAll(".health-filter").forEach((button) => button.addEventListener("click", () => {
  statusFilter.value = statusFilter.value === button.dataset.health ? "all" : button.dataset.health;
  filterProjects();
}));

const projectDepartmentOptions = ["Design", "Development", "Marketing", "Sales"];
const projectDepartmentSelect = document.querySelector('#project-form select[name="department"]');
projectDepartmentSelect.replaceChildren(...projectDepartmentOptions.map((department) => new Option(department, department)));

const projectContext = {
  "Website Redesign": { planned: 72, overdue: 0, next: "Review next milestone", due: 14 },
  "CRM Platform": { planned: 55, overdue: 4, next: "Review sprint scope", due: 29 },
  "Mobile Application": { planned: 50, overdue: 8, next: "Replan milestone", due: 24 },
  "Marketing Automation": { planned: 100, overdue: 0, next: "", due: -11 },
};
const statusClass = (status) => `status-chip ${({ "At risk": "is-risk", Delayed: "is-delayed", Completed: "is-done", "Needs baseline": "is-neutral" })[status] || ""}`.trim();
const addDetail = (cell, content) => { const node = document.createElement("small"); node.className = "table-subtext"; node.textContent = content; cell.append(node); };
function setDeadline(row, date) {
  const cell = row.cells[5];
  row.dataset.deadline = date ? String(date.getTime()) : "";
  cell.querySelector(".deadline").textContent = date ? shortDate(date) : "Not set";
  if (date) addDetail(cell, row.dataset.status === "Completed" ? "Delivered" : relativeDay(daysUntil(date)));
}
const drawer = document.getElementById("project-drawer");
function openProjectDrawer(row) {
  const name = row.cells[0].querySelector("b").textContent;
  const context = projectContext[name];
  document.getElementById("project-drawer-title").textContent = name;
  const list = document.createElement("dl");
  const details = [
    ["Status", row.dataset.status],
    ["Owner", row.cells[2].textContent.trim()],
    ["Department", row.dataset.department],
    ["Progress", `${row.cells[3].querySelector(".progress-value").textContent}${context ? `, ${context.planned}% planned` : ""}`],
    ["Overdue tasks", context ? String(context.overdue) : "None yet"],
    ["Deadline", row.cells[5].querySelector(".deadline").textContent],
  ];
  if (context?.next) details.push(["Next step", context.next]);
  details.forEach(([label, value]) => { const key = document.createElement("dt"); const node = document.createElement("dd"); key.textContent = label; node.textContent = value; list.append(key, node); });
  document.getElementById("project-drawer-content").replaceChildren(list);
  drawer.showModal();
}
document.querySelectorAll("[data-close-drawer]").forEach((button) => button.addEventListener("click", () => drawer.close()));
function makeRowOpenable(row) {
  row.tabIndex = 0; row.setAttribute("aria-label", `Open ${row.cells[0].querySelector("b").textContent} details`);
  row.addEventListener("click", () => openProjectDrawer(row));
  row.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openProjectDrawer(row); } });
}
[...projectRows.rows].forEach((row) => {
  const context = projectContext[row.cells[0].querySelector("b").textContent];
  const chip = row.cells[4].querySelector(".status-chip");
  chip.className = statusClass(row.dataset.status);
  if (row.dataset.status !== "Completed") {
    addDetail(row.cells[3], `${context.planned}% planned`);
    addDetail(row.cells[4], context.overdue ? `${context.overdue} overdue. ${context.next}` : context.next);
  }
  setDeadline(row, dayFromToday(context.due));
  makeRowOpenable(row);
});
document.querySelectorAll(".project-table thead th").forEach((header, index) => {
  const label = header.textContent; const sort = document.createElement("button"); sort.type = "button"; sort.className = "sort-trigger"; sort.textContent = label; sort.setAttribute("aria-label", `Sort projects by ${label}`); header.replaceChildren(sort);
  const value = (row) => index === 3 ? Number.parseInt(row.cells[3].querySelector(".progress-value").textContent, 10) : index === 5 ? Number(row.dataset.deadline) : row.cells[index].textContent.trim().toLowerCase();
  sort.addEventListener("click", () => {
    const ascending = sort.dataset.direction !== "asc"; sort.dataset.direction = ascending ? "asc" : "desc";
    [...projectRows.rows].sort((a, b) => (value(a) > value(b) ? 1 : value(a) < value(b) ? -1 : 0) * (ascending ? 1 : -1)).forEach((row) => projectRows.append(row));
  });
});
document.querySelector("[data-attention-view]").addEventListener("click", () => showProjects({ status: "attention" }));
document.querySelectorAll("[data-project-view]").forEach((button) => button.addEventListener("click", () => {
  const view = button.dataset.projectView; document.querySelectorAll("[data-project-view]").forEach((item) => item.classList.toggle("active", item === button));
  document.getElementById("project-board").hidden = view !== "board";
  document.getElementById("project-timeline").hidden = view !== "timeline";
  filterProjects();
}));
function renderProjectViews() {
  const board = document.getElementById("project-board"); const timeline = document.getElementById("project-timeline");
  board.replaceChildren(); timeline.replaceChildren();
  const visibleRows = [...projectRows.rows].filter((row) => !row.hidden);
  const nameOf = (row) => row.cells[0].querySelector("b").textContent;
  ["Needs baseline", "On track", "At risk", "Delayed", "Completed"].forEach((status) => {
    const matchingRows = visibleRows.filter((row) => row.dataset.status === status);
    if (!matchingRows.length) return;
    const column = document.createElement("section"); column.className = "board-column";
    const heading = document.createElement("h3"); heading.className = statusClass(status); heading.textContent = status; column.append(heading);
    matchingRows.forEach((row) => {
      const card = document.createElement("button"); card.type = "button"; card.className = "board-card";
      const title = document.createElement("b"); title.textContent = nameOf(row);
      const meta = document.createElement("small"); meta.textContent = `${row.cells[3].querySelector(".progress-value").textContent} done · due ${row.cells[5].querySelector(".deadline").textContent}`;
      card.append(title, meta); card.addEventListener("click", () => openProjectDrawer(row)); column.append(card);
    });
    board.append(column);
  });
  visibleRows.sort((a, b) => Number(a.dataset.deadline) - Number(b.dataset.deadline)).forEach((row) => {
    const item = document.createElement("button"); item.type = "button"; item.className = "timeline-project";
    [["span", row.cells[5].querySelector(".deadline").textContent], ["b", nameOf(row)], ["span", row.dataset.status]].forEach(([tag, text], index) => { const node = document.createElement(tag); node.textContent = text; if (index === 2) node.className = statusClass(text); item.append(node); });
    item.addEventListener("click", () => openProjectDrawer(row)); timeline.append(item);
  });
}
filterProjects();

const taskFilter = document.getElementById("task-filter");
const taskRows = [...document.querySelectorAll(".task-row")];
const taskStatus = (row) => row.querySelector(".task-state").value;
function setTaskDone(row, done) {
  row.classList.toggle("task-done", done);
  row.querySelector(".task-check").setAttribute("aria-pressed", String(done));
}
function setupTask(row, dueDate) {
  const days = daysUntil(dueDate);
  const due = row.querySelector(".task-due");
  due.textContent = days < 0 ? `${plural(-days, "day")} overdue` : days === 0 ? "Today" : days === 1 ? "Tomorrow" : shortDate(dueDate);
  row.dataset.dueGroup = days < 0 ? "overdue" : days === 0 ? "today" : "upcoming";
  row.classList.toggle("overdue-task", days < 0);
  const state = row.querySelector(".task-state");
  state.addEventListener("change", () => { setTaskDone(row, state.value === "Complete"); renderTaskBoard(); });
  row.querySelector(".task-check").addEventListener("click", () => {
    state.value = state.value === "Complete" ? "Up next" : "Complete";
    state.dispatchEvent(new Event("change"));
    showToast(state.value === "Complete" ? "Task marked complete" : "Task reopened");
  });
}
taskRows.forEach((row) => setupTask(row, dayFromToday(Number(row.dataset.offset))));
function applyTaskFilter(employee = null) {
  const filter = taskFilter.value;
  taskRows.forEach((row) => {
    const matchesAssignee = employee ? row.dataset.assignee === employee : filter !== "my" || row.dataset.assignee === "Rahul";
    const matchesDue = !["overdue", "today", "upcoming"].includes(filter) || row.dataset.dueGroup === filter;
    row.hidden = !matchesAssignee || !matchesDue;
  });
  document.getElementById("task-empty").hidden = taskRows.some((row) => !row.hidden);
  renderTaskBoard();
}
function addTaskToList({ name, project, due, priority, assignee }) {
  const row = taskRows[0].cloneNode(true); row.className = "task-row"; row.dataset.assignee = assignee; ["team", "hours", "skill"].forEach((key) => delete row.dataset[key]);
  row.querySelector(".task-name b").textContent = name; row.querySelector(".task-name small").textContent = project;
  row.querySelector(".task-priority").textContent = priority; row.querySelector(".task-assignee").textContent = assignee;
  row.querySelector(".task-check").setAttribute("aria-label", `Mark ${name} complete`);
  const state = row.querySelector(".task-state"); state.setAttribute("aria-label", `Status of ${name}`); state.value = "Up next";
  setTaskDone(row, false); setupTask(row, new Date(`${due}T00:00:00`));
  document.getElementById("task-empty").before(row); taskRows.push(row); taskFilter.value = "all"; applyTaskFilter();
}
taskFilter.addEventListener("change", () => applyTaskFilter());
function renderTaskBoard() {
  const board = document.getElementById("task-board"); board.replaceChildren();
  ["Up next", "In progress", "Blocked", "Complete"].forEach((status) => {
    const column = document.createElement("section"); column.className = "board-column";
    const heading = document.createElement("h3"); heading.textContent = status; column.append(heading);
    const matchingRows = taskRows.filter((row) => !row.hidden && taskStatus(row) === status);
    matchingRows.forEach((row) => {
      const card = document.createElement("article"); card.className = "board-card";
      const title = document.createElement("b"); title.textContent = row.querySelector(".task-name b").textContent;
      const meta = document.createElement("small"); meta.textContent = `${row.dataset.assignee} · ${row.querySelector(".task-due").textContent}`;
      card.append(title, meta);
      if (status !== "Complete") {
        const action = document.createElement("button"); action.type = "button"; action.className = "text-button"; action.textContent = "Mark complete";
        action.addEventListener("click", () => row.querySelector(".task-check").click()); card.append(action);
      }
      column.append(card);
    });
    if (!matchingRows.length) { const empty = document.createElement("p"); empty.className = "board-empty"; empty.textContent = "No tasks"; column.append(empty); }
    board.append(column);
  });
}
applyTaskFilter();
document.querySelectorAll("[data-task-view]").forEach((button) => button.addEventListener("click", () => {
  const boardView = button.dataset.taskView === "board"; document.querySelectorAll("[data-task-view]").forEach((item) => item.classList.toggle("active", item === button));
  document.getElementById("task-list").hidden = boardView; document.getElementById("task-board").hidden = !boardView;
}));
document.querySelectorAll("[data-view-employee]").forEach((button) => button.addEventListener("click", () => {
  taskFilter.value = "all"; applyTaskFilter(button.dataset.viewEmployee);
}));

const departmentCards = [...document.querySelectorAll(".department-detail")];
const departmentMetrics = { Marketing: { score: 92, capacity: 76, people: 12 }, Sales: { score: 88, capacity: 81, people: 12 }, Development: { score: 80, capacity: 94, people: 18 }, Design: { score: 75, capacity: 92, people: 8 } };
function sortDepartmentCards(by = "productivity") {
  departmentCards.sort((a, b) => departmentMetrics[b.dataset.team][by === "headcount" ? "people" : by === "capacity" ? "capacity" : "score"] - departmentMetrics[a.dataset.team][by === "headcount" ? "people" : by === "capacity" ? "capacity" : "score"]).forEach((card) => card.parentElement.append(card));
}
document.getElementById("department-sort")?.addEventListener("change", (event) => sortDepartmentCards(event.target.value));
document.querySelectorAll("[data-team-projects]").forEach((button) => button.addEventListener("click", () => showProjects({ department: button.dataset.teamProjects })));
document.querySelectorAll("[data-team-people]").forEach((button) => button.addEventListener("click", () => {
  navItems.find((item) => item.dataset.page === "workforce").click();
  employeeSearch.value = ""; employeeDepartment.value = button.dataset.teamPeople; filterEmployees();
  document.getElementById("employee-panel").scrollIntoView({ block: "center" });
}));

const employeeRows = [...document.querySelectorAll("#employee-list > [data-department]")];
const employeeSearch = document.getElementById("employee-search");
const employeeDepartment = document.getElementById("employee-department-filter");
function filterEmployees() {
  const query = employeeSearch.value.toLowerCase().trim(); const department = employeeDepartment.value;
  employeeRows.forEach((row) => { row.hidden = !(`${row.textContent} ${row.dataset.skill}`.toLowerCase().includes(query) && (department === "all" || row.dataset.department === department)); });
  const visible = employeeRows.filter((row) => !row.hidden).length;
  document.getElementById("employee-empty").hidden = visible > 0;
  document.getElementById("employee-count").textContent = `Showing ${visible} of 50 people`;
}
employeeSearch.addEventListener("input", filterEmployees);
employeeDepartment.addEventListener("change", filterEmployees);
filterEmployees();

// Reassigning work: one set of hours drives every capacity number on the page.
const WEEK = 40;
const FULL = 90;
const teams = { Marketing: 365, Sales: 389, Development: 677, Design: 294 };
const people = {
  "Priya Shah": { team: "Design", hours: 36.8 },
  "Arjun Mehta": { team: "Development", hours: 37.6 },
  Rahul: { team: "Development", hours: 28.8 },
  "Meera Iyer": { team: "Marketing", hours: 0, skills: ["Visual design", "User research"], free: true },
  "Karan Patel": { team: "Sales", hours: 6, skills: ["Testing", "Data"], free: true },
};
const OTHERS_OVER_CAPACITY = 6;
const teamLoad = (team, change = 0) => Math.round(((teams[team] + change) / (departmentMetrics[team].people * WEEK)) * 100);
const personLoad = (name, change = 0) => Math.round(((people[name].hours + change) / WEEK) * 100);
const fullTeams = () => Object.keys(teams).filter((team) => teamLoad(team) > FULL).sort((a, b) => teamLoad(b) - teamLoad(a));
const roomNotes = { Development: "Has some room now. Two projects are at risk.", Design: "Has some room now, but overdue work is building up." };
document.querySelectorAll(".department-detail").forEach((card) => { card.dataset.note = card.querySelector(".dept-name p").textContent; });

function renderCapacity() {
  Object.keys(teams).forEach((team) => {
    const load = teamLoad(team); const high = load > FULL;
    departmentMetrics[team].capacity = load;
    const row = document.querySelector(`[data-capacity="${team}"]`);
    row.querySelector("b").textContent = `${load}%`;
    row.querySelector("i").style.setProperty("--progress", `${load}%`); row.querySelector("i").classList.toggle("capacity-high", high);
    const week = document.querySelector(`[data-week="${team}"] td`); week.textContent = `${load}%`; week.classList.toggle("is-high", high);
    const card = document.querySelector(`.department-detail[data-team="${team}"]`);
    const used = card.querySelector('[data-label="Capacity used"] b'); used.textContent = `${load}%`; used.classList.toggle("is-high", high);
    card.querySelector(".dept-name p").textContent = !high && roomNotes[team] ? roomNotes[team] : card.dataset.note;
  });
  Object.entries(people).forEach(([name, person]) => {
    const load = personLoad(name);
    if (person.free) { document.querySelector(`[data-person="${name}"] > span`).textContent = `${load}% assigned`; return; }
    const cell = document.querySelector(`[data-view-employee="${name}"]`).closest("[data-department]").querySelector('[data-label="Allocated"] b');
    cell.textContent = `${load}%`; cell.classList.toggle("is-high", load > FULL);
  });
  const full = fullTeams();
  document.getElementById("over-capacity").textContent = OTHERS_OVER_CAPACITY + Object.values(people).filter((person) => person.hours / WEEK > FULL / 100).length;
  document.getElementById("over-capacity-teams").textContent = full.length ? full.join(" and ") : "Across all teams";
  document.getElementById("capacity-note").textContent = `${full.length ? `${full.join(" and ")} ${full.length > 1 ? "are" : "is"} nearly full.` : "Every team has room now."} 10 people can take on more.`;
  document.getElementById("reassign-work").hidden = !full.length;
}

const reassignDialog = document.getElementById("reassign-dialog");
const reassignTeam = document.getElementById("reassign-team");
const reassignTasks = document.getElementById("reassign-tasks");
const reassignPeople = document.getElementById("reassign-people");
const reassignSubmit = document.getElementById("reassign-submit");
const taskTitle = (row) => row.querySelector(".task-name b").textContent;
const movableTasks = (team) => taskRows.filter((row) => row.dataset.team === team && row.dataset.hours && taskStatus(row) !== "Complete");
const pickedTask = () => movableTasks(reassignTeam.value)[reassignTasks.querySelector("input:checked")?.value];
const pickedPerson = () => reassignPeople.querySelector("input:checked")?.value;

function choice(group, { value, title, detail, side, disabled, checked }) {
  const label = document.createElement("label"); label.className = "choice";
  label.innerHTML = '<input type="radio" /><span><b></b><small></small></span><span class="choice-side"></span>';
  const input = label.querySelector("input"); input.name = group; input.value = value; input.disabled = Boolean(disabled); input.checked = Boolean(checked);
  label.querySelector("b").textContent = title; label.querySelector("small").textContent = detail; label.querySelector(".choice-side").textContent = side;
  return label;
}
function renderReassignTasks() {
  const tasks = movableTasks(reassignTeam.value);
  reassignTasks.replaceChildren(...tasks.map((row, index) => choice("reassign-task", { value: index, title: taskTitle(row), detail: `${row.querySelector(".task-name small").textContent}, ${row.dataset.assignee}`, side: `${row.dataset.hours} hours`, checked: index === 0 })));
  if (!tasks.length) { const empty = document.createElement("p"); empty.className = "panel-note"; empty.textContent = "This team has no tasks that can move right now."; reassignTasks.append(empty); }
  renderReassignPeople();
}
function renderReassignPeople() {
  const task = pickedTask(); const hours = Number(task?.dataset.hours || 0);
  const options = Object.entries(people).filter(([, person]) => person.free).map(([name, person]) => ({ name, person, fits: person.skills.includes(task?.dataset.skill), hasTime: person.hours + hours <= WEEK }));
  options.sort((a, b) => Number(b.hasTime) - Number(a.hasTime) || Number(b.fits) - Number(a.fits));
  reassignPeople.replaceChildren(...options.map(({ name, person, fits, hasTime }, index) => choice("reassign-person", {
    value: name, title: name, detail: `${person.team}, ${!hasTime ? "not enough time this week" : fits ? "has the skills" : "hasn't done this before"}`,
    side: hasTime && task ? `${personLoad(name)}% to ${personLoad(name, hours)}%` : `${personLoad(name)}%`, disabled: !hasTime || !task, checked: index === 0 && hasTime && task,
  })));
  renderReassignResult();
}
function renderReassignResult() {
  const task = pickedTask(); const name = pickedPerson(); const result = document.getElementById("reassign-result");
  reassignSubmit.disabled = !task || !name; result.hidden = !task || !name; result.replaceChildren();
  if (!task || !name) return;
  const hours = Number(task.dataset.hours);
  [[reassignTeam.value, -hours], [people[name].team, hours]].forEach(([team, change]) => {
    const row = document.createElement("p"); row.innerHTML = '<span></span><span class="progress-track"><i></i></span><b></b>';
    const after = teamLoad(team, change);
    row.querySelector("span").textContent = team; row.querySelector("b").textContent = `${teamLoad(team)}% to ${after}%`;
    row.querySelector("i").style.setProperty("--progress", `${after}%`); row.querySelector("i").classList.toggle("capacity-high", after > FULL);
    result.append(row);
  });
}
function moveTask(row, name) {
  const hours = Number(row.dataset.hours); const from = row.dataset.assignee; const to = people[name];
  people[from].hours -= hours; teams[people[from].team] -= hours;
  to.hours += hours; teams[to.team] += hours;
  row.dataset.assignee = name; row.dataset.team = to.team; row.querySelector(".task-assignee").textContent = name;
  renderCapacity(); applyTaskFilter();
}
document.getElementById("reassign-work").addEventListener("click", () => {
  reassignTeam.replaceChildren(...fullTeams().map((team) => new Option(`${team}, ${teamLoad(team)}% full`, team)));
  renderReassignTasks(); reassignDialog.showModal();
});
document.querySelectorAll("[data-close-reassign]").forEach((button) => button.addEventListener("click", () => reassignDialog.close()));
reassignTeam.addEventListener("change", renderReassignTasks);
reassignTasks.addEventListener("change", renderReassignPeople);
reassignPeople.addEventListener("change", renderReassignResult);
document.getElementById("reassign-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const task = pickedTask(); const name = pickedPerson(); const previous = task.dataset.assignee;
  moveTask(task, name); reassignDialog.close();
  showToast(`${taskTitle(task)} moved to ${name}`, () => moveTask(task, previous));
});
renderCapacity();
const nextMonday = (8 - today.getDay()) % 7 || 7;
document.querySelectorAll(".week-table thead th:not(:first-child)").forEach((cell, index) => { cell.textContent = shortDate(dayFromToday(nextMonday + index * 7)); });

const reportFrom = document.getElementById("report-from"); const reportTo = document.getElementById("report-to");
const reportDepartment = document.getElementById("report-department");
const inputDate = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
reportFrom.value = inputDate(dayFromToday(-182)); reportTo.value = inputDate(today);
const reportScore = () => reportDepartment.value === "all" ? "84%" : `${departmentMetrics[reportDepartment.value].score}%`;
function downloadReportCsv() {
  const from = reportFrom.value; const to = reportTo.value;
  const report = [["Metric", "Value", "Department", "From", "To"], ["Productivity", reportScore(), reportDepartment.value === "all" ? "Organization" : reportDepartment.value, from, to], ["Project completion", "68%", "Organization", from, to], ["On-time delivery", "89%", "Organization", from, to], ["Task completion", "94%", "Organization", from, to]].map((line) => line.join(",")).join("\n");
  const link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([report], { type: "text/csv" })); link.download = "pulse-report.csv"; link.click(); URL.revokeObjectURL(link.href);
}
function updateReportContext() {
  reportTo.min = reportFrom.value;
  if (reportTo.value < reportFrom.value) reportTo.value = reportFrom.value;
  const selected = reportDepartment.value; const card = document.getElementById("report-productivity");
  card.querySelector("strong").textContent = reportScore();
  card.querySelector("p").textContent = selected === "all" ? "Up from 79%" : `${selected} only`;
  const scope = document.getElementById("report-scope"); scope.hidden = selected === "all";
  scope.textContent = "The other three numbers cover the whole organization.";
}
[reportFrom, reportTo, reportDepartment].forEach((control) => control.addEventListener("change", updateReportContext));
updateReportContext();
const previewDialog = document.getElementById("report-preview");
function openReportPreview(title = "Organization performance") {
  document.getElementById("preview-title").textContent = title;
  document.getElementById("preview-period").textContent = `${shortDate(new Date(`${reportFrom.value}T00:00:00`))} to ${shortDate(new Date(`${reportTo.value}T00:00:00`))} · ${reportDepartment.value === "all" ? "All departments" : reportDepartment.value}`;
  document.querySelector(".preview-metrics strong").textContent = reportScore();
  previewDialog.showModal();
}
document.getElementById("export-report").addEventListener("click", () => openReportPreview());
document.getElementById("download-preview-csv")?.addEventListener("click", () => { downloadReportCsv(); previewDialog.close(); });
document.getElementById("download-preview")?.addEventListener("click", () => window.print());
document.querySelectorAll("[data-close-preview]").forEach((button) => button.addEventListener("click", () => previewDialog.close()));
document.querySelectorAll("[data-report-open]").forEach((button) => button.addEventListener("click", () => openReportPreview(button.dataset.reportOpen)));
document.getElementById("schedule-report")?.addEventListener("submit", (event) => { event.preventDefault(); showToast("Report scheduled"); event.currentTarget.reset(); });
document.querySelectorAll("[data-project]").forEach((button) => button.addEventListener("click", () => showProjects({ query: button.dataset.project })));
document.querySelectorAll("[data-task-filter]").forEach((button) => button.addEventListener("click", () => {
  navItems.find((item) => item.dataset.page === "tasks").click();
  taskFilter.value = button.dataset.taskFilter; applyTaskFilter();
}));
document.querySelectorAll(".milestone-row").forEach((row) => {
  const date = dayFromToday(Number(row.dataset.offset));
  row.querySelector(".milestone-date").textContent = shortDate(date);
});

const taskDialog = document.getElementById("task-dialog");
document.getElementById("add-task-button").addEventListener("click", () => taskDialog.showModal());
document.querySelectorAll("[data-close-task]").forEach((button) => button.addEventListener("click", () => taskDialog.close()));
document.getElementById("task-form").addEventListener("submit", (event) => {
  event.preventDefault(); const values = new FormData(event.currentTarget);
  addTaskToList({ name: String(values.get("name")).trim(), project: String(values.get("project")), due: String(values.get("due")), priority: String(values.get("priority")), assignee: String(values.get("assignee")) });
  taskDialog.close(); event.currentTarget.reset(); showToast("Task added to your list");
});

const dialog = document.getElementById("project-dialog");
document.getElementById("global-create-project-button").addEventListener("click", () => dialog.showModal());
document.querySelectorAll("[data-close-project]").forEach((button) => button.addEventListener("click", () => dialog.close()));
const projectError = document.getElementById("project-form-error");
document.getElementById("project-form").addEventListener("invalid", (event) => { projectError.textContent = `${event.target.labels?.[0]?.firstChild.textContent.trim() || "This field"} is required. Please check the highlighted field.`; projectError.hidden = false; }, true);
document.getElementById("project-form").addEventListener("input", () => { projectError.hidden = true; });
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
    ...[...projectRows.rows].map((row) => ({ label: row.cells[0].querySelector("b").textContent, type: "Project", page: "projects" })),
    ...[...document.querySelectorAll(".task-row")].map((row) => ({ label: row.querySelector(".task-name b").textContent, type: "Task", page: "tasks" })),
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
  const ys = trendData.values.map((value) => 216 - ((value - 60) / 40) * 192);
  document.querySelector(".chart-line").setAttribute("points", xs.map((x, index) => `${x},${ys[index]}`).join(" "));
  const pointGroup = document.querySelector(".chart-points"); pointGroup.replaceChildren();
  trendData.values.forEach((value, index) => {
    const point = document.createElementNS("http://www.w3.org/2000/svg", "circle"); point.setAttribute("cx", xs[index]); point.setAttribute("cy", ys[index]); point.setAttribute("r", index === trendData.values.length - 1 ? "7" : "4");
    if (index === trendData.values.length - 1) point.setAttribute("class", "highlight-point");
    point.setAttribute("tabindex", "0"); point.setAttribute("aria-label", `${trendData.labels[index]}: ${value} percent`);
    const title = document.createElementNS("http://www.w3.org/2000/svg", "title"); title.textContent = `${trendData.labels[index]} · ${value}%${index ? ` · ${value - trendData.values[index - 1] >= 0 ? "+" : ""}${value - trendData.values[index - 1]} points from previous` : ""}`; point.append(title); pointGroup.append(point);
  });
  const labelGroup = document.querySelector(".chart-x-labels"); labelGroup.replaceChildren();
  trendData.labels.forEach((label, index) => { const textNode = document.createElementNS("http://www.w3.org/2000/svg", "text"); textNode.setAttribute("x", xs[index]); textNode.setAttribute("y", "243"); textNode.setAttribute("text-anchor", "middle"); textNode.textContent = label; labelGroup.append(textNode); });
  const latest = trendData.values.at(-1);
  document.querySelector(".trend-current-label").textContent = `${({ "30D": "Last 30 days", "90D": "Last 90 days", "6M": "Last 6 months", "12M": "Last 12 months" })[range]} · now ${latest}%`;
}));
document.querySelector('[data-range="6M"]').click();
document.getElementById("project-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name")).trim();
  const department = String(formData.get("department"));
  const managerName = String(formData.get("manager") || "Rahul").trim();
  const deadlineRaw = String(formData.get("deadline") || "");
  const row = document.createElement("tr");
  row.dataset.department = department; row.dataset.status = "Needs baseline";
  row.innerHTML = `<td data-label="Project"><b></b></td><td data-label="Department"></td><td data-label="Owner"></td><td data-label="Progress"><span class="table-progress"><i style="--progress:0%"></i></span><span class="progress-value">0%</span></td><td data-label="Status"><span class="${statusClass("Needs baseline")}">Needs baseline</span></td><td data-label="Deadline"><span class="deadline"></span></td>`;
  row.cells[0].querySelector("b").textContent = name; row.cells[1].textContent = department; row.cells[2].textContent = managerName;
  setDeadline(row, deadlineRaw ? new Date(`${deadlineRaw}T00:00:00`) : null);
  projectRows.prepend(row); makeRowOpenable(row);
  event.currentTarget.reset();
  dialog.close();
  filterProjects();
  showToast("Project added to your portfolio");
});

document.addEventListener("click", (event) => {
  if (!popover.hidden && !popover.contains(event.target) && !event.target.closest(".topbar-actions")) { popover.hidden = true; document.getElementById("profile-button").setAttribute("aria-expanded", "false"); }
});
