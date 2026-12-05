import { Navigate, NavLink, Route, Routes } from 'react-router-dom';
import FairPlayAppealPortal from './components/FairPlayAppealPortal.jsx';
import SwipeDeck from './components/SwipeDeck.jsx';

export default function App() {
  return (
    <>
      <nav className="top-nav" aria-label="Điều hướng chính">
        <span className="top-nav-brand">Lab 4 · HW4</span>
        <NavLink to="/swipe">HW4 Part 1: SwipeDeck (Slide 31)</NavLink>
        <NavLink to="/dossier/himass">HW4 Part 2: FairPlay Appeal Portal (Slide 33)</NavLink>
      </nav>

      <Routes>
        <Route path="/swipe" element={<SwipeDeck />} />
        <Route path="/dossier/*" element={<FairPlayAppealPortal />} />
        <Route path="*" element={<Navigate to="/swipe" replace />} />
      </Routes>
    </>
  );
}
