import { useMemo } from 'react';
import { Navigate, NavLink, Route, Routes } from 'react-router-dom';
import { computeMatrix, DOSSIERS } from '../data/dossierData.js';
import DossierView from './DossierView.jsx';

export default function FairPlayAppealPortal() {
  const dossierData = DOSSIERS;
  const matrix = useMemo(() => computeMatrix(dossierData), [dossierData]);

  return (
    <main className="portal-layout">
      <header className="portal-header">
        <h1>FairPlay Appeal Portal</h1>
        <p>
          Đối chiếu mức phạt của từng đội với baseline của giải và theo dõi hạn nộp kháng cáo
          theo thời gian thực.
        </p>
      </header>

      <nav className="route-switcher" aria-label="Chọn hồ sơ kháng cáo">
        <NavLink to="/dossier/himass">Hồ sơ Himass</NavLink>
        <NavLink to="/dossier/tanvuu">Hồ sơ TanVuu</NavLink>
      </nav>

      <Routes>
        <Route index element={<Navigate to="himass" replace />} />
        <Route
          path="himass"
          element={<DossierView user="Himass" matrix={matrix.himass} />}
        />
        <Route
          path="tanvuu"
          element={<DossierView user="TanVuu" matrix={matrix.tanvuu} />}
        />
        <Route path="*" element={<Navigate to="himass" replace />} />
      </Routes>
    </main>
  );
}
