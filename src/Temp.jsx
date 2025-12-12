import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from '/src/Component/Navbar/Navbar.jsx';  // ✅ Import Navbar
import Footer from '/src/Component/Footer/Footer';  // ✅ Import Footer
import Home from './Pages/Home/Home';
import AboutUs from './Pages/about/AboutUs';
import ContactUs from './Pages/ContactUs/ContactUs';
import Servicespage from './Pages/Services/Servicespage';
import Cable from './Pages/Services/Cable';
import ACS from './Pages/Services/ACS';

import CCTV from './Pages/Services/CCTV';
import WIFI from './Pages/Services/WIFI';
import PABX from './Pages/Services/PABX';
import Music from './Pages/Services/Music';
import Audio from './Pages/Services/Audio';
import Gate from './Pages/Services/Gate';
import Alarm from './Pages/Services/Alarm';
import SMA from './Pages/Services/SMA';

function Temp() {
  return (
    <Router>
      <Navbar/>  {/* ✅ Navbar inside Router */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/aboutus" element={<AboutUs />} />  {/* ✅ Keep URLs lowercase */}
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/Servicespage" element={<Servicespage />} />
        <Route path="/Cable" element={<Cable />} />
        <Route path="/ACS" element={<ACS/>} />
    
        <Route path="/CCTV" element={<CCTV/>} />
        <Route path="/WIFI" element={<WIFI/>} />
        <Route path="/PABX" element={<PABX/>} />
        <Route path="/Music" element={<Music/>} />
        <Route path="/Audio" element={<Audio/>} />
        <Route path="/Gate" element={<Gate/>} />
        <Route path="/Alarm" element={<Alarm/>} />
        <Route path="/SMA" element={<SMA/>} />
   
      </Routes>
      <Footer />  {/* ✅ Footer inside Router */}
    </Router>
  );
}

export default Temp;
