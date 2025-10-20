import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage'; // 1. Import HomePage

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage />} /> {/* 2. Add the new route */}
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
      </Routes>
    </>
  );
}


export default App;