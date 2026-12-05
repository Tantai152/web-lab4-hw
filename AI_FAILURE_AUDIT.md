# AI FAILURE AUDIT - HOMEWORK 3 (`hw-3`)

1. **AI Hallucination / Trap 1: Duplicating URL state into `useState(isOpen)`**
   - *Symptom:* AI initially generated both `searchParams.get('photoId')` and a redundant `const [isOpen, setIsOpen] = useState(false)` synced via a second `useEffect`, causing browser Back/Forward navigation to desync from the modal.
   - *Manual Fix:* Removed `isOpen` state completely; derived `selectedPhotoId` synchronously from `searchParams.get('photoId')`.
2. **AI Hallucination / Trap 2: Using `.show()` instead of `.showModal()`**
   - *Symptom:* Calling `dialogRef.current?.show()` rendered a non-modal inline box without top-layer backdrop or WCAG 2.2 AA focus trapping.
   - *Manual Fix:* Enforced `dialogRef.current?.showModal()` inside `useEffect` and wired `<dialog onClose={() => setSearchParams({})}>` so native `ESC` closes the dialog and resets the query string.
