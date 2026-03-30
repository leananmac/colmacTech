# ColMac Tech – Setup & Run

## What you need

- **Node.js** (v18 or newer)  
  Download: https://nodejs.org/

- **npm** (comes with Node.js)

---

## Fix: "npm is not recognized"

If you see **'npm' is not recognized as an internal or external command**, Node is installed but not on your PATH. Do one of the following.

### Option A – Add Node.js to PATH (recommended, once)

1. Press **Windows key**, type **environment variables**, open **Edit the system environment variables**.
2. Click **Environment Variables**.
3. Under **User variables** (or **System variables**), select **Path** → **Edit**.
4. Click **New** and add:
   ```
   C:\Program Files\nodejs
   ```
5. Click **OK** on all windows.
6. **Close your Command Prompt or terminal completely**, then open a new one.
7. In the project folder run:
   ```
   npm install
   npm run dev
   ```

### Option B – Use the full path (quick test, no PATH change)

In the same Command Prompt, run these **exact** lines (one at a time):

```
"C:\Program Files\nodejs\npm.cmd" install
"C:\Program Files\nodejs\npm.cmd" run dev
```

If Node was installed somewhere else (e.g. `C:\Program Files (x86)\nodejs`), use that path instead of `C:\Program Files\nodejs`.

### Option C – Reinstall Node.js and add to PATH

1. Download the **LTS** installer: https://nodejs.org/
2. Run it and make sure the option **"Add to PATH"** (or similar) is **checked**.
3. Finish installation, close all terminals, open a new Command Prompt.
4. Run `node -v` and `npm -v` to confirm. Then in the project folder: `npm install` and `npm run dev`.

---

## Packages installed for this project

Running `npm install` in the project folder installs these packages.

### Production dependencies (needed to run the app)

| Package | Purpose |
|---------|--------|
| `react` | UI library |
| `react-dom` | React DOM renderer |
| `react-router-dom` | Routing (pages, links) |
| `react-hook-form` | Form state and validation |
| `@hookform/resolvers` | Connects react-hook-form to Yup |
| `yup` | Form validation schema |
| `framer-motion` | Animations |
| `lucide-react` | Icons |
| `clsx` | Conditional CSS classes |
| `@tailwindcss/forms` | Tailwind form styles |
| `tailwindcss` | (via PostCSS) – styling |
| `react-countup` | Animated number counters |
| `swiper` | Carousels/sliders |
| `zustand` | State management (optional use) |

### Dev dependencies (needed to build and develop)

| Package | Purpose |
|---------|--------|
| `vite` | Build tool and dev server |
| `@vitejs/plugin-react-swc` | React + SWC for Vite |
| `autoprefixer` | CSS vendor prefixes |
| `postcss` | CSS processing |
| `eslint` + plugins | Linting |
| `@types/react` / `@types/react-dom` | TypeScript types for React |

Exact versions are in `package.json`.

---

## How to run

1. **Open a terminal** in this project folder:
   ```bash
   cd "c:\Users\Leanan Mac\Desktop\C-SITES\COLMAC"
   ```
   (Or open the `COLMAC` folder in Cursor/VS Code and use the integrated terminal.)

2. **Install packages** (first time, or after cloning):
   ```bash
   npm install
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```

4. **Open in browser**  
   The terminal will show a URL, usually:
   ```
   http://localhost:5173
   ```

---

## Other useful commands

| Command | What it does |
|---------|----------------|
| `npm run dev` | Start development server (hot reload) |
| `npm run build` | Build for production (output in `dist/`) |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

---

## Troubleshooting: `npm run dev` fails

Try these in order:

### 1. Run from the project folder
Make sure your terminal is **inside** the COLMAC folder. You should see `package.json` in the same folder:
```bash
cd "c:\Users\Leanan Mac\Desktop\C-SITES\COLMAC"
dir package.json
```
Then run:
```bash
npm install
npm run dev
```

### 2. Reinstall dependencies
Sometimes `node_modules` is broken or incomplete. From the project folder:
```bash
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
npm run dev
```
(Use `rmdir /s /q node_modules` and `del package-lock.json` in Command Prompt if you prefer.)

### 3. Use the local Vite directly
If `npm run dev` says “vite” is not found, run:
```bash
npx vite
```
The dev script now uses `npx vite` so the project’s own Vite is used.

### 4. Port 5173 already in use
If you see “Port 5173 is in use”, either close the other app using it or start on another port:
```bash
npx vite --port 3000
```
Then open http://localhost:3000

### 5. Node version
This project works best with **Node.js 18 or newer**. Check your version:
```bash
node -v
```
If it’s below 18, install the latest LTS from https://nodejs.org/

### 6. Paste the exact error
If it still fails, copy the **full error message** from the terminal (including the first line that says “Error” or the stack trace) and share it so we can fix the exact issue.

---

## If `npm` is not recognized

- Install or reinstall **Node.js** from https://nodejs.org/ (LTS).
- Close and reopen your terminal (and Cursor/VS Code if needed).
- Try again: `npm install` then `npm run dev`.
