/* Library On Autopilot — Enterprise SaaS Application Logic */

const AUTH_KEY = 'loa_auth_registry_v1';
const SESSION_KEY = 'loa_session_v1';
const LANG_KEY = 'loa_lang_v1';
const ADMIN_HASH_KEY = 'loa_admin_key_hash_v1';
const SUB_REQUESTS_KEY = 'loa_subscription_requests_v1';
const CHAT_MESSAGES_KEY = 'loa_chat_messages_v1';
// SHA-256 hash of initial 6-digit Super Admin control key (can be rotated in Admin Console)
const DEFAULT_ADMIN_HASH = '32ef5b030051026a4684bd7102f3b9727a1b565fe3ac032db6d9e4a73284039d';

const I18N = {
  en: {
    auth_subtitle: 'Permanent Multi-Tenant SaaS',
    signin_tab: 'Sign In',
    signup_tab: 'Create Account',
    student_tab: 'Student Portal',
    login_id_label: 'Mobile Number or Email',
    password_label: 'Password',
    city_label: 'City / Full Address',
    stay_signed_in: 'Keep me signed in on this device',
    signin_btn: 'Sign In to Library',
    library_name_label: 'Library Name',
    owner_name_label: 'Owner Name',
    seats_label: 'Total Seats (1-500)',
    signup_btn: 'Submit for Admin Approval',
    select_library: 'Select Library',
    stu_wa_label: 'Registered WhatsApp Number (10 digits)',
    open_student_portal: 'Open Student Portal',
    pending_title: 'Account Pending Admin Approval',
    pending_msg: 'Your library registration has been received. Please wait for Admin verification.',
    security_note: 'Salted SHA-256 credentials • Isolated tenant storage',
    nav_overview: 'Overview & Profit',
    nav_seats: 'Live Seat Map',
    nav_calc: 'Pro-Rata Calculator',
    nav_whatsapp: 'Fee Due & WhatsApp',
    nav_broadcast: 'Broadcast Hub',
    nav_registry: 'Student Registry',
    nav_messages: 'Student Chat',
    nav_subs: 'Sub Requests',
    nav_settings: 'Branding & Security',
    nav_audit: 'Audit & Backup',
    sign_out: 'Sign Out',
    search_placeholder: 'Search student, seat #, phone...',
    quick_checkin: 'Quick Check-In',
    kpi_revenue: 'Total Revenue',
    kpi_expenses: 'Monthly Expenses',
    kpi_profit: 'Net Profit',
    kpi_occupancy: 'Occupancy & Rate',
    paid: 'Paid',
    due: 'Due',
    collection_rate: 'Collection',
    chart_title: 'Revenue vs Expenses vs Net Profit',
    expenses_heading: 'Editable Expenses',
    seat_hint: 'Click any seat to check-in, edit, mark paid, view receipt, or vacate.',
    set_seats: 'Set Seats',
    joining_date: 'Joining Date',
    monthly_fee: 'Monthly Fee (₹)',
    shift: 'Shift',
    remaining_days: 'Remaining Days',
    payable_fee: 'Payable Fee',
    assign_seat_btn: 'Assign Free Seat',
    share_wa_btn: 'Share on WhatsApp',
    auto_rules: '1st & 4th Tarikh Automation',
    rule_1st: '1st Tarikh Auto Fee Due',
    rule_4th: '4th Tarikh Unpaid Invoice',
    trigger_1st: 'Mark All Occupied Due (1st Cycle)',
    due_list_title: 'Pending Fee Due List',
    send_broadcast: 'Log & Open WhatsApp',
    branding_title: 'Library Branding & DP',
    save_changes: 'Save Branding',
    security_title: 'Account Password & Webhook Sync',
    update_pass: 'Update Password',
    sync_now: 'Sync Snapshot',
    locked_title: 'Subscription Locked'
  },
  hi: {
    auth_subtitle: 'स्थायी मल्टी-टेनेंट सास डैशबोर्ड',
    signin_tab: 'साइन इन',
    signup_tab: 'नया खाता बनाएं',
    student_tab: 'छात्र पोर्टल',
    login_id_label: 'मोबाइल नंबर या ईमेल',
    password_label: 'पासवर्ड',
    city_label: 'शहर / पूरा पता',
    stay_signed_in: 'इस डिवाइस पर साइन इन रहें',
    signin_btn: 'लाइब्रेरी में साइन इन करें',
    library_name_label: 'लाइब्रेरी का नाम',
    owner_name_label: 'संचालक का नाम',
    seats_label: 'कुल सीटें (1-500)',
    signup_btn: 'एडमिन स्वीकृति के लिए पंजीकृत करें',
    select_library: 'लाइब्रेरी चुनें',
    stu_wa_label: 'पंजीकृत व्हाट्सएप नंबर (10 अंक)',
    open_student_portal: 'छात्र पोर्टल खोलें',
    pending_title: 'खाता एडमिन स्वीकृति के लिए लंबित है',
    pending_msg: 'आपका लाइब्रेरी पंजीकरण प्राप्त हो गया है। कृपया एडमिन सत्यापन की प्रतीक्षा करें।',
    security_note: 'सॉल्टेड SHA-256 सुरक्षा • अलग डेटा स्टोरेज',
    nav_overview: 'ओवरव्यू और मुनाफा',
    nav_seats: 'लाइव सीट मैप',
    nav_calc: 'प्रो-राटा कैलकुलेटर',
    nav_whatsapp: 'फीस बकाया और व्हाट्सएप',
    nav_broadcast: 'ब्रॉडकास्ट हब',
    nav_registry: 'छात्र रजिस्ट्री',
    nav_messages: 'छात्र चैट',
    nav_subs: 'सदस्यता अनुरोध',
    nav_settings: 'ब्रांडिंग और सुरक्षा',
    nav_audit: 'ऑडिट और बैकअप',
    sign_out: 'साइन आउट',
    search_placeholder: 'छात्र, सीट नंबर या फोन खोजें...',
    quick_checkin: 'तुरंत चेक-इन',
    kpi_revenue: 'कुल आय',
    kpi_expenses: 'मासिक खर्च',
    kpi_profit: 'शुद्ध लाभ',
    kpi_occupancy: 'सीट स्थिति और दर',
    paid: 'जमा',
    due: 'बकाया',
    collection_rate: 'संग्रह दर',
    chart_title: 'आय बनाम खर्च बनाम शुद्ध लाभ',
    expenses_heading: 'खर्च संपादित करें',
    seat_hint: 'चेक-इन, संपादन, भुगतान या रसीद के लिए किसी भी सीट पर क्लिक करें।',
    set_seats: 'सीटें सेट करें',
    joining_date: 'प्रवेश तिथि',
    monthly_fee: 'मासिक फीस (₹)',
    shift: 'शिफ्ट',
    remaining_days: 'शेष दिन',
    payable_fee: 'देय राशि',
    assign_seat_btn: 'खाली सीट दें',
    share_wa_btn: 'व्हाट्सएप पर भेजें',
    auto_rules: '1 और 4 तारीख स्वचालन',
    rule_1st: '1 तारीख ऑटो फीस ड्यू',
    rule_4th: '4 तारीख बकाया इनवॉइस',
    trigger_1st: 'सभी भरी सीटों को ड्यू करें',
    due_list_title: 'बकाया फीस सूची',
    send_broadcast: 'लॉग करें और व्हाट्सएप खोलें',
    branding_title: 'लाइब्रेरी ब्रांडिंग और फोटो',
    save_changes: 'ब्रांडिंग सहेजें',
    security_title: 'पासवर्ड और वेबहुक सिंक',
    update_pass: 'पासवर्ड बदलें',
    sync_now: 'अभी सिंक करें',
    locked_title: 'सब्सक्रिप्शन लॉक है'
  },
  hinglish: {
    auth_subtitle: 'Permanent Multi-Tenant SaaS Dashboard',
    signin_tab: 'Sign In',
    signup_tab: 'Naya Account Banao',
    student_tab: 'Student Portal',
    login_id_label: 'Mobile Number ya Email',
    password_label: 'Password',
    city_label: 'City / Poora Address',
    stay_signed_in: 'Is device par signed in rakho',
    signin_btn: 'Library Mein Sign In Karo',
    library_name_label: 'Library Ka Naam',
    owner_name_label: 'Owner Ka Naam',
    seats_label: 'Total Seats (1-500)',
    signup_btn: 'Admin Approval Ke Liye Register Karo',
    select_library: 'Library Select Karo',
    stu_wa_label: 'Registered WhatsApp Number (10 digits)',
    open_student_portal: 'Student Portal Kholo',
    pending_title: 'Account Pending Admin Approval',
    pending_msg: 'Aapki library registration mil gayi hai. Kripya Admin verification ka wait karein.',
    security_note: 'Salted SHA-256 security • Isolated tenant data',
    nav_overview: 'Overview & Profit',
    nav_seats: 'Live Seat Map',
    nav_calc: 'Pro-Rata Calculator',
    nav_whatsapp: 'Fee Due & WhatsApp',
    nav_broadcast: 'Broadcast Hub',
    nav_registry: 'Student Registry',
    nav_messages: 'Student Chat',
    nav_subs: 'Sub Requests',
    nav_settings: 'Branding & Security',
    nav_audit: 'Audit & Backup',
    sign_out: 'Sign Out',
    search_placeholder: 'Student, seat #, phone search karo...',
    quick_checkin: 'Quick Check-In',
    kpi_revenue: 'Total Revenue',
    kpi_expenses: 'Monthly Kharche',
    kpi_profit: 'Net Profit',
    kpi_occupancy: 'Occupancy & Rate',
    paid: 'Paid',
    due: 'Due',
    collection_rate: 'Collection',
    chart_title: 'Revenue vs Kharche vs Net Profit',
    expenses_heading: 'Kharche Edit Karo',
    seat_hint: 'Check-in, edit, mark paid, receipt ya vacate ke liye seat click karo.',
    set_seats: 'Seats Set Karo',
    joining_date: 'Joining Date',
    monthly_fee: 'Monthly Fee (₹)',
    shift: 'Shift',
    remaining_days: 'Bache Din',
    payable_fee: 'Payable Fee',
    assign_seat_btn: 'Free Seat Assign Karo',
    share_wa_btn: 'WhatsApp Par Bhejo',
    auto_rules: '1st & 4th Tarikh Automation',
    rule_1st: '1st Tarikh Auto Fee Due',
    rule_4th: '4th Tarikh Unpaid Invoice',
    trigger_1st: 'Sab Occupied Seats Due Karo',
    due_list_title: 'Pending Fee Due List',
    send_broadcast: 'Log & WhatsApp Kholo',
    branding_title: 'Library Branding & DP',
    save_changes: 'Branding Save Karo',
    security_title: 'Password & Webhook Sync',
    update_pass: 'Password Update Karo',
    sync_now: 'Sync Snapshot',
    locked_title: 'Subscription Lock Hai'
  }
};

let currentLang = localStorage.getItem(LANG_KEY) || 'hinglish';
let currentNav = 'overview';
let currentShift = 'All';
let activeSession = null;
let activeTenantData = null;
let activeReceipt = null;
let brandTapCount = 0;
let brandTapTimer = null;
let adminUnlocked = false;
let activeChatThread = null;
let selectedMonthOffset = 0;
let hoveredProfitBar = -1;
let profitChartBars = [];

