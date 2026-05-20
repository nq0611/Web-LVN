const STORAGE_KEY = "uniteam-state-v4";

const statusLabels = { todo: "Cần làm", doing: "Đang làm", done: "Hoàn thành" };
const statusOrder = ["todo", "doing", "done"];
const priorityOrder = ["Thấp", "Trung bình", "Cao"];
const roleOptions = ["Trưởng nhóm", "Thành viên", "Khách xem"];
const dayNames = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật"];
const maxStoredFileSize = 850 * 1024;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const seedIds = {
  account: "acc_minh_anh",
  ws1: "ws_software",
  ws2: "ws_philosophy",
  m1: "mem_sw_minh_anh",
  m2: "mem_sw_linh",
  m3: "mem_sw_chau",
  m4: "mem_sw_viet",
  m5: "mem_ph_minh_anh",
  m6: "mem_ph_linh",
  m7: "mem_ph_chau"
};

function defaultState() {
  return {
    activeAccountId: null,
    currentView: "dashboard",
    currentWorkspaceId: seedIds.ws1,
    calendarDate: "2026-05-19T12:00",
    calendarMode: "month",
    reminderLog: [],
    auth: {
      googleAccounts: []
    },
    accounts: [
      {
        id: seedIds.account,
        name: "Nguyễn Minh Anh",
        email: "minhanh@student.edu.vn",
        password: "123456",
        school: "PTIT",
        major: "Công nghệ phần mềm",
        studentId: "B23DCCN299",
        avatarData: "",
        provider: "local"
      }
    ],
    workspaces: [
      {
        id: seedIds.ws1,
        name: "Đồ án Công nghệ phần mềm",
        code: "X5R7T2",
        description: "Thiết kế website hỗ trợ quản lý và làm việc nhóm dành cho sinh viên.",
        createdBy: seedIds.account,
        createdAt: "2026-05-10T08:00"
      },
      {
        id: seedIds.ws2,
        name: "Thuyết trình Triết học",
        code: "A8K2Q1",
        description: "Chuẩn bị nội dung, slide và kịch bản thuyết trình nhóm.",
        createdBy: seedIds.account,
        createdAt: "2026-05-12T10:00"
      }
    ],
    members: [
      { id: seedIds.m1, workspaceId: seedIds.ws1, accountId: seedIds.account, name: "Nguyễn Minh Anh", email: "minhanh@student.edu.vn", studentId: "B23DCCN299", role: "Trưởng nhóm" },
      { id: seedIds.m2, workspaceId: seedIds.ws1, accountId: "", name: "Trần Hoàng Linh", email: "linh@student.edu.vn", studentId: "B23DCCN112", role: "Thành viên" },
      { id: seedIds.m3, workspaceId: seedIds.ws1, accountId: "", name: "Lê Bảo Châu", email: "chau@student.edu.vn", studentId: "B23DCCN087", role: "Thành viên" },
      { id: seedIds.m4, workspaceId: seedIds.ws1, accountId: "", name: "Phạm Quốc Việt", email: "viet@student.edu.vn", studentId: "B23DCCN041", role: "Khách xem" },
      { id: seedIds.m5, workspaceId: seedIds.ws2, accountId: seedIds.account, name: "Nguyễn Minh Anh", email: "minhanh@student.edu.vn", studentId: "B23DCCN299", role: "Trưởng nhóm" },
      { id: seedIds.m6, workspaceId: seedIds.ws2, accountId: "", name: "Trần Hoàng Linh", email: "linh@student.edu.vn", studentId: "B23DCCN112", role: "Thành viên" },
      { id: seedIds.m7, workspaceId: seedIds.ws2, accountId: "", name: "Lê Bảo Châu", email: "chau@student.edu.vn", studentId: "B23DCCN087", role: "Thành viên" }
    ],
    tasks: [
      {
        id: "task_1",
        workspaceId: seedIds.ws1,
        title: "Phân tích yêu cầu người dùng",
        description: "Tổng hợp mục tiêu, đối tượng và vấn đề website cần giải quyết.",
        status: "done",
        priority: "Cao",
        assigneeMemberId: seedIds.m1,
        deadline: "2026-05-16T18:00",
        completedAt: "2026-05-15T21:30",
        attachment: { type: "link", name: "Tài liệu nghiên cứu", url: "../NGHIÊN CỨU LVN 9.txt" },
        comments: [
          { id: "cmt_1", author: "Nguyễn Minh Anh", body: "Đã chốt các yêu cầu tối thiểu cho phiên bản đầu.", createdAt: "2026-05-15T21:30" }
        ]
      },
      {
        id: "task_2",
        workspaceId: seedIds.ws1,
        title: "Thiết kế giao diện Dashboard",
        description: "Lập bố cục sidebar, topbar, thống kê cá nhân và danh sách My Tasks.",
        status: "doing",
        priority: "Cao",
        assigneeMemberId: seedIds.m2,
        deadline: "2026-05-20T20:00",
        completedAt: "",
        attachment: null,
        comments: []
      },
      {
        id: "task_3",
        workspaceId: seedIds.ws1,
        title: "Code Kanban kéo thả",
        description: "Tạo 3 cột trạng thái và lưu trạng thái mới khi thả task.",
        status: "todo",
        priority: "Trung bình",
        assigneeMemberId: seedIds.m3,
        deadline: "2026-05-21T14:00",
        completedAt: "",
        attachment: null,
        comments: []
      },
      {
        id: "task_4",
        workspaceId: seedIds.ws1,
        title: "Viết báo cáo thống kê",
        description: "Mô tả analytics, đánh giá đóng góp và cách xuất báo cáo.",
        status: "todo",
        priority: "Thấp",
        assigneeMemberId: seedIds.m1,
        deadline: "2026-05-23T10:00",
        completedAt: "",
        attachment: null,
        comments: []
      },
      {
        id: "task_5",
        workspaceId: seedIds.ws2,
        title: "Lập dàn ý chương 2",
        description: "Chia nội dung cho từng thành viên và kiểm tra luận điểm chính.",
        status: "doing",
        priority: "Trung bình",
        assigneeMemberId: seedIds.m5,
        deadline: "2026-05-19T22:00",
        completedAt: "",
        attachment: null,
        comments: []
      },
      {
        id: "task_6",
        workspaceId: seedIds.ws2,
        title: "Tổng hợp slide",
        description: "Đưa file của cả nhóm vào một bản trình bày thống nhất.",
        status: "todo",
        priority: "Cao",
        assigneeMemberId: seedIds.m6,
        deadline: "2026-05-20T08:00",
        completedAt: "",
        attachment: null,
        comments: []
      }
    ],
    notifications: [
      { id: "noti_1", accountId: seedIds.account, message: "Task Tổng hợp slide sắp hết hạn vào 08:00 ngày 20/05.", read: false, target: "calendar", workspaceId: seedIds.ws2, taskId: "task_6", createdAt: "2026-05-19T08:00" },
      { id: "noti_2", accountId: seedIds.account, message: "Workspace Đồ án Công nghệ phần mềm có 2 việc đang chờ xử lý.", read: false, target: "workspace", workspaceId: seedIds.ws1, taskId: "", createdAt: "2026-05-19T09:00" }
    ],
    reviews: []
  };
}

let state = loadState();
let simpleSubmitHandler = null;
let deadlineTimer = null;

function loadState() {
  const fallback = defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const saved = JSON.parse(raw);
    return normalizeState({ ...fallback, ...saved });
  } catch {
    return fallback;
  }
}

