import { Link, Route, Routes } from 'react-router';
import Home from './pages/Home';
import Dogs from './pages/Dogs';

function App() {
  return (
    <>
      <nav>
        <Link to="/">Strona główna</Link>
        {' | '}
        <Link to="/dogs">Rasy psów</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dogs" element={<Dogs />} />
      </Routes>
    </>
  );
}

export default App;
