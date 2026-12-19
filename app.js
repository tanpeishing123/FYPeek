// ==================== INITIAL STATE ====================
function getDefaultState() {
  return {
    currentRole: 'student',
    activeTab: 'overview',
    overviewSubTab: 'ap2',
    selectedSupId: null,
    selectedProposalFile: '',
    searchQuery: '',
    sortBy: 'name',
    supervisors: [
      { id: 1, name: 'Assoc. Prof. Dr. Azlan Mohd Zain', email: 'azlan.zain@um.edu.my', domain: 'Artificial Intelligence', filled: 3, max: 5, initials: 'AZ' },
      { id: 2, name: 'Dr. Lim Wei Jie', email: 'weijie.lim@um.edu.my', domain: 'Data Science', filled: 2, max: 4, initials: 'LW' },
      { id: 3, name: 'Dr. Nurul Huda Binti Kamal', email: 'nurul.huda@um.edu.my', domain: 'Software Engineering', filled: 5, max: 5, initials: 'NH' },
      { id: 4, name: 'Ts. Dr. Siti Aminah', email: 'siti.aminah@um.edu.my', domain: 'Computer System and Network', filled: 4, max: 5, initials: 'SA' },
      { id: 5, name: 'Dr. Hafizah Rahman', email: 'hafizah.r@um.edu.my', domain: 'Information Systems', filled: 1, max: 4, initials: 'HR' },
      { id: 6, name: 'Dr. Tan Kian Ming', email: 'kianming.tan@um.edu.my', domain: 'Multimedia Computing', filled: 2, max: 4, initials: 'TK' }
    ],
    requests: [
      { id: 101, studentName: 'Tan Pei Shing (24220647)', email: '24220647@siswa.um.edu.my', supId: 1, title: 'Explainable Edge-AI Defect Detection', stack: 'Python, PyTorch, React', fileName: 'Proposal_EdgeAI_v1.pdf', status: 'Accepted' },
      { id: 102, studentName: 'Ahmad Faiz (24220118)', email: '24220118@siswa.um.edu.my', supId: 1, title: 'Automated Bahasa Melayu Essay Grader', stack: 'NLP, Transformers', fileName: 'BM_Grader_Proposal.pdf', status: 'Pending' }
    ],
    studentRiskStatus: 'On Track',
    missedLogsCount: 0,
    nextConsultation: {
      date: 'Thu, 18 Dec 2026',
      time: '2:00 PM – 2:30 PM',
      venue: 'Bilik Pensyarah 3.12 / Google Meet'
    },
    actionItems: [
      { id: 1, date: '10 Dec 2026', text: 'Finalize Literature Review comparison table (15 IEEE papers)', done: true },
      { id: 2, date: '12 Dec 2026', text: 'Refine System Architecture & ERD cardinality with Supervisor', done: true },
      { id: 3, date: '16 Dec 2026', text: 'Upload Chapter 1–3 draft (v1.2) before weekly consultation', done: false }
    ],
    versions: [
      { ver: 'v1.2', stage: 'ap2', date: '16 Dec 2026', file: 'Prototype_Eval_v1.2.pdf', summary: 'System evaluation metrics and Turnitin pre-check.' },
      { ver: 'v1.1', stage: 'ap1', date: '11 Dec 2026', file: 'CH1_CH3_Methodology_v1.1.pdf', summary: 'Added Research Methodology flowchart and dataset specs.' },
      { ver: 'v1.0', stage: 'ap1', date: '01 Dec 2026', file: 'CH1_CH2_Draft_v1.0.pdf', summary: 'Initial draft of Introduction and Literature Review.' }
    ],
    reviewComments: [
      { id: 1, stage: 'ap1', version: 'v1.1', comment: 'Expand Section 2.3 to compare YOLOv8 vs EfficientDet latency.', resolved: true },
      { id: 2, stage: 'ap2', version: 'v1.2', comment: 'Fix citation formatting on page 14 to match UM Thesis Guide.', resolved: false }
    ],
    gatekeeper: {
      turnitinUploaded: false,
      similarityScore: '14%',
      supervisorSignOff: false,
      signatureDataUrl: null,
      signedAt: '',
      finalSubmitted: false
    },
    globalMilestones: [
      { id: 1, name: 'Milestone 1: AP1 Proposal Defense & Approval', due: '06 Nov 2026', weight: '10%' },
      { id: 2, name: 'Milestone 2: AP1 Chapter 1–3 Literature & Methodology', due: '04 Dec 2026', weight: '20%' },
      { id: 3, name: 'Milestone 3: AP2 Functional System Prototype Demo', due: '02 Jan 2027', weight: '30%' },
      { id: 4, name: 'Milestone 4: AP2 Final Thesis & Turnitin Gate Submission', due: '15 Jan 2027', weight: '40%' }
    ],
    coordinatorStudents: [
      { name: 'Tan Pei Shing', matric: '24220647', email: '24220647@siswa.um.edu.my', sup: 'Dr. Azlan', milestone: 'AP2 Prototype', missedLogs: 0, status: 'On Track' },
      { name: 'Jason Chong Wei', matric: '24220891', email: '24220891@siswa.um.edu.my', sup: 'Dr. Lim Wei Jie', milestone: 'AP1 Proposal', missedLogs: 2, status: 'At-Risk' },
      { name: 'Nur Aina Sofea', matric: '24220432', email: '24220432@siswa.um.edu.my', sup: 'Ts. Dr. Siti Aminah', milestone: 'AP2 Prototype', missedLogs: 1, status: 'Behind Schedule' },
      { name: 'Kavita Nair', matric: '24220519', email: '24220519@siswa.um.edu.my', sup: 'Dr. Nurul Huda', milestone: 'AP2 Final Review', missedLogs: 0, status: 'On Track' }
    ]
  };
}

let state = getDefaultState();
let sigHasStroke = false;

// ==================== LOGIN & ROLE SWITCHING ====================
function selectLoginRole(role) {
  state.currentRole = role;
  ['student', 'supervisor', 'coordinator'].forEach(r => {
    const btn = document.getElementById(`role-tab-${r}`);
    if (!btn) return;
    btn.className = r === role
      ? 'py-2 text-xs font-semibold bg-[#161615] text-white transition'
      : 'py-2 text-xs font-medium text-[#4A4843] hover:text-[#161615] transition';
  });
  const emailMap = {
    student: '24220647@siswa.um.edu.my',
    supervisor: 'azlan.zain@um.edu.my',
    coordinator: 'fyp.coord.fsktm@um.edu.my'
  };
  const emailInput = document.getElementById('loginEmail');
  if (emailInput) emailInput.value = emailMap[role];
}

function handleLogin(e) {
  e.preventDefault();
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  switchRole(state.currentRole);
}

function logout() {
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
}

function switchRole(role) {
  state.currentRole = role;
  state.activeTab = 'overview';
  state.searchQuery = '';

  const profiles = {
    student: { avatar: 'TP', name: 'Pei Shing' },
    supervisor: { avatar: 'AZ', name: 'Dr. Azlan' },
    coordinator: { avatar: 'FC', name: 'Dr. Norazlina' }
  };
  document.getElementById('userAvatar').textContent = profiles[role].avatar;
  document.getElementById('userName').textContent = profiles[role].name;

  renderSidebarIcons();
  renderNotifications();
  renderView();
}

