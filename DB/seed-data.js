// All hardcoded seed data extracted from public/data.js
// Consumed exclusively by DB/seed.js — do not import in the browser bundle.

// ---------------------------------------------------------------
// TEAM MEMBERS  (ordered 0–4; ownerIdx in TASKS maps to this array)
// ---------------------------------------------------------------
const TEAM_MEMBERS = [
  { full_name: 'Sara Al Mansoori', initials: 'SM', avatar_color: '#185FA5', avatar_bg: '#E6F1FB' }, // 0
  { full_name: 'Ahmed Khalid',     initials: 'AK', avatar_color: '#3B6D11', avatar_bg: '#EAF3DE' }, // 1
  { full_name: 'Layla Hassan',     initials: 'LH', avatar_color: '#854F0B', avatar_bg: '#FAEEDA' }, // 2
  { full_name: 'Omar Rashid',      initials: 'OR', avatar_color: '#993556', avatar_bg: '#FBEAF0' }, // 3
  { full_name: 'Fatima Noor',      initials: 'FN', avatar_color: '#3C3489', avatar_bg: '#EEEDFE' }, // 4
];

// ---------------------------------------------------------------
// SECTIONS
// ---------------------------------------------------------------
const SECTIONS = [
  { slug: 'campaigns', name: 'Campaigns & E-shots',  color: '#185FA5', bg_color: '#E6F1FB', icon: '📣', sort_order: 0 },
  { slug: 'content',   name: 'Content & Collateral', color: '#3B6D11', bg_color: '#EAF3DE', icon: '📄', sort_order: 1 },
  { slug: 'copilot',   name: 'Copilot Education',    color: '#854F0B', bg_color: '#FAEEDA', icon: '🤖', sort_order: 2 },
  { slug: 'dubai',     name: 'Dubai AI Week',        color: '#993556', bg_color: '#FBEAF0', icon: '🌟', sort_order: 3 },
  { slug: 'adhoc',     name: 'Adhoc Activities',     color: '#534AB7', bg_color: '#EEEDFE', icon: '⚡', sort_order: 4 },
];

// ---------------------------------------------------------------
// MASTER VALUES
// ---------------------------------------------------------------
const MASTER_VALUES = [
  { group_key: 'fileTypes', value: 'content',         sort_order: 0 },
  { group_key: 'fileTypes', value: 'artwork',         sort_order: 1 },
  { group_key: 'fileTypes', value: 'content&artwork', sort_order: 2 },
  { group_key: 'statuses',  value: 'Completed',        sort_order: 0 },
  { group_key: 'statuses',  value: 'Pending',         sort_order: 1 },
  { group_key: 'statuses',  value: 'In Progress',     sort_order: 2 },
];

