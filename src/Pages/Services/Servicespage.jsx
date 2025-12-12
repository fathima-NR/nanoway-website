import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";  // Import useNavigate
import "./Servicespage.css";
import S1 from "/src/assets/access-control-system-2.jpg";
import S2 from "/src/assets/audio-1.jpg";
import S3 from "/src/assets/cable-2.jpg";
import S4 from "/src/assets/blog-item-2.jpg";

import S6 from "/src/assets/gate-1.jpg";
import S7 from "/src/assets/gi_tray-1.jpg";

import S9 from "/src/assets/music-1.jpg";
import S10 from "/src/assets/pabx-1.jpg";

import S12 from "/src/assets/smtv.avif";
import S13 from "/src/assets/wifi.jpg";
import Banner from "../../Component/Body/Banner";

const servicesData = [
  { img: S4, title: "CCTV Camera System", link: "/CCTV" },
  { img: S3, title: "Structured Cabling", link: "/Cable" },
  { img: S1, title: "Access Control System", link: "/ACS" },

  { img: S10, title: "PABX Solutions", link: "/PABX" },
  { img: S13, title: "WIFI System", link: "/WIFI" },
  { img: S2, title: "Audio & Video Intercom", link: "/Audio" },
  { img: S12, title: "SMA and IP TV System", link: "/SMA" },
  { img: S7, title: "Intrusion Alarm System", link: "/Alarm" },
  { img: S6, title: "Gate Barrier System", link: "/Gate" },
  { img: S9, title: "Music & Public Address", link: "/Music" },

  
  


];

function Servicespage() {
  const navigate = useNavigate();  // Initialize useNavigate
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <Banner pageTitle="Our Services"
        breadcrumbs={[
          { label: "Home", link: "/" },
          { label: "Services", link: "/Services" },
        ]}
      />
      <div className="container mt-5" ref={ref}>
        <div className="row">
          {servicesData.map((service, index) => {
            const rowIndex = Math.floor(index / 3); // Group by rows of 3

            return (
              <motion.div
                className="col-sm-4 mb-5"
                key={index}
                initial={isMobile ? {} : { opacity: 0, y: 50 }}
                animate={isMobile ? {} : isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: rowIndex * 0.7 }} // Delay based on row index
              >
                <div className="services-card">
                  <img src={service.img} alt={service.title} className="services-img img-fluid" />
                  <div className="image-caption">{service.title}</div>
                  <div className="overlays">
                    <h4>{service.title}</h4>
                    <button className="read-more" onClick={() => navigate(service.link)}>
                      Read More
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Servicespage;