function normalizeState(next) {
  next.accounts = Array.isArray(next.accounts) && next.accounts.length ? next.accounts : defaultState().accounts;
  next.workspaces = Array.isArray(next.workspaces) ? next.workspaces : [];
  next.members = Array.isArray(next.members) ? next.members : [];
  next.tasks = Array.isArray(next.tasks) ? next.tasks : [];
  next.notifications = Array.isArray(next.notifications) ? next.notifications : [];
  next.reviews = Array.isArray(next.reviews) ? next.reviews : [];
  next.reminderLog = Array.isArray(next.reminderLog) ? next.reminderLog : [];
  next.tasks.forEach((task) => {
    if (task.assigneeId && !task.assigneeMemberId) task.assigneeMemberId = task.assigneeId;
    if (!Array.isArray(task.comments)) task.comments = [];
    if (task.attachment && typeof task.attachment === "string") task.attachment = { type: "link", name: task.attachment, url: task.attachment };
  });
  return next;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function activeAccount() {
  return state.accounts.find((account) => account.id === state.activeAccountId) || null;
}

function accountByEmail(email) {
  return state.accounts.find((account) => account.email.toLowerCase() === String(email).toLowerCase());
}

function accountWorkspaces() {
  const account = activeAccount();
  if (!account) return [];
  const ids = new Set(state.members.filter((member) => member.accountId === account.id).map((member) => member.workspaceId));
  return state.workspaces.filter((workspace) => ids.has(workspace.id));
}

function currentWorkspace() {
  const available = accountWorkspaces();
  let workspace = available.find((item) => item.id === state.currentWorkspaceId);
  if (!workspace) workspace = available[0] || state.workspaces.find((item) => item.id === state.currentWorkspaceId) || null;
  if (workspace) state.currentWorkspaceId = workspace.id;
  return workspace;
}

function workspaceTasks(workspaceId = currentWorkspace()?.id) {
  return state.tasks.filter((task) => task.workspaceId === workspaceId);
}

function workspaceMembers(workspaceId = currentWorkspace()?.id) {
  return state.members.filter((member) => member.workspaceId === workspaceId);
}

function currentWorkspaceMember(workspaceId = currentWorkspace()?.id) {
  const account = activeAccount();
  if (!account) return null;
  return state.members.find((member) => member.workspaceId === workspaceId && member.accountId === account.id) || null;
}

function memberById(id) {
  return state.members.find((member) => member.id === id || member.id === String(id)) || null;
}

function memberName(id) {
  return memberById(id)?.name || "Chưa gán";
}

function canManageWorkspace(workspaceId = currentWorkspace()?.id) {
  return currentWorkspaceMember(workspaceId)?.role === "Trưởng nhóm";
}

function canEditWorkspace(workspaceId = currentWorkspace()?.id) {
  const role = currentWorkspaceMember(workspaceId)?.role;
  return role === "Trưởng nhóm" || role === "Thành viên";
}

function calendarDate() {
  return new Date(state.calendarDate);
}

function setCalendarDate(date) {
  state.calendarDate = formatDateInput(date);
}

function initials(name = "UniTeam") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const text = (parts.length > 1 ? `${parts[0][0]}${parts.at(-1)[0]}` : name.slice(0, 2)).toUpperCase();
  return text || "UT";
}

