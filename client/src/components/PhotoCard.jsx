export default function PhotoCard({ photo, onSelect }) {
  return (
    <button
      type="button"
      className="photo-card"
      aria-label={`Inspect ${photo.title}`}
      onClick={() => onSelect(photo.id)}
    >
      <img src={photo.imageUrl} alt="" loading="lazy" />
      <span className="photo-card-body">
        <span className="photo-card-title">{photo.title}</span>
        <span className="photo-card-meta">
          {photo.photographer} · {photo.location}
        </span>
      </span>
    </button>
  );
}
