// ===== STATE =====
const state = {
  view: 'dashboard', // 'dashboard' | 'section' | 'roadmap' | 'admin'
  section: null,
  filterFrom: '',
  filterTo: '',
  modal: null,
  editTask: null,
  modalSection: null,
  pendingUpload: null,
  editRoadmapItem: null,
  roadmapMonth: null,
  previewTask: null,
  previewSecName: '',
  adminTab: 'filetypes',
  drilldownMonth: null,
  drilldownSection: null,
};

// ===== SVG ICONS =====
const ICO = {
  eye:    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="8" cy="8" rx="6.5" ry="4.5"/><circle cx="8" cy="8" r="1.8" fill="currentColor" stroke="none"/></svg>`,
  dl:     `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 11.5L3.5 7h3V2.5h3V7h3L8 11.5z"/><rect x="2.5" y="13" width="11" height="1.2" rx="0.6"/></svg>`,
  edit:   `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 2.5l2.5 2.5-8 8H3v-2.5l8-8z"/></svg>`,
  upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 15V4m0 0l-4 4m4-4l4 4"/><path d="M4 20h16"/></svg>`,
  file:   `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M4 1h6l3 3v10a1 1 0 01-1 1H4a1 1 0 01-1-1V2a1 1 0 011-1z"/></svg>`,
};

// ===== HELPERS =====
function getTasks(secId, from, to) {
  const sec = SECTIONS.find(s => s.id === secId);
  if (!sec) return [];
  return sec.tasks.filter(t => {
    if (!from && !to) return true;
    const my = t.monthYear;
    if (!my) return true;
    if (from && my < from.substring(0, 7)) return false;
    if (to   && my > to.substring(0, 7))   return false;
    return true;
  });
}

function statusBadge(s) {
  if (!s) return '';
  const idx = MASTER.statuses.indexOf(s);
  const cls = idx === 0 ? 'badge-done'
            : idx === 1 ? 'badge-pending'
            : idx === 2 ? 'badge-inprog'
            : 'badge-planned';
  return `<span class="badge ${cls}">${s}</span>`;
}

function ownerChip(t) {
  const bg  = t.ownerBg    || '#f1f5f9';
  const clr = t.ownerColor || '#475569';
  const ini = t.ownerInitials || '—';
  const nm  = t.ownerName  ? t.ownerName.split(' ')[0] : '—';
  return `<div class="owner-chip">
    <div class="owner-avatar" style="background:${bg};color:${clr}">${ini}</div>
    <span class="owner-name">${nm}</span>
  </div>`;
}

function docIcons(t, secId) {
  const isDone = t.status === MASTER.statuses[0] || t.status === 'Completed';
  const pCls = isDone ? 'icon-btn preview'  : 'icon-btn disabled';
  const dCls = isDone ? 'icon-btn download' : 'icon-btn disabled';
  const pAct = isDone ? `onclick="openPreview('${secId}',${t.id})"` : '';
  const dAct = isDone ? `onclick="downloadDoc('${secId}',${t.id})"` : '';
  const badge = t.uploadedFile
    ? `<span class="file-badge" title="${t.uploadedFile}">${t.uploadedFile.substring(0,14)}${t.uploadedFile.length>14?'…':''}</span>` : '';
  return `<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
    ${badge}
    <div class="icon-actions">
      <button class="${pCls}" title="Preview" ${pAct}>${ICO.eye}</button>
      <button class="${dCls}" title="Download" ${dAct}>${ICO.dl}</button>
    </div>
  </div>`;
}

function makeDocHTML(task, secName) {
  const ds = new Date().toLocaleDateString('en-AE', { year:'numeric', month:'long', day:'numeric' });
  return `<div class="doc-page">
    <div class="dh">
      <div class="dl">DEWA · AI Adoption Team</div>
      <div class="dt">${task.topic}</div>
      <div class="dm">Section: ${secName} &nbsp;·&nbsp; Owner: ${task.ownerName} &nbsp;·&nbsp; ${ds}</div>
    </div>
    <div class="ds"><h3>Executive Summary</h3>
      <p>This document captures the deliverable details for <em>"${task.topic}"</em> within the ${secName} workstream of DEWA's AI Adoption Team programme.</p>
    </div>
    <div class="ds"><h3>Objectives</h3><ul>
      <li>Drive awareness around ${task.topic.split(' ').slice(0,4).join(' ')} across the organisation.</li>
      <li>Align internal communications with DEWA's AI adoption and Microsoft 365 strategy.</li>
      <li>Support employee readiness and confidence in AI-powered tools.</li>
    </ul></div>
    <div class="ds"><h3>Deliverable Details</h3>
      <table class="dtbl">
        <tr><th>Field</th><th>Value</th></tr>
        <tr><td>Topic</td><td>${task.topic}</td></tr>
        <tr><td>Section</td><td>${secName}</td></tr>
        <tr><td>File Type</td><td>${task.fileType || '—'}</td></tr>
        <tr><td>Month / Year</td><td>${task.monthYear || '—'}</td></tr>
        <tr><td>Status</td><td>${task.status}</td></tr>
        <tr><td>Owner</td><td>${task.ownerName}</td></tr>
        <tr><td>Initiated On</td><td>${task.initiatedOn || '—'}</td></tr>
        <tr><td>Published On</td><td>${task.publishedOn || '—'}</td></tr>
        <tr><td>Attached File</td><td>${task.uploadedFile || '—'}</td></tr>
      </table>
    </div>
    <div class="ds"><h3>Outcomes & Notes</h3>
      <p>This activity has been completed and approved by the AI Adoption Team. All relevant assets are ready for distribution across SharePoint, email, and the DEWA intranet portal.</p>
    </div>
    <div class="df">DEWA AI Adoption Team · Confidential · Generated ${ds}</div>
  </div>`;
}