// ---------------------------------------------------------------
// TASKS
// section_slug + sno form the natural duplicate-check key.
// owner_idx maps to TEAM_MEMBERS array position (resolved in seed.js).
// ---------------------------------------------------------------
const TASKS = [
  // ----- campaigns -----
  { section_slug:'campaigns', sno:1,  topic:"I&TF Microsoft Copilot Quiz: Winners announcement e-shot content",  status:"Completed",        file_type:"content",          month_year:"2026-01", initiated_on:"2026-01-05", published_on:"2026-01-15", owner_idx:0 },
  { section_slug:'campaigns', sno:2,  topic:"M365 Copilot Agent Builder: Invitation e-shot design",              status:"Completed",        file_type:"content",          month_year:"2026-01", initiated_on:"2026-01-10", published_on:"2026-01-20", owner_idx:1 },
  { section_slug:'campaigns', sno:3,  topic:"DEWA in ChatGPT video highlights",                                  status:"Pending",     file_type:"content",          month_year:null,      initiated_on:null,          published_on:null,          owner_idx:2 },
  { section_slug:'campaigns', sno:4,  topic:"DEWA in ChatGPT PRL",                                               status:"Completed",        file_type:"content",          month_year:"2026-02", initiated_on:"2026-02-01", published_on:"2026-02-10", owner_idx:0 },
  { section_slug:'campaigns', sno:5,  topic:"Genspark license PRL",                                              status:"Completed",        file_type:"content",          month_year:"2026-02", initiated_on:"2026-02-05", published_on:"2026-02-12", owner_idx:3 },
  { section_slug:'campaigns', sno:6,  topic:"Agentic dev hackaton 3 eshots",                                     status:"Completed",        file_type:"content&artwork",  month_year:"2026-02", initiated_on:"2026-02-08", published_on:"2026-02-18", owner_idx:1 },
  { section_slug:'campaigns', sno:7,  topic:"NEP-AI PPT",                                                        status:"Completed",        file_type:"artwork",          month_year:"2026-03", initiated_on:"2026-03-01", published_on:"2026-03-10", owner_idx:4 },

  // ----- content -----
  { section_slug:'content', sno:1,  topic:"DEWA M365 User Experience from Personal Devices user manual",         status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-01", published_on:"2026-01-10", owner_idx:1 },
  { section_slug:'content', sno:2,  topic:"DEWA MAC Devices Microsoft 365 Registration Manual",                  status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-05", published_on:"2026-01-12", owner_idx:2 },
  { section_slug:'content', sno:3,  topic:"Microsoft Excel user manual",                                         status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-08", published_on:"2026-01-15", owner_idx:0 },
  { section_slug:'content', sno:4,  topic:"M365 Applications installation steps user manual",                    status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-10", published_on:"2026-01-18", owner_idx:3 },
  { section_slug:'content', sno:5,  topic:"Microsoft Forms user manual",                                         status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-12", published_on:"2026-01-20", owner_idx:4 },
  { section_slug:'content', sno:6,  topic:"Microsoft Planner user manual",                                       status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-15", published_on:"2026-01-22", owner_idx:1 },
  { section_slug:'content', sno:7,  topic:"Microsoft Stream user manual",                                        status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-18", published_on:"2026-01-25", owner_idx:2 },
  { section_slug:'content', sno:8,  topic:"Microsoft To Do user manual",                                         status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-20", published_on:"2026-01-28", owner_idx:0 },
  { section_slug:'content', sno:9,  topic:"Microsoft OneNote user manual",                                       status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-22", published_on:"2026-01-30", owner_idx:3 },
  { section_slug:'content', sno:10, topic:"Microsoft Outlook user manual",                                       status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-24", published_on:"2026-01-31", owner_idx:4 },
  { section_slug:'content', sno:11, topic:"Microsoft PowerBI user manual",                                       status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-26", published_on:"2026-02-02", owner_idx:1 },
  { section_slug:'content', sno:12, topic:"Microsoft Powerpoint user manual",                                    status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2025-12-28", published_on:"2026-02-04", owner_idx:2 },
  { section_slug:'content', sno:13, topic:"Microsoft Teams user manual",                                         status:"Completed", file_type:"content&artwork", month_year:"2025-12", initiated_on:"2025-11-15", published_on:"2025-12-10", owner_idx:0 },
  { section_slug:'content', sno:14, topic:"Microsoft Viva Learning user manual",                                  status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2026-01-02", published_on:"2026-02-06", owner_idx:3 },
  { section_slug:'content', sno:15, topic:"Microsoft Viva Insights user manual",                                  status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2026-01-04", published_on:"2026-02-08", owner_idx:4 },
  { section_slug:'content', sno:16, topic:"Microsoft Word user manual",                                          status:"Completed", file_type:"content&artwork", month_year:"2025-12", initiated_on:"2025-11-20", published_on:"2025-12-15", owner_idx:1 },
  { section_slug:'content', sno:17, topic:"Microsoft 365 Copilot user manual",                                   status:"Completed", file_type:"content&artwork", month_year:"2026-01", initiated_on:"2026-01-06", published_on:"2026-02-10", owner_idx:2 },
  { section_slug:'content', sno:18, topic:"Microsoft Teams user manual (v2)",                                    status:"Completed", file_type:"content&artwork", month_year:"2025-12", initiated_on:"2025-11-25", published_on:"2025-12-20", owner_idx:0 },

  // ----- copilot -----
  { section_slug:'copilot', sno:1,  topic:"Copilot notebooks Microsoft 365 eshot",                               status:"Completed",        file_type:"content",         month_year:"2026-01", initiated_on:"2026-01-03", published_on:"2026-01-14", owner_idx:3 },
  { section_slug:'copilot', sno:2,  topic:"Voice input & Dictation across Microsoft 365 eshot",                  status:"Pending",     file_type:"content",         month_year:null,      initiated_on:null,          published_on:null,          owner_idx:4 },
  { section_slug:'copilot', sno:3,  topic:"Copilot thinking mode eshot",                                         status:"Pending",     file_type:"content",         month_year:null,      initiated_on:null,          published_on:null,          owner_idx:0 },
  { section_slug:'copilot', sno:4,  topic:"Copilot chat with full work context eshot",                           status:"Completed",        file_type:"content",         month_year:"2026-01", initiated_on:"2026-01-08", published_on:"2026-01-22", owner_idx:1 },
  { section_slug:'copilot', sno:5,  topic:"Copilot dictate & speak feature eshot",                               status:"Pending",     file_type:"content",         month_year:null,      initiated_on:null,          published_on:null,          owner_idx:2 },
  { section_slug:'copilot', sno:6,  topic:"Microsoft 365 agents: Analyst Agent",                                 status:"Completed",        file_type:"content&artwork", month_year:"2026-02", initiated_on:"2026-01-20", published_on:"2026-02-05", owner_idx:3 },
  { section_slug:'copilot', sno:7,  topic:"Microsoft 365 agents: People Agent",                                  status:"Completed",        file_type:"content&artwork", month_year:"2026-02", initiated_on:"2026-01-22", published_on:"2026-02-07", owner_idx:4 },
  { section_slug:'copilot', sno:8,  topic:"Microsoft 365 agents: SharePoint Agent",                              status:"Completed",        file_type:"content&artwork", month_year:"2026-02", initiated_on:"2026-01-24", published_on:"2026-02-09", owner_idx:0 },
  { section_slug:'copilot', sno:9,  topic:"Microsoft 365 agents: Skills Agent",                                  status:"Completed",        file_type:"content&artwork", month_year:"2026-02", initiated_on:"2026-01-26", published_on:"2026-02-11", owner_idx:1 },
  { section_slug:'copilot', sno:10, topic:"Microsoft 365 agents: Survey Agent",                                  status:"Completed",        file_type:"content&artwork", month_year:"2026-02", initiated_on:"2026-01-28", published_on:"2026-02-13", owner_idx:2 },
  { section_slug:'copilot', sno:11, topic:"Microsoft 365 agents: Workflows Agent",                               status:"Completed",        file_type:"content&artwork", month_year:"2026-02", initiated_on:"2026-01-30", published_on:"2026-02-15", owner_idx:3 },
  { section_slug:'copilot', sno:12, topic:"Microsoft 365 Copilot in Power BI",                                   status:"Completed",        file_type:"content",         month_year:"2026-02", initiated_on:"2026-02-01", published_on:"2026-02-18", owner_idx:4 },
  { section_slug:'copilot', sno:13, topic:"DEWA SAP AI Enablement & Adoption Program eshot artwork",             status:"Completed",        file_type:"artwork",         month_year:"2026-02", initiated_on:"2026-02-03", published_on:"2026-02-20", owner_idx:0 },
  { section_slug:'copilot', sno:14, topic:"Cowork Agent eshot content",                                          status:"Pending",     file_type:"content",         month_year:null,      initiated_on:null,          published_on:null,          owner_idx:1 },
  { section_slug:'copilot', sno:15, topic:"Cowork Agent PRL",                                                    status:"Pending",     file_type:"content",         month_year:null,      initiated_on:null,          published_on:null,          owner_idx:2 },
  { section_slug:'copilot', sno:16, topic:"Monthly What's next in Microsoft 365 Copilot webinar eshot",          status:"Completed",        file_type:"content",         month_year:"2026-03", initiated_on:"2026-02-20", published_on:"2026-03-05", owner_idx:3 },

  // ----- dubai -----
  { section_slug:'dubai', sno:1, topic:"PRL documentation",       status:"Completed", file_type:"content",  month_year:"2026-02", initiated_on:"2026-01-15", published_on:"2026-02-01", owner_idx:4 },
  { section_slug:'dubai', sno:2, topic:"MKT brief form",          status:"Completed", file_type:"content",  month_year:"2026-02", initiated_on:"2026-01-18", published_on:"2026-02-03", owner_idx:0 },
  { section_slug:'dubai', sno:3, topic:"Trophy request form",     status:"Completed", file_type:"artwork",  month_year:"2026-02", initiated_on:"2026-01-20", published_on:"2026-02-05", owner_idx:1 },
  { section_slug:'dubai', sno:4, topic:"Media coverage request",  status:"Completed", file_type:"content",  month_year:"2026-02", initiated_on:"2026-01-22", published_on:"2026-02-07", owner_idx:2 },
  { section_slug:'dubai', sno:5, topic:"Web page content",        status:"Completed", file_type:"content",  month_year:"2026-02", initiated_on:"2026-01-25", published_on:"2026-02-10", owner_idx:3 },
  { section_slug:'dubai', sno:6, topic:"Event PPT (EVP office)",  status:"Completed", file_type:"artwork",  month_year:"2026-02", initiated_on:"2026-01-28", published_on:"2026-02-12", owner_idx:4 },
  { section_slug:'dubai', sno:7, topic:"Eshot Invitation content",status:"Completed", file_type:"content",  month_year:"2026-03", initiated_on:"2026-02-10", published_on:"2026-03-01", owner_idx:0 },

  // ----- adhoc -----
  { section_slug:'adhoc', sno:1,  topic:"Executive AI briefing slide deck for GCEO presentation",         status:"Completed",        file_type:"artwork",         month_year:"2026-01", initiated_on:"2026-01-08", published_on:"2026-01-11", owner_idx:0 },
  { section_slug:'adhoc', sno:2,  topic:"Urgent: AI tool comparison one-pager for leadership review",    status:"Completed",        file_type:"content",         month_year:"2026-01", initiated_on:"2026-01-14", published_on:"2026-01-15", owner_idx:3 },
  { section_slug:'adhoc', sno:3,  topic:"DEWA AI newsletter — January edition",                          status:"Completed",        file_type:"content&artwork", month_year:"2026-01", initiated_on:"2026-01-18", published_on:"2026-01-28", owner_idx:1 },
  { section_slug:'adhoc', sno:4,  topic:"Microsoft partnership announcement social media graphics",      status:"Completed",        file_type:"artwork",         month_year:"2026-02", initiated_on:"2026-01-29", published_on:"2026-02-03", owner_idx:2 },
  { section_slug:'adhoc', sno:5,  topic:"AI adoption survey results infographic",                        status:"Completed",        file_type:"content&artwork", month_year:"2026-02", initiated_on:"2026-02-06", published_on:"2026-02-14", owner_idx:4 },
  { section_slug:'adhoc', sno:6,  topic:"Last-minute banner design for GITEX participation booth",       status:"Completed",        file_type:"artwork",         month_year:"2026-02", initiated_on:"2026-02-20", published_on:"2026-02-22", owner_idx:0 },
  { section_slug:'adhoc', sno:7,  topic:"Internal AI champion recognition certificate template",         status:"Completed",        file_type:"artwork",         month_year:"2026-02", initiated_on:"2026-02-24", published_on:"2026-02-27", owner_idx:1 },
  { section_slug:'adhoc', sno:8,  topic:"DEWA AI newsletter — February edition",                        status:"Completed",        file_type:"content&artwork", month_year:"2026-02", initiated_on:"2026-02-20", published_on:"2026-02-28", owner_idx:3 },
  { section_slug:'adhoc', sno:9,  topic:"Rapid response content: Microsoft Copilot new features update",status:"Completed",        file_type:"content",         month_year:"2026-03", initiated_on:"2026-03-02", published_on:"2026-03-03", owner_idx:2 },
  { section_slug:'adhoc', sno:10, topic:"VIP visitor welcome pack — AI Adoption team overview",         status:"Completed",        file_type:"content&artwork", month_year:"2026-03", initiated_on:"2026-03-05", published_on:"2026-03-07", owner_idx:4 },
  { section_slug:'adhoc', sno:11, topic:"Unplanned: Copilot demo video script for board walkthrough",   status:"Pending",     file_type:"content",         month_year:null,      initiated_on:"2026-03-10", published_on:null,          owner_idx:0 },
  { section_slug:'adhoc', sno:12, topic:"DEWA AI newsletter — March edition",                           status:"Pending",     file_type:"content&artwork", month_year:null,      initiated_on:"2026-03-15", published_on:null,          owner_idx:1 },
  { section_slug:'adhoc', sno:13, topic:"Emergency artwork edit: AI Day event flyer correction",        status:"Completed",        file_type:"artwork",         month_year:"2026-03", initiated_on:"2026-03-18", published_on:"2026-03-18", owner_idx:3 },
  { section_slug:'adhoc', sno:14, topic:"Ad-hoc FAQ document: AI tools acceptable use policy",         status:"In Progress", file_type:"content",         month_year:null,      initiated_on:"2026-03-20", published_on:null,          owner_idx:2 },
  { section_slug:'adhoc', sno:15, topic:"Quick-turn social post: DEWA wins AI Excellence Award",       status:"Completed",        file_type:"content&artwork", month_year:"2026-04", initiated_on:"2026-04-01", published_on:"2026-04-01", owner_idx:4 },
  { section_slug:'adhoc', sno:16, topic:"AI Chatbot response templates for internal helpdesk",         status:"Completed",        file_type:"content",         month_year:"2026-01", initiated_on:"2026-01-08", published_on:"2026-01-18", owner_idx:2 },
  { section_slug:'adhoc', sno:17, topic:"Emergency comms: Microsoft service outage notification",      status:"Completed",        file_type:"content",         month_year:"2026-01", initiated_on:"2026-01-12", published_on:"2026-01-12", owner_idx:0 },
  { section_slug:'adhoc', sno:18, topic:"AI tools quick-reference card for executives",                status:"Completed",        file_type:"content&artwork", month_year:"2026-02", initiated_on:"2026-01-25", published_on:"2026-02-02", owner_idx:3 },
  { section_slug:'adhoc', sno:19, topic:"Copilot FAQ document for IT support team",                    status:"Pending",     file_type:"content",         month_year:null,      initiated_on:null,          published_on:null,          owner_idx:1 },
  { section_slug:'adhoc', sno:20, topic:"AI adoption progress infographic for leadership review",      status:"Completed",        file_type:"artwork",         month_year:"2026-02", initiated_on:"2026-02-05", published_on:"2026-02-14", owner_idx:4 },
  { section_slug:'adhoc', sno:21, topic:"Last-minute event banner for AI town hall",                   status:"Completed",        file_type:"artwork",         month_year:"2026-03", initiated_on:"2026-03-02", published_on:"2026-03-04", owner_idx:2 },
  { section_slug:'adhoc', sno:22, topic:"Urgent: Copilot license renewal reminder notice",            status:"Pending",     file_type:"content",         month_year:null,      initiated_on:null,          published_on:null,          owner_idx:0 },
];

// ---------------------------------------------------------------
// ROADMAP ITEMS
// section_slug is resolved to section_id in seed.js.
// ---------------------------------------------------------------
const ROADMAP_ITEMS = [
  // May 2025
  { month_year:'May 2025', title:"AI Awareness Campaign Launch",          section_slug:'campaigns', status:'Planned', sort_order:0 },
  { month_year:'May 2025', title:"Copilot Quick Tips Series — Part 1",    section_slug:'copilot',   status:'Planned', sort_order:1 },
  // Jun 2025
  { month_year:'Jun 2025', title:"M365 Adoption Webinar",                 section_slug:'copilot',   status:'Planned', sort_order:0 },
  { month_year:'Jun 2025', title:"Employee AI Readiness Survey",           section_slug:'campaigns', status:'Planned', sort_order:1 },
  { month_year:'Jun 2025', title:"Copilot Case Study Collateral",          section_slug:'content',   status:'Planned', sort_order:2 },
  // Jul 2025
  { month_year:'Jul 2025', title:"Mid-Year AI Impact Report",              section_slug:'content',   status:'Planned', sort_order:0 },
  { month_year:'Jul 2025', title:"Copilot Feature Spotlight E-shots",      section_slug:'campaigns', status:'Planned', sort_order:1 },
  // Aug 2025
  { month_year:'Aug 2025', title:"AI Champions Program Launch",            section_slug:'campaigns', status:'Planned', sort_order:0 },
  { month_year:'Aug 2025', title:"Copilot Advanced Training Content",      section_slug:'copilot',   status:'Planned', sort_order:1 },
  { month_year:'Aug 2025', title:"Copilot Quick Tips Series — Part 2",    section_slug:'copilot',   status:'Planned', sort_order:2 },
  // Sep 2025
  { month_year:'Sep 2025', title:"AI Adoption Milestone Celebration",      section_slug:'dubai',     status:'Planned', sort_order:0 },
  { month_year:'Sep 2025', title:"Stakeholder Briefing Deck",              section_slug:'content',   status:'Planned', sort_order:1 },
  // Oct 2025
  { month_year:'Oct 2025', title:"Year-End AI Roadmap Reveal Event",       section_slug:'campaigns', status:'Planned', sort_order:0 },
  { month_year:'Oct 2025', title:"Copilot Year-in-Review Report",          section_slug:'content',   status:'Planned', sort_order:1 },
  { month_year:'Oct 2025', title:"Next FY Marketing Strategy Deck",        section_slug:'content',   status:'Planned', sort_order:2 },
];

module.exports = { TEAM_MEMBERS, SECTIONS, MASTER_VALUES, TASKS, ROADMAP_ITEMS };