// --- Utilities ---
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function makeAvatarDataUrl(name) {
  const initials = (String(name || 'LO').trim().slice(0, 2) || 'LO').toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><rect width="120" height="120" rx="24" fill="url(#bg)"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Inter,Arial,sans-serif" font-size="46" font-weight="800">${escapeHtml(initials)}</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function toast(msg, kind = 'info') {
  const stack = document.getElementById('toastStack');
  if (!stack) return;
  const el = document.createElement('div');
  const tone = kind === 'error' ? 'bg-rose-600 text-white' : kind === 'ok' ? 'bg-emerald-600 text-white' : 'bg-blue-700 text-white';
  el.className = `toast-item pointer-events-auto rounded-xl px-4 py-2.5 text-xs font-bold shadow-lg ${tone}`;
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function openModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('-translate-x-full');
  document.getElementById('sidebarOverlay').classList.toggle('hidden');
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  const icon = btn.querySelector('i');
  if (icon) {
    icon.className = show ? 'fa-regular fa-eye-slash text-xs' : 'fa-regular fa-eye text-xs';
  }
}

function inr(n) {
  const rounded = Math.round(Number(n) || 0);
  return (rounded < 0 ? '-₹' : '₹') + Math.abs(rounded).toLocaleString('en-IN');
}

function addDaysISO(d) {
  const dt = new Date();
  dt.setDate(dt.getDate() + d);
  return toLocalISODate(dt);
}

function toLocalISODate(dt) {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseLocalDate(isoStr) {
  if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return new Date();
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// --- Crypto Helpers ---
function randomSaltHex(bytes = 16) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
}

// --- Language ---
function applyTranslations() {
  const dict = I18N[currentLang] || I18N.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const k = el.dataset.i18nPlaceholder;
    if (dict[k]) el.placeholder = dict[k];
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === currentLang;
    btn.className = `lang-btn px-2.5 py-1 rounded-lg text-xs font-bold transition ${active ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-blue-700'}`;
  });
  const mob = document.getElementById('mobileLangBtn');
  if (mob) mob.textContent = currentLang === 'hi' ? 'हिं' : currentLang === 'hinglish' ? 'HING' : 'EN';
  document.documentElement.lang = currentLang === 'hi' ? 'hi' : 'en';
}

function setLanguage(lang) {
  currentLang = I18N[lang] ? lang : 'en';
  localStorage.setItem(LANG_KEY, currentLang);
  applyTranslations();
  if (activeTenantData) renderCurrentView();
}

function cycleLanguage() {
  const order = ['en', 'hi', 'hinglish'];
  setLanguage(order[(order.indexOf(currentLang) + 1) % order.length]);
}

// --- Permanent Auth Registry & Tenant Storage ---
function loadAuthRegistry() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveAuthRegistry(list) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(list));
}

function tenantKey(id) {
  return `loa_tenant_data_${id}`;
}

function defaultTenantData(acc) {
  return {
    tenantId: acc.tenantId,
    libraryName: acc.libraryName,
    ownerName: acc.ownerName,
    totalSeats: acc.totalSeats || 60,
    avatar: makeAvatarDataUrl(acc.libraryName),
    expenses: { rent: 0, wifi: 0, bijli: 0, custom: [] },
    automation: { due1st: true, invoice4th: true },
    webhookUrl: '',
    seats: {},
    broadcasts: [],
    monthlyRecords: [],
    audit: [{ time: new Date().toLocaleString('en-IN'), actor: acc.ownerName, note: 'Permanent account initialized' }]
  };
}

function loadTenantData(acc) {
  try {
    const raw = localStorage.getItem(tenantKey(acc.tenantId));
    if (raw) {
      const parsed = JSON.parse(raw);
      parsed.expenses = parsed.expenses || { rent: 0, wifi: 0, bijli: 0, custom: [] };
      parsed.expenses.custom = parsed.expenses.custom || [];
      parsed.automation = parsed.automation || { due1st: true, invoice4th: true };
      parsed.seats = parsed.seats || {};
      parsed.broadcasts = parsed.broadcasts || [];
      parsed.monthlyRecords = parsed.monthlyRecords || [];
      parsed.audit = parsed.audit || [];
      if (!parsed.avatar || parsed.avatar.startsWith('https://placehold.co/')) {
        parsed.avatar = makeAvatarDataUrl(parsed.libraryName || acc.libraryName);
      }
      return parsed;
    }
  } catch {}
  const fresh = defaultTenantData(acc);
  saveTenantData(fresh);
  return fresh;
}

function saveTenantData(data) {
  try {
    localStorage.setItem(tenantKey(data.tenantId), JSON.stringify(data));
  } catch {
    toast('Storage full — export a JSON backup and clear old data or smaller logo.', 'error');
  }
}

function logAudit(note) {
  if (!activeTenantData || !activeSession) return;
  activeTenantData.audit.unshift({
    time: new Date().toLocaleString('en-IN'),
    actor: activeSession.ownerName,
    note
  });
  if (activeTenantData.audit.length > 150) activeTenantData.audit.pop();
  saveTenantData(activeTenantData);
}

// --- Auth Mode & Flows ---
function setAuthMode(mode) {
  const isSignIn = mode === 'signin';
  const isSignUp = mode === 'signup';
  const isStudent = mode === 'student';
  document.getElementById('signInForm').classList.toggle('hidden', !isSignIn);
  document.getElementById('signUpForm').classList.toggle('hidden', !isSignUp);
  document.getElementById('studentSignInForm').classList.toggle('hidden', !isStudent);
  document.getElementById('authTabSignIn').className = `py-2 rounded-xl text-xs font-extrabold transition ${isSignIn ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:text-blue-700'}`;
  document.getElementById('authTabSignUp').className = `py-2 rounded-xl text-xs font-extrabold transition ${isSignUp ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:text-blue-700'}`;
  document.getElementById('authTabStudent').className = `py-2 rounded-xl text-xs font-extrabold transition ${isStudent ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:text-blue-700'}`;
  if (isStudent) populateStudentLibrarySelect();
  document.getElementById('authErrorBox').classList.add('hidden');
}

function populateStudentLibrarySelect() {
  const sel = document.getElementById('stuLoginLibrary');
  const approved = loadAuthRegistry().filter(u => u.status === 'active');
  sel.innerHTML = approved.length
    ? approved.map(u => `<option value="${escapeHtml(u.tenantId)}">${escapeHtml(u.libraryName)}${u.city ? ' (' + escapeHtml(u.city) + ')' : ''}</option>`).join('')
    : '<option value="">No active libraries available</option>';
}

function showAuthError(msg) {
  const box = document.getElementById('authErrorBox');
  box.textContent = msg;
  box.classList.remove('hidden');
}

function applyRoleVisibility() {
  const isStudent = activeSession?.role === 'student';
  document.querySelectorAll('.nav-item[data-role="owner"]').forEach(btn => {
    btn.classList.toggle('hidden', isStudent);
  });
  const quickBtn = document.getElementById('quickCheckInBtn');
  if (quickBtn) quickBtn.classList.toggle('hidden', isStudent);
  const banner = document.getElementById('studentSeatBanner');
  if (banner) banner.classList.toggle('hidden', !isStudent);
}

function renderStudentSeatBanner() {
  const banner = document.getElementById('studentSeatBanner');
  if (!banner || activeSession?.role !== 'student' || !activeTenantData) return;
  const seatNo = activeSession.seatNo;
  const stu = activeTenantData.seats[seatNo];
  if (!stu) {
    banner.innerHTML = `<div class="text-xs text-slate-600">Seat record not found. Please contact the library owner.</div>`;
    return;
  }
  const paid = stu.status === 'paid';
  banner.innerHTML = `
    <div class="flex flex-wrap items-center gap-4">
      <div class="w-12 h-12 rounded-2xl ${paid ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'} flex items-center justify-center font-black text-base">
        #${seatNo}
      </div>
      <div>
        <div class="text-sm font-black text-slate-900">${escapeHtml(stu.name)}</div>
        <div class="text-xs text-slate-600">${escapeHtml(stu.shift)} • ${escapeHtml(stu.exam || 'Member')} • Fee: <strong>${inr(stu.fee)}</strong></div>
        <div class="text-[11px] mt-0.5 flex flex-wrap items-center gap-2">
          <span class="px-2 py-0.5 rounded-full font-extrabold ${paid ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">${escapeHtml((stu.status || 'due').toUpperCase())}</span>
          <span class="text-slate-500">Next Due: <strong>${escapeHtml(stu.nextDueDate || '--')}</strong></span>
        </div>
      </div>
    </div>
    <div class="flex gap-2">
      <button type="button" onclick="openReceipt(${seatNo})" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold transition">
        <i class="fa-solid fa-receipt mr-1.5"></i>View Receipt
      </button>
      <button type="button" onclick="switchNav('subscriptions')" class="px-3.5 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-xs font-extrabold hover:bg-blue-100 transition">
        <i class="fa-solid fa-crown mr-1.5"></i>Renew
      </button>
    </div>
  `;
}

function handleStudentSignIn(e) {
  e.preventDefault();
  const tenantId = document.getElementById('stuLoginLibrary').value;
  const wa = document.getElementById('stuLoginWhatsapp').value.replace(/\D/g, '');
  if (wa.length !== 10) return showAuthError('Enter a valid 10-digit WhatsApp number.');
  const acc = loadAuthRegistry().find(u => u.tenantId === tenantId && u.status === 'active');
  if (!acc) return showAuthError('Selected library is not active.');
  const data = loadTenantData(acc);
  const match = Object.entries(data.seats || {}).find(([, s]) => (s.whatsapp || s.phone || '').replace(/\D/g, '').slice(-10) === wa);
  if (!match) return showAuthError('No student record found with this WhatsApp number in that library.');
  const [seatNo, stu] = match;
  enterStudentWorkspace(acc, data, Number(seatNo), stu, wa);
  toast(`Welcome, ${stu.name}`, 'ok');
}

function enterStudentWorkspace(acc, data, seatNo, stu, wa) {
  activeSession = {
    role: 'student',
    tenantId: acc.tenantId,
    loginId: wa,
    ownerName: stu.name,
    seatNo
  };
  activeTenantData = data;
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(activeSession));
  localStorage.removeItem(SESSION_KEY);
  document.getElementById('authGate').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  applyTranslations();
  applyRoleVisibility();
  switchNav('messages');
}

async function handleSignUp(e) {
  e.preventDefault();
  const loginId = document.getElementById('signUpId').value.trim().toLowerCase();
  const pass = document.getElementById('signUpPassword').value;
  const libName = document.getElementById('signUpLibName').value.trim();
  const ownerName = document.getElementById('signUpOwnerName').value.trim();
  const city = document.getElementById('signUpCity').value.trim();
  const totalSeats = Math.min(500, Math.max(1, Number(document.getElementById('signUpSeats').value) || 60));

  const registry = loadAuthRegistry();
  if (registry.some(u => u.loginId === loginId)) {
    return showAuthError('Account already exists for this mobile/email. Please Sign In.');
  }

  const salt = randomSaltHex();
  const passwordHash = await sha256Hex(`${salt}:${pass}`);
  const account = {
    tenantId: 'ten_' + randomSaltHex(6),
    loginId,
    salt,
    passwordHash,
    libraryName: libName,
    ownerName,
    city,
    totalSeats,
    status: 'pending_approval',
    expiryDate: addDaysISO(30),
    createdAt: new Date().toISOString()
  };
  registry.push(account);
  saveAuthRegistry(registry);

  const data = defaultTenantData(account);
  saveTenantData(data);
  document.getElementById('signUpForm').reset();
  showPendingApproval(account);
  toast('Registration submitted for Admin approval', 'info');
}

async function handleSignIn(e) {
  e.preventDefault();
  const loginId = document.getElementById('signInId').value.trim().toLowerCase();
  const pass = document.getElementById('signInPassword').value;
  const stay = document.getElementById('staySignedIn').checked;

  const registry = loadAuthRegistry();
  const acc = registry.find(u => u.loginId === loginId);
  if (!acc) return showAuthError('No account found with this mobile/email.');

  const candidateHash = await sha256Hex(`${acc.salt}:${pass}`);
  if (candidateHash !== acc.passwordHash) return showAuthError('Invalid password.');

  if (acc.status === 'pending_approval') {
    showPendingApproval(acc);
    return;
  }
  if (acc.status === 'rejected') {
    return showAuthError('This library registration was rejected by the administrator.');
  }

  enterWorkspace(acc, stay);
  toast(`Welcome back, ${acc.ownerName}`, 'ok');
}