// ===== SECTION CARDS =====
function renderSectionCard(sec) {
  const tasks   = sec.tasks;
  const done    = tasks.filter(t => t.status === 'Completed').length;
  const inProg  = tasks.filter(t => t.status === 'In Progress').length;
  const pending = tasks.filter(t => t.status === 'Pending').length;
  const pct     = tasks.length ? Math.round(done / tasks.length * 100) : 0;
  return `<div class="section-card" onclick="goSection('${sec.id}')">
    <div class="sec-top">
      <div class="sec-icon" style="background:${sec.bg}">${sec.icon}</div>
      <div>
        <div class="sec-title">${sec.name}</div>
        <div class="sec-count">${tasks.length} tasks total</div>
      </div>
    </div>
    <div class="sec-body">
      <div class="sec-donut-wrap">
        <canvas id="donut-${sec.id}" width="72" height="72" aria-label="${pct}% done"></canvas>
        <div class="sec-donut-label">
          <div class="sec-donut-pct">${pct}%</div>
          <div class="sec-donut-sub">done</div>
        </div>
      </div>
      <div class="sec-stats">
        <div class="stat-row"><span class="stat-dot" style="background:#15803d"></span><span class="stat-name">Completed</span><span class="stat-num">${done}</span></div>
        ${inProg ? `<div class="stat-row"><span class="stat-dot" style="background:#1d4ed8"></span><span class="stat-name">In Progress</span><span class="stat-num">${inProg}</span></div>` : ''}
        <div class="stat-row"><span class="stat-dot" style="background:#b45309"></span><span class="stat-name">Pending</span><span class="stat-num">${pending}</span></div>
        <span class="view-link" style="color:${sec.color}">View all tasks →</span>
      </div>
    </div>
  </div>`;
}

// ===== ROADMAP GRID (shared) =====
function renderRoadmapGrid() {
  const cols = MONTHS.map(m => {
    const items = ROADMAP[m] || [];
    return `<div>
      <div class="month-label">${m}</div>
      ${items.map(it => {
        const sec = SECTIONS.find(s => s.id === it.section);
        const clr = SEC_COLOR[it.section] || '#888';
        const lbl = sec ? sec.name.split(' ')[0] : it.section;
        return `<div class="month-item" style="border-left-color:${clr}" onclick="openRoadmapEdit('${m}',${it.id})">
          <div class="month-item-tag" style="color:${clr}">${lbl}</div>
          ${it.title}
        </div>`;
      }).join('')}
      <button class="add-item-btn" onclick="openRoadmapAdd('${m}')">+ add</button>
    </div>`;
  }).join('');
  return `<div class="roadmap-grid">${cols}</div>`;
}

// ===== DASHBOARD =====
function renderDashboard() {
  const all     = SECTIONS.flatMap(s => s.tasks);
  const total   = all.length;
  const done    = all.filter(t => t.status === 'Completed').length;
  const inProg  = all.filter(t => t.status === 'In Progress').length;
  const pending = all.filter(t => t.status === 'Pending').length;
  const pct     = total ? Math.round(done / total * 100) : 0;
  const rTotal  = Object.values(ROADMAP).reduce((a, v) => a + v.length, 0);
  const leg     = SECTIONS.map(s => `<span><span class="dot" style="background:${s.color}"></span>${s.name}</span>`).join('');

  return `<div class="page">
    <div class="metrics-row">
      <div class="metric-card"><div class="metric-label">Total Tasks</div><div class="metric-value">${total}</div><div class="metric-sub">across all sections</div></div>
      <div class="metric-card"><div class="metric-label">Completed</div><div class="metric-value" style="color:#15803d">${done}</div><div class="metric-sub">${pct}% completion rate</div></div>
      <div class="metric-card"><div class="metric-label">In Progress</div><div class="metric-value" style="color:#1d4ed8">${inProg}</div><div class="metric-sub">actively being worked</div></div>
      <div class="metric-card"><div class="metric-label">Pending</div><div class="metric-value" style="color:#b45309">${pending}</div><div class="metric-sub">awaiting action</div></div>
      <div class="metric-card"><div class="metric-label">Roadmap</div><div class="metric-value" style="color:#6d28d9">${rTotal}</div><div class="metric-sub">planned activities</div></div>
    </div>

    <div class="sections-grid">${SECTIONS.map(renderSectionCard).join('')}</div>

    <div class="chart-card">
      <div class="chart-card-header">
        <div>
          <div class="chart-card-title">📊 Marketing Plan — Activity Overview</div>
          <div class="chart-card-sub">Planned activities by section and month · May – Oct 2025</div>
        </div>
        <button class="ghost-btn" onclick="goRoadmap()">View full plan →</button>
      </div>
      <div class="roadmap-legend" style="padding:0 0 8px">${leg}</div>
      <div class="chart-canvas-wrap" style="height:210px">
        <canvas id="roadmap-chart-dash"></canvas>
      </div>
    </div>

    ${renderModals()}
  </div>`;
}