function renderSidebarIcons() {
  const icons = {
    overview: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`,
    thesis: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`,
    directory: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    logs: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>`
  };

  let navItems = [];
  if (state.currentRole === 'student') {
    navItems = [
      { id: 'overview', title: 'Academic Overview', icon: icons.overview },
      { id: 'thesis', title: 'Thesis Hub & Submission Gate', icon: icons.thesis },
      { id: 'directory', title: 'Faculty Directory & Quotas', icon: icons.directory },
      { id: 'logs', title: 'Consultation Logbook & Milestones', icon: icons.logs }
    ];
  } else if (state.currentRole === 'supervisor') {
    navItems = [
      { id: 'overview', title: 'Supervision Queue & Quotas', icon: icons.overview },
      { id: 'thesis', title: 'Manuscript Review & Gatekeeper Sign-Off', icon: icons.thesis },
      { id: 'logs', title: 'Supervisee Progress & Logs', icon: icons.logs }
    ];
  } else {
    navItems = [
      { id: 'overview', title: 'Cohort Governance & At-Risk Registry', icon: icons.overview },
      { id: 'directory', title: 'Faculty Quota Audit', icon: icons.directory }
    ];
  }

  document.getElementById('sidebarNav').innerHTML = navItems.map(item => `
    <button onclick="setTab('${item.id}')" title="${item.title}"
      class="w-full h-11 flex items-center justify-center relative transition ${state.activeTab === item.id ? 'bg-[#F6F5F0] text-[#8B1E24] font-semibold' : 'text-[#6B6963] hover:text-[#161615] hover:bg-[#FAF9F6]'}">
      ${item.icon}
    </button>
  `).join('');
}

function setTab(tabId) {
  state.activeTab = tabId;
  renderSidebarIcons();
  renderView();
}

function toggleNotifications() {
  document.getElementById('notifPanel').classList.toggle('hidden');
}

function renderNotifications() {
  const list = document.getElementById('notifList');
  if (!list) return;
  if (state.currentRole === 'student') {
    list.innerHTML = `
      <li class="pb-2 border-b border-[#E2DFD7]">
        <span class="font-semibold text-[#161615] block">Milestone Deadline</span>
        AP2 Functional System Prototype Demo due on ${state.globalMilestones[2].due}.
      </li>
      <li>
        <span class="font-semibold text-[#8B1E24] block">Supervisor Review</span>
        ${state.reviewComments.filter(c => !c.resolved).length} unresolved comment(s) pending on your current draft.
      </li>
    `;
  } else if (state.currentRole === 'supervisor') {
    list.innerHTML = `
      <li class="pb-2 border-b border-[#E2DFD7]">
        <span class="font-semibold text-[#161615] block">Supervision Queue</span>
        ${state.requests.filter(r => r.status === 'Pending').length} pending student proposal(s) awaiting decision.
      </li>
      <li>
        <span class="font-semibold text-[#161615] block">Gatekeeper Status</span>
        Tan Pei Shing Turnitin report: ${state.gatekeeper.turnitinUploaded ? 'Verified (14%)' : 'Pending upload'}.
      </li>
    `;
  } else {
    list.innerHTML = `
      <li class="pb-2 border-b border-[#E2DFD7]">
        <span class="font-semibold text-[#8B1E24] block">At-Risk Standing Alert</span>
        Jason Chong Wei (24220891) has missed 2 consecutive consultation logs.
      </li>
      <li>
        <span class="font-semibold text-[#161615] block">Cohort Quota Allocation</span>
        ${state.supervisors.reduce((a, s) => a + s.filled, 0)} of ${state.supervisors.reduce((a, s) => a + s.max, 0)} faculty supervision slots assigned.
      </li>
    `;
  }
}

// ==================== SIGNATURE PAD MODAL ====================
function openSignatureModal() {
  let modal = document.getElementById('signatureModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'signatureModal';
    modal.className = 'fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4';
    modal.innerHTML = `
      <div class="bg-white border-2 border-[#161615] w-full max-w-lg overflow-hidden">
        <div class="bg-[#E5E0D5] px-6 py-4 border-b border-[#CFC9BC] flex items-center justify-between">
          <div>
            <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4A4843]">Digital Clearance Authorization</div>
            <h3 class="text-base font-medium text-[#161615] mt-0.5">Supervisor Electronic Signature</h3>
          </div>
          <button type="button" onclick="closeSignatureModal()" class="text-sm font-semibold text-[#4A4843] hover:text-[#161615] px-2 py-1">✕</button>
        </div>

        <div class="p-6 space-y-4">
          <div class="text-xs text-[#4A4843] flex flex-wrap items-center justify-between gap-2">
            <span>Signatory: <strong class="text-[#161615]">Assoc. Prof. Dr. Azlan Mohd Zain</strong></span>
            <span class="font-mono-num text-[11px] text-[#6B6963]">Candidate: Tan Pei Shing (24220647)</span>
          </div>

          <div>
            <div class="flex items-center justify-between mb-1.5">
              <label class="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#78756E]">Draw Signature Below (Mouse / Trackpad / Touch)</label>
              <button type="button" onclick="clearSignatureCanvas()" class="text-[11px] font-semibold text-[#8B1E24] hover:underline">Clear Pad</button>
            </div>
            <div class="border-2 border-[#161615] bg-[#FAF9F6] relative">
              <canvas id="signatureCanvas" width="460" height="170" class="w-full h-[170px] block cursor-crosshair touch-none"></canvas>
              <div class="pointer-events-none absolute bottom-3 left-4 right-4 border-b border-dashed border-[#B8B3A8] flex justify-between text-[10px] font-mono-num text-[#8E8A82]">
                <span>X ________________________</span>
                <span>FSKTM UM OFFICIAL SIGN-OFF</span>
              </div>
            </div>
          </div>

          <div class="pt-2 flex items-center justify-end gap-3">
            <button type="button" onclick="closeSignatureModal()"
              class="px-4 py-2 border border-[#161615] bg-white hover:bg-[#F6F5F0] text-xs font-medium text-[#161615] transition">
              Cancel
            </button>
            <button type="button" onclick="confirmSignature()"
              class="px-5 py-2 bg-[#8B1E24] hover:bg-[#6E161B] border border-[#6E161B] text-white text-xs font-semibold uppercase tracking-[0.05em] transition">
              Confirm &amp; Sign Off →
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    initSignatureCanvas();
  }

  modal.classList.remove('hidden');
  clearSignatureCanvas();
}

function closeSignatureModal() {
  const modal = document.getElementById('signatureModal');
  if (modal) modal.classList.add('hidden');
}

