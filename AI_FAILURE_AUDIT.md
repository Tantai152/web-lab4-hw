# AI FAILURE AUDIT - HOMEWORK 4 (`hw-4`)

1. **AI Trap 1 (Slide 31): Storing Asymmetric Score in Secondary `useState` + `useEffect`**
   - *Symptom:* AI initially maintained `score` in a separate state variable updated inside `useEffect`, causing stale scores after `Backspace` LIFO undo (`history.slice(0, -1)`).
   - *Manual Fix:* Derived `score` synchronously from `history.reduce(...)` during render (`+10` for `'LIKE'`, `-5` otherwise) so undo immediately recalculates the exact score.
2. **AI Trap 2 (Slide 32): Deprecated Mongoose Connection Options**
   - *Symptom:* AI included `{ useNewUrlParser: true, useUnifiedTopology: true }` in `mongoose.connect()`, which throws deprecation warnings/errors in Mongoose 8.
   - *Manual Fix:* Purged legacy flags and enforced `if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI missing');` before `await mongoose.connect(process.env.MONGODB_URI)`.
3. **AI Trap 3 (Slide 33): Browser Tab Background Throttling Drift in `setInterval`**
   - *Symptom:* Standard `setInterval(..., 1000)` drifted behind real wall-clock time when the browser tab was backgrounded.
   - *Manual Fix:* Implemented `visibilitychange` listener in `useAppealSlaTimer.js` to resync remaining seconds against absolute `Date.now()` / server deadline timestamps whenever `document.visibilityState === 'visible'`.
