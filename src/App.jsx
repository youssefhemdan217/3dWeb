import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './Pages/Home'
import MaintenanceForm from './Pages/MaintenanceForm'
import MeetingForm from './Pages/MeetingForm'
import TodayVisits from './Pages/TodayVisits';
import ViewerPage from './Pages/ViewerPage';
import About from './Pages/About';
import Contact from './Pages/Contact';
import CustodyForm from './Pages/custodyForm'
import HospitalityForm from './Pages/HospitalityForm'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/maintenance" element={<MaintenanceForm />} />
        <Route path="/custody" element={<CustodyForm/>} />
        <Route path="/hospitality" element={<HospitalityForm />} />
        <Route path="/meeting" element={<MeetingForm />} />
        <Route path="/today-visits" element={<TodayVisits />} />
        <Route path="/viewer" element={<ViewerPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<div className="container mx-auto px-4 py-8"><h1 className="text-2xl font-bold text-center">خدماتنا</h1></div>} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  )
}

export default App 