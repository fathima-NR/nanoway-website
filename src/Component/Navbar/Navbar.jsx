
import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom"; 
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Navbar.css"; 
import Logo from "/src/assets/logo3.png";
import Logo1 from "/src/assets/sira1.png";

const Navbar = () => {
  const navbarRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event) => {
    if (navbarRef.current && !navbarRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isOpen]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Show scroll-to-top button when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollBtn(true);
      } else {
        setShowScrollBtn(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to the top when button is clicked
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Top Section */}
      <div className="bg-dark text-light py-1 d-none d-md-flex justify-content-between align-items-center px-5">
        <div className="px-3">
          <span className="top-info">
            <i className="bi bi-envelope me-2"></i>
            <a href="mailto:sales@nanowaysecurity.com" className="contact-link">
              sales@nanowaysecurity.com
            </a>{" "}
            |
          </span>
          <span className="top-info">
            <i className="bi bi-telephone ms-3 me-2"></i>
            <a href="tel:+971547313718" className="contact-link">
              +971 54 7313718
            </a>{" "}
            |
          </span>
          <span className="top-info">
            <i className="bi bi-geo-alt ms-3 me-2"></i> <a 
    href="https://www.google.com/maps?q=25.245695,55.311916" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="footer-link mb-0"
    style={{ textDecoration: "none" }}
  > AL KARAMA, DUBAI </a>
          </span>
        </div>
        <div className="d-flex align-items-center gap-3 px-3">
          <Link
            to="/ContactUs"
            className="btn btn-danger px-3"
            style={{ fontFamily: "lora", textDecoration: "none" }}
          >
            Get in Touch
          </Link>
          <div className="d-flex gap-2">
            <a href="#" className="social-icon">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="#" className="social-icon">
              <i className="bi bi-instagram"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white py-1 sticky-top shadow-lg">
        <div className="container" ref={navbarRef}>
          <a className="navbar-brand" href="#">
            <img
              className="img-fluid me-1 me-sm-5"
              src={Logo}
              alt="Logo"
              width={207}
            />
            <img
              className="img-fluid siralogo"
              src={Logo1}
              alt="Logo"
              width={53}
            />
          </a>
          <button className="navbar-toggler" type="button" onClick={handleToggle}>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link to="/Home" className="nav-link nav-hover" onClick={() => setIsOpen(false)}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/AboutUs" className="nav-link nav-hover" onClick={() => setIsOpen(false)}>
                  About Us
                </Link>
              </li>
              {/* Dropdown for Services */}
              <li className="nav-item dropdown">
                <Link
                  to="/Servicespage"
                  className="nav-link dropdown-toggle nav-hover1"
                  onClick={() => setIsOpen(false)}
                  id="servicesDropdown"
                  role="button"
                  aria-expanded="false"
                >
                  Services
                </Link>
                <ul className="dropdown-menu" aria-labelledby="servicesDropdown">
                <li>
                    <Link to ="/CCTV" className="dropdown-item" onClick={() => setIsOpen(false)}>
                      CCTV Camera System - SIRA Approved
                    </Link>
                  </li>
                  <li>
                    <Link to="/Cable" href="#" className="dropdown-item"   onClick={() => setIsOpen(false)}>
                      Structured Cabling
                    </Link>
                  </li>
                  <li>
                    < Link to="/ACS" className="dropdown-item" onClick={() => setIsOpen(false)}>
                      Access Control System
                    </Link>
                  </li>
                  <li>
                    <Link to ="/PABX"className="dropdown-item"onClick={() => setIsOpen(false)}>
                      PABX Solutions
                    </Link>
                  </li>
                
                 
                  <li>
                    <Link to="/WIFI" className="dropdown-item" onClick={() => setIsOpen(false)}>
                      WIFI System
                    </Link>
                  </li>
                  <li>
                    < Link to="/Audio" className="dropdown-item" onClick={() => setIsOpen(false)}>
                      Audio & Video Intercom
                    </Link>
                  </li>
                  <li>
                    < Link to="/SMA" className="dropdown-item" onClick={() => setIsOpen(false)}>
                      SMA and IP TV System
                    </Link>
                  </li>
                  <li>
                    <Link to="/Alarm" className="dropdown-item" onClick={() => setIsOpen(false)}>
                      Intrusion Alarm System - SIRA Approved
                    </Link>
                  </li>
                     
                  <li>
                    <Link to="/Gate" className="dropdown-item" onClick={() => setIsOpen(false)}>
                      Gate Barrier System
                    </Link>
                  </li>
                  <li>
                    <Link to="/Music" className="dropdown-item" onClick={() => setIsOpen(false)}>
                      Music & Public Address
                    </Link>
                  </li>
               
                </ul>
              </li>
            
              <li className="nav-item">
                <Link to="/ContactUs" className="nav-link nav-hover" onClick={() => setIsOpen(false)}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Floating WhatsApp, Call & Scroll-to-Top Buttons */}
      <div className="floating-buttons">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/971547313718"
          className="floating-btn whatsapp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="bi bi-whatsapp"></i>
        </a>

        {/* Call Button */}
        <a href="tel:+971547313718" className="floating-btn call">
          <i className="bi bi-telephone-fill"></i>
        </a>

        {/* Scroll to Top Button */}
        {showScrollBtn && (
          <button className="floating-btn scroll-top" onClick={scrollToTop}>
       <i class="bi bi-chevron-double-up"></i>

          </button>
        )}
      </div>
    </>
  );
};

export default Navbar;