function avatarUrl(name, customData = "") {
  if (customData) return customData;
  const colors = ["#176b87", "#2f9e66", "#ef8f35", "#7c3aed", "#d34848"];
  const color = colors[Math.abs([...name].reduce((sum, char) => sum + char.charCodeAt(0), 0)) % colors.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="48" fill="${color}"/><text x="50%" y="55%" text-anchor="middle" dominant-baseline="middle" font-family="Arial, sans-serif" font-size="32" font-weight="700" fill="#fff">${escapeHtml(initials(name))}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function memberAvatar(member) {
  if (!member) return avatarUrl("Chưa gán");
  const account = state.accounts.find((item) => item.id === member.accountId);
  return avatarUrl(member.name, account?.avatarData || member.avatarData || "");
}

function formatDate(value) {
  if (!value) return "Chưa đặt";
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function formatDateInput(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatShortDate(date) {
  return new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit" }).format(date);
}

function isOverdue(task) {
  return task.status !== "done" && task.deadline && new Date(task.deadline) < new Date();
}

function isSoon(task) {
  if (task.status === "done" || !task.deadline) return false;
  const diff = new Date(task.deadline) - new Date();
  return diff > 0 && diff <= 24 * 60 * 60 * 1000;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

function browserNotify(message) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  try {
    new Notification("UniTeam", { body: message });
  } catch {
    // Browser notifications are optional; the in-app notification is still saved.
  }
}

function addNotification(message, target = state.currentView, workspaceId = currentWorkspace()?.id || "", taskId = "") {
  const account = activeAccount();
  if (!account) return;
  state.notifications.unshift({
    id: uid("noti"),
    accountId: account.id,
    message,
    read: false,
    target,
    workspaceId,
    taskId,
    createdAt: new Date().toISOString()
  });
  state.notifications = state.notifications.slice(0, 80);
  saveState();
  browserNotify(message);
}

function openApp() {
  const account = activeAccount();
  if (!account) return;
  $("#landing").classList.add("hidden");
  $("#app").classList.remove("hidden");
  ensureAccountHasWorkspace(account);
  startDeadlineWatcher();
  setView(state.currentView || "dashboard");
}

function closeApp() {
  state.activeAccountId = null;
  state.currentView = "dashboard";
  saveState();
  stopDeadlineWatcher();
  $("#landing").classList.remove("hidden");
  $("#app").classList.add("hidden");
}

function ensureAccountHasWorkspace(account) {
  if (accountWorkspaces().length) return;
  const workspace = {
    id: uid("ws"),
    name: "Workspace đầu tiên",
    code: generateCode(),
    description: "Không gian làm việc mới của bạn.",
    createdBy: account.id,
    createdAt: new Date().toISOString()
  };
  state.workspaces.unshift(workspace);
  state.members.unshift(accountToMember(account, workspace.id, "Trưởng nhóm"));
  state.currentWorkspaceId = workspace.id;
  saveState();
}

function accountToMember(account, workspaceId, role = "Thành viên") {
  return {
    id: uid("mem"),
    workspaceId,
    accountId: account.id,
    name: account.name,
    email: account.email,
    studentId: account.studentId || "Chưa cập nhật",
    role
  };
}

function setView(view) {
  const workspace = currentWorkspace();
  if (!workspace && view !== "dashboard" && view !== "profile") view = "dashboard";
  state.currentView = view;
  $$(".view").forEach((node) => node.classList.remove("active"));
  $(`#${view}View`)?.classList.add("active");
  $$(".side-nav button").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  const titles = {
    dashboard: "Tổng quan cá nhân",
    workspace: "Workspace Kanban",
    calendar: "Lịch nhóm",
    members: "Thành viên và phân quyền",
    analytics: "Báo cáo và thống kê",
    profile: "Cài đặt tài khoản"
  };
  $("#pageTitle").textContent = titles[view] || "UniTeam";
  renderAll();
  saveState();
}

function renderAll() {
  renderUser();
  renderWorkspaceLinks();
  renderDashboard();
  renderWorkspace();
  renderCalendar();
  renderMembers();
  renderAnalytics();
  renderProfile();
  renderNotifications();
}

function renderUser() {
  const account = activeAccount();
  if (!account) return;
  $("#userAvatar").src = avatarUrl(account.name, account.avatarData);
  $("#userAvatar").alt = `Avatar ${account.name}`;
}

function renderWorkspaceLinks() {
  const workspaces = accountWorkspaces();
  $("#workspaceLinks").innerHTML = workspaces.map((workspace) => `
    <button class="${workspace.id === state.currentWorkspaceId ? "active" : ""}" data-workspace="${workspace.id}">
      <strong>${escapeHtml(workspace.name)}</strong>
      <span>${escapeHtml(workspace.code)}</span>
    </button>
  `).join("") || `<div class="sidebar-empty">Chưa có workspace</div>`;
}

function renderDashboard() {
  const account = activeAccount();
  if (!account) return;
  const myMemberIds = state.members.filter((member) => member.accountId === account.id).map((member) => member.id);
  const assigned = state.tasks.filter((task) => myMemberIds.includes(task.assigneeMemberId));
  const stats = [
    ["Đang làm", assigned.filter((task) => task.status === "doing").length],
    ["Sắp đến hạn", assigned.filter(isSoon).length],
    ["Đã hoàn thành", assigned.filter((task) => task.status === "done").length],
    ["Trễ hạn", assigned.filter(isOverdue).length]
  ];
  $("#personalStats").innerHTML = stats.map(([label, value]) => `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`).join("");
  renderMyTasks();
}

function renderMyTasks() {
  const account = activeAccount();
  if (!account) return;
  const keyword = ($("#myTaskSearch")?.value || "").toLowerCase();
  const myMemberIds = state.members.filter((member) => member.accountId === account.id).map((member) => member.id);
  const rows = state.tasks
    .filter((task) => myMemberIds.includes(task.assigneeMemberId) && searchableTask(task).includes(keyword))
    .sort((a, b) => new Date(a.deadline || "9999-12-31") - new Date(b.deadline || "9999-12-31"))
    .map((task) => {
      const workspace = state.workspaces.find((item) => item.id === task.workspaceId);
      return `<tr data-task-row="${task.id}">
        <td>${escapeHtml(task.title)}</td>
        <td>${escapeHtml(workspace?.name || "Workspace đã xóa")}</td>
        <td>${priorityTag(task.priority)}</td>
        <td>${formatDate(task.deadline)}</td>
        <td>${statusPill(task)}</td>
      </tr>`;
    });
  $("#myTasksBody").innerHTML = rows.join("") || `<tr><td colspan="5">Không có task phù hợp.</td></tr>`;
}

function searchableTask(task) {
  return `${task.title} ${task.description} ${memberName(task.assigneeMemberId)} ${task.priority} ${statusLabels[task.status]}`.toLowerCase();
}

function priorityTag(priority) {
  const className = { "Trung bình": "Trung", "Thấp": "Thap", "Cao": "Cao" }[priority] || "Trung";
  return `<span class="tag ${className}">${escapeHtml(priority)}</span>`;
}

function statusPill(task) {
  const extra = isOverdue(task) ? " overdue" : isSoon(task) ? " soon" : "";
  const label = isOverdue(task) ? `${statusLabels[task.status]} - trễ hạn` : statusLabels[task.status];
  return `<span class="status-pill ${task.status}${extra}">${escapeHtml(label)}</span>`;
}

function renderWorkspace() {
  const workspace = currentWorkspace();
  if (!workspace) {
    $("#workspaceName").textContent = "Chưa có workspace";
    $("#kanban").innerHTML = "";
    return;
  }
  const members = workspaceMembers();
  $("#workspaceName").textContent = workspace.name;
  $("#memberAvatars").innerHTML = members.map((member) => `<img class="avatar" src="${memberAvatar(member)}" title="${escapeHtml(member.name)}" alt="${escapeHtml(member.name)}">`).join("");
  const keyword = ($("#taskSearch")?.value || "").toLowerCase();
  const priority = $("#priorityFilter")?.value || "all";
  const assignee = $("#assigneeFilter")?.value || "all";
  $("#assigneeFilter").innerHTML = `<option value="all">Tất cả thành viên</option><option value="0">Chưa gán</option>` + members.map((member) => `<option value="${member.id}">${escapeHtml(member.name)}</option>`).join("");
  $("#assigneeFilter").value = [...$("#assigneeFilter").options].some((option) => option.value === assignee) ? assignee : "all";
  const filtered = workspaceTasks().filter((task) => {
    const assigneeMatch = assignee === "all" || (assignee === "0" ? !task.assigneeMemberId : task.assigneeMemberId === assignee);
    return searchableTask(task).includes(keyword)
      && (priority === "all" || task.priority === priority)
      && assigneeMatch;
  });
  $("#kanban").innerHTML = statusOrder.map((status) => {
    const count = filtered.filter((task) => task.status === status).length;
    const cards = filtered.filter((task) => task.status === status).map(taskCard).join("");
    return `<section class="column" data-status="${status}">
      <div class="column-head">
        <h3>${statusLabels[status]}</h3>
        <div class="column-actions">
          <span>${count}</span>
          ${status === "todo" ? `<button class="icon-btn mini" id="quickAddTodo" title="Thêm task">+</button>` : ""}
        </div>
      </div>
      <div class="task-list" data-drop-status="${status}">
        ${cards || `<div class="empty-state">Chưa có task</div>`}
      </div>
    </section>`;
  }).join("");
  const editable = canEditWorkspace();
  $("#addTaskBtn").disabled = !editable;
  $("#editWorkspaceBtn").disabled = !canManageWorkspace();
  $("#deleteWorkspaceBtn").disabled = !canManageWorkspace();
  $("#inviteBtn").disabled = !canManageWorkspace();
}

function taskCard(task) {
  const member = memberById(task.assigneeMemberId);
  const attachment = task.attachment ? `<span class="attachment-chip">Tệp</span>` : "";
  return `<article class="task-card ${isOverdue(task) ? "is-overdue" : ""}" draggable="${canEditWorkspace(task.workspaceId)}" data-task="${task.id}">
    <div class="task-card-head">
      <h4>${escapeHtml(task.title)}</h4>
      ${priorityTag(task.priority)}
    </div>
    <p>${escapeHtml(task.description || "Chưa có mô tả")}</p>
    <div class="task-meta">
      <span>${formatDate(task.deadline)}</span>
      ${attachment}
      <img class="avatar" src="${memberAvatar(member)}" alt="${escapeHtml(memberName(task.assigneeMemberId))}" title="${escapeHtml(memberName(task.assigneeMemberId))}">
    </div>
  </article>`;
}

function renderCalendar() {
  const workspace = currentWorkspace();
  if (!workspace) return;
  const date = calendarDate();
  const title = {
    month: `Tháng ${String(date.getMonth() + 1).padStart(2, "0")}, ${date.getFullYear()}`,
    week: `Tuần ${formatShortDate(startOfWeek(date))} - ${formatShortDate(addDays(startOfWeek(date), 6))}`,
    day: formatDate(date)
  };
  $("#calendarTitle").textContent = title[state.calendarMode];
  const members = workspaceMembers();
  const memberFilter = $("#calendarMemberFilter")?.value || "all";
  $("#calendarMemberFilter").innerHTML = `<option value="all">Tất cả thành viên</option><option value="0">Chưa gán</option>` + members.map((member) => `<option value="${member.id}">${escapeHtml(member.name)}</option>`).join("");
  $("#calendarMemberFilter").value = [...$("#calendarMemberFilter").options].some((option) => option.value === memberFilter) ? memberFilter : "all";
  $$("#calendarMode button").forEach((button) => button.classList.toggle("active", button.dataset.mode === state.calendarMode));
  if (state.calendarMode === "month") renderMonthCalendar();
  if (state.calendarMode === "week") renderWeekCalendar();
  if (state.calendarMode === "day") renderDayCalendar();
}

function filteredCalendarTasks() {
  const memberId = $("#calendarMemberFilter")?.value || "all";
  return workspaceTasks().filter((task) => memberId === "all" || (memberId === "0" ? !task.assigneeMemberId : task.assigneeMemberId === memberId));
}

function renderMonthCalendar() {
  const date = calendarDate();
  const first = new Date(date.getFullYear(), date.getMonth(), 1);
  const startOffset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  let html = dayNames.map((name) => `<div class="day-cell day-heading"><span class="day-label">${name}</span></div>`).join("");
  for (let i = 0; i < startOffset; i++) html += `<div class="day-cell muted-cell"></div>`;
  for (let day = 1; day <= daysInMonth; day++) {
    const dayDate = new Date(date.getFullYear(), date.getMonth(), day, 12, 0);
    const tasks = tasksOnDate(dayDate);
    html += `<div class="day-cell" data-calendar-day="${day}">
      <span class="day-label">${day}</span>
      ${tasks.map(calendarTaskButton).join("")}
    </div>`;
  }
  $("#calendarGrid").className = "calendar-grid";
  $("#calendarGrid").innerHTML = html;
}

function renderWeekCalendar() {
  const firstDay = startOfWeek(calendarDate());
  $("#calendarGrid").className = "calendar-grid week-grid";
  $("#calendarGrid").innerHTML = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(firstDay, index);
    const tasks = tasksOnDate(date);
    return `<div class="day-cell" data-calendar-date="${formatDateInput(date)}">
      <span class="day-label">${dayNames[index]} - ${formatShortDate(date)}</span>
      ${tasks.map(calendarTaskButton).join("") || `<div class="empty-state small">Trống</div>`}
    </div>`;
  }).join("");
}

function renderDayCalendar() {
  const date = calendarDate();
  const tasks = tasksOnDate(date);
  $("#calendarGrid").className = "calendar-grid time-grid";
  $("#calendarGrid").innerHTML = Array.from({ length: 24 }, (_, hour) => {
    const hourTasks = tasks.filter((task) => new Date(task.deadline).getHours() === hour);
    return `<div class="time-slot day-label">${String(hour).padStart(2, "0")}:00</div>
      <div class="time-slot" data-calendar-hour="${hour}">
        ${hourTasks.map(calendarTaskButton).join("")}
      </div>`;
  }).join("");
}

function tasksOnDate(date) {
  return filteredCalendarTasks().filter((task) => {
    if (!task.deadline) return false;
    const deadline = new Date(task.deadline);
    return deadline.getFullYear() === date.getFullYear()
      && deadline.getMonth() === date.getMonth()
      && deadline.getDate() === date.getDate();
  });
}

function calendarTaskButton(task) {
  const className = { "Trung bình": "Trung", "Thấp": "Thap", "Cao": "Cao" }[task.priority] || "Trung";
  return `<button class="task-bar ${className}" draggable="${canEditWorkspace(task.workspaceId)}" data-calendar-task="${task.id}">${escapeHtml(task.title)}</button>`;
}

function startOfWeek(date) {
  const next = new Date(date);
  next.setHours(12, 0, 0, 0);
  next.setDate(next.getDate() - ((next.getDay() + 6) % 7));
  return next;
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function renderMembers() {
  const workspace = currentWorkspace();
  if (!workspace) return;
  const keyword = ($("#memberSearch")?.value || "").toLowerCase();
  const manageable = canManageWorkspace();
  const rows = workspaceMembers()
    .filter((member) => `${member.name} ${member.studentId} ${member.email}`.toLowerCase().includes(keyword))
    .map((member) => `<tr>
      <td><img class="avatar" src="${memberAvatar(member)}" alt=""> <strong>${escapeHtml(member.name)}</strong><br><span>${escapeHtml(member.email || "")}</span></td>
      <td>${escapeHtml(member.studentId)}</td>
      <td>
        <select data-role-member="${member.id}" ${manageable ? "" : "disabled"}>
          ${roleOptions.map((role) => `<option ${role === member.role ? "selected" : ""}>${role}</option>`).join("")}
        </select>
      </td>
      <td class="row-actions">
        <button class="btn soft" data-edit-member="${member.id}" ${manageable ? "" : "disabled"}>Sửa</button>
        <button class="btn ghost danger" data-remove-member="${member.id}" ${manageable ? "" : "disabled"}>Xóa</button>
      </td>
    </tr>`);
  $("#membersBody").innerHTML = rows.join("") || `<tr><td colspan="4">Chưa có thành viên phù hợp.</td></tr>`;
  $("#addMemberBtn").disabled = !manageable;
}

function renderAnalytics() {
  const tasks = workspaceTasks();
  const members = workspaceMembers();
  const done = tasks.filter((task) => task.status === "done").length;
  const doing = tasks.filter((task) => task.status === "doing").length;
  const todo = tasks.filter((task) => task.status === "todo").length;
  const overdue = tasks.filter(isOverdue).length;
  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  $("#donutChart").style.setProperty("--angle", `${percent * 3.6}deg`);
  $("#donePercent").textContent = `${percent}%`;
  $("#healthSummary").innerHTML = [
    ["Tổng số task", tasks.length],
    ["Cần làm", todo],
    ["Đang làm", doing],
    ["Hoàn thành", done],
    ["Trễ hạn", overdue]
  ].map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join("");

  const totalDone = Math.max(1, done);
  $("#analyticsBody").innerHTML = members.map((member) => {
    const assigned = tasks.filter((task) => task.assigneeMemberId === member.id);
    const doneByMember = assigned.filter((task) => task.status === "done").length;
    const denominator = done ? totalDone : Math.max(1, tasks.length);
    const contribution = Math.round(((done ? doneByMember : assigned.length) / denominator) * 100);
    const reviewed = state.reviews.some((review) => review.workspaceId === state.currentWorkspaceId && review.reviewerAccountId === state.activeAccountId && review.revieweeMemberId === member.id);
    return `<tr>
      <td><img class="avatar" src="${memberAvatar(member)}" alt=""> <strong>${escapeHtml(member.name)}</strong></td>
      <td>${doneByMember}/${assigned.length}</td>
      <td><div class="progress" aria-label="${contribution}%"><span style="width:${Math.min(contribution, 100)}%"></span></div> ${contribution}%</td>
      <td><button class="btn ${reviewed ? "ghost" : "soft"}" data-review="${member.id}">${reviewed ? "Đã đánh giá" : "Đánh giá thành viên"}</button></td>
    </tr>`;
  }).join("") || `<tr><td colspan="4">Chưa có dữ liệu thống kê.</td></tr>`;
}

function renderProfile() {
  const account = activeAccount();
  if (!account) return;
  const form = $("#profileForm");
  if (document.activeElement && form.contains(document.activeElement)) return;
  form.elements.name.value = account.name || "";
  form.elements.email.value = account.email || "";
  form.elements.school.value = account.school || "";
  form.elements.major.value = account.major || "";
  form.elements.studentId.value = account.studentId || "";
  const preview = $("#avatarPreview");
  if (preview) preview.src = avatarUrl(account.name, account.avatarData);
}

function accountNotifications() {
  const account = activeAccount();
  if (!account) return [];
  return state.notifications.filter((item) => item.accountId === account.id);
}

function renderNotifications() {
  const notifications = accountNotifications();
  const unread = notifications.filter((item) => !item.read).length;
  $("#notificationCount").textContent = unread;
  $("#notificationCount").classList.toggle("hidden", unread === 0);
  const browserButton = ("Notification" in window && Notification.permission === "default")
    ? `<button class="link-btn" id="enableBrowserNoti" type="button">Bật thông báo trình duyệt</button>`
    : "";
  $("#notificationMenu").innerHTML = `
    <div class="dropdown-head">
      <strong>Thông báo</strong>
      <button class="link-btn" id="markAllReadBtn" type="button">Đánh dấu đã đọc</button>
    </div>
    ${browserButton}
    ${notifications.slice(0, 8).map((item) => `<button class="${item.read ? "" : "unread"}" data-notification="${item.id}">
      ${escapeHtml(item.message)}
      <span>${formatDate(item.createdAt)}</span>
    </button>`).join("") || `<div class="empty-state small">Chưa có thông báo</div>`}
  `;
}

function openAuth(mode) {
  $("#authTitle").textContent = mode === "login" ? "Đăng nhập UniTeam" : "Đăng ký tài khoản";
  $("#authBody").innerHTML = mode === "login" ? loginForm() : registerForm();
  $("#authDialog").showModal();
}

function loginForm() {
  return `
    <label>Email<input id="loginEmail" type="email" value="minhanh@student.edu.vn" autocomplete="email"></label>
    <label>Mật khẩu<input id="loginPassword" type="password" value="123456" autocomplete="current-password"></label>
    <button class="btn primary" type="button" id="loginSubmit">Đăng nhập</button>
    <button class="google-btn" type="button" id="googleLogin"><span>G</span>Đăng nhập bằng Google</button>
    <p class="auth-note">Google OAuth chạy thật khi cấu hình <code>window.UNITEAM_GOOGLE_CLIENT_ID</code>. App không tự giả lập tài khoản Google.</p>
  `;
}

function registerForm() {
  return `
    <label>Họ và tên<input id="registerName" autocomplete="name" required></label>
    <label>Email<input id="registerEmail" type="email" autocomplete="email" required></label>
    <label>Mật khẩu<input id="registerPassword" type="password" autocomplete="new-password" required></label>
    <label>Nhập lại mật khẩu<input id="registerConfirm" type="password" autocomplete="new-password" required></label>
    <label class="check"><input id="terms" type="checkbox"> Tôi đồng ý với điều khoản sử dụng</label>
    <button class="btn primary" type="button" id="registerSubmit">Tạo tài khoản</button>
    <p class="auth-note">Tài khoản được lưu trong trình duyệt hiện tại để app dùng được ngay mà không cần server.</p>
  `;
}

function loginAccount(account, provider = "local") {
  state.activeAccountId = account.id;
  account.provider = provider;
  saveState();
  $("#authDialog").close();
  openApp();
}

function createAccount({ name, email, password, provider = "local" }) {
  const account = {
    id: uid("acc"),
    name,
    email,
    password,
    school: "",
    major: "",
    studentId: "",
    avatarData: "",
    provider
  };
  state.accounts.push(account);
  state.activeAccountId = account.id;
  const workspace = {
    id: uid("ws"),
    name: "Project học tập đầu tiên",
    code: generateCode(),
    description: "Workspace được tạo khi đăng ký tài khoản.",
    createdBy: account.id,
    createdAt: new Date().toISOString()
  };
  state.workspaces.unshift(workspace);
  state.members.unshift(accountToMember(account, workspace.id, "Trưởng nhóm"));
  state.currentWorkspaceId = workspace.id;
  addNotification("Chào mừng bạn đến với UniTeam. Hãy hoàn tất hồ sơ cá nhân.", "profile", workspace.id);
  saveState();
  $("#authDialog").close();
  openApp();
  setView("profile");
}

function ensureGoogleScript() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) {
      resolve();
      return;
    }
    const existing = document.querySelector("script[data-google-identity]");
    if (existing) {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", reject, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.dataset.googleIdentity = "true";
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

async function startGoogleLogin() {
  const clientId = window.UNITEAM_GOOGLE_CLIENT_ID;
  if (!clientId) {
    showToast("Chưa cấu hình Google Client ID thật.");
    return;
  }
  try {
    await ensureGoogleScript();
    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: (response) => {
        const payload = parseJwt(response.credential);
        if (!payload?.email) {
          showToast("Không đọc được thông tin tài khoản Google.");
          return;
        }
        let account = accountByEmail(payload.email);
        if (!account) {
          account = {
            id: uid("acc"),
            name: payload.name || payload.email.split("@")[0],
            email: payload.email,
            password: "",
            school: "",
            major: "",
            studentId: "",
            avatarData: payload.picture || "",
            provider: "google"
          };
          state.accounts.push(account);
        }
        loginAccount(account, "google");
        showToast("Đăng nhập Google thành công.");
      }
    });
    window.google.accounts.id.prompt();
  } catch {
    showToast("Không tải được Google Identity Services.");
  }
}

function parseJwt(token) {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(decodeURIComponent(atob(base64).split("").map((char) => `%${("00" + char.charCodeAt(0).toString(16)).slice(-2)}`).join("")));
  } catch {
    return null;
  }
}

