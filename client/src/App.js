import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Admin from './pages/admin';
import AdLogin from './pages/adLogin';
import Landing from './pages/landing';
import Pitch from './pages/pitch';
import Resume from './pages/resume';
import Projects from './pages/projects';
import Contact from './pages/contact';
import SingleResume from './pages/singleResume';

function App() {
  return (
    <div className="App">
      <Router>
      <div className="routes">
        <Routes>
          <Route exact path="/admin" element={<Admin />} />
          <Route exact path="/adxLogin" element={<AdLogin />} />
          <Route exact path="/" element={<Landing />} />
          <Route exact path="/pitch" element={<Pitch />} />
          <Route exact path="/resume" element={<Resume />} />
          <Route exact path="/single/:id" element={<SingleResume />} />
          <Route exact path="/projects" element={<Projects />} />
          <Route exact path="/contact" element={<Contact />} />
        </Routes>
      </div>
      </Router>
    </div>
  );
}

export default App;