function showPendingApproval(acc) {
  document.getElementById('pendingMetaBox').innerHTML = `
    <div><strong>Library:</strong> ${escapeHtml(acc.libraryName)}</div>
    <div><strong>Owner:</strong> ${escapeHtml(acc.ownerName)}</div>
    <div><strong>Login ID:</strong> ${escapeHtml(acc.loginId)}</div>
    <div><strong>City / Address:</strong> ${escapeHtml(acc.city || '--')}</div>
    <div><strong>Submitted:</strong> ${escapeHtml(new Date(acc.createdAt).toLocaleString('en-IN'))}</div>
  `;
  openModal('pendingApprovalOverlay');
}

function closePendingOverlay() {
  closeModal('pendingApprovalOverlay');
  setAuthMode('signin');
}

function enterWorkspace(acc, staySignedIn = true) {
  activeSession = {
    role: 'owner',
    tenantId: acc.tenantId,
    loginId: acc.loginId,
    ownerName: acc.ownerName
  };
  activeTenantData = loadTenantData(acc);
  const serialized = JSON.stringify(activeSession);
  if (staySignedIn) {
    localStorage.setItem(SESSION_KEY, serialized);
    sessionStorage.removeItem(SESSION_KEY);
  } else {
    sessionStorage.setItem(SESSION_KEY, serialized);
    localStorage.removeItem(SESSION_KEY);
  }
  document.getElementById('authGate').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  applyTranslations();
  applyRoleVisibility();
  switchNav('overview');
}

function signOut() {
  activeSession = null;
  activeTenantData = null;
  activeChatThread = null;
  adminUnlocked = false;
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  ['lockOverlay', 'adminConsoleModal', 'seatModal', 'studentDrawer', 'receiptModal', 'adminKeyModal'].forEach(closeModal);
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('authGate').classList.remove('hidden');
  document.getElementById('signInForm').reset();
  setAuthMode('signin');
  toast('Signed out successfully', 'info');
}

// --- Subscription & Lock Enforcement ---
function getAccountRecord() {
  if (!activeSession) return null;
  return loadAuthRegistry().find(u => u.tenantId === activeSession.tenantId) || null;
}

function enforceSubscriptionState() {
  const acc = getAccountRecord();
  if (!acc) return;
  const today = toLocalISODate(new Date());
  const expired = acc.expiryDate && today > acc.expiryDate;
  const blocked = acc.status === 'blocked';
  const locked = blocked || expired;

  document.getElementById('subExpiryText').textContent = acc.expiryDate || '--';
  const st = document.getElementById('subStatusText');
  st.textContent = blocked ? 'BLOCKED' : expired ? 'EXPIRED' : 'ACTIVE';
  st.className = locked ? 'text-rose-600' : 'text-emerald-700';

  if (locked && !adminUnlocked) {
    document.getElementById('lockReasonText').textContent = blocked
      ? 'Your subscription has been paused by the administrator.'
      : `Subscription expired on ${acc.expiryDate}.`;
    openModal('lockOverlay');
  } else {
    closeModal('lockOverlay');
  }
}

// --- Navigation & Rendering ---
function switchNav(nav) {
  if (activeSession?.role === 'student' && nav !== 'messages' && nav !== 'subscriptions') {
    nav = 'messages';
  }
  const targetView = document.getElementById(`view-${nav}`);
  if (!targetView) {
    toast(`Section "${nav}" is not available yet.`, 'error');
    return;
  }
  currentNav = nav;
  document.querySelectorAll('.app-view').forEach(v => v.classList.add('hidden'));
  targetView.classList.remove('hidden');
  document.querySelectorAll('.nav-item').forEach(btn => {
    const active = btn.dataset.nav === nav;
    const hidden = btn.classList.contains('hidden');
    btn.className = `nav-item ${hidden ? 'hidden ' : ''}w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${active ? 'brand-gradient text-white shadow-md shadow-blue-600/25' : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'}`;
  });
  if (window.innerWidth < 1024) {
    document.getElementById('sidebar').classList.add('-translate-x-full');
    document.getElementById('sidebarOverlay').classList.add('hidden');
  }
  renderCurrentView();
}

function computeTotals() {
  const d = activeTenantData;
  let paid = 0, due = 0, occ = 0;
  for (let i = 1; i <= d.totalSeats; i++) {
    const s = d.seats[i];
    if (s) {
      occ++;
      if (s.status === 'paid') paid += Number(s.fee) || 0;
      else due += Number(s.fee) || 0;
    }
  }
  const rev = paid + due;
  const customSum = (d.expenses.custom || []).reduce((a, b) => a + (Number(b.amount) || 0), 0);
  const exp = (Number(d.expenses.rent) || 0) + (Number(d.expenses.wifi) || 0) + (Number(d.expenses.bijli) || 0) + customSum;
  const profit = rev - exp;
  const rate = rev ? Math.round((paid / rev) * 100) : 0;
  return { paid, due, occ, rev, exp, profit, rate };
}

function renderCurrentView() {
  if (!activeTenantData) return;
  const d = activeTenantData;
  document.getElementById('sidebarDp').src = d.avatar;
  document.getElementById('sidebarLibName').textContent = d.libraryName;
  document.getElementById('mobileLibName').textContent = d.libraryName;
  document.getElementById('sidebarOwnerName').textContent = activeSession?.role === 'student' ? `${activeSession.ownerName} (Student)` : d.ownerName;
  enforceSubscriptionState();

  if (activeSession?.role === 'student') {
    renderStudentSeatBanner();
  }

  const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const t = computeTotals();

  if (currentNav === 'overview') {
    document.getElementById('kpiRev').textContent = inr(t.rev);
    document.getElementById('kpiPaid').textContent = inr(t.paid);
    document.getElementById('kpiExp').textContent = inr(t.exp);
    const profitEl = document.getElementById('kpiProfit');
    profitEl.textContent = inr(t.profit);
    profitEl.className = `text-3xl font-black mt-1.5 ${t.profit < 0 ? 'text-rose-600' : 'text-emerald-600'}`;
    document.getElementById('kpiDue').textContent = inr(t.due);
    document.getElementById('kpiOcc').textContent = `${t.occ}/${d.totalSeats}`;
    document.getElementById('kpiRate').textContent = `${t.rate}%`;
    document.getElementById('expRent').value = d.expenses.rent || 0;
    document.getElementById('expWifi').value = d.expenses.wifi || 0;
    document.getElementById('expBijli').value = d.expenses.bijli || 0;
    document.getElementById('customExpensesList').innerHTML = (d.expenses.custom || []).map((c, idx) => `
      <div class="flex items-center justify-between bg-blue-50/70 rounded-lg px-2.5 py-1.5">
        <span class="font-semibold text-slate-700 truncate pr-2">${escapeHtml(c.label)}</span>
        <div class="flex items-center gap-2 shrink-0">
          <span class="font-bold">${inr(c.amount)}</span>
          <button type="button" onclick="removeCustomExpense(${idx})" aria-label="Remove expense" class="text-rose-600 hover:text-rose-800 font-bold px-1">×</button>
        </div>
      </div>
    `).join('');
    drawChart(t.rev, t.exp, t.profit);
    renderMonthlyGrowthSection();
  } else if (currentNav === 'seats') {
    document.getElementById('seatCapInput').value = d.totalSeats;
    document.querySelectorAll('.shift-btn').forEach(b => {
      const active = b.dataset.shift === currentShift;
      b.className = `shift-btn px-3 py-1.5 rounded-xl text-xs font-bold transition ${active ? 'bg-blue-600 text-white shadow-sm' : 'bg-blue-50 text-slate-700 hover:bg-blue-100'}`;
    });
    renderSeatGrid(d, q);
  } else if (currentNav === 'calculator') {
    calcProRata();
  } else if (currentNav === 'whatsapp') {
    document.getElementById('rule1st').checked = Boolean(d.automation.due1st);
    document.getElementById('rule4th').checked = Boolean(d.automation.invoice4th);
    renderDueTable(d, q);
  } else if (currentNav === 'broadcast') {
    document.getElementById('broadcastLog').innerHTML = (d.broadcasts || []).map(b => `
      <div class="rounded-xl bg-blue-50/70 border border-blue-100 p-3">
        <div class="text-[10px] text-slate-500 font-bold">${escapeHtml(b.time)}</div>
        <div class="text-xs text-slate-800 mt-1 whitespace-pre-wrap break-words">${escapeHtml(b.text)}</div>
      </div>
    `).join('') || '<div class="text-xs text-slate-400 py-6 text-center">No broadcasts logged yet.</div>';
  } else if (currentNav === 'registry') {
    renderRegistry(d, q);
  } else if (currentNav === 'settings') {
    document.getElementById('settingsDpPreview').src = d.avatar;
    document.getElementById('settingsLibName').value = d.libraryName;
    document.getElementById('settingsOwnerName').value = d.ownerName;
    document.getElementById('webhookUrl').value = d.webhookUrl || '';
    document.getElementById('settingsTenantId').textContent = d.tenantId;
  } else if (currentNav === 'audit') {
    document.getElementById('auditFeed').innerHTML = (d.audit || []).map(a => `
      <div class="flex flex-wrap justify-between gap-2 py-2 border-b border-blue-50">
        <span><strong>${escapeHtml(a.actor)}:</strong> ${escapeHtml(a.note)}</span>
        <span class="text-slate-400 whitespace-nowrap">${escapeHtml(a.time)}</span>
      </div>
    `).join('') || '<div class="text-xs text-slate-400 py-6 text-center">No audit entries yet.</div>';
  } else if (currentNav === 'messages') {
    renderChatView();
  } else if (currentNav === 'subscriptions') {
    renderOwnerSubscriptions();
  }
}

// --- Expenses (Overview) ---
function saveExpenses() {
  if (!activeTenantData) return;
  activeTenantData.expenses.rent = Math.max(0, Number(document.getElementById('expRent').value) || 0);
  activeTenantData.expenses.wifi = Math.max(0, Number(document.getElementById('expWifi').value) || 0);
  activeTenantData.expenses.bijli = Math.max(0, Number(document.getElementById('expBijli').value) || 0);
  saveTenantData(activeTenantData);
  const t = computeTotals();
  document.getElementById('kpiExp').textContent = inr(t.exp);
  const profitEl = document.getElementById('kpiProfit');
  profitEl.textContent = inr(t.profit);
  profitEl.className = `text-3xl font-black mt-1.5 ${t.profit < 0 ? 'text-rose-600' : 'text-emerald-600'}`;
  drawChart(t.rev, t.exp, t.profit);
  renderMonthlyGrowthSection();
}

function addCustomExpense() {
  if (!activeTenantData) return;
  const labelEl = document.getElementById('customExpLabel');
  const amtEl = document.getElementById('customExpAmt');
  const label = labelEl.value.trim();
  const amount = Math.max(0, Number(amtEl.value) || 0);
  if (!label) return toast('Enter expense name', 'error');
  if (amount <= 0) return toast('Enter amount greater than 0', 'error');
  activeTenantData.expenses.custom = activeTenantData.expenses.custom || [];
  activeTenantData.expenses.custom.push({ label, amount });
  labelEl.value = '';
  amtEl.value = '';
  logAudit(`Added expense: ${label} (${inr(amount)})`);
  renderCurrentView();
  toast('Custom expense added', 'ok');
}

function removeCustomExpense(idx) {
  if (!activeTenantData?.expenses?.custom) return;
  const removed = activeTenantData.expenses.custom.splice(idx, 1)[0];
  if (removed) logAudit(`Removed expense: ${removed.label} (${inr(removed.amount)})`);
  else saveTenantData(activeTenantData);
  renderCurrentView();
}

