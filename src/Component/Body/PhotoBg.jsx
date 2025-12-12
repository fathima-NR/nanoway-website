import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import "./Photobg.css"
import { Link } from "react-router-dom"; 
function PhotoBg() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div ref={ref} className="photo-bg ">
      <div className="overlay"></div>

      <motion.h3
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        Contact us now and secure your free quote!
      </motion.h3>
<Link to="/ContactUs">
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className="contact-btn"
      >
        Contact Us
      </motion.button></Link>
    </div>
  );
}

export default PhotoBg;
