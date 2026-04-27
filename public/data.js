// ===== OWNERS =====
const OWNERS = [
  { name: 'Sara Al Mansoori', initials: 'SM', color: '#185FA5', bg: '#E6F1FB' },
  { name: 'Ahmed Khalid',     initials: 'AK', color: '#3B6D11', bg: '#EAF3DE' },
  { name: 'Layla Hassan',     initials: 'LH', color: '#854F0B', bg: '#FAEEDA' },
  { name: 'Omar Rashid',      initials: 'OR', color: '#993556', bg: '#FBEAF0' },
  { name: 'Fatima Noor',      initials: 'FN', color: '#3C3489', bg: '#EEEDFE' },
];

// ===== CONSTANTS =====
const MONTHS = ['May 2025','Jun 2025','Jul 2025','Aug 2025','Sep 2025','Oct 2025'];
const SEC_COLOR = { campaigns:'#185FA5', content:'#3B6D11', copilot:'#854F0B', dubai:'#993556', adhoc:'#534AB7' };
const SEC_LABEL = { campaigns:'Campaign', content:'Content', copilot:'Copilot', dubai:'Dubai AI', adhoc:'Adhoc' };

function ownerByIdx(i) { return OWNERS[i % OWNERS.length]; }
function enrichTask(t) {
  const o = ownerByIdx(t.ownerIdx);
  return Object.assign(t, { ownerName: o.name, ownerInitials: o.initials, ownerColor: o.color, ownerBg: o.bg });
}