// --- Live Seat Map ---
function firstFreeSeat() {
  if (!activeTenantData) return 1;
  for (let i = 1; i <= activeTenantData.totalSeats; i++) {
    if (!activeTenantData.seats[i]) return i;
  }
  toast('All seats are occupied — editing Seat #1', 'info');
  return 1;
}

function setShiftFilter(shift) {
  currentShift = shift;
  renderCurrentView();
}

function updateSeatCap() {
  if (!activeTenantData) return;
  const nextCap = Math.min(500, Math.max(1, Number(document.getElementById('seatCapInput').value) || 60));
  const highestOccupied = Math.max(0, ...Object.keys(activeTenantData.seats || {}).map(Number));
  if (nextCap < highestOccupied) {
    toast(`Warning: Seats #${nextCap + 1}–#${highestOccupied} have records in registry.`, 'info');
  }
  activeTenantData.totalSeats = nextCap;
  const reg = loadAuthRegistry();
  const acc = reg.find(u => u.tenantId === activeTenantData.tenantId);
  if (acc) {
    acc.totalSeats = nextCap;
    saveAuthRegistry(reg);
  }
  logAudit(`Updated total seat capacity to ${nextCap}`);
  renderCurrentView();
  toast(`Seat capacity set to ${nextCap}`, 'ok');
}

function renderSeatGrid(d, q) {
  const grid = document.getElementById('seatGrid');
  const summaryRow = document.getElementById('seatSummaryRow');
  if (!grid) return;

  let occ = 0, paidCount = 0, dueCount = 0;
  for (let i = 1; i <= d.totalSeats; i++) {
    const s = d.seats[i];
    if (s) {
      occ++;
      if (s.status === 'paid') paidCount++;
      else dueCount++;
    }
  }
  const avail = Math.max(0, d.totalSeats - occ);
  if (summaryRow) {
    summaryRow.innerHTML = `
      <div class="rounded-xl bg-blue-50/80 border border-blue-200/80 px-3.5 py-2.5 flex items-center justify-between">
        <span class="text-[11px] font-bold text-slate-600">Total Seats</span>
        <span class="text-sm font-black text-blue-700">${d.totalSeats}</span>
      </div>
      <div class="rounded-xl bg-white border border-blue-200/80 px-3.5 py-2.5 flex items-center justify-between">
        <span class="text-[11px] font-bold text-slate-600">Available</span>
        <span class="text-sm font-black text-slate-800">${avail}</span>
      </div>
      <div class="rounded-xl bg-emerald-50/80 border border-emerald-200 px-3.5 py-2.5 flex items-center justify-between">
        <span class="text-[11px] font-bold text-emerald-700">Paid</span>
        <span class="text-sm font-black text-emerald-700">${paidCount}</span>
      </div>
      <div class="rounded-xl bg-rose-50/80 border border-rose-200 px-3.5 py-2.5 flex items-center justify-between">
        <span class="text-[11px] font-bold text-rose-700">Due</span>
        <span class="text-sm font-black text-rose-700">${dueCount}</span>
      </div>
    `;
  }

  const cards = [];
  for (let i = 1; i <= d.totalSeats; i++) {
    const s = d.seats[i];
    const matchesShift = currentShift === 'All' || (s ? s.shift === currentShift : true);
    const matchesQuery = !q
      || String(i).includes(q)
      || (s && ((s.name || '').toLowerCase().includes(q) || (s.whatsapp || '').includes(q) || (s.exam || '').toLowerCase().includes(q)));
    const dimmed = !matchesShift || !matchesQuery;

    if (!s) {
      cards.push(`
        <button type="button" onclick="openSeatModal(${i})"
          class="seat-tile rounded-2xl p-3 text-left bg-white/80 border border-dashed border-blue-200 hover:border-blue-500 hover:bg-blue-50/60 min-h-[84px] flex flex-col justify-between ${dimmed ? 'opacity-30' : ''}">
          <div class="flex items-center justify-between w-full">
            <span class="text-xs font-black text-slate-500">#${i}</span>
            <i class="fa-solid fa-plus text-[10px] text-blue-400"></i>
          </div>
          <div class="text-[10px] font-bold text-slate-400">Available</div>
        </button>
      `);
    } else {
      const isPaid = s.status === 'paid';
      const tone = isPaid
        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:border-emerald-500 shadow-sm'
        : 'bg-rose-50 border-rose-300 text-rose-950 hover:border-rose-500 shadow-sm';
      const badgeTone = isPaid ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white';
      cards.push(`
        <button type="button" onclick="openSeatModal(${i})"
          class="seat-tile rounded-2xl p-3 text-left border ${tone} min-h-[84px] flex flex-col justify-between ${dimmed ? 'opacity-25' : ''}">
          <div class="flex items-center justify-between w-full gap-1">
            <span class="text-xs font-black">#${i}</span>
            <span class="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold uppercase ${badgeTone}">${isPaid ? 'Paid' : 'Due'}</span>
          </div>
          <div class="w-full min-w-0">
            <div class="text-[11px] font-extrabold truncate">${escapeHtml(s.name)}</div>
            <div class="text-[9px] font-semibold opacity-75 truncate">${escapeHtml(s.shift)} • ${inr(s.fee)}</div>
          </div>
          <div class="seat-tooltip absolute bottom-full left-1/2 mb-2 w-44 rounded-xl bg-slate-900 text-white p-2.5 shadow-xl text-left text-[10px] z-30">
            <div class="font-black truncate">${escapeHtml(s.name)}</div>
            <div class="text-slate-300 mt-0.5">WA: ${escapeHtml(s.whatsapp || s.phone || '--')}</div>
            <div class="text-slate-300">${escapeHtml(s.exam || 'Other')} • ${escapeHtml(s.shift)}</div>
            <div class="${isPaid ? 'text-emerald-300' : 'text-rose-300'} font-bold mt-0.5">Next Due: ${escapeHtml(s.nextDueDate || '--')}</div>
          </div>
        </button>
      `);
    }
  }
  grid.innerHTML = cards.join('');
}

// --- Charts ---
function drawChart(rev, exp, profit) {
  const canvas = document.getElementById('profitCanvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const r = canvas.getBoundingClientRect();
  if (r.width < 10 || r.height < 10) return;
  canvas.width = Math.max(10, r.width * dpr);
  canvas.height = Math.max(10, r.height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, r.width, r.height);

  const padLeft = 58;
  const padRight = 24;
  const padTop = 34;
  const padBottom = 38;
  const chartW = Math.max(40, r.width - padLeft - padRight);
  const chartH = Math.max(40, r.height - padTop - padBottom);

  const bars = [
    { label: 'Revenue', val: Math.max(0, rev), cTop: '#3b82f6', cBot: '#1d4ed8', glow: 'rgba(37,99,235,0.28)' },
    { label: 'Expenses', val: Math.max(0, exp), cTop: '#fbbf24', cBot: '#d97706', glow: 'rgba(245,158,11,0.28)' },
    profit < 0
      ? { label: 'Net Loss', val: Math.abs(profit), cTop: '#fb7185', cBot: '#e11d48', glow: 'rgba(244,63,94,0.28)' }
      : { label: 'Net Profit', val: Math.max(0, profit), cTop: '#34d399', cBot: '#059669', glow: 'rgba(16,185,129,0.28)' }
  ];
  const rawMax = Math.max(...bars.map(b => b.val), 1000);
  const niceMax = Math.ceil(rawMax / 1000) * 1000;

  ctx.textAlign = 'right';
  ctx.font = '600 10px Inter, sans-serif';
  for (let step = 0; step <= 4; step++) {
    const yVal = (niceMax / 4) * step;
    const y = padTop + chartH - (chartH * step) / 4;
    ctx.strokeStyle = step === 0 ? 'rgba(37,99,235,0.25)' : 'rgba(148,163,184,0.28)';
    ctx.lineWidth = 1;
    ctx.setLineDash(step === 0 ? [] : [4, 4]);
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(r.width - padRight, y);
    ctx.stroke();
    ctx.fillStyle = '#64748b';
    ctx.fillText(yVal >= 1000 ? '₹' + (yVal / 1000).toFixed(yVal % 1000 === 0 ? 0 : 1) + 'k' : '₹' + yVal, padLeft - 8, y + 3);
  }
  ctx.setLineDash([]);

  const bw = Math.min(82, chartW / 5);
  const gap = (chartW - bw * 3) / 4;
  profitChartBars = [];

  const centers = bars.map((b, i) => {
    const x = padLeft + gap + i * (bw + gap);
    const h = Math.max(8, (b.val / niceMax) * chartH);
    const y = padTop + chartH - h;
    const isHover = hoveredProfitBar === i;
    profitChartBars.push({ x, y, w: bw, h, label: b.label, val: b.val });

    ctx.save();
    ctx.shadowColor = b.glow;
    ctx.shadowBlur = isHover ? 20 : 10;
    ctx.shadowOffsetY = 6;
    const grad = ctx.createLinearGradient(x, y, x, padTop + chartH);
    grad.addColorStop(0, b.cTop);
    grad.addColorStop(1, b.cBot);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x - (isHover ? 3 : 0), y - (isHover ? 3 : 0), bw + (isHover ? 6 : 0), h + (isHover ? 3 : 0), [10, 10, 4, 4]);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.roundRect(x + 4, y + 3, bw - 8, Math.min(10, h * 0.28), [6, 6, 4, 4]);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = isHover ? '#0f172a' : '#1e293b';
    ctx.font = isHover ? '800 13px Inter, sans-serif' : '700 12px Inter, sans-serif';
    const labelVal = i === 2 && profit < 0 ? inr(profit) : inr(b.val);
    ctx.fillText(labelVal, x + bw / 2, y - 10);

    ctx.fillStyle = isHover ? '#1d4ed8' : '#475569';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillText(b.label, x + bw / 2, r.height - 14);

    return { cx: x + bw / 2, cy: y };
  });

  if (centers.length === 3) {
    ctx.save();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(centers[0].cx, centers[0].cy);
    ctx.bezierCurveTo(
      (centers[0].cx + centers[1].cx) / 2, centers[0].cy,
      (centers[0].cx + centers[1].cx) / 2, centers[1].cy,
      centers[1].cx, centers[1].cy
    );
    ctx.bezierCurveTo(
      (centers[1].cx + centers[2].cx) / 2, centers[1].cy,
      (centers[1].cx + centers[2].cx) / 2, centers[2].cy,
      centers[2].cx, centers[2].cy
    );
    ctx.stroke();
    ctx.setLineDash([]);
    centers.forEach((pt, idx) => {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = bars[idx].cBot;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pt.cx, pt.cy, hoveredProfitBar === idx ? 5.5 : 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    ctx.restore();
  }

  if (!canvas.dataset.hoverBound) {
    canvas.dataset.hoverBound = '1';
    canvas.style.cursor = 'pointer';
    canvas.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const hit = profitChartBars.findIndex(b => mx >= b.x - 6 && mx <= b.x + b.w + 6 && my >= b.y - 18 && my <= rect.height);
      if (hit !== hoveredProfitBar) {
        hoveredProfitBar = hit;
        const t = computeTotals();
        drawChart(t.rev, t.exp, t.profit);
      }
    });
    canvas.addEventListener('mouseleave', () => {
      if (hoveredProfitBar !== -1) {
        hoveredProfitBar = -1;
        const t = computeTotals();
        drawChart(t.rev, t.exp, t.profit);
      }
    });
  }
}

// --- Monthly Profit & Loss Growth (4-Month Rolling Backup) ---
function getMonthMeta(offset = 0) {
  const dt = new Date();
  dt.setDate(1);
  dt.setMonth(dt.getMonth() + offset);
  const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
  const label = dt.toLocaleString('en-IN', { month: 'short', year: 'numeric' });
  return { key, label };
}

