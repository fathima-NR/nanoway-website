import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Footer.css"; // Import custom CSS for styling
import Logo from "/src/assets/logo-1.png"

import { Link } from "react-router-dom";
const Footer = () => { Link
  return (
    <footer className="footer bg-dark text-light pt-5 pb-4">
      <div className="container">
        <div className="row">
          {/* Logo & Description */}
          <div className="col-md-3 text-md-start mb-4">
            <img src={Logo} alt="Logo" width={200} className="mb-3 img-fluid" />
            <p className="small">
            Nanoway Security Equipment Installation LLC is a trusted provider of high-quality security solutions, specializing in the installation of advanced surveillance systems, access control, and alarm systems. We are committed to ensuring safety and reliability for businesses and residential properties.
            </p>
            
            {/* Social Media Icons */}
            <div className="d-flex justify-content-start justify-content-md-start mt-3">
              <a href="#" className="social-icon footer-link"><i className="bi bi-facebook"></i></a>
          
              <a href="#" className="social-icon footer-link"><i className="bi bi-instagram"></i></a>
           
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-3  text-md-start text-sm-start mb-4">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="list-unstyled">
  <li><i className="bi bi-house-door-fill me-2 text-danger"></i><Link to="/Home" className="footer-link">Home</Link></li>
  <li><i className="bi bi-info-circle-fill me-2 text-danger"></i><Link to="/AboutUs" className="footer-link">About Us</Link></li>
  <li><i className="bi bi-gear-fill me-2 text-danger"></i><Link to="/Servicespage" className="footer-link">Services</Link></li>
  <li><i className="bi bi-envelope-fill me-2 text-danger"></i><Link to="/ContactUs" className="footer-link">Contact Us</Link></li>
</ul>


          </div>

          {/* Services */}
          <div className="col-md-3 text-md-start text-sm-start mb-4">
            <h5 className="footer-heading">Services</h5>
            <ul className="list-unstyled">
  <li><i className="bi bi-camera-video-fill me-2 text-danger"></i><Link to="/CCTV" className="footer-link">CCTV Camera System</Link></li>
  <li><i className="bi bi-hdd-rack-fill me-2 text-danger"></i><Link to="/cable" className="footer-link">Structured Cabling</Link></li>
  <li><i className="bi bi-lock-fill me-2 text-danger"></i><Link to="/ACS" className="footer-link">Access Control System</Link></li>
  <li><i className="bi bi-telephone-fill me-2 text-danger"></i><Link to="/PABX" className="footer-link">PABX Solutions</Link></li>
  <li><i className="bi bi-wifi me-2 text-danger"></i><Link to="/WIFI" className="footer-link">WIFI System</Link></li>

<li>
  <i className="bi bi-mic-fill me-2 text-danger"></i>
  <Link to="/Audio" className="footer-link">Audio & Video Intercom</Link>
</li>

  <li><i className="bi bi-tv-fill me-2 text-danger"></i><Link to="/SMA" className="footer-link">SMA and IP TV System</Link></li>
  
  <li>
  <i className="bi bi-shield-lock-fill me-2 text-danger"></i>
  <Link to="/Alarm" className="footer-link">Intrusion Alarm System </Link>
</li>
<li>
  <i className="bi bi-door-open-fill me-2 text-danger"></i>
  <Link to="/Gate" className="footer-link">Gate Barrier System</Link>
</li>
  <li><i className="bi bi-broadcast-pin me-2 text-danger"></i><Link to="/Music" className="footer-link">Music & Public Address</Link></li>
  
 
</ul>


          
          </div>

          {/* Contact Us */}
          <div className="col-md-3  text-md-start text-sm-start mb-4">
            <h5 className="footer-heading">Contact Us</h5>
            <ul className="list-unstyled">
            <li className="mb-2 d-flex align-items-start">
  <i className="bi bi-geo-alt-fill me-2 text-danger"></i> 
  <a 
    href="https://www.google.com/maps?q=25.245695,55.311916" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="footer-link mb-0"
    style={{ textDecoration: "none" }}
  >
    Nanoway Security Equipment Installation LLC, AL KARAMA, Dubai - UAE
  </a>
</li>



            
              <li><i className="bi bi-phone-fill me-2 text-danger"></i> 
                <a href="tel:+971 54 7313718" className="footer-link">+971 54 7313718</a>
              </li>
              <li><i className="bi bi-envelope-fill me-2 text-danger"></i> 
                <a href="mailto:sales@nanowaysecurity.com" className="footer-link">sales@nanowaysecurity.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="text-center mt-4">
          <p className="small mb-0">
            &copy; {new Date().getFullYear()}  Nanoway Security Equipment Installation LLC. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
