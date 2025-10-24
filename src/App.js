import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Programmes from './pages/Programmes';
import Laboratoires from './pages/Laboratoires';
import About from './pages/About';
import Bibliotheque from './pages/Bibliotheque';
import Incubateur from './pages/Incubateur';
import Register from './pages/Register';
import Login from './pages/Login';
import VirtualLab from './pages/VirtualLab';
import Cybersecurity from './pages/programmes/Cybersecurity';
import AI from './pages/programmes/AI';
import Blockchain from './pages/programmes/Blockchain';
import DataScience from './pages/programmes/DataScience';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/programmes" element={<Programmes />} />
            <Route path="/laboratoires" element={<Laboratoires />} />
            <Route path="/bibliotheque" element={<Bibliotheque />} />
            <Route path="/incubateur" element={<Incubateur />} />
            <Route path="/about" element={<About />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/virtual-lab" element={<VirtualLab />} />
            <Route path="/programmes/cybersecurity" element={<Cybersecurity />} />
            <Route path="/programmes/ai" element={<AI />} />
            <Route path="/programmes/blockchain" element={<Blockchain />} />
            <Route path="/programmes/data-science" element={<DataScience />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
