import React from "react";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Mission.css";  // Import the CSS file

function Mission() {
  return (
    <section className="mission-section">
      {/* Overlay for better readability */}
      <div className="mission-overlay"></div>

      <div className="container mission-container">
        {/* Our Mission Section - Animates from Left */}
        <motion.div
          className="row justify-content-start"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="col-lg-7">
            <h3 className="mission-heading">Our Mission</h3>
            <p className="mission-text">
              At Nanoway Security, we are dedicated to delivering state-of-the-art security and surveillance solutions that not only protect but empower businesses and individuals. Our commitment is to exceed expectations through innovation, reliability, and excellence in service.
            </p>
          </div>
        </motion.div>

        {/* Our Vision Section - Animates from Right */}
        <motion.div
          className="row justify-content-end mt-4"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="col-lg-7">
            <h3 className="mission-heading">Our Vision</h3>
            <p className="mission-text">
              We envision a safer, smarter future where advanced security solutions seamlessly integrate into everyday life. By continuously evolving and adapting to emerging technologies, we aim to provide top-tier security products and services at competitive prices, ensuring peace of mind for our clients.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Mission;
