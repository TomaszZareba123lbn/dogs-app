import { Link, Route, Routes } from 'react-router';
import Home from './pages/Home';
import Dogs from './pages/Dogs';
import DogDetails from './pages/DogDetails';

function App() {
  return (
    <>
      <nav className="site-nav">
        <Link to="/">Strona główna</Link>
        {' | '}
        <Link to="/dogs">Rasy psów</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dogs" element={<Dogs />} />
        <Route path="/dogs/:id" element={<DogDetails />} />
      </Routes>
    </>
  );
}

export default App;
