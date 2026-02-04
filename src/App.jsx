import { Routes, Route, Link } from 'react'
import './App.css'

const App = () => {
  return (
    <div>
      {/* Simple nav – optional, but nice */}
      <nav className="nav">
        <Link to="/cancer-awareness">Cancer Awareness !</Link>
      </nav>

      <Routes>
        <Route path="/cancer-awareness" element={<CancerAwareness />} />
      </Routes>
    </div>
  );
};
  
export default App