// ===== SECTION DETAIL =====
function renderSectionDetail(secId) {
  const sec = SECTIONS.find(s => s.id === secId);
  if (!sec) return '';
  const tasks   = getTasks(secId, state.filterFrom, state.filterTo);
  const done    = tasks.filter(t => t.status === 'Completed').length;
  const inProg  = tasks.filter(t => t.status === 'In Progress').length;
  const pending = tasks.filter(t => t.status === 'Pending').length;
  const pct     = tasks.length ? Math.round(done / tasks.length * 100) : 0;

  const rows = tasks.length
    ? tasks.map(t => `<tr>
        <td style="color:var(--text-tertiary);font-size:11px;width:32px">${t.sno}</td>
        <td style="max-width:240px">${t.topic}</td>
        <td>${statusBadge(t.status)}</td>
        <td>${t.fileType ? `<span class="filetype-tag">${t.fileType}</span>` : ''}</td>
        <td>${ownerChip(t)}</td>
        <td style="color:var(--text-secondary);font-size:11px;white-space:nowrap">${t.monthYear || '—'}</td>
        <td style="color:var(--text-secondary);font-size:11px;white-space:nowrap">${t.publishedOn || '—'}</td>
        <td>${docIcons(t, secId)}</td>
        <td><button class="icon-btn edit-ic" title="Edit" onclick="openEdit('${secId}',${t.id})">${ICO.edit}</button></td>
      </tr>`).join('')
    : `<tr><td colspan="9"><div class="empty-state"><div class="empty-state-icon">🔍</div>No tasks match the selected date range.</div></td></tr>`;

  const calIco = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="12" height="11" rx="2"/><path d="M2 7h12M5 1v3M11 1v3"/></svg>`;
  return `<div class="page">
    <div class="section-detail-header">
      <div style="display:flex;align-items:center;gap:12px">
        <button class="back-btn" onclick="goDashboard()">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 3L5 8l5 5"/></svg>
          Home
        </button>
        <div class="section-detail-title"><span style="font-size:22px">${sec.icon}</span> ${sec.name}</div>
      </div>
      <button class="add-btn" onclick="openAdd('${secId}')">+ Add task</button>
    </div>
    <div class="filter-bar">
      <div class="filter-pill">
        ${calIco}
        <input type="date" id="filterFrom" value="${state.filterFrom}" onchange="applyFilter()" title="From date">
        <span class="filter-pill-sep">→</span>
        <input type="date" id="filterTo" value="${state.filterTo}" onchange="applyFilter()" title="To date">
        ${(state.filterFrom || state.filterTo) ? `<button class="filter-clear" onclick="clearFilter()" title="Clear filter">×</button>` : ''}
      </div>
      <span class="filter-count">${tasks.length} of ${sec.tasks.length} tasks</span>
    </div>
    <div class="metrics-row" style="margin-bottom:18px">
      <div class="metric-card"><div class="metric-label">Total</div><div class="metric-value">${tasks.length}</div></div>
      <div class="metric-card"><div class="metric-label">Completed</div><div class="metric-value" style="color:#15803d">${done}</div></div>
      <div class="metric-card"><div class="metric-label">In Progress</div><div class="metric-value" style="color:#1d4ed8">${inProg}</div></div>
      <div class="metric-card"><div class="metric-label">Pending</div><div class="metric-value" style="color:#b45309">${pending}</div></div>
      <div class="metric-card"><div class="metric-label">Completion</div><div class="metric-value">${pct}%</div></div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>#</th><th>Topic</th><th>Status</th><th>Type</th>
          <th>Owner</th><th>Month</th><th>Published</th><th>Doc</th><th></th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    ${renderModals()}
  </div>`;
}

// ===== MARKETING PLAN PAGE =====
function renderRoadmapPage() {
  const total = Object.values(ROADMAP).reduce((a, v) => a + v.length, 0);
  const leg   = SECTIONS.map(s => `<span><span class="dot" style="background:${s.color}"></span>${s.name}</span>`).join('');

  const monthMetrics = MONTHS.map(m => {
    const cnt = (ROADMAP[m] || []).length;
    return `<div class="metric-card"><div class="metric-label">${m.split(' ')[0]}</div><div class="metric-value">${cnt}</div><div class="metric-sub">activities</div></div>`;
  }).join('');

  return `<div class="page">
    <div class="section-detail-header">
      <div style="display:flex;align-items:center;gap:12px">
        <button class="back-btn" onclick="goDashboard()">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 3L5 8l5 5"/></svg>
          Home
        </button>
        <div class="section-detail-title">🗺️ AI Marketing Horizon Plan</div>
      </div>
      <button class="add-btn" onclick="openRoadmapAdd('May 2025')">+ Add activity</button>
    </div>

    <div class="metrics-row" style="margin-bottom:22px">
      <div class="metric-card"><div class="metric-label">Total Planned</div><div class="metric-value" style="color:#6d28d9">${total}</div><div class="metric-sub">across 6 months</div></div>
      ${monthMetrics}
    </div>

    <div class="chart-card" style="margin-bottom:22px">
      <div class="chart-card-header">
        <div>
          <div class="chart-card-title">📊 Activity Distribution — by Month &amp; Section</div>
          <div class="chart-card-sub">Stacked view of planned marketing activities across all sections</div>
        </div>
      </div>
      <div class="roadmap-legend" style="padding:0 0 10px">${leg}</div>
      <div class="chart-canvas-wrap" style="height:280px">
        <canvas id="roadmap-chart-plan"></canvas>
      </div>
    </div>

    <div class="roadmap-card">
      <div class="roadmap-header">
        <div>
          <div class="roadmap-title">Monthly Activity Grid</div>
          <div class="roadmap-subtitle">Click any card to edit · "+ add" to create new activities</div>
        </div>
      </div>
      <div class="roadmap-legend">${leg}</div>
      ${renderRoadmapGrid()}
    </div>
    ${renderModals()}
  </div>`;
}

// ===== ADMIN PAGE =====
function renderAdminPage() {
  const tabs = [
    { key: 'filetypes', label: '📎 File Types' },
    { key: 'statuses',  label: '🏷️ Task Statuses' },
    { key: 'sections',  label: '📋 Section Names' },
  ];
  const tabNav = tabs.map(t =>
    `<button class="admin-tab ${state.adminTab === t.key ? 'active' : ''}" onclick="setAdminTab('${t.key}')">${t.label}</button>`
  ).join('');

  let body = '';

  if (state.adminTab === 'filetypes') {
    const rows = MASTER.fileTypes.map((ft, i) => `
      <div class="admin-list-item">
        <input class="admin-item-input" type="text" value="${ft}" id="ft-${i}"
          onblur="adminUpdateItem('fileTypes',${i},this.value)"
          onkeydown="if(event.key==='Enter')this.blur()">
        <button class="admin-item-del" onclick="adminRemoveItem('fileTypes',${i})" title="Remove">×</button>
      </div>`).join('');
    body = `
      <p class="admin-note">These values populate the <strong>File Type</strong> dropdown when adding or editing tasks. Edit inline and click outside to save.</p>
      <div class="admin-list">${rows}</div>
      <div class="admin-add-row">
        <input type="text" class="admin-add-input" id="ft-new" placeholder="New file type…" onkeydown="if(event.key==='Enter')adminAddItem('fileTypes')">
        <button class="add-btn" onclick="adminAddItem('fileTypes')">+ Add</button>
      </div>`;
  }

  if (state.adminTab === 'statuses') {
    const badgeCls = ['badge-done', 'badge-pending', 'badge-inprog', 'badge-planned'];
    const rows = MASTER.statuses.map((st, i) => `
      <div class="admin-list-item">
        <span class="badge ${badgeCls[i] || 'badge-planned'}" style="min-width:90px;text-align:center;flex-shrink:0">${st}</span>
        <input class="admin-item-input" style="flex:1" type="text" value="${st}" id="st-${i}"
          onkeydown="if(event.key==='Enter')adminRenameStatus(${i},this.value)">
        <button class="save-btn" style="padding:5px 13px;font-size:11px" onclick="adminRenameStatus(${i},document.getElementById('st-${i}').value)">Save</button>
        ${i >= 3 ? `<button class="admin-item-del" onclick="adminRemoveStatus(${i})" title="Remove">×</button>` : ''}
      </div>`).join('');
    body = `
      <p class="admin-note">Badge colours are positional: <span class="badge badge-done">1st = Completed</span> &nbsp;<span class="badge badge-pending">2nd = Pending</span> &nbsp;<span class="badge badge-inprog">3rd = In Progress</span>. Renaming updates all existing tasks automatically. The first 3 statuses cannot be removed.</p>
      <div class="admin-list">${rows}</div>
      <div class="admin-add-row">
        <input type="text" class="admin-add-input" id="st-new" placeholder="New status…" onkeydown="if(event.key==='Enter')adminAddItem('statuses')">
        <button class="add-btn" onclick="adminAddItem('statuses')">+ Add</button>
      </div>`;
  }

  if (state.adminTab === 'sections') {
    const rows = SECTIONS.map(sec => `
      <div class="admin-list-item">
        <span class="admin-sec-icon" style="background:${sec.bg}">${sec.icon}</span>
        <input class="admin-item-input" style="flex:1" type="text" value="${sec.name}" id="sn-${sec.id}"
          onkeydown="if(event.key==='Enter')adminSaveSection('${sec.id}')">
        <button class="save-btn" style="padding:5px 13px;font-size:11px" onclick="adminSaveSection('${sec.id}')">Save</button>
      </div>`).join('');
    body = `
      <p class="admin-note">Rename section tile headers. Changes reflect immediately in the sidebar navigation, dashboard cards, and section detail views.</p>
      <div class="admin-list">${rows}</div>`;
  }

  return `<div class="page">
    <div class="section-detail-header" style="margin-bottom:24px">
      <div style="display:flex;align-items:center;gap:12px">
        <button class="back-btn" onclick="goDashboard()">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 3L5 8l5 5"/></svg>
          Home
        </button>
        <div class="section-detail-title">⚙️ Admin — Master Values</div>
      </div>
    </div>
    <div class="admin-card">
      <div class="admin-tabs">${tabNav}</div>
      <div class="admin-tab-body">${body}</div>
    </div>
    ${renderModals()}
  </div>`;
}

// ===== MODALS =====
function uploadZone() {
  if (state.pendingUpload) {
    const f = state.pendingUpload;
    return `<div class="upload-zone" style="cursor:default">
      <div class="upload-file-info">
        <span>${ICO.file}</span><strong>${f.name}</strong>
        <span style="color:var(--text-tertiary);font-size:10px">${(f.size/1024).toFixed(1)} KB</span>
        <button class="upload-remove" onclick="removePendingUpload()">✕ Remove</button>
      </div>
    </div>`;
  }
  return `<div class="upload-zone" onclick="document.getElementById('fileInput').click()">
    <label class="upload-zone-label">
      ${ICO.upload}
      <strong>Click to upload a file</strong>
      <span>PDF, DOCX, PPTX, XLSX, PNG, JPG (max 50 MB)</span>
    </label>
    <input type="file" id="fileInput" onchange="handleFileSelect(event)" accept=".pdf,.docx,.pptx,.xlsx,.png,.jpg,.jpeg,.gif,.mp4">
  </div>`;
}

function renderTaskModal() {
  if (state.modal !== 'task') return '';
  const sec  = SECTIONS.find(s => s.id === state.modalSection);
  const t    = state.editTask || { topic:'', status: MASTER.statuses[1]||'Pending', fileType:'', monthYear:'', initiatedOn:'', publishedOn:'', ownerName:'', uploadedFile:null };
  const isEdit = !!state.editTask;

  const statusOpts   = MASTER.statuses.map(s => `<option ${t.status===s?'selected':''}>${s}</option>`).join('');
  const fileTypeOpts = `<option value="" ${!t.fileType?'selected':''}>—</option>` +
    MASTER.fileTypes.map(ft => `<option ${t.fileType===ft?'selected':''}>${ft}</option>`).join('');

  return `<div class="modal-overlay" onclick="overlayClose(event)">
    <div class="modal" onclick="event.stopPropagation()">
      <div class="modal-title">${isEdit ? 'Edit Task' : 'New Task'} — ${sec ? sec.name : ''}</div>
      <div class="form-grid">
        <div class="form-row span2"><label>Topic</label><textarea id="fTopic" rows="2">${t.topic}</textarea></div>
        <div class="form-row"><label>Status</label><select id="fStatus">${statusOpts}</select></div>
        <div class="form-row"><label>Owner</label><input id="fOwner" type="text" value="${t.ownerName||''}" placeholder="e.g. Sara Al Mansoori"></div>
        <div class="form-row"><label>File Type</label><select id="fFileType">${fileTypeOpts}</select></div>
        <div class="form-row"><label>Month &amp; Year</label><input id="fMonthYear" type="month" value="${t.monthYear||''}"></div>
        <div class="form-row"><label>Initiated On</label><input id="fInitiated" type="date" value="${t.initiatedOn||''}"></div>
        <div class="form-row"><label>Published On</label><input id="fPublished" type="date" value="${t.publishedOn||''}"></div>
        <hr class="form-divider">
        <div class="form-row span2"><label>Attach Document</label><div id="uploadZoneSlot">${uploadZone()}</div></div>
        ${t.uploadedFile ? `<div class="span2" style="font-size:10px;color:var(--text-secondary)">Current file: <span style="color:var(--blue)">${t.uploadedFile}</span>${t.fileId ? ` <a href="/api/files/${t.fileId}" target="_blank" style="color:var(--blue);margin-left:6px">↗ open</a>` : ''}</div>` : ''}
      </div>
      <div class="form-actions">
        ${isEdit ? `<button class="del-btn" onclick="deleteTask()">Delete task</button>` : ''}
        <button class="cancel-btn" onclick="closeModal()">Cancel</button>
        <button class="save-btn" onclick="saveTask()">Save</button>
      </div>
    </div>
  </div>`;
}

function renderRoadmapModal() {
  if (state.modal !== 'roadmap') return '';
  const it     = state.editRoadmapItem || { title:'', section: SECTIONS[0]?.id||'campaigns', status:'Planned' };
  const isEdit = !!state.editRoadmapItem;
  const rStatuses = ['Planned', ...MASTER.statuses].filter((v,i,a) => a.indexOf(v)===i);
  const statusOpts = rStatuses.map(s => `<option ${it.status===s?'selected':''}>${s}</option>`).join('');
  return `<div class="modal-overlay" onclick="overlayClose(event)">
    <div class="modal" onclick="event.stopPropagation()" style="width:440px">
      <div class="modal-title">${isEdit ? 'Edit Activity' : 'Add Activity'} — ${state.roadmapMonth}</div>
      <div class="form-grid">
        <div class="form-row span2"><label>Activity Title</label><input id="rTitle" type="text" value="${it.title}" placeholder="Enter activity title…"></div>
        <div class="form-row"><label>Section</label><select id="rSection">
          ${SECTIONS.map(s => `<option value="${s.id}" ${it.section===s.id?'selected':''}>${s.name}</option>`).join('')}
        </select></div>
        <div class="form-row"><label>Status</label><select id="rStatus">${statusOpts}</select></div>
      </div>
      <div class="form-actions">
        ${isEdit ? `<button class="del-btn" onclick="deleteRoadmapItem()">Delete</button>` : ''}
        <button class="cancel-btn" onclick="closeModal()">Cancel</button>
        <button class="save-btn" onclick="saveRoadmapItem()">Save</button>
      </div>
    </div>
  </div>`;
}

function renderPreviewModal() {
  if (state.modal !== 'preview' || !state.previewTask) return '';
  const t = state.previewTask;
  const body = t.fileId
    ? `<iframe src="/api/files/${t.fileId}" class="preview-iframe" title="${t.topic}"></iframe>`
    : `<div class="preview-body">${makeDocHTML(t, state.previewSecName)}</div>`;
  return `<div class="modal-overlay" onclick="overlayClose(event)">
    <div class="preview-modal ${t.fileId ? 'preview-modal--file' : ''}" onclick="event.stopPropagation()">
      <div class="preview-header">
        <div>
          <div class="preview-title">${t.topic}</div>
          <div class="preview-sub">${state.previewSecName} · ${t.ownerName}</div>
        </div>
        <div class="preview-actions">
          <button class="icon-btn download" title="Download" onclick="downloadDoc('${t._secId}',${t.id})">${ICO.dl}</button>
          <button class="preview-close" onclick="closeModal()">✕</button>
        </div>
      </div>
      ${body}
    </div>
  </div>`;
}

function renderModals() {
  return renderTaskModal() + renderRoadmapModal() + renderPreviewModal() + renderDrilldownModal();
}

// ===== CHARTS =====
function initDonuts() {
  SECTIONS.forEach(sec => {
    const canvas = document.getElementById('donut-' + sec.id);
    if (!canvas) return;
    if (canvas._chart) canvas._chart.destroy();
    const done   = sec.tasks.filter(t => t.status === 'Completed').length;
    const inProg = sec.tasks.filter(t => t.status === 'In Progress').length;
    const pend   = sec.tasks.filter(t => t.status === 'Pending').length;
    const empty  = done === 0 && inProg === 0 && pend === 0;
    canvas._chart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Completed', 'In Progress', 'Pending'],
        datasets: [{
          data: empty ? [1] : [done, inProg, pend],
          backgroundColor: empty ? ['#e2e8f0'] : ['#15803d', '#1d4ed8', '#b45309'],
          borderWidth: 0,
        }]
      },
      options: { responsive: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, cutout: '68%', animation: { duration: 500 } }
    });
  });
}

function initRoadmapChart(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  if (canvas._chart) canvas._chart.destroy();

  const datasets = SECTIONS.map(sec => ({
    label: sec.name,
    data: MONTHS.map(m => (ROADMAP[m] || []).filter(it => it.section === sec.id).length),
    backgroundColor: sec.color + 'cc',
    hoverBackgroundColor: sec.color,
    borderRadius: 6,
    borderSkipped: false,
    borderWidth: 0,
  }));

  canvas._chart = new Chart(canvas, {
    type: 'bar',
    data: { labels: MONTHS.map(m => m.split(' ')[0] + ' ' + m.split(' ')[1].slice(2)), datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: true },
      onClick(evt, elements) {
        if (!elements.length) return;
        const el = elements[0];
        const month = MONTHS[el.index];
        const sec   = SECTIONS[el.datasetIndex];
        openDrilldown(month, sec);
      },
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { boxWidth: 10, boxHeight: 10, font: { size: 11 }, color: '#64748b', padding: 18 }
        },
        tooltip: {
          callbacks: {
            footer(items) { return 'Click to see activities'; }
          }
        }
      },
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          border: { display: false },
          ticks: { color: '#94a3b8', font: { size: 11 } }
        },
        y: {
          stacked: true,
          beginAtZero: true,
          border: { display: false },
          grid: { color: 'rgba(0,0,0,0.04)' },
          ticks: { stepSize: 1, color: '#94a3b8', font: { size: 11 } }
        }
      }
    }
  });
}

function openDrilldown(month, sec) {
  state.drilldownMonth   = month;
  state.drilldownSection = sec;
  state.modal = 'drilldown';
  render();
  if (state.view === 'dashboard') setTimeout(() => { initDonuts(); initRoadmapChart('roadmap-chart-dash'); }, 80);
  if (state.view === 'roadmap')   setTimeout(() => initRoadmapChart('roadmap-chart-plan'), 80);
}

function renderDrilldownModal() {
  if (state.modal !== 'drilldown' || !state.drilldownMonth) return '';
  const month = state.drilldownMonth;
  const sec   = state.drilldownSection;
  const items = (ROADMAP[month] || []).filter(it => it.section === sec.id);
  const statusColor = { Planned: '#6d28d9', Completed: '#15803d', 'In Progress': '#1d4ed8' };

  const rows = items.length
    ? items.map(it => {
        const clr = statusColor[it.status] || '#94a3b8';
        return `<div class="drilldown-item">
          <div class="drilldown-dot" style="background:${sec.color}"></div>
          <div class="drilldown-text">${it.title}</div>
          <span class="badge" style="background:${clr}1a;color:${clr};flex-shrink:0">${it.status}</span>
        </div>`;
      }).join('')
    : `<div class="drilldown-empty">No activities planned for ${sec.name} in ${month}</div>`;

  const total = (ROADMAP[month] || []).length;
  return `<div class="modal-overlay" onclick="overlayClose(event)">
    <div class="drilldown-modal" onclick="event.stopPropagation()">
      <div class="drilldown-header">
        <div>
          <div class="drilldown-title">
            <span style="color:${sec.color}">${sec.icon}</span> ${sec.name} · ${month}
          </div>
          <div class="drilldown-sub">${items.length} of ${total} activities in this month</div>
        </div>
        <button class="preview-close" onclick="closeModal()">✕</button>
      </div>
      <div class="drilldown-body">${rows}</div>
    </div>
  </div>`;
}

// ===== SIDEBAR & HEADER =====
function renderSidebarNav() {
  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;

  const v = state.view;
  const activeSec = v === 'section' ? state.section : null;

  let html = `
    <button class="nav-item ${v==='dashboard'?'active':''}"
      style="${v==='dashboard'?'--nav-accent:#00A859':''}" onclick="goDashboard()">
      <span class="nav-icon">🏠</span><span class="nav-label">Command Center</span>
    </button>
    <div class="nav-divider"></div>
    <div class="nav-group-label">Sections</div>`;

  SECTIONS.forEach(sec => {
    const active = activeSec === sec.id;
    html += `<button class="nav-item ${active?'active':''}"
      style="${active ? `--nav-accent:${sec.color};background:${sec.color}22;` : ''}"
      onclick="goSection('${sec.id}')">
      <span class="nav-icon">${sec.icon}</span>
      <span class="nav-label">${sec.name}</span>
      <span class="nav-count">${sec.tasks.length}</span>
    </button>`;
  });

  html += `
    <div class="nav-divider"></div>
    <div class="nav-group-label">Planning</div>
    <button class="nav-item ${v==='roadmap'?'active':''}"
      style="${v==='roadmap'?'--nav-accent:#a78bfa':''}" onclick="goRoadmap()">
      <span class="nav-icon">🗺️</span><span class="nav-label">Marketing Plan</span>
    </button>
    <div class="nav-divider"></div>
    <div class="nav-group-label">System</div>
    <button class="nav-item ${v==='admin'?'active':''}"
      style="${v==='admin'?'--nav-accent:#94a3b8':''}" onclick="goAdmin()">
      <span class="nav-icon">⚙️</span><span class="nav-label">Admin</span>
    </button>`;

  nav.innerHTML = html;
}

function updateHeader() {
  const titleEl = document.getElementById('page-title');
  const subEl   = document.getElementById('page-sub');
  if (!titleEl) return;

  const v = state.view;
  if (v === 'dashboard') {
    titleEl.textContent = 'Command Center';
    if (subEl) {
      const all  = SECTIONS.flatMap(s => s.tasks);
      const done = all.filter(t => t.status === 'Completed').length;
      subEl.textContent = `${all.length} tasks across ${SECTIONS.length} sections · ${done} completed`;
    }
  } else if (v === 'section') {
    const sec = SECTIONS.find(s => s.id === state.section);
    titleEl.textContent = sec ? sec.name : '';
    if (subEl && sec) {
      const done  = sec.tasks.filter(t => t.status === 'Completed').length;
      const inP   = sec.tasks.filter(t => t.status === 'In Progress').length;
      const pend  = sec.tasks.filter(t => t.status === 'Pending').length;
      subEl.textContent = `${sec.tasks.length} tasks · ${done} done · ${inP} in progress · ${pend} pending`;
    }
  } else if (v === 'roadmap') {
    titleEl.textContent = 'Marketing Plan';
    if (subEl) {
      const total = Object.values(ROADMAP).reduce((a, v) => a + v.length, 0);
      subEl.textContent = `${total} planned activities · May – Oct 2025`;
    }
  } else if (v === 'admin') {
    titleEl.textContent = 'Admin';
    if (subEl) subEl.textContent = 'Manage master values, section names, and configuration';
  }
}

// ===== MAIN RENDER =====
function render() {
  const content = document.getElementById('main-content');

  if (state.view === 'dashboard') {
    content.innerHTML = renderDashboard();
    setTimeout(() => { initDonuts(); initRoadmapChart('roadmap-chart-dash'); }, 80);
  } else if (state.view === 'section') {
    content.innerHTML = renderSectionDetail(state.section);
  } else if (state.view === 'roadmap') {
    content.innerHTML = renderRoadmapPage();
    setTimeout(() => initRoadmapChart('roadmap-chart-plan'), 80);
  } else if (state.view === 'admin') {
    content.innerHTML = renderAdminPage();
  }

  renderSidebarNav();
  updateHeader();
}

// ===== NAVIGATION =====
function goSection(id)  { state.section = id; state.view = 'section'; state.modal = null; state.filterFrom = ''; state.filterTo = ''; render(); }
function goDashboard()  { state.view = 'dashboard'; state.section = null; state.modal = null; state.pendingUpload = null; render(); }
function goRoadmap()    { state.view = 'roadmap';   state.section = null; state.modal = null; render(); }
function goAdmin()      { state.view = 'admin';     state.section = null; state.modal = null; render(); }

// ===== ADMIN ACTIONS =====
function setAdminTab(tab) { state.adminTab = tab; render(); }

function adminAddItem(key) {
  const id  = key === 'fileTypes' ? 'ft-new' : 'st-new';
  const val = (document.getElementById(id)?.value || '').trim();
  if (!val) { showToast('Enter a value first'); return; }
  if (MASTER[key].includes(val)) { showToast('Value already exists'); return; }
  MASTER[key].push(val);
  render();
  showToast('Added successfully');
}

function adminRemoveItem(key, idx) {
  if (!confirm(`Remove "${MASTER[key][idx]}"?`)) return;
  MASTER[key].splice(idx, 1);
  render();
  showToast('Removed');
}

function adminUpdateItem(key, idx, val) {
  if (val.trim()) MASTER[key][idx] = val.trim();
}

function adminRenameStatus(idx, newVal) {
  const val = newVal.trim();
  if (!val) { showToast('Value cannot be empty'); return; }
  const old = MASTER.statuses[idx];
  MASTER.statuses[idx] = val;
  SECTIONS.forEach(sec => sec.tasks.forEach(t => { if (t.status === old) t.status = val; }));
  render();
  showToast(`Renamed "${old}" → "${val}"`);
}

function adminRemoveStatus(idx) {
  if (idx < 3) { showToast('Cannot remove the first 3 statuses'); return; }
  if (!confirm(`Remove "${MASTER.statuses[idx]}"?`)) return;
  MASTER.statuses.splice(idx, 1);
  render();
  showToast('Status removed');
}

function adminSaveSection(secId) {
  const sec = SECTIONS.find(s => s.id === secId);
  const val = (document.getElementById('sn-' + secId)?.value || '').trim();
  if (!val) { showToast('Name cannot be empty'); return; }
  if (sec) sec.name = val;
  render();
  showToast('Section name updated');
}

// ===== TASK MODAL ACTIONS =====
function openAdd(secId) {
  state.modal = 'task'; state.modalSection = secId; state.editTask = null; state.pendingUpload = null; render();
}
function openEdit(secId, taskId) {
  const sec = SECTIONS.find(s => s.id === secId);
  state.editTask = sec.tasks.find(t => t.id === taskId);
  state.modalSection = secId; state.modal = 'task'; state.pendingUpload = null; render();
}
function closeModal() {
  state.modal = null; state.editTask = null; state.pendingUpload = null;
  state.editRoadmapItem = null; state.roadmapMonth = null; state.previewTask = null;
  state.drilldownMonth = null; state.drilldownSection = null;
  render();
  if (state.view === 'dashboard') setTimeout(() => { initDonuts(); initRoadmapChart('roadmap-chart-dash'); }, 80);
  if (state.view === 'roadmap')   setTimeout(() => initRoadmapChart('roadmap-chart-plan'), 80);
}
function overlayClose(e) { if (e.target.classList.contains('modal-overlay')) closeModal(); }

function handleFileSelect(e) {
  const file = e.target.files[0];
  if (file) {
    state.pendingUpload = file;
    const slot = document.getElementById('uploadZoneSlot');
    if (slot) slot.innerHTML = uploadZone();
  }
}
function removePendingUpload() {
  state.pendingUpload = null;
  const slot = document.getElementById('uploadZoneSlot');
  if (slot) slot.innerHTML = uploadZone();
}

async function saveTask() {
  const sec    = SECTIONS.find(s => s.id === state.modalSection);
  const topic  = document.getElementById('fTopic').value.trim();
  if (!topic) { showToast('Topic is required'); return; }
  const status = document.getElementById('fStatus').value;
  const raw    = document.getElementById('fOwner').value.trim();
  const o      = raw ? ownerFromName(raw) : { name: '—', initials: '—', color: '#64748b', bg: '#f1f5f9' };

  // Upload new file if one was selected
  let uploadedFile = state.pendingUpload ? state.pendingUpload.name : (state.editTask?.uploadedFile ?? null);
  let fileId       = state.editTask?.fileId ?? null;
  if (state.pendingUpload) {
    try {
      const fd = new FormData();
      fd.append('file', state.pendingUpload);
      const res  = await fetch('/api/upload', { method: 'POST', body: fd });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      fileId       = data.id;
      uploadedFile = data.filename;
    } catch (err) {
      showToast('File upload failed — task not saved');
      console.error(err);
      return;
    }
  }

  const patch = {
    topic, status, fileType: document.getElementById('fFileType').value,
    monthYear:   document.getElementById('fMonthYear').value,
    initiatedOn: document.getElementById('fInitiated').value,
    publishedOn: document.getElementById('fPublished').value,
    uploadedFile,
    fileId,
    ownerName: o.name, ownerInitials: o.initials, ownerColor: o.color, ownerBg: o.bg,
  };

  if (state.editTask) {
    // Update in-memory
    Object.assign(state.editTask, patch);
    // Persist to DB if we have a dbId
    if (state.editTask.dbId) {
      fetch(`/api/tasks/${state.editTask.dbId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic, status,
          file_type:      patch.fileType,
          month_year:     patch.monthYear,
          initiated_on:   patch.initiatedOn,
          published_on:   patch.publishedOn,
          owner_name_raw: patch.ownerName,
          file_id:        fileId,
        }),
      }).catch(() => showToast('Warning: DB sync failed'));
    }
  } else {
    // Create in-memory first so UI updates immediately
    const newId  = Math.max(0, ...sec.tasks.map(t => t.id)) + 1;
    const newSno = sec.tasks.length + 1;
    const newTask = { id: newId, sno: newSno, ...patch };
    sec.tasks.push(newTask);

    // Persist to DB and store the returned dbId on the task
    fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        section_slug:   sec.id,
        sno:            newSno,
        topic,          status,
        file_type:      patch.fileType,
        month_year:     patch.monthYear,
        initiated_on:   patch.initiatedOn,
        published_on:   patch.publishedOn,
        owner_name_raw: patch.ownerName,
        file_id:        fileId,
      }),
    })
    .then(r => r.json())
    .then(data => { if (data.dbId) newTask.dbId = data.dbId; })
    .catch(() => showToast('Warning: DB sync failed'));
  }

  state.modal = null; state.editTask = null; state.pendingUpload = null;
  render();
  if (state.view === 'dashboard') setTimeout(() => { initDonuts(); initRoadmapChart('roadmap-chart-dash'); }, 80);
  showToast('Task saved');
}