function openTask(taskId) {
  const task = state.tasks.find((item) => item.id === taskId || item.id === String(taskId));
  if (!task) return;
  if (task.workspaceId !== state.currentWorkspaceId) state.currentWorkspaceId = task.workspaceId;
  const form = $("#taskForm");
  const fields = form.elements;
  fields.taskId.value = task.id;
  fields.title.value = task.title;
  fields.description.value = task.description || "";
  fields.assignee.innerHTML = `<option value="">Chưa có người phụ trách</option>` + workspaceMembers(task.workspaceId).map((member) => `<option value="${member.id}">${escapeHtml(member.name)}</option>`).join("");
  fields.assignee.value = task.assigneeMemberId || "";
  fields.deadline.value = task.deadline || "";
  fields.priority.value = task.priority;
  fields.status.value = task.status;
  fields.attachment.value = task.attachment?.type === "link" ? task.attachment.url : "";
  if (fields.attachmentFile) fields.attachmentFile.value = "";
  fields.comment.value = "";
  renderAttachmentPreview(task);
  renderComments(task);
  const editable = canEditWorkspace(task.workspaceId);
  [...form.elements].forEach((field) => {
    if (field.name !== "taskId" && field.type !== "button") field.disabled = !editable;
  });
  $("#deleteTaskBtn").disabled = !editable;
  $("#taskDialog").showModal();
}

