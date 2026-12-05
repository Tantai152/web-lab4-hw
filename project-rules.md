# PROJECT RULES - LAB 4 (HOMEWORK 4 FULL-STACK)
**Scope:** Slide 31 (`SwipeDeck.jsx`), Slide 32 (Modern Express + Mongoose 8 Server), Slide 33 (`FairPlayAppealPortal.jsx` & `useAppealSlaTimer.js`), and Slide 34 Submission Tree

## 1. Workflow & Anti-Monolithic Constraints
- **Atomic Execution:** Execute tasks sequentially and perform an atomic Git commit after every single task as defined in `TASK_DECOMPOSITION.md`.
- **No Monolithic Code:** Separate Mongoose schemas, Express routes, React Router views, custom SLA timer hook, and SwipeDeck gesture/stack logic into focused files.

## 2. Backend Contract (Slide 32 — `server/`)
- **Environment Security Guard:** Throw `new Error('MONGODB_URI missing')` immediately on startup if `process.env.MONGODB_URI` is missing.
- **Modern Mongoose 8 Syntax:** Connect via `await mongoose.connect(process.env.MONGODB_URI)` with ZERO deprecated flags (`useNewUrlParser`, `useUnifiedTopology`).
- **Async/Await Endpoints:**
  - `GET /api/profiles`: Query `await Profile.find().lean()` (auto-seeding initial profiles if empty) and return JSON.
  - `POST /api/swipe`: Persist `await Swipe.create(req.body)` inside `try/catch`, returning `201` JSON or `400` `{ error: err.message }`.

## 3. Frontend Contracts (Slide 31 & Slide 33 — `client/`)
- **Slide 31 (`SwipeDeck.jsx` — 'Hen Ho Nhung Khong Yeu' Edition):**
  - Keyboard navigation: `ArrowLeft` (`swipe('left')`), `ArrowRight` (`swipe('right')`), `ArrowUp` (`swipe('up')`), `Backspace` (`undoLastSwipe()`).
  - Pointer gesture tracking (`onPointerDown` / `onPointerUp`): `dx > 50` -> `swipe('right')`, `dx < -50` -> `swipe('left')`.
  - LIFO Undo Stack (`history.slice(0, -1)`) & Asymmetric Score derived directly during render (`LIKE` -> `+10`, otherwise `-5`).
  - Persist swipe actions to `POST /api/swipe` (with graceful local fallback if backend is offline).
- **Slide 33 (`FairPlayAppealPortal.jsx` & `useAppealSlaTimer.js`):**
  - Multi-route dossier views: `/dossier/himass` (`<DossierView user="Himass" />`) and `/dossier/tanvuu` (`<DossierView user="TanVuu" />`).
  - Disproportionality Derived Matrix computed during render via `useMemo(() => computeMatrix(dossierData), [dossierData])`.
  - Zero-drift countdown hook `useAppealSlaTimer` listening to `document.addEventListener('visibilitychange', ...)` and resyncing remaining time against absolute system clock / server timestamps when `document.visibilityState === 'visible'`.
