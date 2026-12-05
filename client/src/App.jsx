import { Route, Routes } from 'react-router-dom';
import PhotoGalleryLayout from './components/PhotoGalleryLayout.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<PhotoGalleryLayout />} />
    </Routes>
  );
}