function renderAttachmentPreview(task) {
  const target = $("#attachmentPreview");
  if (!target) return;
  if (!task.attachment) {
    target.innerHTML = `<div class="empty-state small">Chưa có tệp hoặc link đính kèm.</div>`;
    return;
  }
  const href = task.attachment.url || task.attachment.data || "#";
  target.innerHTML = `<a class="file-link" href="${href}" target="_blank" rel="noreferrer">${escapeHtml(task.attachment.name || "Mở đính kèm")}</a>`;
}

function renderComments(task) {
  $("#commentList").innerHTML = task.comments.length
    ? task.comments.map((comment) => `<div><strong>${escapeHtml(comment.author)}</strong><p>${escapeHtml(comment.body)}</p><span>${formatDate(comment.createdAt)}</span></div>`).join("")
    : `<div class="empty-state small">Chưa có bình luận.</div>`;
}

function openSimple(title, body, onSubmit) {
  $("#simpleTitle").textContent = title;
  $("#simpleBody").innerHTML = body;
  simpleSubmitHandler = onSubmit;
  $("#simpleDialog").showModal();
}

function createTask(prefill = {}) {
  const workspace = currentWorkspace();
  if (!workspace) return showToast("Bạn cần tạo workspace trước.");
  if (!canEditWorkspace()) return showToast("Vai trò hiện tại không được chỉnh sửa task.");
  const task = {
    id: uid("task"),
    workspaceId: workspace.id,
    title: prefill.title || "Task mới",
    description: "",
    status: prefill.status || "todo",
    priority: prefill.priority || "Trung bình",
    assigneeMemberId: currentWorkspaceMember()?.id || "",
    deadline: formatDateInput(addDays(new Date(), 1)),
    completedAt: "",
    attachment: null,
    comments: []
  };
  state.tasks.unshift(task);
  addNotification(`Đã tạo task ${task.title}.`, "workspace", workspace.id, task.id);
  saveState();
  renderAll();
  openTask(task.id);
}

function generateCode() {
  let code = "";
  do {
    code = Math.random().toString(36).slice(2, 8).toUpperCase();
  } while (state.workspaces.some((workspace) => workspace.code === code));
  return code;
}

function workspaceForm(workspace = {}) {
  return `
    <label>Tên workspace<input id="workspaceTitle" value="${escapeHtml(workspace.name || "Môn học mới")}" required></label>
    <label>Mô tả<textarea id="workspaceDesc" rows="3">${escapeHtml(workspace.description || "Project học tập")}</textarea></label>
  `;
}

function memberForm(member = {}) {
  return `
    <label>Họ tên<input id="memberNameInput" value="${escapeHtml(member.name || "")}" required></label>
    <label>Email<input id="memberEmailInput" type="email" value="${escapeHtml(member.email || "")}"></label>
    <label>MSSV<input id="memberIdInput" value="${escapeHtml(member.studentId || "")}" required></label>
    <label>Vai trò<select id="memberRoleInput">${roleOptions.map((role) => `<option ${role === member.role ? "selected" : ""}>${role}</option>`).join("")}</select></label>
  `;
}

function reviewForm(member) {
  return `
    <p><strong>${escapeHtml(member.name)}</strong></p>
    <label>Độ hoàn thiện bài tập<input id="scoreQuality" type="range" min="1" max="5" value="4"></label>
    <label>Đúng hạn<input id="scoreDeadline" type="range" min="1" max="5" value="4"></label>
    <label>Tinh thần phối hợp<input id="scoreTeam" type="range" min="1" max="5" value="5"></label>
    <label>Nhận xét<textarea id="reviewNote" rows="3" placeholder="Nhận xét ngắn gọn, công tâm"></textarea></label>
    <p class="auth-note">Đánh giá của bạn được lưu ẩn danh ở mức hiển thị cho nhóm.</p>
  `;
}

