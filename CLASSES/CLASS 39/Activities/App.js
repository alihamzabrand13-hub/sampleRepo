// Fixed Admin Credentials
const ADMIN_EMAIL = "admin@society.com";
const ADMIN_PASS = "admin123";

// Initial Data from localStorage
let roles = JSON.parse(localStorage.getItem('roles')) || ['User', 'Technician', 'Security'];
let departments = JSON.parse(localStorage.getItem('departments')) || ['Electrical', 'Plumbing', 'Security'];
let users = JSON.parse(localStorage.getItem('users')) || [];
let tickets = JSON.parse(localStorage.getItem('tickets')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Initialize App on Load
window.onload = () => {
  populateDropdowns();
  checkSession();
  registerSW();
};

function saveData() {
  localStorage.setItem('roles', JSON.stringify(roles));
  localStorage.setItem('departments', JSON.stringify(departments));
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('tickets', JSON.stringify(tickets));
}

// --- NAVIGATION & AUTH TABS ---
function switchAuthTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('user-login-form').classList.add('hidden');
  document.getElementById('admin-login-form').classList.add('hidden');
  document.getElementById('register-form').classList.add('hidden');

  if (tab === 'user-login') {
    document.querySelectorAll('.tab-btn')[0].classList.add('active');
    document.getElementById('user-login-form').classList.remove('hidden');
  } else if (tab === 'admin-login') {
    document.querySelectorAll('.tab-btn')[1].classList.add('active');
    document.getElementById('admin-login-form').classList.remove('hidden');
  } else {
    document.querySelectorAll('.tab-btn')[2].classList.add('active');
    document.getElementById('register-form').classList.remove('hidden');
  }
}

function checkSession() {
  const authScreen = document.getElementById('auth-screen');
  const adminScreen = document.getElementById('admin-screen');
  const userScreen = document.getElementById('user-screen');
  const logoutBtn = document.getElementById('logout-btn');

  authScreen.classList.add('hidden');
  adminScreen.classList.add('hidden');
  userScreen.classList.add('hidden');
  logoutBtn.classList.add('hidden');

  if (!currentUser) {
    authScreen.classList.remove('hidden');
  } else if (currentUser.role === 'admin') {
    adminScreen.classList.remove('hidden');
    logoutBtn.classList.remove('hidden');
    renderAdminData();
  } else {
    userScreen.classList.remove('hidden');
    logoutBtn.classList.remove('hidden');
    document.getElementById('welcome-user').innerText = `Hi, ${currentUser.name}`;
    document.getElementById('user-meta').innerText = `${currentUser.role} • ${currentUser.department}`;
    renderTickets();
  }
}

// --- 1. ADMIN LOGIN ---
function handleAdminLogin(e) {
  e.preventDefault();
  const email = document.getElementById('a-login-email').value.trim();
  const pass = document.getElementById('a-login-pass').value.trim();

  if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
    currentUser = { role: 'admin', email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    checkSession();
  } else {
    alert("Invalid Admin Credentials!");
  }
}

// --- 2 & 3. DEFINE ROLES & DEPARTMENTS ---
function addRole() {
  const input = document.getElementById('new-role-input');
  const val = input.value.trim();
  if (val && !roles.includes(val)) {
    roles.push(val);
    saveData();
    populateDropdowns();
    renderAdminData();
    input.value = '';
  }
}

function addDepartment() {
  const input = document.getElementById('new-dept-input');
  const val = input.value.trim();
  if (val && !departments.includes(val)) {
    departments.push(val);
    saveData();
    populateDropdowns();
    renderAdminData();
    input.value = '';
  }
}

function populateDropdowns() {
  const regDept = document.getElementById('reg-dept');
  const ticketDept = document.getElementById('ticket-dept');
  const regRole = document.getElementById('reg-role');

  const deptOptions = departments.map(d => `<option value="${d}">${d}</option>`).join('');
  regDept.innerHTML = deptOptions;
  ticketDept.innerHTML = deptOptions;

  regRole.innerHTML = roles.map(r => `<option value="${r}">${r}</option>`).join('');
}

