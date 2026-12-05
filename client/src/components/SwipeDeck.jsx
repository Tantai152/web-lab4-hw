import { useCallback, useEffect, useRef, useState } from 'react';
import { MOCK_PROFILES } from '../data/mockProfiles.js';

const API_BASE = 'http://localhost:5000';

export default function SwipeDeck() {
  const [profiles, setProfiles] = useState(MOCK_PROFILES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [isOffline, setIsOffline] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const pointerStart = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_BASE}/api/profiles`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProfiles(data);
          setIsOffline(false);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setIsOffline(true);
      });

    return () => controller.abort();
  }, []);

  const currentProfile = profiles[currentIndex] ?? null;

  const score = history.reduce((acc, action) => {
    if (action.type === 'LIKE') {
      return acc + 10;
    } else {
      return acc - 5;
    }
  }, 0);

  const persistSwipe = useCallback((payload) => {
    fetch(`${API_BASE}/api/swipe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setIsOffline(false);
      })
      .catch(() => setIsOffline(true));
  }, []);

  const swipe = useCallback(
    (direction) => {
      const profile = profiles[currentIndex];
      if (!profile) return;

      const type = direction === 'left' ? 'PASS' : 'LIKE';
      const action = {
        profileId: profile._id,
        profileName: profile.name,
        direction,
        type,
      };

      setHistory((prev) => [...prev, action]);
      setCurrentIndex((index) => index + 1);

      persistSwipe({
        profileId: profile._id,
        profileName: profile.name,
        direction,
        actionType: type,
        scoreDelta: type === 'LIKE' ? 10 : -5,
      });
    },
    [currentIndex, persistSwipe, profiles],
  );

  const undoLastSwipe = () =>
    setHistory((prev) => prev.slice(0, -1));

  const handleUndo = () => {
    if (history.length === 0) return;
    setCurrentIndex((index) => Math.max(0, index - 1));
    undoLastSwipe();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      swipe('left');
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      swipe('right');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      swipe('up');
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      handleUndo();
    }
  };

  const handlePointerDown = (event) => {
    pointerStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerUp = (event) => {
    if (!pointerStart.current) return;

    const dx = event.clientX - pointerStart.current.x;
    pointerStart.current = null;
    setIsDragging(false);

    if (dx > 50) swipe('right');
    else if (dx < -50) swipe('left');
  };

  const handlePointerCancel = () => {
    pointerStart.current = null;
    setIsDragging(false);
  };

  const handleRestartDeck = () => {
    setCurrentIndex(0);
    setHistory([]);
  };

  return (
    <main className="deck-container">
      <header className="deck-header">
        <h1>Hẹn Hò Nhưng Không Yêu</h1>
        <div className={`score-badge${score < 0 ? ' is-negative' : ''}`} aria-live="polite">
          <span>Điểm tương thích</span>
          <strong>{score}</strong>
        </div>
        <p>
          Vuốt hoặc dùng phím: <code>←</code> bỏ qua, <code>→</code> thích,{' '}
          <code>↑</code> thích, <code>Backspace</code> hoàn tác. Server:{' '}
          {isOffline ? 'offline (dùng dữ liệu mẫu)' : 'online'}.
        </p>
      </header>

      <div className="deck-layout">
        {currentProfile ? (
          <section
            className="swipe-card"
            data-dragging={isDragging}
            tabIndex={0}
            role="group"
            aria-label={`Hồ sơ ${currentProfile.name}, ${currentProfile.age} tuổi. Dùng phím mũi tên trái, phải hoặc lên để vuốt.`}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            <div className="avatar" aria-hidden="true">
              {currentProfile.name.charAt(0)}
            </div>
            <div>
              <h2>
                {currentProfile.name}, {currentProfile.age}
              </h2>
              <p className="profile-role">{currentProfile.role}</p>
            </div>
            <p className="profile-bio">{currentProfile.bio}</p>
            <ul className="tag-row" aria-label="Sở thích">
              {currentProfile.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <p className="compatibility-hint">{currentProfile.compatibilityHint}</p>
            <p className="deck-hint">
              Hồ sơ {currentIndex + 1}/{profiles.length} · kéo ngang hoặc dùng phím mũi tên
            </p>
          </section>
        ) : (
          <section className="deck-empty" aria-live="polite">
            <h2>Hết hồ sơ rồi!</h2>
            <p className="profile-bio">Bạn đã xem hết {profiles.length} hồ sơ trong deck này.</p>
            <button type="button" className="btn" onClick={handleRestartDeck}>
              Xem lại từ đầu
            </button>
          </section>
        )}

        <aside className="history-stack" aria-label="Lịch sử vuốt LIFO">
          <h2>Lịch sử (LIFO)</h2>
          {history.length === 0 ? (
            <p className="history-empty">Chưa có lượt vuốt nào.</p>
          ) : (
            <ol>
              {history
                .slice()
                .reverse()
                .map((action, index) => (
                  <li
                    key={`${action.profileId}-${action.direction}-${index}`}
                    className="history-item"
                  >
                    <span>
                      {action.profileName} ·{' '}
                      <span
                        className={`history-action ${action.type === 'LIKE' ? 'is-like' : 'is-pass'}`}
                      >
                        {action.type}
                      </span>
                    </span>
                    <span className="history-delta">{action.type === 'LIKE' ? '+10' : '-5'}</span>
                  </li>
                ))}
            </ol>
          )}
        </aside>
      </div>

      <div className="deck-actions">
        <button
          type="button"
          className="btn btn-pass"
          onClick={() => swipe('left')}
          disabled={!currentProfile}
        >
          Bỏ qua (←)
        </button>
        <button
          type="button"
          className="btn btn-like"
          onClick={() => swipe('right')}
          disabled={!currentProfile}
        >
          Thích (→)
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={handleUndo}
          disabled={history.length === 0}
        >
          Hoàn tác (Backspace)
        </button>
        {isOffline && <span className="offline-badge">Server offline · dùng MOCK_PROFILES</span>}
      </div>
    </main>
  );
}
