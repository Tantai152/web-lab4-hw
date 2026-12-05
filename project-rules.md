# PROJECT RULES - LAB 4 (HOMEWORK 3)
**Topic:** `PhotoGalleryLayout.jsx` & Native HTML5 `<dialog>` Modal (`useSearchParams` + WCAG 2.2 AA Focus Management)

## 1. Workflow & Anti-Monolithic Constraints
- **Atomic Execution:** Execute tasks sequentially and perform an atomic Git commit after every single task as defined in `TASK_DECOMPOSITION.md`.
- **No Monolithic Code:** Separate gallery dataset, modal/grid CSS, `PhotoCard`, `PhotoGalleryLayout`, and `App.jsx` into focused files.

## 2. Architectural & Slide 30 Code Contract Requirements
- **URL Query String Synchronization (`client/src/components/PhotoGalleryLayout.jsx`):**
  - Use `const [searchParams, setSearchParams] = useSearchParams();` from `react-router-dom`.
  - Derive modal state directly from URL: `const selectedPhotoId = searchParams.get('photoId');` (zero duplicate `isOpen` state).
  - Bind `const dialogRef = useRef(null);` to native HTML5 `<dialog ref={dialogRef} onClose={() => setSearchParams({})}>`.
  - Manage open/close & WCAG 2.2 AA focus trap via `useEffect`:
    ```jsx
    useEffect(() => {
      if (selectedPhotoId) dialogRef.current?.showModal();
      else dialogRef.current?.close();
    }, [selectedPhotoId]);
    ```
  - Ensure `ESC` key and backdrop clicks cleanly invoke `onClose` -> `setSearchParams({})` and restore focus to the triggering photo card.