function exportReport() {
  const workspace = currentWorkspace();
  const tasks = workspaceTasks();
  const rows = [["Workspace", workspace.name], [], ["Thành viên", "Số task", "Hoàn thành", "Trễ hạn", "Đóng góp (%)"]];
  const totalDone = Math.max(1, tasks.filter((task) => task.status === "done").length);
  workspaceMembers().forEach((member) => {
    const assigned = tasks.filter((task) => task.assigneeMemberId === member.id);
    const done = assigned.filter((task) => task.status === "done").length;
    const overdue = assigned.filter(isOverdue).length;
    rows.push([member.name, assigned.length, done, overdue, Math.round((done / totalDone) * 100)]);
  });
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${workspace.name}-bao-cao.csv`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("Đã xuất báo cáo CSV.");
}

function fileToData(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve(null);
      return;
    }
    if (file.size > maxStoredFileSize) {
      reject(new Error("File vượt quá 850KB. Hãy dùng link Drive cho tệp lớn."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve({ type: "file", name: file.name, url: reader.result });
    reader.onerror = () => reject(new Error("Không đọc được file."));
    reader.readAsDataURL(file);
  });
}

function startDeadlineWatcher() {
  stopDeadlineWatcher();
  checkDeadlineReminders();
  deadlineTimer = setInterval(checkDeadlineReminders, 60 * 1000);
}

function stopDeadlineWatcher() {
  if (deadlineTimer) clearInterval(deadlineTimer);
  deadlineTimer = null;
}

function checkDeadlineReminders() {
  const account = activeAccount();
  if (!account) return;
  const myMemberIds = state.members.filter((member) => member.accountId === account.id).map((member) => member.id);
  const now = Date.now();
  state.tasks.forEach((task) => {
    if (task.status === "done" || !task.deadline || !myMemberIds.includes(task.assigneeMemberId)) return;
    const diff = new Date(task.deadline).getTime() - now;
    const checkpoints = [
      { key: "24h", limit: 24 * 60 * 60 * 1000, min: 2 * 60 * 60 * 1000, text: "còn dưới 24 giờ" },
      { key: "2h", limit: 2 * 60 * 60 * 1000, min: 0, text: "còn dưới 2 giờ" },
      { key: "late", limit: 0, min: -Infinity, text: "đã trễ hạn" }
    ];
    checkpoints.forEach((checkpoint) => {
      const shouldSend = checkpoint.key === "late" ? diff < 0 : diff <= checkpoint.limit && diff > checkpoint.min;
      const logKey = `${account.id}:${task.id}:${checkpoint.key}`;
      if (!shouldSend || state.reminderLog.includes(logKey)) return;
      state.reminderLog.push(logKey);
      addNotification(`Task ${task.title} ${checkpoint.text}.`, "calendar", task.workspaceId, task.id);
    });
  });
  saveState();
  renderNotifications();
}

document.addEventListener("click", (event) => {
  const closeButton = event.target.closest(".close");
  if (closeButton) {
    closeButton.closest("dialog")?.close();
    return;
  }

  const authButton = event.target.closest("[data-open-auth]");
  if (authButton) openAuth(authButton.dataset.openAuth);

  const viewButton = event.target.closest("[data-view]");
  if (viewButton && !viewButton.matches("[data-open-auth]")) setView(viewButton.dataset.view);

  const workspaceButton = event.target.closest("[data-workspace]");
  if (workspaceButton) {
    state.currentWorkspaceId = workspaceButton.dataset.workspace;
    setView("workspace");
  }

  if (event.target.id === "googleLogin") startGoogleLogin();

  if (event.target.id === "loginSubmit") {
    const email = $("#loginEmail")?.value.trim();
    const password = $("#loginPassword")?.value;
    const account = accountByEmail(email || "");
    if (!account || account.password !== password) {
      showToast("Email hoặc mật khẩu không đúng.");
      return;
    }
    loginAccount(account, "local");
    showToast("Đăng nhập thành công.");
  }

  if (event.target.id === "registerSubmit") {
    const name = $("#registerName").value.trim();
    const email = $("#registerEmail").value.trim().toLowerCase();
    const password = $("#registerPassword").value;
    if (!name || !email || !email.includes("@")) return showToast("Vui lòng nhập họ tên và email hợp lệ.");
    if (accountByEmail(email)) return showToast("Email này đã có tài khoản.");
    if (password.length < 6) return showToast("Mật khẩu cần có ít nhất 6 ký tự.");
    if (password !== $("#registerConfirm").value) return showToast("Mật khẩu nhập lại không khớp.");
    if (!$("#terms").checked) return showToast("Bạn cần đồng ý với điều khoản sử dụng.");
    createAccount({ name, email, password });
    showToast("Đăng ký thành công. Hãy hoàn tất hồ sơ.");
  }

  if (event.target.closest("#notificationBtn")) {
    $("#notificationMenu").classList.toggle("hidden");
  }

  if (event.target.id === "enableBrowserNoti") {
    Notification.requestPermission().then(() => {
      renderNotifications();
      showToast(Notification.permission === "granted" ? "Đã bật thông báo trình duyệt." : "Trình duyệt chưa cấp quyền thông báo.");
    });
  }

  if (event.target.id === "markAllReadBtn") {
    accountNotifications().forEach((item) => { item.read = true; });
    saveState();
    renderNotifications();
  }

  const notificationButton = event.target.closest("[data-notification]");
  if (notificationButton) {
    const notification = state.notifications.find((item) => item.id === notificationButton.dataset.notification);
    if (notification) {
      notification.read = true;
      if (notification.workspaceId) state.currentWorkspaceId = notification.workspaceId;
      saveState();
      setView(notification.target || "dashboard");
      if (notification.taskId) openTask(notification.taskId);
    }
  }

  const taskRow = event.target.closest("[data-task-row]");
  const taskCardNode = event.target.closest("[data-task]");
  const calendarTask = event.target.closest("[data-calendar-task]");
  if (taskRow) openTask(taskRow.dataset.taskRow);
  if (taskCardNode) openTask(taskCardNode.dataset.task);
  if (calendarTask) openTask(calendarTask.dataset.calendarTask);

  if (event.target.id === "addTaskBtn" || event.target.id === "quickAddTodo") createTask({ status: "todo" });

  if (event.target.id === "newWorkspaceBtn") {
    openSimple("Tạo workspace", workspaceForm(), () => {
      const account = activeAccount();
      const workspace = {
        id: uid("ws"),
        name: $("#workspaceTitle").value.trim() || "Workspace mới",
        code: generateCode(),
        description: $("#workspaceDesc").value.trim(),
        createdBy: account.id,
        createdAt: new Date().toISOString()
      };
      state.workspaces.push(workspace);
      state.members.push(accountToMember(account, workspace.id, "Trưởng nhóm"));
      state.currentWorkspaceId = workspace.id;
      addNotification(`Đã tạo workspace ${workspace.name}.`, "workspace", workspace.id);
      setView("workspace");
      showToast("Đã tạo workspace mới.");
    });
  }

  if (event.target.id === "editWorkspaceBtn") {
    if (!canManageWorkspace()) return showToast("Chỉ trưởng nhóm được sửa workspace.");
    const workspace = currentWorkspace();
    openSimple("Sửa workspace", workspaceForm(workspace), () => {
      workspace.name = $("#workspaceTitle").value.trim() || workspace.name;
      workspace.description = $("#workspaceDesc").value.trim();
      addNotification(`Đã cập nhật workspace ${workspace.name}.`, "workspace", workspace.id);
      renderAll();
      saveState();
      showToast("Đã cập nhật workspace.");
    });
  }

  if (event.target.id === "deleteWorkspaceBtn") {
    if (!canManageWorkspace()) return showToast("Chỉ trưởng nhóm được xóa workspace.");
    const workspace = currentWorkspace();
    if (accountWorkspaces().length === 1) return showToast("Cần giữ lại ít nhất một workspace.");
    openSimple("Xóa workspace", `<p>Bạn có chắc muốn xóa <strong>${escapeHtml(workspace.name)}</strong> và toàn bộ task bên trong?</p>`, () => {
      state.workspaces = state.workspaces.filter((item) => item.id !== workspace.id);
      state.members = state.members.filter((member) => member.workspaceId !== workspace.id);
      state.tasks = state.tasks.filter((task) => task.workspaceId !== workspace.id);
      state.currentWorkspaceId = accountWorkspaces()[0]?.id || "";
      addNotification(`Đã xóa workspace ${workspace.name}.`, "dashboard");
      setView("dashboard");
    });
  }

  if (event.target.id === "joinWorkspaceBtn") {
    openSimple("Tham gia nhóm", `<label>Mã hoặc đường link<input id="joinCode" value="${escapeHtml(currentWorkspace()?.code || "")}" required></label>`, () => {
      const account = activeAccount();
      const code = $("#joinCode").value.trim().split("/").pop().toUpperCase();
      const workspace = state.workspaces.find((item) => item.code === code);
      if (!workspace) {
        showToast("Không tìm thấy mã workspace.");
        return false;
      }
      const existed = state.members.some((member) => member.workspaceId === workspace.id && member.accountId === account.id);
      if (!existed) state.members.push(accountToMember(account, workspace.id, "Thành viên"));
      state.currentWorkspaceId = workspace.id;
      addNotification(`Đã tham gia workspace ${workspace.name}.`, "workspace", workspace.id);
      setView("workspace");
      showToast(`Đã vào ${workspace.name}.`);
    });
  }

  if (event.target.id === "inviteBtn") {
    if (!canManageWorkspace()) return showToast("Chỉ trưởng nhóm được mời thành viên.");
    const workspace = currentWorkspace();
    const link = `${location.origin}${location.pathname}#join=${workspace.code}`;
    openSimple("Mời thành viên", `<p>Mã mời: <strong>${workspace.code}</strong></p><p class="invite-link">${escapeHtml(link)}</p>`, () => {
      navigator.clipboard?.writeText(link);
      showToast("Đã sao chép lời mời.");
    });
  }

  if (event.target.id === "addMemberBtn") {
    if (!canManageWorkspace()) return showToast("Chỉ trưởng nhóm được thêm thành viên.");
    openSimple("Thêm thành viên", memberForm(), () => {
      const member = {
        id: uid("mem"),
        workspaceId: state.currentWorkspaceId,
        accountId: accountByEmail($("#memberEmailInput").value.trim())?.id || "",
        name: $("#memberNameInput").value.trim(),
        email: $("#memberEmailInput").value.trim(),
        studentId: $("#memberIdInput").value.trim(),
        role: $("#memberRoleInput").value
      };
      if (!member.name || !member.studentId) {
        showToast("Vui lòng nhập họ tên và MSSV.");
        return false;
      }
      state.members.push(member);
      addNotification(`Đã thêm ${member.name} vào workspace.`, "members", state.currentWorkspaceId);
      renderAll();
      saveState();
      showToast("Đã thêm thành viên.");
    });
  }

  const editMemberBtn = event.target.closest("[data-edit-member]");
  if (editMemberBtn) {
    if (!canManageWorkspace()) return showToast("Chỉ trưởng nhóm được sửa thành viên.");
    const member = memberById(editMemberBtn.dataset.editMember);
    openSimple("Sửa thành viên", memberForm(member), () => {
      member.name = $("#memberNameInput").value.trim() || member.name;
      member.email = $("#memberEmailInput").value.trim();
      member.studentId = $("#memberIdInput").value.trim() || member.studentId;
      member.role = $("#memberRoleInput").value;
      member.accountId = accountByEmail(member.email)?.id || member.accountId;
      renderAll();
      saveState();
      showToast("Đã cập nhật thành viên.");
    });
  }

  const removeBtn = event.target.closest("[data-remove-member]");
  if (removeBtn) {
    if (!canManageWorkspace()) return showToast("Chỉ trưởng nhóm được xóa thành viên.");
    const member = memberById(removeBtn.dataset.removeMember);
    if (member?.accountId === state.activeAccountId) return showToast("Không thể xóa tài khoản đang đăng nhập.");
    openSimple("Xóa thành viên", `<p>Bạn có chắc muốn xóa <strong>${escapeHtml(member.name)}</strong> khỏi workspace?</p>`, () => {
      state.members = state.members.filter((item) => item.id !== member.id);
      state.tasks.forEach((task) => { if (task.assigneeMemberId === member.id) task.assigneeMemberId = ""; });
      addNotification(`Đã xóa ${member.name} khỏi workspace.`, "members", state.currentWorkspaceId);
      renderAll();
      saveState();
      showToast("Đã xóa thành viên và chuyển task về chưa gán.");
    });
  }

  const reviewBtn = event.target.closest("[data-review]");
  if (reviewBtn) {
    const member = memberById(reviewBtn.dataset.review);
    openSimple("Đánh giá thành viên", reviewForm(member), () => {
      const existingIndex = state.reviews.findIndex((review) => review.workspaceId === state.currentWorkspaceId && review.reviewerAccountId === state.activeAccountId && review.revieweeMemberId === member.id);
      const review = {
        id: existingIndex >= 0 ? state.reviews[existingIndex].id : uid("review"),
        workspaceId: state.currentWorkspaceId,
        reviewerAccountId: state.activeAccountId,
        revieweeMemberId: member.id,
        quality: Number($("#scoreQuality").value),
        deadline: Number($("#scoreDeadline").value),
        teamwork: Number($("#scoreTeam").value),
        note: $("#reviewNote").value.trim(),
        createdAt: new Date().toISOString()
      };
      if (existingIndex >= 0) state.reviews[existingIndex] = review;
      else state.reviews.push(review);
      addNotification(`Đã gửi đánh giá ẩn danh cho ${member.name}.`, "analytics", state.currentWorkspaceId);
      renderAnalytics();
      saveState();
      showToast("Đã gửi đánh giá ẩn danh.");
    });
  }

  if (event.target.id === "exportReportBtn") exportReport();

  if (event.target.id === "deleteTaskBtn") {
    const taskId = $("#taskForm").elements.taskId.value;
    const task = state.tasks.find((item) => item.id === taskId);
    if (!task || !canEditWorkspace(task.workspaceId)) return showToast("Bạn không có quyền xóa task.");
    $("#taskDialog").close();
    openSimple("Xóa task", `<p>Bạn có chắc muốn xóa <strong>${escapeHtml(task.title)}</strong>?</p>`, () => {
      state.tasks = state.tasks.filter((item) => item.id !== taskId);
      addNotification(`Đã xóa task ${task.title}.`, "workspace", task.workspaceId);
      renderAll();
      saveState();
      showToast("Đã xóa task.");
    });
  }

  if (event.target.id === "resetDemoBtn") {
    openSimple("Khôi phục dữ liệu mẫu", `<p>Toàn bộ dữ liệu UniTeam đang lưu trong trình duyệt sẽ được đưa về trạng thái ban đầu.</p>`, () => {
      const authenticated = !!state.activeAccountId;
      state = defaultState();
      if (authenticated) state.activeAccountId = seedIds.account;
      saveState();
      if (authenticated) openApp();
      showToast("Đã khôi phục dữ liệu mẫu.");
    });
  }

  if (event.target.id === "logoutBtn") {
    closeApp();
    showToast("Đã đăng xuất.");
  }
});