function shiftMonth(delta) {
  selectedMonthOffset += delta;
  renderMonthlyGrowthSection();
}

function saveMonthlySnapshot() {
  if (!activeTenantData) return;
  const meta = getMonthMeta(selectedMonthOffset);
  const t = computeTotals();
  activeTenantData.monthlyRecords = activeTenantData.monthlyRecords || [];
  const rec = {
    key: meta.key,
    label: meta.label,
    rev: t.rev,
    paid: t.paid,
    due: t.due,
    exp: t.exp,
    profit: t.profit,
    savedAt: new Date().toISOString()
  };
  const idx = activeTenantData.monthlyRecords.findIndex(r => r.key === meta.key);
  if (idx >= 0) activeTenantData.monthlyRecords[idx] = rec;
  else activeTenantData.monthlyRecords.push(rec);
  activeTenantData.monthlyRecords.sort((a, b) => a.key.localeCompare(b.key));
  if (activeTenantData.monthlyRecords.length > 4) {
    activeTenantData.monthlyRecords = activeTenantData.monthlyRecords.slice(-4);
  }
  logAudit(`Saved monthly P&L snapshot for ${meta.label} (Net: ${inr(t.profit)})`);
  renderMonthlyGrowthSection();
  toast(`Saved ${meta.label} record`, 'ok');
}

function export4MonthBackup() {
  if (!activeTenantData) return;
  const payload = {
    tenantId: activeTenantData.tenantId,
    libraryName: activeTenantData.libraryName,
    exportedAt: new Date().toISOString(),
    monthlyRecords: (activeTenantData.monthlyRecords || []).slice(-4)
  };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
  a.download = `${activeTenantData.libraryName.replace(/\s+/g, '_')}_4month_PL_backup.json`;
  a.click();
  toast('4-month P&L backup downloaded', 'ok');
}