function deleteTask() {
  if (!confirm('Delete this task?')) return;
  const sec  = SECTIONS.find(s => s.id === state.modalSection);
  const task = state.editTask;

  // Persist to DB if we have a dbId
  if (task.dbId) {
    fetch(`/api/tasks/${task.dbId}`, { method: 'DELETE' })
      .catch(() => showToast('Warning: DB sync failed'));
  }

  sec.tasks = sec.tasks.filter(t => t.id !== task.id);
  sec.tasks.forEach((t, i) => t.sno = i + 1);
  state.modal = null; state.editTask = null;
  render();
  if (state.view === 'dashboard') setTimeout(() => { initDonuts(); initRoadmapChart('roadmap-chart-dash'); }, 80);
  showToast('Task deleted');
}

// ===== FILTER =====
function applyFilter() {
  state.filterFrom = document.getElementById('filterFrom').value;
  state.filterTo   = document.getElementById('filterTo').value;
  render();
}
function clearFilter() { state.filterFrom = ''; state.filterTo = ''; render(); }

// ===== ROADMAP ACTIONS =====
function openRoadmapAdd(month) {
  state.modal = 'roadmap'; state.roadmapMonth = month; state.editRoadmapItem = null; render();
  if (state.view === 'dashboard') setTimeout(() => { initDonuts(); initRoadmapChart('roadmap-chart-dash'); }, 80);
}
function openRoadmapEdit(month, itemId) {
  state.roadmapMonth = month;
  state.editRoadmapItem = (ROADMAP[month] || []).find(it => it.id === itemId);
  state.modal = 'roadmap'; render();
  if (state.view === 'dashboard') setTimeout(() => { initDonuts(); initRoadmapChart('roadmap-chart-dash'); }, 80);
}
function saveRoadmapItem() {
  const title = document.getElementById('rTitle').value.trim();
  if (!title) { showToast('Title is required'); return; }
  const section = document.getElementById('rSection').value;
  const status  = document.getElementById('rStatus').value;
  if (!ROADMAP[state.roadmapMonth]) ROADMAP[state.roadmapMonth] = [];
  if (state.editRoadmapItem) {
    Object.assign(state.editRoadmapItem, { title, section, status });
  } else {
    const allIds = Object.values(ROADMAP).flatMap(v => v.map(i => i.id));
    ROADMAP[state.roadmapMonth].push({ id: Math.max(0, ...allIds) + 1, title, section, status });
  }
  state.modal = null; state.editRoadmapItem = null;
  render();
  showToast('Activity saved');
}
function deleteRoadmapItem() {
  if (!confirm('Delete this roadmap activity?')) return;
  ROADMAP[state.roadmapMonth] = (ROADMAP[state.roadmapMonth] || []).filter(it => it.id !== state.editRoadmapItem.id);
  state.modal = null; state.editRoadmapItem = null;
  render();
  showToast('Activity deleted');
}

