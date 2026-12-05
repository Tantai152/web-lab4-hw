import { DOSSIERS } from '../data/dossierData.js';
import useAppealSlaTimer from '../hooks/useAppealSlaTimer.js';

export default function DossierView({ user, matrix }) {
  const dossier = DOSSIERS[user.toLowerCase()];
  const {
    formattedRemaining,
    resyncCount,
    isExpired,
    resyncTimerWithServer,
  } = useAppealSlaTimer(dossier.deadlineTimestamp);

  const disproportionalCount = matrix.filter((row) => row.disproportional).length;

  return (
    <section className="dossier-card">
      <div className="dossier-summary">
        <h2>{dossier.user}</h2>
        <p className="player-id">Player ID: {dossier.playerId}</p>
        <p className="ban-reason">
          <strong>Lý do ban:</strong> {dossier.banReason}
        </p>

        <div className="sla-timer-box">
          <div>
            <h3>Hạn nộp kháng cáo (SLA)</h3>
            <p className={`timer-value${isExpired ? ' is-expired' : ''}`} aria-live="polite">
              {isExpired ? '00:00:00' : formattedRemaining}
            </p>
          </div>
          <div>
            <span className="resync-badge">
              Zero-drift resync: <strong>{resyncCount}</strong>
            </span>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={resyncTimerWithServer}
              style={{ marginTop: '0.5rem' }}
            >
              Resync với server
            </button>
          </div>
        </div>

        <p className="portal-footnote">
          {disproportionalCount}/{matrix.length} hành vi vượt ngưỡng disproportionality (ratio &gt; 1.5).
        </p>
      </div>

      <div className="matrix-wrap">
        <div className="matrix-heading">
          <h3>Disproportionality Derived Matrix</h3>
          <span>Severity ratio = team penalty ÷ league baseline</span>
        </div>
        <table className="matrix-table">
          <thead>
            <tr>
              <th scope="col">Hành vi</th>
              <th scope="col">Team penalty</th>
              <th scope="col">League baseline</th>
              <th scope="col">Severity ratio</th>
              <th scope="col">Kết luận</th>
            </tr>
          </thead>
          <tbody>
            {matrix.map((row) => (
              <tr key={row.category}>
                <td>{row.category}</td>
                <td className="numeric">{row.teamPenalty}</td>
                <td className="numeric">{row.leagueBaseline}</td>
                <td className="numeric">{row.severityRatio.toFixed(2)}×</td>
                <td>
                  <span className={`flag ${row.disproportional ? 'flag-bad' : 'flag-ok'}`}>
                    {row.disproportional ? 'Disproportional' : 'Within baseline'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