function renderMonthlyGrowthSection() {
  if (!activeTenantData) return;
  const labelEl = document.getElementById('activeMonthLabel');
  const bodyEl = document.getElementById('monthlyHistoryBody');
  const meta = getMonthMeta(selectedMonthOffset);
  if (labelEl) labelEl.textContent = meta.label;

  const records = (activeTenantData.monthlyRecords || []).slice(-4);
  if (bodyEl) {
    bodyEl.innerHTML = records.length ? records.map(r => `
      <tr>
        <td class="py-2 px-1.5 font-bold text-slate-800 whitespace-nowrap">${escapeHtml(r.label)}</td>
        <td class="py-2 px-1.5 text-blue-700 font-semibold">${inr(r.rev)}</td>
        <td class="py-2 px-1.5 text-amber-600 font-semibold">${inr(r.exp)}</td>
        <td class="py-2 px-1.5 font-black ${r.profit >= 0 ? 'text-emerald-600' : 'text-rose-600'}">${inr(r.profit)}</td>
      </tr>
    `).join('') : `<tr><td colspan="4" class="py-5 text-center text-slate-400">No saved months yet. Click "Save Month Record".</td></tr>`;
  }

  const canvas = document.getElementById('growthCanvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 10 || rect.height < 10) return;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, rect.width, rect.height);

  const t = computeTotals();
  const chartData = records.length
    ? records
    : [{ label: meta.label, rev: t.rev, exp: t.exp, profit: t.profit }];

  const padL = 52, padR = 20, padT = 26, padB = 34;
  const w = rect.width - padL - padR;
  const h = rect.height - padT - padB;
  const rawMax = Math.max(...chartData.flatMap(r => [r.rev, r.exp, Math.max(0, r.profit)]), 1000);
  const niceMax = Math.ceil(rawMax / 1000) * 1000;

  ctx.font = '600 10px Inter, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const y = padT + h - (h * i) / 4;
    ctx.strokeStyle = i === 0 ? 'rgba(37,99,235,0.28)' : 'rgba(148,163,184,0.25)';
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(rect.width - padR, y);
    ctx.stroke();
    const v = (niceMax / 4) * i;
    ctx.fillStyle = '#64748b';
    ctx.fillText(v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${v}`, padL - 6, y + 3);
  }

  const groupW = w / chartData.length;
  const bw = Math.min(20, groupW / 4.2);
  const colors = ['#2563eb', '#f59e0b', '#10b981'];
  chartData.forEach((r, idx) => {
    const gx = padL + idx * groupW + groupW / 2;
    const vals = [Math.max(0, r.rev), Math.max(0, r.exp), Math.max(0, r.profit)];
    vals.forEach((v, bi) => {
      const bh = Math.max(4, (v / niceMax) * h);
      const bx = gx + (bi - 1.5) * (bw + 3);
      const by = padT + h - bh;
      ctx.fillStyle = colors[bi];
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, [4, 4, 2, 2]);
      ctx.fill();
    });
    ctx.textAlign = 'center';
    ctx.fillStyle = '#334155';
    ctx.font = '700 10px Inter, sans-serif';
    ctx.fillText(r.label, gx, rect.height - 12);
  });
}

// --- Seat / Student Modal ---
function openSeatModal(no, feeOverride = null, shiftOverride = null) {
  if (!activeTenantData) return;
  const s = activeTenantData.seats[no];
  const today = toLocalISODate(new Date());
  document.getElementById('seatModalNo').value = no;
  document.getElementById('seatModalTitle').textContent = `Seat #${no} — ${s ? 'Edit Student' : 'New Admission'}`;
  document.getElementById('seatStuName').value = s ? s.name : '';
  document.getElementById('seatStuWhatsapp').value = s ? (s.whatsapp || s.phone || '').replace(/\D/g, '').slice(-10) : '';
  document.getElementById('seatStuPhone').value = s ? (s.altPhone || '') : '';
  document.getElementById('seatStuGuardian').value = s ? (s.guardianName || '') : '';
  document.getElementById('seatStuEmergency').value = s ? (s.emergencyContact || '') : '';
  document.getElementById('seatStuEmail').value = s ? (s.email || '') : '';
  document.getElementById('seatStuAddress').value = s ? (s.address || '') : '';
  document.getElementById('seatStuExam').value = s ? (s.exam || 'UPSC') : 'UPSC';
  document.getElementById('seatStuIdType').value = s ? (s.idProofType || 'College ID') : 'College ID';
  document.getElementById('seatStuIdNumber').value = s ? (s.idProofNumber || '') : '';
  document.getElementById('seatStuShift').value = shiftOverride || (s ? s.shift : 'Full-Day');
  document.getElementById('seatStuJoinDate').value = s ? (s.joinDate || today) : today;
  document.getElementById('seatStuFee').value = feeOverride !== null ? feeOverride : (s ? s.fee : 1200);
  document.getElementById('seatStuStatus').value = s ? s.status : 'paid';
  document.getElementById('seatStuNextDue').value = s ? (s.nextDueDate || addDaysISO(30)) : addDaysISO(30);
  document.getElementById('seatIdProof').checked = Boolean(s?.idProof);
  document.getElementById('seatStuNotes').value = s ? (s.notes || '') : '';
  document.getElementById('vacateSeatBtn').classList.toggle('hidden', !s);
  document.getElementById('modalReceiptBtn').classList.toggle('hidden', !(s && s.status === 'paid'));
  openModal('seatModal');
}

function saveSeatModal() {
  const no = Number(document.getElementById('seatModalNo').value);
  const name = document.getElementById('seatStuName').value.trim();
  const waRaw = document.getElementById('seatStuWhatsapp').value.replace(/\D/g, '');
  if (!name) return toast('Enter student full name', 'error');
  if (waRaw.length !== 10) return toast('Enter a valid 10-digit WhatsApp number', 'error');

  const prev = activeTenantData.seats[no];
  const fee = Math.max(0, Number(document.getElementById('seatStuFee').value) || 0);
  const status = document.getElementById('seatStuStatus').value;
  const history = prev?.history ? [...prev.history] : [];
  if (status === 'paid' && (!prev || prev.status !== 'paid')) {
    history.unshift({
      date: toLocalISODate(new Date()),
      amt: fee,
      recId: 'REC-' + Math.floor(1000 + Math.random() * 9000)
    });
  }
  activeTenantData.seats[no] = {
    name,
    whatsapp: waRaw,
    phone: `91${waRaw}`,
    altPhone: document.getElementById('seatStuPhone').value.replace(/\D/g, ''),
    guardianName: document.getElementById('seatStuGuardian').value.trim(),
    emergencyContact: document.getElementById('seatStuEmergency').value.replace(/\D/g, ''),
    email: document.getElementById('seatStuEmail').value.trim(),
    address: document.getElementById('seatStuAddress').value.trim(),
    exam: document.getElementById('seatStuExam').value,
    idProofType: document.getElementById('seatStuIdType').value,
    idProofNumber: document.getElementById('seatStuIdNumber').value.trim(),
    shift: document.getElementById('seatStuShift').value,
    joinDate: document.getElementById('seatStuJoinDate').value,
    fee,
    status,
    nextDueDate: document.getElementById('seatStuNextDue').value,
    idProof: document.getElementById('seatIdProof').checked,
    notes: document.getElementById('seatStuNotes').value.trim(),
    history
  };
  logAudit(`${prev ? 'Updated' : 'Assigned'} Seat #${no} (${name} | WA: ${waRaw}) — ${status.toUpperCase()}`);
  closeModal('seatModal');
  renderCurrentView();
  toast('Complete student record saved', 'ok');
}

function vacateCurrentSeat() {
  const no = Number(document.getElementById('seatModalNo').value);
  const s = activeTenantData.seats[no];
  if (!s) return;
  if (!confirm(`Vacate Seat #${no} (${s.name})? This removes the active seat assignment.`)) return;
  delete activeTenantData.seats[no];
  logAudit(`Vacated Seat #${no} (${s.name})`);
  closeModal('seatModal');
  renderCurrentView();
  toast(`Seat #${no} is now available`, 'info');
}

function openReceiptFromSeatModal() {
  const no = Number(document.getElementById('seatModalNo').value);
  closeModal('seatModal');
  openReceipt(no);
}

// --- Pro-Rata Calculator ---
function calcProRata() {
  const val = document.getElementById('calcDate')?.value;
  const fee = Math.max(0, Number(document.getElementById('calcFee')?.value) || 0);
  const dt = parseLocalDate(val);
  const total = new Date(dt.getFullYear(), dt.getMonth() + 1, 0).getDate();
  const rem = Math.max(1, total - dt.getDate() + 1);
  const perDay = total ? fee / total : 0;
  const amt = Math.round(perDay * rem);
  const daysEl = document.getElementById('calcDaysText');
  const rateEl = document.getElementById('calcRateText');
  const amtEl = document.getElementById('calcAmtText');
  const summaryEl = document.getElementById('calcSummaryLine');
  if (daysEl) daysEl.textContent = `${rem} / ${total}`;
  if (rateEl) rateEl.textContent = `${inr(perDay)} / day`;
  if (amtEl) amtEl.textContent = inr(amt);
  if (summaryEl) {
    const monthName = dt.toLocaleString('en-IN', { month: 'long', year: 'numeric' });
    const shift = document.getElementById('calcShift')?.value || 'Full-Day';
    summaryEl.textContent = `For ${shift} admission joining on ${dt.toLocaleDateString('en-IN')} (${rem} remaining days in ${monthName}), payable fee is ${inr(amt)}.`;
  }
  return { rem, amt, total };
}

function assignSeatFromCalc() {
  const { amt } = calcProRata();
  openSeatModal(firstFreeSeat(), amt, document.getElementById('calcShift').value);
}

function shareQuoteWhatsApp() {
  const { rem, amt } = calcProRata();
  const shift = document.getElementById('calcShift').value;
  const txt = encodeURIComponent(`${activeTenantData.libraryName}: ${shift} shift, ${rem} days pro-rata fee is ${inr(amt)}.`);
  window.open(`https://wa.me/?text=${txt}`, '_blank', 'noopener,noreferrer');
}

// --- WhatsApp Due Automation & Receipts ---
function saveRules() {
  activeTenantData.automation.due1st = document.getElementById('rule1st').checked;
  activeTenantData.automation.invoice4th = document.getElementById('rule4th').checked;
  logAudit('Updated WhatsApp automation rules');
  toast('Automation preferences saved', 'ok');
}

function trigger1stCycle() {
  const occupiedCount = Object.keys(activeTenantData.seats || {}).length;
  if (!occupiedCount) return toast('No occupied seats to mark due', 'info');
  if (!confirm(`Mark all ${occupiedCount} occupied seat(s) as DUE for the 1st Tarikh cycle?`)) return;
  Object.values(activeTenantData.seats).forEach(s => { s.status = 'due'; });
  logAudit(`Triggered 1st Tarikh due cycle (${occupiedCount} seats)`);
  renderCurrentView();
  toast('All occupied seats marked due', 'info');
}

function renderDueTable(d, q) {
  const rows = Object.entries(d.seats).filter(([no, s]) => s.status === 'due' && (!q || s.name.toLowerCase().includes(q) || no.includes(q)));
  const totalDue = rows.reduce((sum, [, s]) => sum + (Number(s.fee) || 0), 0);
  const badge = document.getElementById('dueCountBadge');
  if (badge) badge.textContent = `${rows.length} Due • ${inr(totalDue)}`;
  document.getElementById('dueBody').innerHTML = rows.length ? rows.map(([no, s]) => `
    <tr class="hover:bg-blue-50/40 transition">
      <td class="py-2.5 px-2">
        <div class="font-bold text-slate-900">${escapeHtml(s.name)}</div>
        <div class="text-[10px] text-slate-500">WA: ${escapeHtml(s.whatsapp || s.phone || '--')}</div>
      </td>
      <td class="py-2.5 px-2">#${no} (${escapeHtml(s.shift)})</td>
      <td class="py-2.5 px-2 font-bold text-rose-600">${inr(s.fee)}</td>
      <td class="py-2.5 px-2 text-right space-x-1 whitespace-nowrap">
        <button type="button" onclick="markPaid(${no})" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold transition">Mark Paid</button>
        <button type="button" onclick="waInvoice(${no})" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition"><i class="fa-brands fa-whatsapp mr-1"></i>Invoice</button>
      </td>
    </tr>
  `).join('') : `<tr><td colspan="4" class="py-6 text-center text-emerald-600 font-bold">No dues pending</td></tr>`;
}

function markPaid(no) {
  const s = activeTenantData.seats[no];
  if (!s) return;
  s.status = 'paid';
  s.nextDueDate = addDaysISO(30);
  s.history = s.history || [];
  s.history.unshift({
    date: toLocalISODate(new Date()),
    amt: s.fee,
    recId: 'REC-' + Math.floor(1000 + Math.random() * 9000)
  });
  logAudit(`Marked Seat #${no} Paid (${inr(s.fee)})`);
  renderCurrentView();
  openReceipt(no);
}

function waInvoice(no) {
  const s = activeTenantData.seats[no];
  if (!s) return;
  const waNum = (s.phone || (s.whatsapp ? `91${s.whatsapp}` : '')).replace(/\D/g, '');
  const msg = encodeURIComponent(`Namaste ${s.name}, ${activeTenantData.libraryName} Seat #${no} fee due: ${inr(s.fee)}.`);
  window.open(`https://wa.me/${waNum}?text=${msg}`, '_blank', 'noopener,noreferrer');
}

function openReceipt(no) {
  const s = activeTenantData.seats[no];
  if (!s) return;
  const latest = s.history?.[0] || { date: toLocalISODate(new Date()), amt: s.fee, recId: 'REC-0001' };
  const waNum = (s.phone || (s.whatsapp ? `91${s.whatsapp}` : '')).replace(/\D/g, '');
  activeReceipt = {
    phone: waNum,
    text: `Receipt ${latest.recId} | ${activeTenantData.libraryName} | ${s.name} | Seat #${no} | ${inr(latest.amt)} | ${latest.date}`
  };
  document.getElementById('recLibName').textContent = activeTenantData.libraryName;
  document.getElementById('recId').textContent = '#' + latest.recId;
  document.getElementById('recStudent').textContent = s.name;
  document.getElementById('recSeat').textContent = `#${no} (${s.shift})`;
  document.getElementById('recDate').textContent = latest.date;
  document.getElementById('recAmount').textContent = inr(latest.amt);
  openModal('receiptModal');
}

function shareReceiptWa() {
  if (!activeReceipt) return;
  window.open(`https://wa.me/${activeReceipt.phone}?text=${encodeURIComponent(activeReceipt.text)}`, '_blank', 'noopener,noreferrer');
}

// --- Broadcast & Registry ---
function useTemplate(t) {
  const map = {
    due: `${activeTenantData.libraryName}: Monthly fee due from 1st. Please clear by 4th to keep your seat reserved.`,
    holiday: `${activeTenantData.libraryName}: Library remains closed tomorrow for maintenance. Regular timings resume the next day.`,
    wifi: `${activeTenantData.libraryName}: High-speed WiFi has been upgraded. Check the front desk for updated credentials.`
  };
  document.getElementById('broadcastMsg').value = map[t] || '';
}

function sendBroadcast() {
  const text = document.getElementById('broadcastMsg').value.trim();
  if (!text) return toast('Enter notice text', 'error');
  activeTenantData.broadcasts.unshift({ time: new Date().toLocaleString('en-IN'), text });
  document.getElementById('broadcastMsg').value = '';
  logAudit('Logged broadcast notice');
  renderCurrentView();
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  toast('Broadcast logged & opened in WhatsApp', 'ok');
}

function renderRegistry(d, q) {
  const rows = Object.entries(d.seats).filter(([no, s]) => {
    if (!q) return true;
    return no.includes(q)
      || (s.name || '').toLowerCase().includes(q)
      || (s.whatsapp || '').includes(q)
      || (s.exam || '').toLowerCase().includes(q)
      || (s.guardianName || '').toLowerCase().includes(q);
  });
  const sub = document.getElementById('registryCountSub');
  if (sub) sub.textContent = `Showing ${rows.length} of ${Object.keys(d.seats).length} student record(s).`;

  document.getElementById('registryBody').innerHTML = rows.length ? rows.map(([no, s]) => {
    const waNum = (s.whatsapp ? `91${s.whatsapp}` : (s.phone || '')).replace(/\D/g, '');
    const callNum = (s.altPhone || s.whatsapp || '').replace(/\D/g, '');
    return `
      <tr class="hover:bg-blue-50/50 transition">
        <td class="py-2.5 px-2">
          <div class="font-bold text-slate-900">${escapeHtml(s.name)}</div>
          <div class="text-[10px] text-slate-500">Guardian: ${escapeHtml(s.guardianName || '--')}</div>
        </td>
        <td class="py-2.5 px-2">
          <div class="font-semibold text-emerald-700"><i class="fa-brands fa-whatsapp mr-1"></i>${escapeHtml(s.whatsapp || s.phone || '--')}</div>
          <div class="text-[10px] text-slate-500">${callNum ? 'Call: ' + escapeHtml(callNum) : ''}</div>
        </td>
        <td class="py-2.5 px-2">
          <div class="font-bold">#${no} • ${escapeHtml(s.shift)}</div>
          <div class="text-[10px] text-blue-600 font-semibold">${escapeHtml(s.exam || 'Other')}</div>
        </td>
        <td class="py-2.5 px-2">
          <div class="text-[11px] font-semibold">${escapeHtml(s.idProofType || '--')}</div>
          <div class="text-[10px] ${s.idProof ? 'text-emerald-700 font-bold' : 'text-slate-400'}">${s.idProof ? 'Verified' : 'Pending'} ${s.idProofNumber ? '• ' + escapeHtml(s.idProofNumber) : ''}</div>
        </td>
        <td class="py-2.5 px-2">
          <div class="text-[10px] text-slate-500">Due: ${escapeHtml(s.nextDueDate || '--')}</div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${s.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">${escapeHtml((s.status || 'due').toUpperCase())}</span>
        </td>
        <td class="py-2.5 px-2 text-right whitespace-nowrap space-x-1">
          ${waNum ? `<a href="https://wa.me/${waNum}" target="_blank" rel="noopener noreferrer" title="WhatsApp" class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"><i class="fa-brands fa-whatsapp"></i></a>` : ''}
          ${callNum ? `<a href="tel:${callNum}" title="Call" class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-sky-600 hover:bg-sky-500 text-white"><i class="fa-solid fa-phone text-[10px]"></i></a>` : ''}
          <button type="button" onclick="openStudentDrawer(${no})" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold transition">Profile</button>
          <button type="button" onclick="openSeatModal(${no})" class="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold transition">Edit</button>
        </td>
      </tr>
    `;
  }).join('') : `<tr><td colspan="6" class="py-8 text-center text-slate-400 font-semibold">No students found. Click "+ Add / Edit Student" to begin.</td></tr>`;
}

function openStudentDrawer(no) {
  const s = activeTenantData.seats[no];
  if (!s) return;
  const waNum = (s.whatsapp ? `91${s.whatsapp}` : (s.phone || '')).replace(/\D/g, '');
  const callNum = (s.altPhone || s.whatsapp || '').replace(/\D/g, '');
  document.getElementById('drawerStuName').textContent = s.name;
  document.getElementById('drawerStuSeatMeta').textContent = `Seat #${no} • ${s.shift} • ${s.exam || 'Other'} • ${inr(s.fee)}`;
  document.getElementById('drawerActionBar').innerHTML = `
    <a href="https://wa.me/${waNum}" target="_blank" rel="noopener noreferrer" class="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-center transition"><i class="fa-brands fa-whatsapp mr-1"></i>WhatsApp</a>
    <a href="tel:${callNum}" class="py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-center transition"><i class="fa-solid fa-phone mr-1"></i>Call</a>
    <button type="button" onclick="closeModal('studentDrawer');openReceipt(${no})" class="py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition"><i class="fa-solid fa-receipt mr-1"></i>Receipt</button>
  `;
  const fields = [
    ['WhatsApp Number', s.whatsapp || s.phone || '--'],
    ['Alternate / Calling No.', s.altPhone || '--'],
    ["Father's / Guardian's Name", s.guardianName || '--'],
    ['Emergency Contact', s.emergencyContact || '--'],
    ['Email Address', s.email || '--'],
    ['Full Address', s.address || '--'],
    ['Exam / Purpose', s.exam || '--'],
    ['ID Proof Type & No.', `${s.idProofType || '--'} ${s.idProofNumber ? '(' + s.idProofNumber + ')' : ''}`],
    ['ID Verification Status', s.idProof ? 'Verified' : 'Pending'],
    ['Joining Date', s.joinDate || '--'],
    ['Next Due Date', s.nextDueDate || '--'],
    ['Payment Status', (s.status || '').toUpperCase()],
    ['Notes / Remarks', s.notes || '--']
  ];
  document.getElementById('drawerDetailsGrid').innerHTML = fields.map(([k, v]) => `
    <div class="rounded-xl bg-blue-50/70 border border-blue-100 px-3 py-2 flex justify-between gap-3">
      <span class="text-slate-500 font-semibold">${escapeHtml(k)}</span>
      <span class="text-slate-900 font-bold text-right break-words max-w-[58%]">${escapeHtml(v)}</span>
    </div>
  `).join('');
  document.getElementById('drawerPaymentHistory').innerHTML = (s.history || []).length
    ? s.history.map(h => `
      <div class="flex items-center justify-between rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2">
        <span class="font-bold text-emerald-800">#${escapeHtml(h.recId)} • ${escapeHtml(h.date)}</span>
        <span class="font-black text-emerald-700">${inr(h.amt)}</span>
      </div>
    `).join('')
    : '<div class="text-slate-400">No payment history yet.</div>';
  openModal('studentDrawer');
}

// --- Settings, Backup & Webhook ---
function uploadLibraryDp(e) {
  const f = e.target.files?.[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      document.getElementById('settingsDpPreview').src = canvas.toDataURL('image/webp', 0.85);
      toast('Logo ready — click Save Branding to apply', 'info');
    };
    img.onerror = () => {
      document.getElementById('settingsDpPreview').src = ev.target.result;
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(f);
}

function saveBrandingSettings() {
  const name = document.getElementById('settingsLibName').value.trim();
  const owner = document.getElementById('settingsOwnerName').value.trim();
  const avatar = document.getElementById('settingsDpPreview').src;
  if (name) activeTenantData.libraryName = name;
  if (owner) activeTenantData.ownerName = owner;
  activeTenantData.avatar = avatar;

  const reg = loadAuthRegistry();
  const acc = reg.find(u => u.tenantId === activeSession.tenantId);
  if (acc) {
    acc.libraryName = activeTenantData.libraryName;
    acc.ownerName = activeTenantData.ownerName;
    activeSession.ownerName = acc.ownerName;
    saveAuthRegistry(reg);
  }
  logAudit('Updated branding & DP');
  renderCurrentView();
  toast('Branding saved', 'ok');
}

async function updateAccountPassword() {
  const nextPass = document.getElementById('newAccountPass').value;
  if (nextPass.length < 6) return toast('Minimum 6 characters required', 'error');
  const reg = loadAuthRegistry();
  const acc = reg.find(u => u.tenantId === activeSession.tenantId);
  if (!acc) return;
  acc.salt = randomSaltHex();
  acc.passwordHash = await sha256Hex(`${acc.salt}:${nextPass}`);
  saveAuthRegistry(reg);
  document.getElementById('newAccountPass').value = '';
  logAudit('Updated account password');
  toast('Password updated', 'ok');
}

async function syncWebhook() {
  const url = document.getElementById('webhookUrl').value.trim();
  activeTenantData.webhookUrl = url;
  saveTenantData(activeTenantData);
  if (!url) return toast('Webhook URL cleared', 'info');
  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tenantId: activeSession.tenantId, libraryName: activeTenantData.libraryName, totals: computeTotals() })
    });
    toast('Snapshot synced', 'ok');
  } catch {
    toast('Webhook request failed (CORS/network)', 'error');
  }
}