$("#simpleForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!simpleSubmitHandler) {
    $("#simpleDialog").close();
    return;
  }
  const result = simpleSubmitHandler();
  if (result === false) return;
  simpleSubmitHandler = null;
  $("#simpleDialog").close();
  saveState();
});

document.addEventListener("input", (event) => {
  if (["myTaskSearch", "taskSearch", "priorityFilter", "assigneeFilter", "memberSearch", "calendarMemberFilter"].includes(event.target.id)) renderAll();
});

document.addEventListener("change", async (event) => {
  if (["priorityFilter", "assigneeFilter", "calendarMemberFilter"].includes(event.target.id)) renderAll();

  const roleSelect = event.target.closest("[data-role-member]");
  if (roleSelect) {
    if (!canManageWorkspace()) return showToast("Chỉ trưởng nhóm được đổi vai trò.");
    const member = memberById(roleSelect.dataset.roleMember);
    member.role = roleSelect.value;
    addNotification(`${member.name} đã được cập nhật vai trò ${member.role}.`, "members", state.currentWorkspaceId);
    renderMembers();
    saveState();
    showToast("Đã cập nhật vai trò.");
  }

  if (event.target.name === "avatar" && event.target.files?.[0]) {
    const account = activeAccount();
    try {
      const data = await fileToData(event.target.files[0]);
      account.avatarData = data.url;
      const preview = $("#avatarPreview");
      if (preview) preview.src = avatarUrl(account.name, account.avatarData);
      renderAll();
      saveState();
      showToast("Đã cập nhật ảnh đại diện.");
    } catch (error) {
      showToast(error.message);
    }
  }
});

