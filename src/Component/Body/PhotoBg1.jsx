import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import "./PhotoBg1.css";

function PhotoBg1() {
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
    <div ref={ref} className="photo-bg1 ">
      <div className="overlay"></div>

      <motion.h3
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="photo-heading1"
      >
        Secure Today, Smarter Tomorrow.
      </motion.h3>

      <motion.p
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className="photo-text1"
      >
        Advanced Surveillance & Security Solutions
      </motion.p>
    </div>
  );
}

export default PhotoBg1;