function renderAdminData() {
  document.getElementById('roles-list').innerHTML = roles.map(r => `<span class="badge">${r}</span>`).join('');
  document.getElementById('depts-list').innerHTML = departments.map(d => `<span class="badge">${d}</span>`).join('');
  
  const usersList = document.getElementById('users-list');
  if (users.length === 0) {
    usersList.innerHTML = '<p class="hint" style="margin-top:8px;">No users registered yet.</p>';
  } else {
    usersList.innerHTML = users.map(u => `
      <div style="padding:8px 0; border-bottom:1px solid #e2e8f0; font-size:0.9rem;">
        <strong>${u.name}</strong> (${u.email}) <br/>
        <span class="badge">${u.role}</span> <span class="badge">${u.department}</span>
      </div>
    `).join('');
  }
}

// --- 4. REGISTER USER ---
function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-pass').value.trim();
  const department = document.getElementById('reg-dept').value;
  const role = document.getElementById('reg-role').value;

  if (users.some(u => u.email === email)) {
    alert("Email already registered!");
    return;
  }

  users.push({ id: Date.now(), name, email, password, department, role });
  saveData();
  alert("Registration successful! You can now login.");
  e.target.reset();
  switchAuthTab('user-login');
}

// --- 5. USER LOGIN & LOGOUT ---
function handleUserLogin(e) {
  e.preventDefault();
  const email = document.getElementById('u-login-email').value.trim();
  const pass = document.getElementById('u-login-pass').value.trim();

  const user = users.find(u => u.email === email && u.password === pass);
  if (user) {
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    checkSession();
  } else {
    alert("Invalid email or password!");
  }
}

function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  checkSession();
}

// --- 6. TICKET CRUD ---
function handleTicketSubmit(e) {
  e.preventDefault();
  const editId = document.getElementById('edit-ticket-id').value;
  const name = document.getElementById('ticket-name').value.trim();
  const department = document.getElementById('ticket-dept').value;
  const description = document.getElementById('ticket-desc').value.trim();

  if (editId) {
    // Update Ticket
    const index = tickets.findIndex(t => t.id == editId);
    if (index !== -1) {
      tickets[index].name = name;
      tickets[index].department = department;
      tickets[index].description = description;
    }
  } else {
    // Create Ticket (Default status fixed: pending)
    tickets.push({
      id: Date.now(),
      userId: currentUser.id,
      name,
      department,
      description,
      status: 'pending'
    });
  }

  saveData();
  resetTicketForm();
  renderTickets();
}

function renderTickets() {
  const list = document.getElementById('tickets-list');
  const myTickets = tickets.filter(t => t.userId === currentUser.id);

  if (myTickets.length === 0) {
    list.innerHTML = '<p class="hint">No tickets created yet.</p>';
    return;
  }

  list.innerHTML = myTickets.map(t => `
    <div class="ticket-card">
      <div class="ticket-header">
        <strong>${t.name}</strong>
        <span class="status-pending">${t.status}</span>
      </div>
      <div class="badge" style="margin-bottom:6px;">${t.department}</div>
      <p style="font-size:0.9rem; color:#475569;">${t.description}</p>
      <div class="ticket-actions">
        <button class="btn-edit" onclick="editTicket(${t.id})">Edit</button>
        <button class="btn-danger" onclick="deleteTicket(${t.id})">Delete</button>
      </div>
    </div>
  `).join('');
}

function editTicket(id) {
  const ticket = tickets.find(t => t.id === id);
  if (!ticket) return;

  document.getElementById('edit-ticket-id').value = ticket.id;
  document.getElementById('ticket-name').value = ticket.name;
  document.getElementById('ticket-dept').value = ticket.department;
  document.getElementById('ticket-desc').value = ticket.description;

  document.getElementById('ticket-form-title').innerText = "Update Ticket";
  document.getElementById('ticket-submit-btn').innerText = "Update";
  document.getElementById('cancel-edit-btn').classList.remove('hidden');
}

function resetTicketForm() {
  document.getElementById('ticket-form').reset();
  document.getElementById('edit-ticket-id').value = '';
  document.getElementById('ticket-form-title').innerText = "Create Ticket";
  document.getElementById('ticket-submit-btn').innerText = "Submit Ticket";
  document.getElementById('cancel-edit-btn').classList.add('hidden');
}

function deleteTicket(id) {
  if (confirm("Are you sure you want to delete this ticket?")) {
    tickets = tickets.filter(t => t.id !== id);
    saveData();
    renderTickets();
  }
}

// --- PWA SERVICE WORKER ---
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
      .catch(err => console.log('SW registration failed:', err));
  }
}