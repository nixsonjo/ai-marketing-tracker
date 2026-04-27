# AI Adoption Marketing — Activity Tracker

A local web application to track and manage AI Adoption Marketing team activities across all sections.

---

## Features

- **Dashboard** with live donut charts per section and summary metrics
- **4 Activity Sections:** Campaigns & E-shots, Content & Collateral, Copilot Education, Dubai AI Week
- **AI Marketing Horizon Plan** — 6-month roadmap (May–Oct 2025)
- **Date filtering** per section (From / To)
- **Owner assignment** for every task
- **Document preview & download** for completed tasks
- **File upload** per task (attach PDF, DOCX, PPTX, images, etc.)
- **Add / Edit / Delete** tasks and roadmap activities
- **Dark mode** support (follows system preference)
- **Responsive** — works on desktop, tablet, and mobile

---

## Requirements

- [Node.js](https://nodejs.org/) version 14 or higher
- No additional dependencies — uses only Node.js built-ins

---

## Setup & Run

### 1. Install Node.js (if not already installed)
Download from: https://nodejs.org/

Verify installation:
```bash
node --version
```

### 2. Start the application

**Windows:**
```cmd
cd ai-adoption-marketing-tracker
start.bat
```

**Mac / Linux:**
```bash
cd ai-adoption-marketing-tracker
./start.sh
# or directly:
node server.js
```

### 3. Open in browser
```
http://localhost:3000
```

---

## Project Structure

```
ai-adoption-marketing-tracker/
├── server.js          ← Node.js HTTP server (no dependencies)
├── package.json       ← Project metadata
├── README.md          ← This file
├── start.bat          ← Windows launcher
├── start.sh           ← Mac/Linux launcher
└── public/
    ├── index.html     ← App shell
    ├── style.css      ← All styles (dark mode included)
    ├── data.js        ← All sections, tasks, owners, roadmap data
    └── app.js         ← Application logic and rendering
```

---

## Customising Data

All task data lives in `public/data.js`. You can:

- **Add owners** — edit the `OWNERS` array at the top
- **Add/edit tasks** — edit the `SECTIONS` array
- **Edit the roadmap** — edit the `ROADMAP` object
- **Change roadmap months** — edit the `MONTHS` array

---

## Changing the Port

Set the `PORT` environment variable before starting:

**Mac/Linux:**
```bash
PORT=8080 node server.js
```

**Windows:**
```cmd
set PORT=8080 && node server.js
```

---

## Notes

- Data is stored **in memory** — changes reset on server restart.
- Uploaded files are stored by **filename only** (not written to disk). For persistent file storage, a backend extension would be needed.
- To persist task data across restarts, the data can be saved to a JSON file — contact your developer to enable this.