function exportCsv() {
  let csv = 'Seat,Full Name,WhatsApp,Alt Phone,Guardian,Emergency Contact,Email,Address,Exam,ID Type,ID Number,ID Verified,Shift,Join Date,Monthly Fee,Next Due Date,Status,Notes\n';
  Object.entries(activeTenantData.seats).forEach(([no, s]) => {
    const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    csv += [
      no, esc(s.name), esc(s.whatsapp || s.phone), esc(s.altPhone), esc(s.guardianName),
      esc(s.emergencyContact), esc(s.email), esc(s.address), esc(s.exam), esc(s.idProofType),
      esc(s.idProofNumber), s.idProof ? 'Yes' : 'No', esc(s.shift), esc(s.joinDate),
      s.fee, esc(s.nextDueDate), esc(s.status), esc(s.notes)
    ].join(',') + '\n';
  });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  a.download = `${activeTenantData.libraryName.replace(/\s+/g, '_')}_students_full.csv`;
  a.click();
  toast('CSV exported', 'ok');
}

function exportBackup() {
  const payload = { account: getAccountRecord(), data: activeTenantData };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
  a.download = `${activeTenantData.tenantId}_backup.json`;
  a.click();
  toast('JSON backup downloaded', 'ok');
}

function importBackup(e) {
  const f = e.target.files?.[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (parsed?.data?.tenantId === activeSession.tenantId) {
        activeTenantData = parsed.data;
        saveTenantData(activeTenantData);
        logAudit('Restored tenant backup');
        renderCurrentView();
        toast('Backup restored', 'ok');
      } else {
        toast('Backup belongs to another tenant', 'error');
      }
    } catch {
      toast('Invalid JSON file', 'error');
    }
  };
  r.readAsText(f);
  e.target.value = '';
}

// --- Hidden 6-Digit Super Admin Control Key ---
function handleBrandTap() {
  brandTapCount++;
  clearTimeout(brandTapTimer);
  brandTapTimer = setTimeout(() => { brandTapCount = 0; }, 700);
  if (brandTapCount >= 3) {
    brandTapCount = 0;
    openAdminKeyPrompt();
  }
}

function handleBrandTripleTap() {
  openAdminKeyPrompt();
}

function openAdminKeyPrompt() {
  document.getElementById('adminKeyInput').value = '';
  openModal('adminKeyModal');
}

async function verifyAdminKey(e) {
  e.preventDefault();
  const key = document.getElementById('adminKeyInput').value.trim();
  if (!/^\d{6}$/.test(key)) return toast('Enter 6 digits', 'error');
  const h = await sha256Hex(key);
  const stored = localStorage.getItem(ADMIN_HASH_KEY) || DEFAULT_ADMIN_HASH;
  if (h !== stored) return toast('Invalid control key', 'error');
  adminUnlocked = true;
  closeModal('adminKeyModal');
  renderAdminConsole();
  openModal('adminConsoleModal');
}

async function rotateAdminKey() {
  if (!adminUnlocked) return;
  const nextKey = document.getElementById('rotateAdminKeyInput').value.trim();
  if (!/^\d{6}$/.test(nextKey)) return toast('New key must be 6 digits', 'error');
  localStorage.setItem(ADMIN_HASH_KEY, await sha256Hex(nextKey));
  document.getElementById('rotateAdminKeyInput').value = '';
  toast('6-digit control key rotated', 'ok');
}

function renderAdminConsole() {
  const reg = loadAuthRegistry();
  const pending = reg.filter(u => u.status === 'pending_approval');
  const others = reg.filter(u => u.status !== 'pending_approval');
  const subs = loadSubRequests();
  const q = (document.getElementById('adminSubSearch')?.value || '').trim().toLowerCase();
  const f = document.getElementById('adminSubFilter')?.value || 'all';
  const today = toLocalISODate(new Date());

  document.getElementById('pendingCountBadge').textContent = `${pending.length} Pending`;
  document.getElementById('adminPendingRows').innerHTML = pending.length ? pending.map(u => `
    <tr>
      <td class="py-2 px-2">
        <div class="font-bold text-slate-900">${escapeHtml(u.libraryName)}</div>
        <div class="text-[10px] text-slate-600">${escapeHtml(u.ownerName)}</div>
      </td>
      <td class="py-2 px-2 font-semibold">${escapeHtml(u.loginId)}</td>
      <td class="py-2 px-2">${escapeHtml(u.city || '--')}</td>
      <td class="py-2 px-2 text-[10px] text-slate-600">${escapeHtml(new Date(u.createdAt).toLocaleDateString('en-IN'))}</td>
      <td class="py-2 px-2 text-right space-x-1 whitespace-nowrap">
        <button type="button" onclick="approveTenant('${escapeHtml(u.tenantId)}')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold">Approve</button>
        <button type="button" onclick="rejectTenant('${escapeHtml(u.tenantId)}')" class="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold">Reject</button>
      </td>
    </tr>
  `).join('') : `<tr><td colspan="5" class="py-3 text-center text-amber-800/70 font-semibold">No pending owner approvals right now.</td></tr>`;

  document.getElementById('adminTenantRows').innerHTML = others.length ? others.map(u => `
    <tr>
      <td class="py-2 px-2 font-bold">${escapeHtml(u.libraryName)}<div class="text-[10px] text-slate-500">${escapeHtml(u.ownerName)} • ${escapeHtml(u.city || '--')}</div></td>
      <td class="py-2 px-2">${escapeHtml(u.loginId)}</td>
      <td class="py-2 px-2"><input type="date" value="${escapeHtml(u.expiryDate || '')}" onchange="setTenantExpiry('${escapeHtml(u.tenantId)}', this.value)" class="rounded border border-blue-200 px-2 py-1 text-xs" /></td>
      <td class="py-2 px-2 font-bold ${u.status === 'blocked' || u.status === 'rejected' ? 'text-rose-600' : 'text-emerald-700'}">${escapeHtml((u.status || 'active').toUpperCase())}</td>
      <td class="py-2 px-2 text-right space-x-1 whitespace-nowrap">
        <button type="button" onclick="extendTenant('${escapeHtml(u.tenantId)}', 30)" class="px-2 py-1 rounded bg-blue-50 text-blue-700 font-bold">+30d</button>
        <button type="button" onclick="extendTenant('${escapeHtml(u.tenantId)}', 365)" class="px-2 py-1 rounded bg-indigo-50 text-indigo-700 font-bold">+365d</button>
        <button type="button" onclick="toggleTenant('${escapeHtml(u.tenantId)}')" class="px-2 py-1 rounded ${u.status === 'blocked' ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'} font-bold">${u.status === 'blocked' ? 'Unblock' : 'Block'}</button>
      </td>
    </tr>
  `).join('') : `<tr><td colspan="5" class="py-4 text-center text-slate-400">No approved accounts yet.</td></tr>`;

  const totalStudents = reg.reduce((sum, u) => sum + Object.keys(loadTenantData(u).seats || {}).length, 0);
  const pendingSubs = subs.filter(s => s.status === 'pending').length;
  const approvedSubs = subs.filter(s => s.status === 'approved').length;
  const rejectedSubs = subs.filter(s => s.status === 'rejected').length;
  const expiredSubs = subs.filter(s => s.validTill && s.validTill < today).length;
  document.getElementById('adminGlobalStats').innerHTML = `
    <div class="rounded-xl bg-white p-2 border border-blue-100"><div class="font-black text-blue-700">${reg.length}</div><div class="text-[10px] text-slate-500">Owners</div></div>
    <div class="rounded-xl bg-white p-2 border border-blue-100"><div class="font-black text-sky-700">${totalStudents}</div><div class="text-[10px] text-slate-500">Students</div></div>
    <div class="rounded-xl bg-white p-2 border border-amber-200"><div class="font-black text-amber-600">${pendingSubs}</div><div class="text-[10px] text-slate-500">Pending Subs</div></div>
    <div class="rounded-xl bg-white p-2 border border-emerald-200"><div class="font-black text-emerald-600">${approvedSubs}</div><div class="text-[10px] text-slate-500">Approved</div></div>
    <div class="rounded-xl bg-white p-2 border border-rose-200"><div class="font-black text-rose-600">${rejectedSubs + expiredSubs}</div><div class="text-[10px] text-slate-500">Rejected/Exp</div></div>
  `;

  const filteredSubs = subs.filter(s => {
    const isExp = s.validTill && s.validTill < today;
    if (f === 'expired' && !isExp) return false;
    if (f !== 'all' && f !== 'expired' && s.status !== f) return false;
    if (!q) return true;
    return `${s.libraryName} ${s.ownerName} ${s.studentName} ${s.planName}`.toLowerCase().includes(q);
  });
  document.getElementById('adminGlobalSubRows').innerHTML = filteredSubs.length ? filteredSubs.map(s => `
    <tr>
      <td class="py-2 px-2"><div class="font-bold">${escapeHtml(s.libraryName)}</div><div class="text-[10px] text-slate-500">${escapeHtml(s.ownerName)}</div></td>
      <td class="py-2 px-2 font-semibold">${escapeHtml(s.studentName)} (#${s.seatNo})</td>
      <td class="py-2 px-2">${escapeHtml(s.planName)} (${s.days}d)</td>
      <td class="py-2 px-2 font-bold">${inr(s.amount)}</td>
      <td class="py-2 px-2 font-bold ${s.status === 'approved' ? 'text-emerald-700' : s.status === 'rejected' ? 'text-rose-600' : 'text-amber-600'}">${escapeHtml(s.status.toUpperCase())}</td>
      <td class="py-2 px-2 text-[11px]">${escapeHtml(s.validTill || '--')}</td>
    </tr>
  `).join('') : '<tr><td colspan="6" class="py-4 text-center text-slate-400">No subscription records match the filter.</td></tr>';
}

