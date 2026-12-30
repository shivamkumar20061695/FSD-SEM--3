# FSD SEM-3

Full Stack Development (Semester 3) coursework, lab experiments, assignments, and HTML/CSS/JS practice demos.

## Repository Structure

### Root Demos & Scripts
| File | Description |
| --- | --- |
| `CALCULATOR.html` | Simple arithmetic calculator (`+`, `-`, `*`, `/`) with input and division-by-zero validation |
| `calendar.html` | Interactive 2026 Attendance Calculator calendar |
| `EVENTS.html` / `EVENTS.css` | Nested mouse events demo (`onclick`, `ondblclick`, `onmouseup`, `onmousedown`, `oncontextmenu`, `onmouseover`) |
| `functions.html` | Two-number addition form demo |
| `Intro.html` | JavaScript variable declaration notes (`var`, `let`, `const`, `typeof`) |
| `Keyboardevents.html` / `keyboardevents.css` | Keyboard and input event demo (`onkeydown`, `onkeyup`, `oninput`) |
| `Multiply.html` | Prompt-based two-number multiplication demo |
| `stundent.html` | Student marks, percentage, and grade calculator |
| `WEBPAGE_EASY.html` | Browser window control demo (`open`, `close`, `moveTo`, `moveBy`) |
| `windows_event.html` | Placeholder page for window event practice |
| `emmiter.js` | Node.js `EventEmitter` demo |
| `exp5.js` | Core Node.js `http` CRUD server (`/data`) |
| `exp6.js` | Express server serving HTML pages (`/`, `/about`, `/contact`) |

### Folders
- `EXPERIMENTS/` — Semester lab experiments (`EXPERIMENT-1` through `EXPERIMENT-9`, including `fs` sync/async/promises examples and `student-rest-api`)
- `FSD Assignment/` — Coursework assignments (`Assignment_1`, `Assignment-2`, `Assignment-3`, `Assignment-4`)
- `Student Registration Form/` — Student registration form HTML/CSS/JS project
- `try/` — Express routing practice files

## Running the Node.js Scripts

Install dependencies first:

```bash
npm install
```

Run the root HTTP CRUD server (`exp5.js`):

```bash
npm run start:exp5
```

Run the root Express server (`exp6.js`):

```bash
npm start
```

> **Note:** `exp6.js` expects `home.html`, `about.html`, and `contact.html` inside a `pages/` directory at the repo root. You can also run `EXPERIMENTS/EXPERIMENT-6/server.js` directly inside `EXPERIMENTS/EXPERIMENT-6/`.

Run the EventEmitter example:

```bash
node emmiter.js
```

## Opening the HTML Demos

Open any `.html` file directly in your browser (or use a local live server extension).
