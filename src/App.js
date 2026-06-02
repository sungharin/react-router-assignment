import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ListPage from './pages/ListPage';
import DetailPage from './pages/DetailPage';

function App() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", minHeight: '100vh', backgroundColor: '#f7f8fc' }}>
      <Routes>
        <Route path="/" element={<ListPage />} />
        <Route path="/lions/:id" element={<DetailPage />} />
      </Routes>
    </div>
  );
}

export default App;