document.addEventListener("dragstart", (event) => {
  const card = event.target.closest("[data-task], [data-calendar-task]");
  if (!card) return;
  const taskId = card.dataset.task || card.dataset.calendarTask;
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task || !canEditWorkspace(task.workspaceId)) {
    event.preventDefault();
    showToast("Vai trò hiện tại không được kéo thả task.");
    return;
  }
  event.dataTransfer.setData("text/plain", taskId);
});

document.addEventListener("dragover", (event) => {
  if (event.target.closest("[data-drop-status], [data-calendar-day], [data-calendar-date], [data-calendar-hour]")) event.preventDefault();
});

document.addEventListener("drop", (event) => {
  const taskId = event.dataTransfer.getData("text/plain");
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task || !canEditWorkspace(task.workspaceId)) return;
  const dropStatus = event.target.closest("[data-drop-status]");
  const dropDate = event.target.closest("[data-calendar-date], [data-calendar-day]");
  const dropHour = event.target.closest("[data-calendar-hour]");
  if (dropStatus) {
    task.status = dropStatus.dataset.dropStatus;
    task.completedAt = task.status === "done" ? new Date().toISOString() : "";
    addNotification(`Đã chuyển ${task.title} sang ${statusLabels[task.status]}.`, "workspace", task.workspaceId, task.id);
    renderAll();
    saveState();
    showToast("Đã cập nhật trạng thái task.");
  }
  if (dropDate) {
    const old = new Date(task.deadline || new Date());
    const explicit = dropDate.dataset.calendarDate
      ? new Date(dropDate.dataset.calendarDate)
      : new Date(calendarDate().getFullYear(), calendarDate().getMonth(), Number(dropDate.dataset.calendarDay), 12, 0);
    const next = new Date(explicit.getFullYear(), explicit.getMonth(), explicit.getDate(), old.getHours(), old.getMinutes());
    task.deadline = formatDateInput(next);
    addNotification(`Đã đổi deadline của ${task.title}.`, "calendar", task.workspaceId, task.id);
    renderAll();
    saveState();
    showToast("Đã đổi deadline trên lịch.");
  }
  if (dropHour) {
    const old = calendarDate();
    const next = new Date(old.getFullYear(), old.getMonth(), old.getDate(), Number(dropHour.dataset.calendarHour), 0);
    task.deadline = formatDateInput(next);
    addNotification(`Đã đổi giờ deadline của ${task.title}.`, "calendar", task.workspaceId, task.id);
    renderAll();
    saveState();
    showToast("Đã đổi giờ deadline.");
  }
});

$("#taskForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = form.elements;
  const task = state.tasks.find((item) => item.id === fields.taskId.value);
  if (!task) return;
  if (!canEditWorkspace(task.workspaceId)) return showToast("Bạn không có quyền sửa task.");
  const oldStatus = task.status;
  task.title = fields.title.value.trim() || "Task chưa đặt tên";
  task.description = fields.description.value.trim();
  task.assigneeMemberId = fields.assignee.value;
  task.deadline = fields.deadline.value;
  task.priority = fields.priority.value;
  task.status = fields.status.value;
  task.completedAt = task.status === "done" ? (task.completedAt || new Date().toISOString()) : "";
  const link = fields.attachment.value.trim();
  const file = fields.attachmentFile?.files?.[0] || null;
  try {
    if (file) task.attachment = await fileToData(file);
    else if (link) task.attachment = { type: "link", name: link, url: link };
  } catch (error) {
    showToast(error.message);
    return;
  }
  if (fields.comment.value.trim()) {
    task.comments.push({
      id: uid("cmt"),
      author: activeAccount().name,
      body: fields.comment.value.trim(),
      createdAt: new Date().toISOString()
    });
  }
  if (oldStatus !== task.status) addNotification(`${task.title} đã chuyển sang ${statusLabels[task.status]}.`, "workspace", task.workspaceId, task.id);
  $("#taskDialog").close();
  renderAll();
  saveState();
  showToast("Đã lưu chi tiết công việc.");
});

$("#profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const account = activeAccount();
  const form = event.currentTarget;
  const fields = form.elements;
  const nextEmail = fields.email.value.trim().toLowerCase();
  if (!nextEmail || !nextEmail.includes("@")) {
    showToast("Vui lòng nhập email hợp lệ.");
    return;
  }
  if (fields.newPassword.value && fields.newPassword.value !== fields.confirmPassword.value) {
    showToast("Mật khẩu mới không khớp.");
    return;
  }
  if (fields.newPassword.value) {
    if (account.password && fields.oldPassword.value !== account.password) {
      showToast("Mật khẩu cũ không đúng.");
      return;
    }
    if (fields.newPassword.value.length < 6) {
      showToast("Mật khẩu mới cần có ít nhất 6 ký tự.");
      return;
    }
    account.password = fields.newPassword.value;
    account.provider = "local";
  }
  const oldEmail = account.email;
  if (oldEmail !== nextEmail && state.accounts.some((item) => item.id !== account.id && item.email.toLowerCase() === nextEmail)) {
    showToast("Email này đã thuộc tài khoản khác.");
    return;
  }
  account.name = fields.name.value.trim() || account.name;
  account.email = nextEmail;
  account.school = fields.school.value.trim();
  account.major = fields.major.value.trim();
  account.studentId = fields.studentId.value.trim();
  state.members.filter((member) => member.accountId === account.id).forEach((member) => {
    member.name = account.name;
    member.email = account.email;
    member.studentId = account.studentId || member.studentId;
  });
  fields.oldPassword.value = "";
  fields.newPassword.value = "";
  fields.confirmPassword.value = "";
  renderAll();
  saveState();
  showToast("Cập nhật tài khoản thành công.");
});

$("#prevMonth").addEventListener("click", () => {
  const date = calendarDate();
  if (state.calendarMode === "month") date.setMonth(date.getMonth() - 1);
  if (state.calendarMode === "week") date.setDate(date.getDate() - 7);
  if (state.calendarMode === "day") date.setDate(date.getDate() - 1);
  setCalendarDate(date);
  renderCalendar();
  saveState();
});

$("#nextMonth").addEventListener("click", () => {
  const date = calendarDate();
  if (state.calendarMode === "month") date.setMonth(date.getMonth() + 1);
  if (state.calendarMode === "week") date.setDate(date.getDate() + 7);
  if (state.calendarMode === "day") date.setDate(date.getDate() + 1);
  setCalendarDate(date);
  renderCalendar();
  saveState();
});

$("#calendarMode").addEventListener("click", (event) => {
  const button = event.target.closest("[data-mode]");
  if (!button) return;
  state.calendarMode = button.dataset.mode;
  renderCalendar();
  saveState();
});

function handleJoinHash() {
  const match = location.hash.match(/join=([A-Za-z0-9]+)/);
  if (!match || !activeAccount()) return;
  const workspace = state.workspaces.find((item) => item.code === match[1].toUpperCase());
  const account = activeAccount();
  if (workspace && !state.members.some((member) => member.workspaceId === workspace.id && member.accountId === account.id)) {
    state.members.push(accountToMember(account, workspace.id, "Thành viên"));
    state.currentWorkspaceId = workspace.id;
    addNotification(`Đã tham gia workspace ${workspace.name}.`, "workspace", workspace.id);
    history.replaceState(null, "", location.pathname);
    setView("workspace");
  }
}

if (state.activeAccountId && activeAccount()) {
  openApp();
  handleJoinHash();
} else {
  renderNotifications();
}