// ===== SECTIONS =====
const SECTIONS = [
  {
    id: 'campaigns', name: 'Campaigns & E-shots', color: '#185FA5', bg: '#E6F1FB', icon: '📣',
    tasks: [
      { id:1, sno:1, topic:"I&TF Microsoft Copilot Quiz: Winners announcement e-shot content", status:"Completed", fileType:"content", monthYear:"2026-01", initiatedOn:"2026-01-05", publishedOn:"2026-01-15", ownerIdx:0, uploadedFile:null },
      { id:2, sno:2, topic:"M365 Copilot Agent Builder: Invitation e-shot design", status:"Completed", fileType:"content", monthYear:"2026-01", initiatedOn:"2026-01-10", publishedOn:"2026-01-20", ownerIdx:1, uploadedFile:null },
      { id:3, sno:3, topic:"DEWA in ChatGPT video highlights", status:"Pending", fileType:"content", monthYear:"", initiatedOn:"", publishedOn:"", ownerIdx:2, uploadedFile:null },
      { id:4, sno:4, topic:"DEWA in ChatGPT PRL", status:"Completed", fileType:"content", monthYear:"2026-02", initiatedOn:"2026-02-01", publishedOn:"2026-02-10", ownerIdx:0, uploadedFile:null },
      { id:5, sno:5, topic:"Genspark license PRL", status:"Completed", fileType:"content", monthYear:"2026-02", initiatedOn:"2026-02-05", publishedOn:"2026-02-12", ownerIdx:3, uploadedFile:null },
      { id:6, sno:6, topic:"Agentic dev hackaton 3 eshots", status:"Completed", fileType:"content&artwork", monthYear:"2026-02", initiatedOn:"2026-02-08", publishedOn:"2026-02-18", ownerIdx:1, uploadedFile:null },
      { id:7, sno:7, topic:"NEP-AI PPT", status:"Completed", fileType:"artwork", monthYear:"2026-03", initiatedOn:"2026-03-01", publishedOn:"2026-03-10", ownerIdx:4, uploadedFile:null },
    ]
  },
  {
    id: 'content', name: 'Content & Collateral', color: '#3B6D11', bg: '#EAF3DE', icon: '📄',
    tasks: [
      { id:1, sno:1, topic:"DEWA M365 User Experience from Personal Devices user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-01", publishedOn:"2026-01-10", ownerIdx:1, uploadedFile:null },
      { id:2, sno:2, topic:"DEWA MAC Devices Microsoft 365 Registration Manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-05", publishedOn:"2026-01-12", ownerIdx:2, uploadedFile:null },
      { id:3, sno:3, topic:"Microsoft Excel user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-08", publishedOn:"2026-01-15", ownerIdx:0, uploadedFile:null },
      { id:4, sno:4, topic:"M365 Applications installation steps user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-10", publishedOn:"2026-01-18", ownerIdx:3, uploadedFile:null },
      { id:5, sno:5, topic:"Microsoft Forms user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-12", publishedOn:"2026-01-20", ownerIdx:4, uploadedFile:null },
      { id:6, sno:6, topic:"Microsoft Planner user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-15", publishedOn:"2026-01-22", ownerIdx:1, uploadedFile:null },
      { id:7, sno:7, topic:"Microsoft Stream user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-18", publishedOn:"2026-01-25", ownerIdx:2, uploadedFile:null },
      { id:8, sno:8, topic:"Microsoft To Do user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-20", publishedOn:"2026-01-28", ownerIdx:0, uploadedFile:null },
      { id:9, sno:9, topic:"Microsoft OneNote user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-22", publishedOn:"2026-01-30", ownerIdx:3, uploadedFile:null },
      { id:10, sno:10, topic:"Microsoft Outlook user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-24", publishedOn:"2026-01-31", ownerIdx:4, uploadedFile:null },
      { id:11, sno:11, topic:"Microsoft PowerBI user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-26", publishedOn:"2026-02-02", ownerIdx:1, uploadedFile:null },
      { id:12, sno:12, topic:"Microsoft Powerpoint user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2025-12-28", publishedOn:"2026-02-04", ownerIdx:2, uploadedFile:null },
      { id:13, sno:13, topic:"Microsoft Teams user manual", status:"Completed", fileType:"content&artwork", monthYear:"2025-12", initiatedOn:"2025-11-15", publishedOn:"2025-12-10", ownerIdx:0, uploadedFile:null },
      { id:14, sno:14, topic:"Microsoft Viva Learning user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2026-01-02", publishedOn:"2026-02-06", ownerIdx:3, uploadedFile:null },
      { id:15, sno:15, topic:"Microsoft Viva Insights user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2026-01-04", publishedOn:"2026-02-08", ownerIdx:4, uploadedFile:null },
      { id:16, sno:16, topic:"Microsoft Word user manual", status:"Completed", fileType:"content&artwork", monthYear:"2025-12", initiatedOn:"2025-11-20", publishedOn:"2025-12-15", ownerIdx:1, uploadedFile:null },
      { id:17, sno:17, topic:"Microsoft 365 Copilot user manual", status:"Completed", fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2026-01-06", publishedOn:"2026-02-10", ownerIdx:2, uploadedFile:null },
      { id:18, sno:18, topic:"Microsoft Teams user manual (v2)", status:"Completed", fileType:"content&artwork", monthYear:"2025-12", initiatedOn:"2025-11-25", publishedOn:"2025-12-20", ownerIdx:0, uploadedFile:null },
    ]
  },
  {
    id: 'copilot', name: 'Copilot Education', color: '#854F0B', bg: '#FAEEDA', icon: '🤖',
    tasks: [
      { id:1, sno:1, topic:"Copilot notebooks Microsoft 365 eshot", status:"Completed", fileType:"content", monthYear:"2026-01", initiatedOn:"2026-01-03", publishedOn:"2026-01-14", ownerIdx:3, uploadedFile:null },
      { id:2, sno:2, topic:"Voice input & Dictation across Microsoft 365 eshot", status:"Pending", fileType:"content", monthYear:"", initiatedOn:"", publishedOn:"", ownerIdx:4, uploadedFile:null },
      { id:3, sno:3, topic:"Copilot thinking mode eshot", status:"Pending", fileType:"content", monthYear:"", initiatedOn:"", publishedOn:"", ownerIdx:0, uploadedFile:null },
      { id:4, sno:4, topic:"Copilot chat with full work context eshot", status:"Completed", fileType:"content", monthYear:"2026-01", initiatedOn:"2026-01-08", publishedOn:"2026-01-22", ownerIdx:1, uploadedFile:null },
      { id:5, sno:5, topic:"Copilot dictate & speak feature eshot", status:"Pending", fileType:"content", monthYear:"", initiatedOn:"", publishedOn:"", ownerIdx:2, uploadedFile:null },
      { id:6, sno:6, topic:"Microsoft 365 agents: Analyst Agent", status:"Completed", fileType:"content&artwork", monthYear:"2026-02", initiatedOn:"2026-01-20", publishedOn:"2026-02-05", ownerIdx:3, uploadedFile:null },
      { id:7, sno:7, topic:"Microsoft 365 agents: People Agent", status:"Completed", fileType:"content&artwork", monthYear:"2026-02", initiatedOn:"2026-01-22", publishedOn:"2026-02-07", ownerIdx:4, uploadedFile:null },
      { id:8, sno:8, topic:"Microsoft 365 agents: SharePoint Agent", status:"Completed", fileType:"content&artwork", monthYear:"2026-02", initiatedOn:"2026-01-24", publishedOn:"2026-02-09", ownerIdx:0, uploadedFile:null },
      { id:9, sno:9, topic:"Microsoft 365 agents: Skills Agent", status:"Completed", fileType:"content&artwork", monthYear:"2026-02", initiatedOn:"2026-01-26", publishedOn:"2026-02-11", ownerIdx:1, uploadedFile:null },
      { id:10, sno:10, topic:"Microsoft 365 agents: Survey Agent", status:"Completed", fileType:"content&artwork", monthYear:"2026-02", initiatedOn:"2026-01-28", publishedOn:"2026-02-13", ownerIdx:2, uploadedFile:null },
      { id:11, sno:11, topic:"Microsoft 365 agents: Workflows Agent", status:"Completed", fileType:"content&artwork", monthYear:"2026-02", initiatedOn:"2026-01-30", publishedOn:"2026-02-15", ownerIdx:3, uploadedFile:null },
      { id:12, sno:12, topic:"Microsoft 365 Copilot in Power BI", status:"Completed", fileType:"content", monthYear:"2026-02", initiatedOn:"2026-02-01", publishedOn:"2026-02-18", ownerIdx:4, uploadedFile:null },
      { id:13, sno:13, topic:"DEWA SAP AI Enablement & Adoption Program eshot artwork", status:"Completed", fileType:"artwork", monthYear:"2026-02", initiatedOn:"2026-02-03", publishedOn:"2026-02-20", ownerIdx:0, uploadedFile:null },
      { id:14, sno:14, topic:"Cowork Agent eshot content", status:"Pending", fileType:"content", monthYear:"", initiatedOn:"", publishedOn:"", ownerIdx:1, uploadedFile:null },
      { id:15, sno:15, topic:"Cowork Agent PRL", status:"Pending", fileType:"content", monthYear:"", initiatedOn:"", publishedOn:"", ownerIdx:2, uploadedFile:null },
      { id:16, sno:16, topic:"Monthly What's next in Microsoft 365 Copilot webinar eshot", status:"Completed", fileType:"content", monthYear:"2026-03", initiatedOn:"2026-02-20", publishedOn:"2026-03-05", ownerIdx:3, uploadedFile:null },
    ]
  },
  {
    id: 'dubai', name: 'Dubai AI Week', color: '#993556', bg: '#FBEAF0', icon: '🌟',
    tasks: [
      { id:1, sno:1, topic:"PRL documentation", status:"Completed", fileType:"content", monthYear:"2026-02", initiatedOn:"2026-01-15", publishedOn:"2026-02-01", ownerIdx:4, uploadedFile:null },
      { id:2, sno:2, topic:"MKT brief form", status:"Completed", fileType:"content", monthYear:"2026-02", initiatedOn:"2026-01-18", publishedOn:"2026-02-03", ownerIdx:0, uploadedFile:null },
      { id:3, sno:3, topic:"Trophy request form", status:"Completed", fileType:"artwork", monthYear:"2026-02", initiatedOn:"2026-01-20", publishedOn:"2026-02-05", ownerIdx:1, uploadedFile:null },
      { id:4, sno:4, topic:"Media coverage request", status:"Completed", fileType:"content", monthYear:"2026-02", initiatedOn:"2026-01-22", publishedOn:"2026-02-07", ownerIdx:2, uploadedFile:null },
      { id:5, sno:5, topic:"Web page content", status:"Completed", fileType:"content", monthYear:"2026-02", initiatedOn:"2026-01-25", publishedOn:"2026-02-10", ownerIdx:3, uploadedFile:null },
      { id:6, sno:6, topic:"Event PPT (EVP office)", status:"Completed", fileType:"artwork", monthYear:"2026-02", initiatedOn:"2026-01-28", publishedOn:"2026-02-12", ownerIdx:4, uploadedFile:null },
      { id:7, sno:7, topic:"Eshot Invitation content", status:"Completed", fileType:"content", monthYear:"2026-03", initiatedOn:"2026-02-10", publishedOn:"2026-03-01", ownerIdx:0, uploadedFile:null },
    ]
  },
  {
    id: 'adhoc', name: 'Adhoc Activities', color: '#534AB7', bg: '#EEEDFE', icon: '⚡',
    tasks: [
      { id:1,  sno:1,  topic:"Executive AI briefing slide deck for GCEO presentation",          status:"Completed",    fileType:"artwork",         monthYear:"2026-01", initiatedOn:"2026-01-08",  publishedOn:"2026-01-11",  ownerIdx:0, uploadedFile:null },
      { id:2,  sno:2,  topic:"Urgent: AI tool comparison one-pager for leadership review",       status:"Completed",    fileType:"content",         monthYear:"2026-01", initiatedOn:"2026-01-14",  publishedOn:"2026-01-15",  ownerIdx:3, uploadedFile:null },
      { id:3,  sno:3,  topic:"DEWA AI newsletter — January edition",                            status:"Completed",    fileType:"content&artwork", monthYear:"2026-01", initiatedOn:"2026-01-18",  publishedOn:"2026-01-28",  ownerIdx:1, uploadedFile:null },
      { id:4,  sno:4,  topic:"Microsoft partnership announcement social media graphics",         status:"Completed",    fileType:"artwork",         monthYear:"2026-02", initiatedOn:"2026-01-29",  publishedOn:"2026-02-03",  ownerIdx:2, uploadedFile:null },
      { id:5,  sno:5,  topic:"AI adoption survey results infographic",                          status:"Completed",    fileType:"content&artwork", monthYear:"2026-02", initiatedOn:"2026-02-06",  publishedOn:"2026-02-14",  ownerIdx:4, uploadedFile:null },
      { id:6,  sno:6,  topic:"Last-minute banner design for GITEX participation booth",         status:"Completed",    fileType:"artwork",         monthYear:"2026-02", initiatedOn:"2026-02-20",  publishedOn:"2026-02-22",  ownerIdx:0, uploadedFile:null },
      { id:7,  sno:7,  topic:"Internal AI champion recognition certificate template",           status:"Completed",    fileType:"artwork",         monthYear:"2026-02", initiatedOn:"2026-02-24",  publishedOn:"2026-02-27",  ownerIdx:1, uploadedFile:null },
      { id:8,  sno:8,  topic:"DEWA AI newsletter — February edition",                          status:"Completed",    fileType:"content&artwork", monthYear:"2026-02", initiatedOn:"2026-02-20",  publishedOn:"2026-02-28",  ownerIdx:3, uploadedFile:null },
      { id:9,  sno:9,  topic:"Rapid response content: Microsoft Copilot new features update",  status:"Completed",    fileType:"content",         monthYear:"2026-03", initiatedOn:"2026-03-02",  publishedOn:"2026-03-03",  ownerIdx:2, uploadedFile:null },
      { id:10, sno:10, topic:"VIP visitor welcome pack — AI Adoption team overview",            status:"Completed",    fileType:"content&artwork", monthYear:"2026-03", initiatedOn:"2026-03-05",  publishedOn:"2026-03-07",  ownerIdx:4, uploadedFile:null },
      { id:11, sno:11, topic:"Unplanned: Copilot demo video script for board walkthrough",      status:"Pending", fileType:"content",         monthYear:"",        initiatedOn:"2026-03-10",  publishedOn:"",            ownerIdx:0, uploadedFile:null },
      { id:12, sno:12, topic:"DEWA AI newsletter — March edition",                             status:"Pending", fileType:"content&artwork", monthYear:"",        initiatedOn:"2026-03-15",  publishedOn:"",            ownerIdx:1, uploadedFile:null },
      { id:13, sno:13, topic:"Emergency artwork edit: AI Day event flyer correction",           status:"Completed",    fileType:"artwork",         monthYear:"2026-03", initiatedOn:"2026-03-18",  publishedOn:"2026-03-18",  ownerIdx:3, uploadedFile:null },
      { id:14, sno:14, topic:"Ad-hoc FAQ document: AI tools acceptable use policy",            status:"In Progress", fileType:"content",     monthYear:"",        initiatedOn:"2026-03-20",  publishedOn:"",            ownerIdx:2, uploadedFile:null },
      { id:15, sno:15, topic:"Quick-turn social post: DEWA wins AI Excellence Award",          status:"Completed",    fileType:"content&artwork", monthYear:"2026-04", initiatedOn:"2026-04-01",  publishedOn:"2026-04-01",  ownerIdx:4, uploadedFile:null },
      { id:16, sno:16, topic:"AI Chatbot response templates for internal helpdesk",            status:"Completed",    fileType:"content",         monthYear:"2026-01", initiatedOn:"2026-01-08",  publishedOn:"2026-01-18",  ownerIdx:2, uploadedFile:null },
      { id:17, sno:17, topic:"Emergency comms: Microsoft service outage notification",         status:"Completed",    fileType:"content",         monthYear:"2026-01", initiatedOn:"2026-01-12",  publishedOn:"2026-01-12",  ownerIdx:0, uploadedFile:null },
      { id:18, sno:18, topic:"AI tools quick-reference card for executives",                   status:"Completed",    fileType:"content&artwork", monthYear:"2026-02", initiatedOn:"2026-01-25",  publishedOn:"2026-02-02",  ownerIdx:3, uploadedFile:null },
      { id:19, sno:19, topic:"Copilot FAQ document for IT support team",                       status:"Pending", fileType:"content",         monthYear:"",        initiatedOn:"",            publishedOn:"",            ownerIdx:1, uploadedFile:null },
      { id:20, sno:20, topic:"AI adoption progress infographic for leadership review",          status:"Completed",    fileType:"artwork",         monthYear:"2026-02", initiatedOn:"2026-02-05",  publishedOn:"2026-02-14",  ownerIdx:4, uploadedFile:null },
      { id:21, sno:21, topic:"Last-minute event banner for AI town hall",                      status:"Completed",    fileType:"artwork",         monthYear:"2026-03", initiatedOn:"2026-03-02",  publishedOn:"2026-03-04",  ownerIdx:2, uploadedFile:null },
      { id:22, sno:22, topic:"Urgent: Copilot license renewal reminder notice",               status:"Pending", fileType:"content",         monthYear:"",        initiatedOn:"",            publishedOn:"",            ownerIdx:0, uploadedFile:null },
    ]
  },
];
SECTIONS.forEach(sec => sec.tasks.forEach(enrichTask));

// ===== ROADMAP =====
const ROADMAP = {
  'May 2025': [
    { id:1, title:"AI Awareness Campaign Launch", section:"campaigns", status:"Planned" },
    { id:2, title:"Copilot Quick Tips Series — Part 1", section:"copilot", status:"Planned" },
  ],
  'Jun 2025': [
    { id:3, title:"M365 Adoption Webinar", section:"copilot", status:"Planned" },
    { id:4, title:"Employee AI Readiness Survey", section:"campaigns", status:"Planned" },
    { id:5, title:"Copilot Case Study Collateral", section:"content", status:"Planned" },
  ],
  'Jul 2025': [
    { id:6, title:"Mid-Year AI Impact Report", section:"content", status:"Planned" },
    { id:7, title:"Copilot Feature Spotlight E-shots", section:"campaigns", status:"Planned" },
  ],
  'Aug 2025': [
    { id:8, title:"AI Champions Program Launch", section:"campaigns", status:"Planned" },
    { id:9, title:"Copilot Advanced Training Content", section:"copilot", status:"Planned" },
    { id:10, title:"Copilot Quick Tips Series — Part 2", section:"copilot", status:"Planned" },
  ],
  'Sep 2025': [
    { id:11, title:"AI Adoption Milestone Celebration", section:"dubai", status:"Planned" },
    { id:12, title:"Stakeholder Briefing Deck", section:"content", status:"Planned" },
  ],
  'Oct 2025': [
    { id:13, title:"Year-End AI Roadmap Reveal Event", section:"campaigns", status:"Planned" },
    { id:14, title:"Copilot Year-in-Review Report", section:"content", status:"Planned" },
    { id:15, title:"Next FY Marketing Strategy Deck", section:"content", status:"Planned" },
  ],
};

// ===== MASTER VALUES (admin-configurable) =====
let MASTER = {
  fileTypes: ['content', 'artwork', 'content&artwork'],
  statuses:  ['Completed', 'Pending', 'In Progress'],
};

// ===== OWNER FROM FREE TEXT =====
function ownerFromName(raw) {
  const name = (raw || '').trim() || 'Unknown';
  const parts = name.split(/\s+/).filter(Boolean);
  const initials = parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : name.substring(0, 2).toUpperCase();
  const palette = [
    { color: '#185FA5', bg: '#E6F1FB' },
    { color: '#3B6D11', bg: '#EAF3DE' },
    { color: '#854F0B', bg: '#FAEEDA' },
    { color: '#993556', bg: '#FBEAF0' },
    { color: '#534AB7', bg: '#EEEDFE' },
    { color: '#0F6E56', bg: '#E1F5EE' },
  ];
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) & 0xffff;
  const p = palette[h % palette.length];
  return { name, initials, color: p.color, bg: p.bg };
}
