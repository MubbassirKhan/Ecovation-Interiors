import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Workspaces from './pages/Workspaces';
import Residential from './pages/Residential';
import AcousticPanels from './pages/AcousticPanels';
import Contact from './pages/Contact';
import About from './pages/About';
import NotFound from './pages/NotFound';

/**
 * Ecovation — multi-page site.
 *   /                  Home
 *   /workspaces        Workspace design & fit-outs
 *   /residential       Residential interiors & acoustic solutions
 *   /acoustic-panels   PET panels & acoustic solutions
 *   /contact           Real contact details + enquiry form
 *   /about             Company story, mission and values
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="workspaces" element={<Workspaces />} />
        <Route path="residential" element={<Residential />} />
        <Route path="acoustic-panels" element={<AcousticPanels />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}