function initSignatureCanvas() {
  const canvas = document.getElementById('signatureCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let drawing = false;

  function getCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  function startDraw(e) {
    e.preventDefault();
    drawing = true;
    sigHasStroke = true;
    const pos = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function moveDraw(e) {
    if (!drawing) return;
    e.preventDefault();
    const pos = getCoords(e);
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#161615';
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }

  function endDraw() {
    drawing = false;
  }

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', moveDraw);
  window.addEventListener('mouseup', endDraw);

  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', moveDraw, { passive: false });
  canvas.addEventListener('touchend', endDraw);
}

function clearSignatureCanvas() {
  const canvas = document.getElementById('signatureCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sigHasStroke = false;
}

function confirmSignature() {
  if (!sigHasStroke) {
    alert('Please draw your signature inside the box before confirming sign-off.');
    return;
  }
  const canvas = document.getElementById('signatureCanvas');
  state.gatekeeper.signatureDataUrl = canvas.toDataURL('image/png');
  state.gatekeeper.supervisorSignOff = true;
  state.gatekeeper.signedAt = '19 Dec 2026, 18:25';
  closeSignatureModal();
  renderNotifications();
  renderView();
}

function revokeSignature() {
  state.gatekeeper.supervisorSignOff = false;
  state.gatekeeper.signatureDataUrl = null;
  state.gatekeeper.signedAt = '';
  state.gatekeeper.finalSubmitted = false;
  renderNotifications();
  renderView();
}

// ==================== HELPER FOR SUPERVISOR ROWS ====================
function getSupervisorRowsHTML() {
  const filtered = state.supervisors
    .filter(s =>
      s.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      s.domain.toLowerCase().includes(state.searchQuery.toLowerCase())
    )
    .sort((a, b) => state.sortBy === 'name' ? a.name.localeCompare(b.name) : (b.max - b.filled) - (a.max - a.filled));

  if (filtered.length === 0) {
    return `<div class="p-10 text-center text-xs text-[#6B6963]">No faculty members match "${state.searchQuery}".</div>`;
  }

  return filtered.map(sup => {
    const avail = sup.max - sup.filled;
    const isFull = avail <= 0;
    const fillPct = Math.round((sup.filled / sup.max) * 100);
    const existingReq = state.requests.find(r => r.supId === sup.id && r.studentName.includes('Tan Pei Shing'));

    let actionHTML = '';
    if (state.currentRole === 'coordinator') {
      actionHTML = `<span class="font-mono-num px-2.5 py-1 border text-[11px] font-semibold uppercase tracking-[0.06em] ${isFull ? 'border-[#6E161B] bg-[#8B1E24] text-white' : 'border-[#1E4D3B] bg-[#F2F7F4] text-[#1E4D3B]'}">${isFull ? 'FULL' : 'AVAILABLE'}</span>`;
    } else if (existingReq) {
      const isAccepted = existingReq.status === 'Accepted';
      actionHTML = `
        <span class="px-3.5 py-1.5 border text-[11px] font-semibold uppercase tracking-[0.06em] ${isAccepted ? 'border-[#1E4D3B] bg-[#F2F7F4] text-[#1E4D3B]' : 'border-[#6E161B] bg-[#8B1E24] text-white'}">
          ${existingReq.status}
        </span>`;
    } else if (isFull) {
      actionHTML = `
        <button disabled class="px-4 py-1.5 text-xs font-medium border border-[#DDD9D0] bg-[#F6F5F0] text-[#78756E] cursor-not-allowed">
          Quota Filled
        </button>`;
    } else {
      actionHTML = `
        <button onclick="openRequestModal(${sup.id})"
          class="px-4 py-1.5 text-xs font-semibold tracking-[0.03em] bg-[#8B1E24] hover:bg-[#6E161B] border border-[#6E161B] text-white transition">
          Request →
        </button>`;
    }

    return `
      <div class="px-6 py-4 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 hover:bg-[#FAF9F6] transition">
        <div class="lg:col-span-5 flex items-center gap-3.5 min-w-0">
          <div class="w-9 h-9 border border-[#161615] bg-[#F6F5F0] text-[#161615] font-mono-num font-semibold text-xs flex items-center justify-center shrink-0">
            ${sup.initials}
          </div>
          <div class="min-w-0">
            <div class="font-medium text-[#161615] text-sm truncate">${sup.name}</div>
            <div class="font-mono-num text-[11px] text-[#6B6963] truncate mt-0.5">${sup.email}</div>
          </div>
        </div>

        <div class="lg:col-span-3">
          <span class="inline-block px-2.5 py-1 border border-[#CFC9BC] bg-[#F6F5F0] text-[11px] font-medium text-[#161615]">
            ${sup.domain}
          </span>
        </div>

        <div class="lg:col-span-2">
          <div class="flex items-baseline justify-between gap-2">
            <span class="font-mono-num text-xs font-semibold ${isFull ? 'text-[#8B1E24]' : 'text-[#161615]'}">
              ${avail} / ${sup.max} Open
            </span>
            <span class="font-mono-num text-[10px] text-[#78756E]">${sup.filled}/${sup.max}</span>
          </div>
          <div class="w-full h-[2px] bg-[#E5E2DC] mt-1.5">
            <div class="h-full ${isFull ? 'bg-[#8B1E24]' : 'bg-[#161615]'}" style="width: ${fillPct}%;"></div>
          </div>
        </div>

        <div class="lg:col-span-2 flex lg:justify-end">
          ${actionHTML}
        </div>
      </div>
    `;
  }).join('');
}

// ==================== RENDER VIEWS ====================
function renderView() {
  const main = document.getElementById('mainContent');
  const title = document.getElementById('pageTitle');

  // ==================== 1. STUDENT ROLE ====================
  if (state.currentRole === 'student') {
    if (state.activeTab === 'overview') {
      title.textContent = 'Welcome back, Tan Pei Shing';
      const doneCount = state.actionItems.filter(a => a.done).length;
      const pendingActionCount = state.actionItems.length - doneCount;
      const isAp1 = state.overviewSubTab === 'ap1';
      const stageUnresolvedComments = state.reviewComments.filter(c => !c.resolved && c.stage === state.overviewSubTab);

      const stageData = isAp1
        ? {
            pct: 100,
            subtitle: 'Completed: Proposal Defense, Literature Review & Methodology (v1.1)',
            daysHeadline: 'STAGE COMPLETED',
            dueText: 'SUBMITTED 04 DEC 2026',
            isUrgent: false
          }
        : {
            pct: Math.round((doneCount / state.actionItems.length) * 100),
            subtitle: 'Current Focus: Functional Prototype Demo & Evaluation',
            daysHeadline: '17 DAYS REMAINING',
            dueText: 'DUE 02 JAN 2027',
            isUrgent: true
          };

      main.innerHTML = `
        <div class="w-full space-y-7">

          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD9D0]">
            <div class="flex items-center gap-6">
              <button onclick="setOverviewSubTab('ap1')"
                class="pb-3 text-xs font-semibold uppercase tracking-[0.08em] border-b-2 transition ${isAp1 ? 'border-[#8B1E24] text-[#161615]' : 'border-transparent text-[#78756E] hover:text-[#161615]'}">
                AP1 — Proposal &amp; Literature
              </button>
              <button onclick="setOverviewSubTab('ap2')"
                class="pb-3 text-xs font-semibold uppercase tracking-[0.08em] border-b-2 transition ${!isAp1 ? 'border-[#8B1E24] text-[#161615]' : 'border-transparent text-[#78756E] hover:text-[#161615]'}">
                AP2 — Implementation &amp; Thesis
              </button>
            </div>

            <button onclick="setTab('logs')" class="pb-3 text-xs font-medium text-[#4A4843] hover:text-[#8B1E24] transition">
              Assessment Schedule &amp; Logbook →
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

            <section class="lg:col-span-7 bg-white border border-[#DDD9D0] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2DFD7]">
                  <div class="flex flex-wrap items-center gap-3">
                    <span class="font-mono-num px-2.5 py-1 text-xs font-semibold tracking-[0.04em] border ${stageData.isUrgent ? 'border-[#6E161B] bg-[#8B1E24] text-white' : 'border-[#1E4D3B] bg-[#1E4D3B] text-white'}">
                      ${stageData.daysHeadline}
                    </span>
                    <span class="font-mono-num text-[11px] font-medium uppercase tracking-[0.06em] text-[#4A4843]">
                      ${stageData.dueText}
                    </span>
                  </div>

                  <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] ${state.studentRiskStatus === 'At-Risk' ? 'text-[#8B1E24]' : 'text-[#1E4D3B]'}">
                    <span class="w-1.5 h-1.5 ${state.studentRiskStatus === 'At-Risk' ? 'bg-[#8B1E24]' : 'bg-[#1E4D3B]'}"></span>
                    Standing: ${state.studentRiskStatus}
                  </span>
                </div>

                <div class="mt-5">
                  <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">
                    Research Topic
                  </div>
                  <h2 class="text-xl font-medium tracking-[-0.015em] text-[#161615] mt-1">
                    Explainable Edge-AI Defect Detection
                  </h2>
                  <p class="text-xs text-[#6B6963] mt-1.5">
                    Supervisor: <span class="text-[#161615] font-medium">Assoc. Prof. Dr. Azlan Mohd Zain</span>
                  </p>
                  <p class="text-xs text-[#6B6963] mt-1">
                    Specialization: <span class="text-[#161615] font-medium">Artificial Intelligence</span>
                  </p>
                </div>
              </div>

              <div class="mt-7 pt-5 border-t border-[#E2DFD7]">
                <div class="flex items-baseline justify-between gap-4 mb-2">
                  <span class="text-xs text-[#4A4843]">${stageData.subtitle}</span>
                  <span class="font-mono-num text-sm font-semibold text-[#161615]">${stageData.pct}%</span>
                </div>
                <div class="w-full h-[3px] bg-[#E5E2DC]">
                  <div class="h-full bg-[#161615] transition-all duration-300" style="width: ${stageData.pct}%;"></div>
                </div>
              </div>
            </section>

            <section class="lg:col-span-5 bg-white border border-[#DDD9D0] flex flex-col justify-between">
              <div class="bg-[#E5E0D5] px-6 py-4 border-b border-[#CFC9BC] flex items-start justify-between gap-3">
                <div>
                  <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4A4843]">Next Scheduled Consultation</div>
                  <div class="text-base font-semibold text-[#161615] mt-1">${state.nextConsultation.date}</div>
                  <div class="font-mono-num text-xs text-[#161615] mt-0.5">${state.nextConsultation.time}</div>
                  <div class="text-[11px] text-[#4A4843] mt-1">${state.nextConsultation.venue}</div>
                </div>
                <span class="px-2 py-0.5 border border-[#1E4D3B] bg-white text-[#1E4D3B] text-[10px] font-semibold uppercase tracking-[0.08em]">
                  Confirmed
                </span>
              </div>

              <div class="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#161615]">
                      Preparation Checklist (${pendingActionCount} Open)
                    </span>
                    <button onclick="setTab('logs')"
                      class="px-3 py-1 bg-[#8B1E24] hover:bg-[#6E161B] border border-[#6E161B] text-white text-[11px] font-semibold tracking-[0.03em] transition">
                      Logbook →
                    </button>
                  </div>

                  <div class="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
                    ${state.actionItems.map(item => `
                      <label class="py-2.5 flex items-start justify-between gap-3 cursor-pointer hover:bg-[#FAF9F6] px-1 transition">
                        <div class="flex items-start gap-2.5 min-w-0">
                          <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleActionItem(${item.id})"
                            class="mt-0.5 w-3.5 h-3.5 accent-[#161615] shrink-0" />
                          <span class="text-xs leading-snug ${item.done ? 'line-through text-[#8E8A82]' : 'text-[#161615] font-medium'}">
                            ${item.text}
                          </span>
                        </div>
                        ${!item.done ? '<span class="font-mono-num text-[10px] text-[#8B1E24] font-semibold shrink-0">Due Thu</span>' : ''}
                      </label>
                    `).join('')}
                  </div>
                </div>
              </div>
            </section>

          </div>

          <section class="w-full bg-white border-2 border-[#161615]">

            ${stageUnresolvedComments.length > 0 ? `
              <div class="bg-[#8B1E24] text-white border-b-2 border-[#161615] px-6 sm:px-7 py-4">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div class="flex items-center gap-2">
                    <span class="w-2 h-2 bg-white"></span>
                    <span class="text-[11px] font-bold uppercase tracking-[0.1em] text-white">
                      Supervisor Review Required (${stageUnresolvedComments.length})
                    </span>
                  </div>
                  <span class="text-[11px] font-medium text-white/90">Resolve all review notes before uploading a new draft</span>
                </div>

                <div class="divide-y divide-white/25 border-t border-white/25">
                  ${stageUnresolvedComments.map(c => `
                    <div class="pt-3 first:pt-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">
                      <div class="flex items-center gap-3 min-w-0">
                        <span class="font-mono-num px-2 py-0.5 border border-white text-white bg-[#6E161B] text-[11px] font-semibold shrink-0">
                          ${c.version}
                        </span>
                        <span class="text-xs sm:text-sm text-white font-medium truncate">
                          ${c.comment}
                        </span>
                      </div>
                      <button onclick="setTab('thesis')"
                        class="px-3.5 py-1.5 bg-white hover:bg-[#F6F5F0] border border-white text-[#8B1E24] text-xs font-bold tracking-[0.02em] shrink-0 transition">
                        Address in Thesis Hub →
                      </button>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="p-6 sm:p-7">
              <div class="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#DDD9D0]">
                <div>
                  <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Document Repository</div>
                  <h3 class="text-base font-medium text-[#161615] mt-0.5">Thesis Submissions &amp; Revision History</h3>
                </div>
                <button onclick="setTab('thesis')"
                  class="px-4 py-2 bg-[#161615] hover:bg-[#8B1E24] text-white text-xs font-medium tracking-[0.03em] transition">
                  + Upload New Draft
                </button>
              </div>

              <div class="hidden sm:grid sm:grid-cols-12 gap-4 py-2.5 border-b border-[#E2DFD7] text-[10px] font-semibold uppercase tracking-[0.1em] text-[#78756E]">
                <div class="col-span-1">Rev</div>
                <div class="col-span-4">Manuscript File</div>
                <div class="col-span-5">Revision Summary</div>
                <div class="col-span-2 text-right">Submitted</div>
              </div>

              <div class="divide-y divide-[#E2DFD7]">
                ${state.versions.map((v, idx) => `
                  <div onclick="setTab('thesis')" class="py-3.5 grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4 hover:bg-[#FAF9F6] cursor-pointer transition group">
                    <div class="sm:col-span-1">
                      <span class="font-mono-num inline-block px-2 py-0.5 text-xs font-semibold ${idx === 0 ? 'bg-[#161615] text-white' : 'border border-[#DDD9D0] text-[#4A4843] bg-[#F6F5F0]'}">
                        ${v.ver}
                      </span>
                    </div>
                    <div class="sm:col-span-4 text-sm font-medium text-[#161615] group-hover:text-[#8B1E24] truncate transition">
                      ${v.file}
                    </div>
                    <div class="sm:col-span-5 text-xs text-[#6B6963] truncate">
                      ${v.summary}
                    </div>
                    <div class="sm:col-span-2 flex items-center sm:justify-end gap-3">
                      <span class="font-mono-num text-xs text-[#78756E]">${v.date}</span>
                      <span class="text-xs text-[#78756E] group-hover:text-[#161615]">→</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

          </section>

        </div>
      `;
    }

    // ==================== DIRECTORY SCREEN ====================
    else if (state.activeTab === 'directory') {
      title.textContent = 'Faculty Directory & Supervision Quotas';

      main.innerHTML = `
        <div class="space-y-6">
          <div class="bg-white border border-[#DDD9D0] p-4 flex flex-wrap items-center justify-between gap-4">
            <div class="flex-1 min-w-[260px]">
              <input type="text" value="${state.searchQuery}" oninput="updateSearch(this.value)"
                placeholder="Filter by lecturer name, email, or research domain (AI, SE, DS, CSN, IS, MC)..."
                class="w-full px-3.5 py-2 text-xs border border-[#B8B3A8] bg-white text-[#161615] placeholder:text-[#78756E] focus:outline-none focus:border-[#161615] transition" />
            </div>

            <button id="sortBtnLabel" onclick="toggleSort()"
              class="px-4 py-2 border border-[#161615] bg-white hover:bg-[#161615] hover:text-white text-xs font-medium text-[#161615] flex items-center gap-2 transition">
              <span>Sort: ${state.sortBy === 'name' ? 'Alphabetical (A–Z)' : 'Available Slots'}</span>
              <span>↕</span>
            </button>
          </div>

          <div class="bg-white border-2 border-[#161615]">
            <div class="hidden lg:grid lg:grid-cols-12 gap-4 px-6 py-3 bg-[#E5E0D5] border-b border-[#CFC9BC] text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4A4843]">
              <div class="col-span-5">Faculty Member</div>
              <div class="col-span-3">Specialization</div>
              <div class="col-span-2">Quota Capacity</div>
              <div class="col-span-2 text-right">Action</div>
            </div>

            <div id="supervisorListContainer" class="divide-y divide-[#E2DFD7]">
              ${getSupervisorRowsHTML()}
            </div>
          </div>
        </div>
      `;
    }

    // ==================== LOGS & MILESTONES SCREEN ====================
    else if (state.activeTab === 'logs') {
      title.textContent = 'Consultation Logbook & Milestones';
      main.innerHTML = `
        <div class="space-y-7">

          <div class="bg-white border border-[#DDD9D0] p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Automated Attendance Governance</div>
              <div class="text-base font-medium text-[#161615] mt-0.5">
                Standing: <span class="font-semibold ${state.studentRiskStatus === 'At-Risk' ? 'text-[#8B1E24]' : 'text-[#1E4D3B]'}">${state.studentRiskStatus}</span>
                <span class="font-mono-num text-xs text-[#6B6963] ml-2">(${state.missedLogsCount}/2 consecutive logs missed)</span>
              </div>
              <p class="text-xs text-[#6B6963] mt-1">Missing two consecutive scheduled consultations automatically escalates standing to Supervisor and Coordinator.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
              <button onclick="recordAttendedSession()"
                class="px-3.5 py-2 border border-[#161615] bg-white hover:bg-[#161615] hover:text-white text-xs font-medium text-[#161615] transition">
                Log Attended Session
              </button>
              <button onclick="recordMissedSession()"
                class="px-3.5 py-2 bg-[#8B1E24] hover:bg-[#6E161B] border border-[#6E161B] text-white text-xs font-semibold transition">
                Record Missed Session
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            <section class="lg:col-span-7 bg-white border-2 border-[#161615] p-6">
              <div class="pb-4 border-b border-[#E2DFD7] mb-4">
                <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Supervision Record</div>
                <h2 class="text-base font-medium text-[#161615] mt-0.5">Action-Driven Consultation Logbook</h2>
              </div>

              <form onsubmit="addActionItem(event)" class="flex gap-2.5 mb-5">
                <input id="newActionInput" type="text" required placeholder="Record new agreed action item from consultation..."
                  class="flex-1 px-3.5 py-2 text-xs border border-[#B8B3A8] bg-white text-[#161615] focus:outline-none focus:border-[#161615]" />
                <button type="submit" class="px-4 py-2 bg-[#8B1E24] hover:bg-[#6E161B] border border-[#6E161B] text-white text-xs font-semibold transition">
                  Add Entry
                </button>
              </form>

              <div class="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
                ${state.actionItems.map(item => `
                  <label class="py-3 px-1 flex items-center justify-between gap-4 hover:bg-[#FAF9F6] cursor-pointer transition">
                    <div class="flex items-center gap-3 min-w-0">
                      <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleActionItem(${item.id})" class="w-4 h-4 accent-[#161615] shrink-0" />
                      <span class="text-xs sm:text-sm ${item.done ? 'line-through text-[#8E8A82]' : 'text-[#161615] font-medium'}">${item.text}</span>
                    </div>
                    <span class="font-mono-num text-[11px] text-[#78756E] shrink-0">${item.date}</span>
                  </label>
                `).join('')}
              </div>
            </section>

            <section class="lg:col-span-5 bg-white border border-[#DDD9D0] overflow-hidden">
              <div class="bg-[#E5E0D5] px-6 py-4 border-b border-[#CFC9BC]">
                <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4A4843]">FSKTM Rubric</div>
                <h2 class="text-base font-medium text-[#161615] mt-0.5">Official Assessment Milestones</h2>
              </div>

              <div class="p-6 divide-y divide-[#E2DFD7]">
                ${state.globalMilestones.map(m => `
                  <div class="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                    <div>
                      <div class="text-xs font-medium text-[#161615]">${m.name}</div>
                      <div class="font-mono-num text-[11px] text-[#6B6963] mt-0.5">Due: ${m.due}</div>
                    </div>
                    <span class="font-mono-num px-2 py-0.5 border border-[#CFC9BC] bg-[#F6F5F0] text-[11px] font-semibold text-[#161615] shrink-0">
                      ${m.weight}
                    </span>
                  </div>
                `).join('')}
              </div>
            </section>

          </div>
        </div>
      `;
    }

    // ==================== THESIS HUB & GATEKEEPER SCREEN ====================
    else if (state.activeTab === 'thesis') {
      title.textContent = 'Thesis Hub & Submission Gate';
      const unresolvedCount = state.reviewComments.filter(c => !c.resolved).length;
      const gateCount = (unresolvedCount === 0 ? 1 : 0) + (state.gatekeeper.turnitinUploaded ? 1 : 0) + (state.gatekeeper.supervisorSignOff ? 1 : 0);
      const canFinalSubmit = gateCount === 3;
      const nextVer = `v1.${state.versions.length}`;

      main.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">

          <div class="lg:col-span-8 space-y-6">

            <section class="bg-white border-2 border-[#161615] p-6">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Version Control</div>
                  <h2 class="text-base font-medium text-[#161615] mt-0.5">Publish Revision (${nextVer})</h2>
                </div>
                <span class="px-2.5 py-1 border text-[11px] font-semibold uppercase tracking-[0.06em] ${unresolvedCount > 0 ? 'border-[#6E161B] bg-[#8B1E24] text-white' : 'border-[#1E4D3B] bg-[#1E4D3B] text-white'}">
                  ${unresolvedCount > 0 ? `Locked (${unresolvedCount} Review Note Open)` : 'Unlocked / Ready to Publish'}
                </span>
              </div>

              <p class="text-xs text-[#4A4843] mb-4">
                ${unresolvedCount > 0
                  ? 'Resolve and check off all supervisor review notes on the right to unlock new draft submission.'
                  : 'All supervisor comments resolved. Enter a concise changelog summary to archive the next revision.'}
              </p>

              <form onsubmit="uploadNewVersion(event)" class="flex flex-col sm:flex-row gap-3">
                <input id="revSummaryInput" type="text" required
                  placeholder="${unresolvedCount > 0 ? 'Resolve supervisor review notes first...' : 'Changelog summary for ' + nextVer + ' (e.g., Standardized IEEE citations on p.14)...'}"
                  ${unresolvedCount > 0 ? 'disabled' : ''}
                  class="flex-1 px-3.5 py-2.5 text-xs border border-[#B8B3A8] bg-white text-[#161615] placeholder:text-[#78756E] focus:outline-none focus:border-[#161615] disabled:bg-[#F6F5F0] disabled:border-[#DDD9D0] disabled:text-[#78756E] disabled:cursor-not-allowed transition" />
                <button type="submit" ${unresolvedCount > 0 ? 'disabled' : ''}
                  class="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] shrink-0 transition ${unresolvedCount > 0 ? 'border border-[#DDD9D0] bg-[#F6F5F0] text-[#78756E] cursor-not-allowed' : 'bg-[#8B1E24] hover:bg-[#6E161B] border border-[#6E161B] text-white'}">
                  ${unresolvedCount > 0 ? 'Upload Locked' : `Publish ${nextVer} →`}
                </button>
              </form>
            </section>

            <section class="bg-white border border-[#DDD9D0] overflow-hidden">
              <div class="bg-[#E5E0D5] px-6 py-4 border-b border-[#CFC9BC] flex items-center justify-between gap-4">
                <div>
                  <h2 class="text-base font-medium text-[#161615]">Archived Manuscript Versions</h2>
                  <p class="text-xs text-[#4A4843] mt-0.5">${state.versions.length} revisions recorded in repository</p>
                </div>
                <span class="font-mono-num text-[11px] font-semibold text-[#4A4843]">CHRONOLOGICAL</span>
              </div>

              <div class="p-6 divide-y divide-[#E2DFD7]">
                ${state.versions.map((v, idx) => `
                  <div class="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                    <div class="flex items-start gap-4 min-w-0">
                      <span class="font-mono-num px-2.5 py-1 text-xs font-semibold shrink-0 mt-0.5 ${idx === 0 ? 'bg-[#161615] text-white' : 'border border-[#CFC9BC] bg-[#F6F5F0] text-[#161615]'}">
                        ${v.ver}
                      </span>
                      <div class="min-w-0">
                        <div class="text-sm font-medium text-[#161615] truncate">${v.file}</div>
                        <p class="text-xs text-[#4A4843] mt-1 leading-relaxed">${v.summary}</p>
                        <span class="font-mono-num inline-block text-[11px] text-[#6B6963] mt-1.5">Archived ${v.date}</span>
                      </div>
                    </div>
                    <button type="button" onclick="alert('Opening manuscript preview: ${v.file}')"
                      class="px-3.5 py-1.5 border border-[#161615] bg-white hover:bg-[#161615] hover:text-white text-xs font-medium text-[#161615] shrink-0 transition">
                      Inspect ↗
                    </button>
                  </div>
                `).join('')}
              </div>
            </section>

          </div>

          <aside class="lg:col-span-4 space-y-6">

            <section class="bg-white border border-[#DDD9D0] overflow-hidden">
              <div class="bg-[#E5E0D5] px-6 py-3.5 border-b border-[#CFC9BC] flex items-center justify-between">
                <h2 class="text-xs font-semibold uppercase tracking-[0.08em] text-[#161615]">Supervisor Review Notes</h2>
                <span class="font-mono-num px-2 py-0.5 border text-[10px] font-bold ${unresolvedCount === 0 ? 'border-[#1E4D3B] bg-[#1E4D3B] text-white' : 'border-[#6E161B] bg-[#8B1E24] text-white'}">
                  ${unresolvedCount === 0 ? '0 OPEN' : `${unresolvedCount} OPEN`}
                </span>
              </div>

              <div class="p-6 divide-y divide-[#E2DFD7]">
                ${state.reviewComments.map(c => `
                  <label class="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3 cursor-pointer group">
                    <input type="checkbox" ${c.resolved ? 'checked' : ''} onchange="toggleComment(${c.id})"
                      class="mt-0.5 w-4 h-4 accent-[#161615] shrink-0" />
                    <div class="text-xs leading-relaxed">
                      <span class="font-mono-num inline-block px-1.5 py-0.2 border text-[10px] font-semibold mr-1.5 ${c.resolved ? 'border-[#CFC9BC] bg-[#F6F5F0] text-[#6B6963]' : 'border-[#6E161B] bg-[#8B1E24] text-white'}">
                        ${c.version}
                      </span>
                      <span class="${c.resolved ? 'line-through text-[#8E8A82]' : 'text-[#161615] font-medium group-hover:text-[#8B1E24] transition'}">
                        ${c.comment}
                      </span>
                    </div>
                  </label>
                `).join('')}
              </div>
            </section>

            <section class="bg-white border-2 border-[#161615] overflow-hidden">
              <div class="bg-[#E5E0D5] px-6 py-3.5 border-b border-[#CFC9BC] flex items-center justify-between">
                <div>
                  <h2 class="text-xs font-semibold uppercase tracking-[0.08em] text-[#161615]">AP2 Submission Gate</h2>
                  <p class="text-[11px] text-[#4A4843] mt-0.5">Mandatory pre-submission clearance</p>
                </div>
                <span class="font-mono-num px-2 py-0.5 border border-[#161615] bg-white text-xs font-semibold text-[#161615]">${gateCount}/3</span>
              </div>

              <div class="p-6">
                <div class="divide-y divide-[#E2DFD7] mb-5">
                  <div class="py-3 first:pt-0 flex items-center justify-between gap-3">
                    <div>
                      <div class="text-xs font-medium text-[#161615]">1. Review Comments</div>
                      <div class="text-[11px] text-[#6B6963]">${unresolvedCount === 0 ? 'All items addressed' : `${unresolvedCount} item pending`}</div>
                    </div>
                    <span class="font-mono-num px-2 py-0.5 border text-[10px] font-semibold ${unresolvedCount === 0 ? 'border-[#1E4D3B] bg-[#1E4D3B] text-white' : 'border-[#6E161B] bg-[#8B1E24] text-white'}">
                      ${unresolvedCount === 0 ? 'VERIFIED' : 'PENDING'}
                    </span>
                  </div>

                  <div class="py-3 flex items-center justify-between gap-3">
                    <div>
                      <div class="text-xs font-medium text-[#161615]">2. Turnitin Similarity (&lt;20%)</div>
                      <div class="text-[11px] text-[#6B6963]">${state.gatekeeper.turnitinUploaded ? '14% Similarity Index' : 'PDF report required'}</div>
                    </div>
                    <button onclick="toggleTurnitin()"
                      class="px-3 py-1 border text-[11px] font-semibold transition ${state.gatekeeper.turnitinUploaded ? 'border-[#1E4D3B] bg-[#1E4D3B] text-white' : 'border-[#161615] bg-white text-[#161615] hover:bg-[#161615] hover:text-white'}">
                      ${state.gatekeeper.turnitinUploaded ? '14% ✓' : 'Upload PDF'}
                    </button>
                  </div>

                  <div class="py-3 last:pb-0">
                    <div class="flex items-center justify-between gap-3">
                      <div>
                        <div class="text-xs font-medium text-[#161615]">3. Supervisor Sign-Off</div>
                        <div class="text-[11px] text-[#6B6963]">${state.gatekeeper.supervisorSignOff ? 'Authorized by Dr. Azlan' : 'Requires Supervisor role'}</div>
                      </div>
                      <span class="font-mono-num px-2 py-0.5 border text-[10px] font-semibold ${state.gatekeeper.supervisorSignOff ? 'border-[#1E4D3B] bg-[#1E4D3B] text-white' : 'border-[#CFC9BC] bg-[#F6F5F0] text-[#4A4843]'}">
                        ${state.gatekeeper.supervisorSignOff ? 'SIGNED' : 'AWAITING'}
                      </span>
                    </div>
                    ${state.gatekeeper.supervisorSignOff && state.gatekeeper.signatureDataUrl ? `
                      <div class="mt-2.5 p-2 border border-[#CFC9BC] bg-[#FAF9F6] flex items-center justify-between gap-2">
                        <img src="${state.gatekeeper.signatureDataUrl}" alt="Supervisor Signature" class="h-8 object-contain" />
                        <span class="font-mono-num text-[10px] text-[#6B6963]">${state.gatekeeper.signedAt}</span>
                      </div>
                    ` : ''}
                  </div>
                </div>

                <button onclick="finalSubmitThesis()" ${!canFinalSubmit || state.gatekeeper.finalSubmitted ? 'disabled' : ''}
                  class="w-full py-2.5 text-xs font-semibold uppercase tracking-[0.08em] transition ${state.gatekeeper.finalSubmitted
                    ? 'bg-[#1E4D3B] border border-[#1E4D3B] text-white'
                    : canFinalSubmit
                      ? 'bg-[#8B1E24] hover:bg-[#6E161B] border border-[#6E161B] text-white'
                      : 'border border-[#DDD9D0] bg-[#F6F5F0] text-[#78756E] cursor-not-allowed'}">
                  ${state.gatekeeper.finalSubmitted ? 'Final Thesis Submitted ✓' : canFinalSubmit ? 'Execute Final Submission →' : 'Complete 3 Checks to Unlock'}
                </button>
              </div>
            </section>

          </aside>

        </div>
      `;
    }
  }

  // ==================== 2. SUPERVISOR ROLE ====================
  else if (state.currentRole === 'supervisor') {
    const mySup = state.supervisors[0];
    const pendingReqs = state.requests.filter(r => r.status === 'Pending').length;
    const openCommentsCount = state.reviewComments.filter(c => !c.resolved).length;

    if (state.activeTab === 'overview') {
      title.textContent = 'Supervisor Console — Assoc. Prof. Dr. Azlan';

      main.innerHTML = `
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-3 bg-white border-2 border-[#161615] divide-y md:divide-y-0 md:divide-x divide-[#DDD9D0]">
            <div class="p-6">
              <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Supervision Quota / Artificial Intelligence</div>
              <div class="font-mono-num text-2xl font-semibold text-[#161615] mt-1">${mySup.filled} / ${mySup.max} Slots</div>
              <div class="text-xs text-[#6B6963] mt-1">${mySup.max - mySup.filled} remaining capacity for 2026/2027</div>
            </div>
            <div class="p-6">
              <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Pending Applications</div>
              <div class="font-mono-num text-2xl font-semibold text-[#161615] mt-1">${pendingReqs}</div>
              <div class="text-xs text-[#6B6963] mt-1">Student proposals awaiting review</div>
            </div>
            <div class="p-6 flex flex-col justify-between">
              <div>
                <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Thesis Gatekeeper</div>
                <div class="text-xs text-[#4A4843] mt-1">Tan Pei Shing (v1.2) — ${state.gatekeeper.supervisorSignOff ? 'Signed Off' : 'Pending Sign-Off'}</div>
              </div>
              <button onclick="setTab('thesis')" class="mt-3 self-start px-3.5 py-1.5 bg-[#8B1E24] hover:bg-[#6E161B] border border-[#6E161B] text-white text-xs font-semibold transition">
                Open Manuscript Review →
              </button>
            </div>
          </div>

          <div class="bg-white border border-[#DDD9D0]">
            <div class="px-6 py-3.5 bg-[#E5E0D5] border-b border-[#CFC9BC] flex items-center justify-between">
              <h2 class="text-xs font-semibold uppercase tracking-[0.1em] text-[#161615]">Incoming Supervision Applications</h2>
              <span class="font-mono-num text-[11px] text-[#4A4843]">${state.requests.length} TOTAL</span>
            </div>

            <div class="divide-y divide-[#E2DFD7]">
              ${state.requests.map(req => `
                <div class="px-6 py-4 grid grid-cols-1 md:grid-cols-12 items-center gap-4">
                  <div class="md:col-span-4">
                    <div class="font-medium text-[#161615] text-sm">${req.studentName}</div>
                    <div class="font-mono-num text-[11px] text-[#78756E] mt-0.5">${req.email}</div>
                  </div>
                  <div class="md:col-span-5">
                    <div class="text-sm font-medium text-[#161615]">${req.title}</div>
                    <div class="text-xs text-[#6B6963] mt-0.5">Stack: ${req.stack} ${req.fileName ? `/ File: ${req.fileName}` : ''}</div>
                  </div>
                  <div class="md:col-span-3 flex md:justify-end gap-2">
                    ${req.status === 'Pending' ? `
                      <button onclick="approveRequest(${req.id})" class="px-4 py-1.5 bg-[#161615] hover:bg-[#1E4D3B] text-white text-xs font-medium transition">Accept</button>
                      <button onclick="declineRequest(${req.id})" class="px-4 py-1.5 border border-[#161615] bg-white hover:border-[#8B1E24] hover:text-[#8B1E24] text-xs font-medium text-[#161615] transition">Decline</button>
                    ` : `<span class="px-3 py-1 border border-[#CFC9BC] bg-[#F6F5F0] text-xs font-semibold text-[#161615]">${req.status}</span>`}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    // ==================== BALANCED SUPERVISOR MANUSCRIPT REVIEW WITH SIGNATURE PAD ====================
    else if (state.activeTab === 'thesis') {
      title.textContent = 'Manuscript Review & Gatekeeper Sign-Off';

      main.innerHTML = `
        <div class="w-full space-y-7">

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

            <section class="lg:col-span-7 bg-white border border-[#DDD9D0] flex flex-col justify-between overflow-hidden">
              <div>
                <div class="bg-[#E5E0D5] px-6 py-4 border-b border-[#CFC9BC] flex items-center justify-between gap-3">
                  <div>
                    <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4A4843]">Supervisee / Tan Pei Shing (24220647)</div>
                    <h2 class="text-base font-medium text-[#161615] mt-0.5">Submitted Drafts — Explainable Edge-AI Defect Detection</h2>
                  </div>
                  <span class="font-mono-num text-[11px] font-semibold text-[#4A4843] shrink-0">${state.versions.length} REVS</span>
                </div>

                <div class="p-6 divide-y divide-[#E2DFD7]">
                  ${state.versions.map((v, idx) => `
                    <div class="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                      <div class="flex items-start gap-3.5 min-w-0">
                        <span class="font-mono-num px-2 py-0.5 text-xs font-semibold shrink-0 mt-0.5 ${idx === 0 ? 'bg-[#161615] text-white' : 'border border-[#CFC9BC] bg-[#F6F5F0] text-[#161615]'}">
                          ${v.ver}
                        </span>
                        <div class="min-w-0">
                          <div class="text-sm font-medium text-[#161615] truncate">${v.file}</div>
                          <p class="text-xs text-[#4A4843] mt-0.5">${v.summary}</p>
                          <span class="font-mono-num text-[11px] text-[#6B6963]">Submitted ${v.date}</span>
                        </div>
                      </div>
                      <button type="button" onclick="alert('Inspecting student submission: ${v.file}')"
                        class="px-3.5 py-1.5 border border-[#161615] bg-white hover:bg-[#161615] hover:text-white text-xs font-medium text-[#161615] shrink-0 transition">
                        Review PDF ↗
                      </button>
                    </div>
                  `).join('')}
                </div>
              </div>
            </section>

            <aside class="lg:col-span-5 bg-white border border-[#DDD9D0] flex flex-col justify-between overflow-hidden">
              <div>
                <div class="bg-[#E5E0D5] px-6 py-4 border-b border-[#CFC9BC] flex items-center justify-between">
                  <div>
                    <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4A4843]">Final Clearance Authorization</div>
                    <h2 class="text-base font-medium text-[#161615] mt-0.5">AP2 Gatekeeper Sign-Off</h2>
                  </div>
                  <span class="px-2 py-0.5 border text-[10px] font-semibold uppercase tracking-[0.08em] ${state.gatekeeper.supervisorSignOff ? 'border-[#1E4D3B] bg-[#1E4D3B] text-white' : 'border-[#161615] bg-white text-[#161615]'}">
                    ${state.gatekeeper.supervisorSignOff ? 'Signed' : 'Pending'}
                  </span>
                </div>

                <div class="p-6 divide-y divide-[#E2DFD7] text-xs">
                  <div class="py-3 first:pt-0 flex items-center justify-between">
                    <span class="text-[#4A4843]">Latest Draft Archived</span>
                    <span class="font-mono-num font-semibold text-[#161615]">${state.versions[0].ver} (${state.versions[0].date})</span>
                  </div>
                  <div class="py-3 flex items-center justify-between">
                    <span class="text-[#4A4843]">Unresolved Review Notes</span>
                    <span class="font-mono-num px-2 py-0.5 border text-[10px] font-semibold ${openCommentsCount === 0 ? 'border-[#1E4D3B] bg-[#1E4D3B] text-white' : 'border-[#6E161B] bg-[#8B1E24] text-white'}">
                      ${openCommentsCount} OPEN
                    </span>
                  </div>
                  <div class="py-3 last:pb-0 flex items-center justify-between">
                    <span class="text-[#4A4843]">Turnitin Similarity Report</span>
                    <span class="font-mono-num font-semibold ${state.gatekeeper.turnitinUploaded ? 'text-[#1E4D3B]' : 'text-[#8B1E24]'}">
                      ${state.gatekeeper.turnitinUploaded ? '14% (Verified)' : 'Not Uploaded Yet'}
                    </span>
                  </div>
                </div>

                ${state.gatekeeper.supervisorSignOff && state.gatekeeper.signatureDataUrl ? `
                  <div class="mx-6 mb-4 p-3 border border-[#161615] bg-[#FAF9F6]">
                    <div class="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.08em] text-[#78756E] mb-1">
                      <span>Authorized Electronic Signature</span>
                      <span class="font-mono-num text-[#1E4D3B]">${state.gatekeeper.signedAt}</span>
                    </div>
                    <img src="${state.gatekeeper.signatureDataUrl}" alt="Supervisor Signature" class="h-12 object-contain" />
                  </div>
                ` : ''}
              </div>

              <div class="px-6 pb-6 pt-2">
                ${state.gatekeeper.supervisorSignOff ? `
                  <button onclick="revokeSignature()"
                    class="w-full py-3 text-xs font-semibold uppercase tracking-[0.08em] border border-[#1E4D3B] bg-[#1E4D3B] hover:bg-[#161615] hover:border-[#161615] text-white transition">
                    ✓ Digital Sign-Off Granted (Click to Revoke)
                  </button>
                ` : `
                  <button onclick="openSignatureModal()"
                    class="w-full py-3 text-xs font-semibold uppercase tracking-[0.08em] border border-[#6E161B] bg-[#8B1E24] hover:bg-[#6E161B] text-white transition">
                    Grant Thesis Gatekeeper Sign-Off ✎
                  </button>
                `}
              </div>
            </aside>

          </div>

          <section class="w-full bg-white border-2 border-[#161615] overflow-hidden">
            <div class="bg-[#E5E0D5] px-6 sm:px-7 py-4 border-b border-[#CFC9BC] flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4A4843]">Traceable Feedback Engine</div>
                <h3 class="text-base font-medium text-[#161615] mt-0.5">Revision Notes &amp; Issue Requirement on ${state.versions[0].ver}</h3>
              </div>
              <span class="font-mono-num px-2.5 py-1 border text-[11px] font-bold ${openCommentsCount === 0 ? 'border-[#1E4D3B] bg-[#1E4D3B] text-white' : 'border-[#6E161B] bg-[#8B1E24] text-white'}">
                ${openCommentsCount === 0 ? 'ALL NOTES RESOLVED' : `${openCommentsCount} OPEN REQUIREMENT`}
              </span>
            </div>

            <div class="p-6 sm:p-7">
              <form onsubmit="addSupervisorComment(event)" class="flex flex-col sm:flex-row gap-3 pb-6 border-b border-[#E2DFD7]">
                <input id="supCommentInput" type="text" required
                  placeholder="Enter required revision on ${state.versions[0].ver} (automatically locks student upload until checked off)..."
                  class="flex-1 px-3.5 py-2.5 text-xs border border-[#B8B3A8] bg-white text-[#161615] placeholder:text-[#78756E] focus:outline-none focus:border-[#161615]" />
                <button type="submit" class="px-5 py-2.5 bg-[#8B1E24] hover:bg-[#6E161B] border border-[#6E161B] text-white text-xs font-semibold uppercase tracking-[0.06em] shrink-0 transition">
                  Post Review Note →
                </button>
              </form>

              <div class="divide-y divide-[#E2DFD7]">
                ${state.reviewComments.map(c => `
                  <div class="py-3.5 last:pb-0 flex items-center justify-between gap-4">
                    <div class="flex items-center gap-3 min-w-0 text-xs sm:text-sm">
                      <span class="font-mono-num px-2 py-0.5 border border-[#CFC9BC] bg-[#F6F5F0] text-[#161615] text-[11px] font-semibold shrink-0">
                        ${c.version}
                      </span>
                      <span class="${c.resolved ? 'line-through text-[#8E8A82]' : 'text-[#161615] font-medium'}">
                        ${c.comment}
                      </span>
                    </div>
                    <span class="font-mono-num px-2.5 py-0.5 border text-[10px] font-semibold shrink-0 ${c.resolved ? 'border-[#1E4D3B] bg-[#1E4D3B] text-white' : 'border-[#6E161B] bg-[#8B1E24] text-white'}">
                      ${c.resolved ? 'RESOLVED' : 'OPEN'}
                    </span>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>

        </div>
      `;
    }

    else if (state.activeTab === 'logs') {
      title.textContent = 'Supervisee Progress & Consultation Logs';

      main.innerHTML = `
        <div class="space-y-6">
          <div class="bg-white border-2 border-[#161615]">
            <div class="px-6 py-3.5 bg-[#E5E0D5] border-b border-[#CFC9BC]">
              <h2 class="text-xs font-semibold uppercase tracking-[0.1em] text-[#161615]">Active Supervisees — Milestone &amp; Attendance Standing</h2>
            </div>
            <div class="divide-y divide-[#E2DFD7]">
              <div class="px-6 py-4 grid grid-cols-1 md:grid-cols-12 items-center gap-4">
                <div class="md:col-span-4">
                  <div class="font-medium text-sm text-[#161615]">Tan Pei Shing <span class="font-mono-num text-xs text-[#78756E]">(24220647)</span></div>
                  <div class="text-xs text-[#6B6963] mt-0.5">Explainable Edge-AI Defect Detection</div>
                </div>
                <div class="md:col-span-3 text-xs text-[#4A4843]">
                  Stage: <span class="font-medium text-[#161615]">AP2 Prototype</span>
                </div>
                <div class="md:col-span-3">
                  <span class="inline-flex items-center gap-1.5 text-xs font-semibold ${state.studentRiskStatus === 'At-Risk' ? 'text-[#8B1E24]' : 'text-[#1E4D3B]'}">
                    <span class="w-1.5 h-1.5 ${state.studentRiskStatus === 'At-Risk' ? 'bg-[#8B1E24]' : 'bg-[#1E4D3B]'}"></span>
                    ${state.studentRiskStatus}
                  </span>
                  <div class="font-mono-num text-[11px] text-[#78756E]">${state.missedLogsCount}/2 missed logs</div>
                </div>
                <div class="md:col-span-2 flex md:justify-end">
                  <span class="font-mono-num text-xs text-[#4A4843]">Next: ${state.nextConsultation.date}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white border border-[#DDD9D0] p-6">
            <div class="pb-4 border-b border-[#E2DFD7] mb-4">
              <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Agreed Action Items</div>
              <h3 class="text-base font-medium text-[#161615] mt-0.5">Consultation Logbook — Tan Pei Shing</h3>
            </div>

            <form onsubmit="addActionItem(event)" class="flex gap-2.5 mb-5">
              <input id="newActionInput" type="text" required placeholder="Assign new action item for next consultation..."
                class="flex-1 px-3.5 py-2 text-xs border border-[#B8B3A8] bg-white text-[#161615] focus:outline-none focus:border-[#161615]" />
              <button type="submit" class="px-4 py-2 bg-[#8B1E24] hover:bg-[#6E161B] border border-[#6E161B] text-white text-xs font-semibold transition">
                Assign Task
              </button>
            </form>

            <div class="divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
              ${state.actionItems.map(item => `
                <label class="py-3 px-1 flex items-center justify-between gap-4 hover:bg-[#FAF9F6] cursor-pointer transition">
                  <div class="flex items-center gap-3 min-w-0">
                    <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleActionItem(${item.id})" class="w-4 h-4 accent-[#161615] shrink-0" />
                    <span class="text-xs sm:text-sm ${item.done ? 'line-through text-[#8E8A82]' : 'text-[#161615] font-medium'}">${item.text}</span>
                  </div>
                  <span class="font-mono-num text-[11px] text-[#78756E] shrink-0">${item.date}</span>
                </label>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }
  }

  // ==================== 3. COORDINATOR ROLE ====================
  else if (state.currentRole === 'coordinator') {
    if (state.activeTab === 'directory') {
      title.textContent = 'Faculty Supervision Quota Audit';
      main.innerHTML = `
        <div class="bg-white border-2 border-[#161615]">
          <div class="hidden lg:grid lg:grid-cols-12 gap-4 px-6 py-3 bg-[#E5E0D5] border-b border-[#CFC9BC] text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4A4843]">
            <div class="col-span-5">Faculty Member</div>
            <div class="col-span-3">Specialization</div>
            <div class="col-span-2">Quota Capacity</div>
            <div class="col-span-2 text-right">Status</div>
          </div>
          <div id="supervisorListContainer" class="divide-y divide-[#E2DFD7]">
            ${getSupervisorRowsHTML()}
          </div>
        </div>
      `;
    } else {
      title.textContent = 'Coordinator Governance Console';
      const atRiskCount = state.coordinatorStudents.filter(s => s.status === 'At-Risk').length + (state.studentRiskStatus === 'At-Risk' ? 1 : 0);

      main.innerHTML = `
        <div class="space-y-6">
          <div class="grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#DDD9D0] divide-y lg:divide-y-0 lg:divide-x divide-[#DDD9D0]">
            <div class="p-5">
              <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Total AP1 &amp; AP2 Cohort</div>
              <div class="font-mono-num text-2xl font-semibold text-[#161615] mt-1">142</div>
            </div>
            <div class="p-5">
              <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Unassigned Students</div>
              <div class="font-mono-num text-2xl font-semibold text-[#161615] mt-1">6</div>
            </div>
            <div class="p-5">
              <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8B1E24]">At-Risk Standing Alerts</div>
              <div class="font-mono-num text-2xl font-semibold text-[#8B1E24] mt-1">${atRiskCount}</div>
            </div>
            <div class="p-5">
              <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78756E]">Final Gate Cleared</div>
              <div class="font-mono-num text-2xl font-semibold text-[#1E4D3B] mt-1">${state.gatekeeper.finalSubmitted ? '39' : '38'}</div>
            </div>
          </div>

          <div class="bg-white border-2 border-[#161615]">
            <div class="px-6 py-3.5 bg-[#E5E0D5] border-b border-[#CFC9BC]">
              <h2 class="text-xs font-semibold uppercase tracking-[0.1em] text-[#161615]">Cohort Standing &amp; Early Intervention Registry</h2>
            </div>

            <div class="divide-y divide-[#E2DFD7]">
              ${state.coordinatorStudents.map((st, idx) => {
                const effStatus = idx === 0 ? state.studentRiskStatus : st.status;
                const effMissed = idx === 0 ? state.missedLogsCount : st.missedLogs;
                const isRisk = effStatus === 'At-Risk';
                return `
                  <div class="px-6 py-4 grid grid-cols-1 md:grid-cols-12 items-center gap-4">
                    <div class="md:col-span-4 min-w-0">
                      <div class="font-medium text-[#161615] text-sm truncate">${st.name} <span class="font-mono-num text-xs text-[#78756E]">(${st.matric})</span></div>
                      <div class="font-mono-num text-[11px] text-[#78756E] truncate mt-0.5">${st.email}</div>
                    </div>

                    <div class="md:col-span-3 text-xs text-[#4A4843]">
                      <div>Stage: <span class="font-medium text-[#161615]">${st.milestone}</span></div>
                      <div class="text-[11px] text-[#78756E] mt-0.5">Supervisor: ${st.sup}</div>
                    </div>

                    <div class="md:col-span-3">
                      <span class="inline-flex items-center gap-1.5 text-xs font-semibold ${isRisk ? 'text-[#8B1E24]' : 'text-[#1E4D3B]'}">
                        <span class="w-1.5 h-1.5 ${isRisk ? 'bg-[#8B1E24]' : 'bg-[#1E4D3B]'}"></span>
                        ${effStatus}
                      </span>
                      <div class="font-mono-num text-[11px] text-[#78756E] mt-0.5">${effMissed} missed log(s)</div>
                    </div>

                    <div class="md:col-span-2 flex md:justify-end">
                      <button onclick="alert('Formal intervention notice dispatched to ${st.name} and ${st.sup}.')"
                        class="px-3.5 py-1.5 text-xs font-semibold border transition ${isRisk ? 'bg-[#8B1E24] hover:bg-[#6E161B] border-[#6E161B] text-white' : 'border-[#161615] bg-white text-[#161615] hover:bg-[#161615] hover:text-white'}">
                        Issue Notice
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }
  }
}

// ==================== INTERACTIVE HANDLERS ====================
function setOverviewSubTab(sub) { state.overviewSubTab = sub; renderView(); }

function updateSearch(val) {
  state.searchQuery = val;
  const container = document.getElementById('supervisorListContainer');
  if (container) container.innerHTML = getSupervisorRowsHTML();
}

function toggleSort() {
  state.sortBy = state.sortBy === 'name' ? 'slots' : 'name';
  const btn = document.getElementById('sortBtnLabel');
  if (btn) btn.innerHTML = `<span>Sort: ${state.sortBy === 'name' ? 'Alphabetical (A–Z)' : 'Available Slots'}</span><span>↕</span>`;
  const container = document.getElementById('supervisorListContainer');
  if (container) container.innerHTML = getSupervisorRowsHTML();
}

function openRequestModal(supId) {
  state.selectedSupId = supId;
  state.selectedProposalFile = '';
  const sup = state.supervisors.find(s => s.id === supId);
  document.getElementById('reqModalSupName').textContent = 'Recipient: ' + sup.name;
  document.getElementById('reqFileName').textContent = 'Select proposal PDF file...';
  document.getElementById('reqFileInput').value = '';
  document.getElementById('requestModal').classList.remove('hidden');
}
function closeRequestModal() { document.getElementById('requestModal').classList.add('hidden'); }

function handleProposalFileSelect(e) {
  const file = e.target.files[0];
  if (file) {
    state.selectedProposalFile = file.name;
    document.getElementById('reqFileName').textContent = 'Attached: ' + file.name;
  }
}

function submitSupervisionRequest(e) {
  e.preventDefault();
  state.requests.push({
    id: Date.now(),
    studentName: 'Tan Pei Shing (24220647)',
    email: '24220647@siswa.um.edu.my',
    supId: state.selectedSupId,
    title: document.getElementById('reqTitle').value,
    stack: document.getElementById('reqStack').value,
    fileName: state.selectedProposalFile || 'Proposal_Draft.pdf',
    status: 'Pending'
  });
  closeRequestModal();
  renderView();
}

function approveRequest(reqId) {
  const req = state.requests.find(r => r.id === reqId);
  if (req && req.status === 'Pending') {
    req.status = 'Accepted';
    const sup = state.supervisors.find(s => s.id === req.supId);
    if (sup && sup.filled < sup.max) sup.filled += 1;
    renderView();
  }
}

function declineRequest(reqId) {
  const req = state.requests.find(r => r.id === reqId);
  if (req) { req.status = 'Declined'; renderView(); }
}

function toggleActionItem(id) {
  const item = state.actionItems.find(a => a.id === id);
  if (item) { item.done = !item.done; renderView(); }
}

function addActionItem(e) {
  e.preventDefault();
  const input = document.getElementById('newActionInput');
  state.actionItems.push({ id: Date.now(), date: '19 Dec 2026', text: input.value, done: false });
  input.value = '';
  renderView();
}

function recordMissedSession() {
  state.missedLogsCount += 1;
  if (state.missedLogsCount >= 2) state.studentRiskStatus = 'At-Risk';
  else if (state.missedLogsCount === 1) state.studentRiskStatus = 'Behind Schedule';
  renderView();
}

function recordAttendedSession() {
  state.missedLogsCount = 0;
  state.studentRiskStatus = 'On Track';
  renderView();
}

function toggleComment(id) {
  const c = state.reviewComments.find(x => x.id === id);
  if (c) { c.resolved = !c.resolved; renderView(); }
}

function addSupervisorComment(e) {
  e.preventDefault();
  const input = document.getElementById('supCommentInput');
  const latestVer = state.versions[0] ? state.versions[0].ver : 'v1.2';
  state.reviewComments.push({
    id: Date.now(),
    stage: 'ap2',
    version: latestVer,
    comment: input.value,
    resolved: false
  });
  input.value = '';
  renderNotifications();
  renderView();
}

function uploadNewVersion(e) {
  e.preventDefault();
  const summary = document.getElementById('revSummaryInput').value;
  const nextNum = state.versions.length;
  state.versions.unshift({
    ver: `v1.${nextNum}`,
    stage: 'ap2',
    date: '19 Dec 2026',
    file: `Final_Revised_v1.${nextNum}.pdf`,
    summary: summary
  });
  renderView();
}

function toggleTurnitin() { state.gatekeeper.turnitinUploaded = !state.gatekeeper.turnitinUploaded; renderView(); }
function finalSubmitThesis() { state.gatekeeper.finalSubmitted = true; renderView(); }