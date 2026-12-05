import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PHOTOS } from '../data/photos.js';
import PhotoCard from './PhotoCard.jsx';

export default function PhotoGalleryLayout() {
  // 1. URL query string synchronization
  const [searchParams, setSearchParams] = useSearchParams();

  // 2. Modal state derived directly from URL (no duplicate isOpen state)
  const selectedPhotoId = searchParams.get('photoId');
  const selectedPhoto = PHOTOS.find((p) => p.id === selectedPhotoId) || null;

  // 3. HTML5 <dialog> ref binding
  const dialogRef = useRef(null);

  // 4. Open/close trigger; showModal() also traps focus inside the dialog
  // and close() lets the browser restore focus to the triggering card.
  useEffect(() => {
    if (selectedPhotoId) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [selectedPhotoId]);

  // 5. Close handler syncing back to URL
  const handleClose = () => setSearchParams({});

  return (
    <main className="gallery-shell">
      <header className="gallery-header">
        <h1>Lab 4 HW3 — Photo Gallery &amp; Native HTML5 &lt;dialog&gt;</h1>
        <p>
          Active URL Query:{' '}
          <code>{selectedPhotoId ? `?photoId=${selectedPhotoId}` : '(none)'}</code>
        </p>
      </header>

      <section className="photo-grid" aria-label="Photo Gallery">
        {PHOTOS.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            onSelect={(id) => setSearchParams({ photoId: id })}
          />
        ))}
      </section>

      <dialog
        ref={dialogRef}
        className="photo-modal"
        aria-labelledby="modal-photo-title"
        onClose={handleClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) handleClose();
        }}
      >
        {selectedPhoto && (
          <div className="modal-content">
            <img src={selectedPhoto.imageUrl} alt={selectedPhoto.title} />
            <div className="modal-meta">
              <h2 id="modal-photo-title">{selectedPhoto.title}</h2>
              <p>{selectedPhoto.description}</p>
              <small>
                {selectedPhoto.photographer} • {selectedPhoto.location} • {selectedPhoto.camera}
              </small>
              <div className="modal-actions">
                <button type="button" onClick={handleClose}>
                  Close Modal (ESC)
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </main>
  );
}
