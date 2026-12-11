import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Services from './pages/Services'
import ServiceLawn from './pages/Services/LawnMaintenance'
import ServiceHome from './pages/Services/HomeCleaning'
import ServiceSeasonal from './pages/Services/SeasonalCare'
import ServiceHaul from './pages/Services/Hauling'
import Contact from './pages/Contact'
import ServiceDetail from './pages/Services/ServiceDetail'
import { additionalServices } from './pages/Services/additionalServices'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import './App.css'

function App() {
    return (
        <>
            <Navbar />

            <hr />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/lawncare" element={<ServiceLawn />} />
                <Route path="/services/home" element={<ServiceHome />} />
                <Route path="/services/seasonal" element={<ServiceSeasonal />} />
                <Route path="/services/haul" element={<ServiceHaul />} />
                {additionalServices.map((service) => (
                    <Route key={service.link} path={service.link} element={<ServiceDetail service={service} />} />
                ))}
                <Route path="/contact" element={<Contact />} />
            </Routes>

            <Footer />
        </>
    )
}

export default App