// ===== PREVIEW & DOWNLOAD =====
function openPreview(secId, taskId) {
  const sec = SECTIONS.find(s => s.id === secId);
  const task = sec.tasks.find(t => t.id === taskId);
  task._secId = secId;
  state.previewTask = task; state.previewSecName = sec.name; state.modal = 'preview';
  render();
}

function downloadDoc(secId, taskId) {
  const sec  = SECTIONS.find(s => s.id === secId);
  const task = sec.tasks.find(t => t.id === taskId);

  // If a real file was uploaded, download it directly from the server
  if (task.fileId) {
    const a = document.createElement('a');
    a.href     = `/api/files/${task.fileId}?download=1`;
    a.download = task.uploadedFile || task.topic.replace(/[^a-z0-9]/gi, '_').substring(0, 50);
    a.click();
    showToast('Downloading file…');
    return;
  }

  // Fallback: generate an HTML summary document
  const body = makeDocHTML(task, sec.name);
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${task.topic}</title>
  <style>body{font-family:Georgia,serif;max-width:720px;margin:40px auto;padding:0 24px;color:#222;line-height:1.6}
  .dh{text-align:center;border-bottom:2px solid #1d4ed8;padding-bottom:16px;margin-bottom:24px}
  .dl{font-size:10px;font-weight:700;letter-spacing:.1em;color:#1d4ed8;text-transform:uppercase;margin-bottom:5px}
  .dt{font-size:18px;font-weight:700;color:#111;margin-bottom:4px}.dm{font-size:10px;color:#777;font-family:Arial,sans-serif}
  .ds{margin-bottom:20px}.ds h3{font-size:11px;font-weight:700;color:#1d4ed8;text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px;font-family:Arial,sans-serif}
  .ds p{font-size:13px;line-height:1.7;color:#333;margin-bottom:8px}.ds ul{margin-left:18px;font-size:13px;line-height:1.9;color:#333}
  .dtbl{width:100%;border-collapse:collapse;font-size:11px;font-family:Arial,sans-serif}
  .dtbl th{background:#1d4ed8;color:white;padding:6px 10px;text-align:left;font-weight:500}
  .dtbl td{padding:6px 10px;border-bottom:.5px solid #eee;color:#333}.dtbl tr:nth-child(even) td{background:#f7f9ff}
  .df{margin-top:28px;padding-top:12px;border-top:.5px solid #ddd;font-size:9px;color:#aaa;text-align:center;font-family:Arial,sans-serif}
  </style></head><body>${body}</body></html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = task.topic.replace(/[^a-z0-9]/gi, '_').substring(0, 50) + '.html'; a.click();
  URL.revokeObjectURL(url);
  showToast('Document downloaded');
}

// ===== TOAST =====
function showToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2500);
}

// ===== KEYBOARD =====
document.addEventListener('keydown', e => { if (e.key === 'Escape' && state.modal) closeModal(); });

// ===== INIT =====
render();

(function initHeaderDate() {
  const el = document.getElementById('header-date');
  if (el) el.textContent = new Date().toLocaleDateString('en-AE', { weekday:'short', year:'numeric', month:'short', day:'numeric' });
})();

// Load live task data (dbId, fileId, uploadedFile) from DB to survive page reloads
async function loadTasksFromDB() {
  try {
    const res = await fetch('/api/tasks');
    if (!res.ok) return;
    const dbTasks = await res.json();

    // Group DB rows by section slug
    const bySection = {};
    dbTasks.forEach(dt => {
      (bySection[dt.sectionSlug] = bySection[dt.sectionSlug] || []).push(dt);
    });

    SECTIONS.forEach(sec => {
      const rows = bySection[sec.id];
      if (!rows || rows.length === 0) return;

      // Replace this section's tasks entirely from DB data
      sec.tasks = rows.map((dt, i) => {
        const o = ownerFromName(dt.ownerNameRaw);
        return {
          id:            i + 1,
          dbId:          dt.dbId,
          sno:           dt.sno,
          topic:         dt.topic,
          status:        dt.status,
          fileType:      dt.fileType,
          monthYear:     dt.monthYear,
          initiatedOn:   dt.initiatedOn,
          publishedOn:   dt.publishedOn,
          ownerName:     o.name,
          ownerInitials: o.initials,
          ownerColor:    o.color,
          ownerBg:       o.bg,
          uploadedFile:  dt.uploadedFile,
          fileId:        dt.fileId,
        };
      });
    });

    render();
    if (state.view === 'dashboard') setTimeout(() => { initDonuts(); initRoadmapChart('roadmap-chart-dash'); }, 80);
  } catch (e) {
    console.warn('Could not load tasks from DB:', e);
  }
}

loadTasksFromDB();