// --- WhatsApp-Style Student Messaging ---
function loadChatMessages() {
  try { return JSON.parse(localStorage.getItem(CHAT_MESSAGES_KEY) || '{}'); } catch { return {}; }
}

function saveChatMessages(obj) {
  localStorage.setItem(CHAT_MESSAGES_KEY, JSON.stringify(obj));
}

function renderChatView() {
  const d = activeTenantData;
  const store = loadChatMessages();
  const threads = Object.entries(d.seats || {});
  const isStudent = activeSession?.role === 'student';
  if (isStudent) activeChatThread = String(activeSession.seatNo);
  else if (!activeChatThread && threads.length) activeChatThread = threads[0][0];

  document.getElementById('chatThreadList').innerHTML = threads.length ? threads
    .filter(([no]) => !isStudent || Number(no) === activeSession.seatNo)
    .map(([no, s]) => `
      <button type="button" onclick="selectChatThread('${no}')" class="w-full text-left p-2.5 rounded-xl border transition ${activeChatThread === no ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-blue-100 hover:bg-blue-50'}">
        <div class="text-xs font-black">${escapeHtml(s.name)}</div>
        <div class="text-[10px] ${activeChatThread === no ? 'text-blue-100' : 'text-slate-500'}">Seat #${no} • ${escapeHtml(s.whatsapp || s.phone || '--')}</div>
      </button>
    `).join('') : '<div class="text-xs text-slate-400">No students assigned yet.</div>';

  const activeStu = activeChatThread ? d.seats[activeChatThread] : null;
  document.getElementById('chatActiveTitle').textContent = activeStu ? `${activeStu.name} (Seat #${activeChatThread})` : 'Select a student';
  const key = `${d.tenantId}_${activeChatThread}`;
  const msgs = store[key] || [];
  const box = document.getElementById('chatMessagesBox');
  box.innerHTML = msgs.length ? msgs.map(m => {
    const mine = m.senderRole === activeSession.role;
    return `
      <div class="flex ${mine ? 'justify-end' : 'justify-start'}">
        <div class="max-w-[78%] rounded-2xl px-3.5 py-2 shadow-sm text-xs ${mine ? 'bg-emerald-600 text-white rounded-br-sm' : 'bg-white text-slate-900 border border-blue-100 rounded-bl-sm'}">
          <div class="text-[10px] font-bold opacity-80 mb-0.5">${escapeHtml(m.senderName)}</div>
          <div class="whitespace-pre-wrap break-words">${escapeHtml(m.text)}</div>
          <div class="text-[9px] opacity-75 text-right mt-1">${escapeHtml(m.time)}</div>
        </div>
      </div>
    `;
  }).join('') : '<div class="text-center text-xs text-slate-400 py-10">No messages yet. Say hello!</div>';
  box.scrollTop = box.scrollHeight;
}

function selectChatThread(no) {
  activeChatThread = String(no);
  renderChatView();
}

function handleChatKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendChatMessage();
  }
}

function sendChatMessage() {
  if (!activeChatThread) return toast('Select a conversation first', 'error');
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  const store = loadChatMessages();
  const key = `${activeTenantData.tenantId}_${activeChatThread}`;
  store[key] = store[key] || [];
  store[key].push({
    senderRole: activeSession.role || 'owner',
    senderName: activeSession.ownerName,
    text,
    time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  });
  saveChatMessages(store);
  input.value = '';
  renderChatView();
}

// --- Owner-Only Subscription Requests & Approval ---
function loadSubRequests() {
  try { return JSON.parse(localStorage.getItem(SUB_REQUESTS_KEY) || '[]'); } catch { return []; }
}

function saveSubRequests(list) {
  localStorage.setItem(SUB_REQUESTS_KEY, JSON.stringify(list));
}

function openStudentSubRequestPrompt() {
  const seats = Object.entries(activeTenantData.seats || {});
  if (!seats.length) return toast('Add a student first', 'error');
  const isStudent = activeSession.role === 'student';
  const [seatNo, stu] = isStudent
    ? [String(activeSession.seatNo), activeTenantData.seats[activeSession.seatNo]]
    : seats[0];
  if (!stu) return toast('Student seat not found', 'error');
  const list = loadSubRequests();
  if (list.some(r => r.tenantId === activeTenantData.tenantId && r.seatNo === Number(seatNo) && r.status === 'pending')) {
    return toast('A pending request already exists for this student', 'error');
  }
  list.unshift({
    id: 'SUB-' + Math.floor(10000 + Math.random() * 90000),
    tenantId: activeTenantData.tenantId,
    libraryName: activeTenantData.libraryName,
    ownerName: activeTenantData.ownerName,
    seatNo: Number(seatNo),
    studentName: stu.name,
    planName: stu.shift || 'Full-Day',
    days: 30,
    amount: Number(stu.fee) || 1200,
    status: 'pending',
    requestedAt: new Date().toLocaleDateString('en-IN'),
    validTill: ''
  });
  saveSubRequests(list);
  logAudit(`Subscription request submitted for Seat #${seatNo} (${stu.name})`);
  renderCurrentView();
  toast('Subscription request submitted', 'ok');
}

function renderOwnerSubscriptions() {
  const isOwner = activeSession.role === 'owner';
  const list = loadSubRequests().filter(r =>
    r.tenantId === activeTenantData.tenantId && (isOwner || r.seatNo === activeSession.seatNo)
  );
  document.getElementById('ownerSubRequestsBody').innerHTML = list.length ? list.map(r => `
    <tr>
      <td class="py-2.5 px-2 font-bold">${escapeHtml(r.studentName)} (#${r.seatNo})</td>
      <td class="py-2.5 px-2">${escapeHtml(r.planName)} • ${r.days} days</td>
      <td class="py-2.5 px-2 font-bold">${inr(r.amount)}</td>
      <td class="py-2.5 px-2 text-slate-500">${escapeHtml(r.requestedAt)}</td>
      <td class="py-2.5 px-2 font-bold ${r.status === 'approved' ? 'text-emerald-700' : r.status === 'rejected' ? 'text-rose-600' : 'text-amber-600'}">${escapeHtml(r.status.toUpperCase())}</td>
      <td class="py-2.5 px-2 text-right space-x-1 whitespace-nowrap">
        ${isOwner && r.status === 'pending'
          ? `<button type="button" onclick="decideSubRequest('${escapeHtml(r.id)}','approved')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold">Approve</button>
             <button type="button" onclick="decideSubRequest('${escapeHtml(r.id)}','rejected')" class="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold">Reject</button>`
          : `<span class="text-[10px] text-slate-400 font-semibold">${r.validTill ? 'Till ' + escapeHtml(r.validTill) : 'Pending Owner'}</span>`}
      </td>
    </tr>
  `).join('') : '<tr><td colspan="6" class="py-6 text-center text-slate-400">No subscription requests yet.</td></tr>';
}

function decideSubRequest(id, decision) {
  if (activeSession?.role !== 'owner') return toast('Unauthorized: Only the library Owner can decide subscriptions', 'error');
  const list = loadSubRequests();
  const r = list.find(x => x.id === id && x.tenantId === activeTenantData.tenantId);
  if (!r) return;
  if (r.status !== 'pending') return toast('Already processed (duplicate prevented)', 'error');
  r.status = decision;
  if (decision === 'approved') {
    r.validTill = addDaysISO(r.days || 30);
    const seat = activeTenantData.seats[r.seatNo];
    if (seat) {
      seat.status = 'paid';
      seat.nextDueDate = r.validTill;
      seat.history = seat.history || [];
      seat.history.unshift({ date: toLocalISODate(new Date()), amt: r.amount, recId: r.id });
      saveTenantData(activeTenantData);
    }
  }
  saveSubRequests(list);
  logAudit(`Subscription ${r.id} ${decision.toUpperCase()} by Owner`);
  renderCurrentView();
  toast(`Subscription ${decision}`, decision === 'approved' ? 'ok' : 'info');
}

// --- Super Admin Tenant Controls ---
function approveTenant(tenantId) {
  if (!adminUnlocked) return toast('Unauthorized: Super Admin required', 'error');
  const reg = loadAuthRegistry();
  const u = reg.find(x => x.tenantId === tenantId);
  if (!u) return;
  u.status = 'active';
  u.expiryDate = addDaysISO(30);
  saveAuthRegistry(reg);
  renderAdminConsole();
  toast(`${u.libraryName} approved for 30 days`, 'ok');
}

function rejectTenant(tenantId) {
  if (!adminUnlocked) return toast('Unauthorized: Super Admin required', 'error');
  const reg = loadAuthRegistry();
  const u = reg.find(x => x.tenantId === tenantId);
  if (!u) return;
  u.status = 'rejected';
  saveAuthRegistry(reg);
  renderAdminConsole();
  toast(`${u.libraryName} registration rejected`, 'info');
}

function toggleTenant(tenantId) {
  if (!adminUnlocked) return toast('Unauthorized: Super Admin required', 'error');
  const reg = loadAuthRegistry();
  const u = reg.find(x => x.tenantId === tenantId);
  if (!u) return;
  u.status = u.status === 'blocked' ? 'active' : 'blocked';
  saveAuthRegistry(reg);
  renderAdminConsole();
  enforceSubscriptionState();
}

function extendTenant(tenantId, days) {
  if (!adminUnlocked) return toast('Unauthorized: Super Admin required', 'error');
  const reg = loadAuthRegistry();
  const u = reg.find(x => x.tenantId === tenantId);
  if (!u) return;
  const base = parseLocalDate(u.expiryDate || toLocalISODate(new Date()));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = base < today ? today : base;
  start.setDate(start.getDate() + days);
  u.expiryDate = toLocalISODate(start);
  u.status = 'active';
  saveAuthRegistry(reg);
  renderAdminConsole();
  enforceSubscriptionState();
}

function setTenantExpiry(tenantId, iso) {
  if (!adminUnlocked) return toast('Unauthorized: Super Admin required', 'error');
  const reg = loadAuthRegistry();
  const u = reg.find(x => x.tenantId === tenantId);
  if (!u) return;
  u.expiryDate = iso;
  saveAuthRegistry(reg);
  enforceSubscriptionState();
}

// --- Keyboard Shortcuts & Boot ---
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
    e.preventDefault();
    openAdminKeyPrompt();
  }
  if (e.key === 'Escape') {
    ['seatModal', 'studentDrawer', 'receiptModal', 'adminKeyModal'].forEach(closeModal);
  }
});

window.addEventListener('DOMContentLoaded', () => {
  const calcDateEl = document.getElementById('calcDate');
  if (calcDateEl) calcDateEl.value = toLocalISODate(new Date());
  applyTranslations();
  setAuthMode('signin');
  const savedSession = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
  if (savedSession) {
    try {
      const s = JSON.parse(savedSession);
      const acc = loadAuthRegistry().find(u => u.tenantId === s.tenantId);
      if (acc) {
        if (s.role === 'student' && acc.status === 'active') {
          const data = loadTenantData(acc);
          const stu = data.seats?.[s.seatNo];
          if (stu) enterStudentWorkspace(acc, data, Number(s.seatNo), stu, s.loginId);
        } else if (acc.status === 'active' || acc.status === 'blocked') {
          enterWorkspace(acc, Boolean(localStorage.getItem(SESSION_KEY)));
        }
      }
    } catch {}
  }
});

window.addEventListener('resize', () => {
  if (activeTenantData && currentNav === 'overview') {
    const t = computeTotals();
    drawChart(t.rev, t.exp, t.profit);
    renderMonthlyGrowthSection();
  }
});
