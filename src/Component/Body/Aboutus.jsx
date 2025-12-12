import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import 'bootstrap/dist/css/bootstrap.min.css';
import './About.css';
import aboutimg from "/src/assets/ab2.jpg"
function Aboutus() {
  const [headingRef, headingInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [textRef, textInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [imageRef, imageInView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const [buttonRef, buttonInView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <div className="Extra">
    <Container className="about-section my-3 mb-sm-5 pt-5">
      <Row className="justify-content-center align-items-center g-5">
        <Col sm={5} className="text-center text-sm-start">
          <motion.h3
            ref={headingRef}
            className="about-heading"
            initial="hidden"
            animate={headingInView ? 'visible' : 'hidden'}
            variants={variants}
          >
          About Us
          </motion.h3>
   
          <motion.p
            ref={textRef}
            className="about-text"
            initial="hidden"
            animate={textInView ? 'visible' : 'hidden'}
            variants={variants}
          >
        At Nanoway Security, our mission is to deliver reliable, cost-effective security solutions that safeguard your people, assets, and operations. We understand the critical importance of security and strive to provide tailored systems that align with your specific needs and budget. As a rapidly expanding company, we specialize in cutting-edge security solutions, including CCTV surveillance, access control and alarm systems. Our commitment to excellence ensures that businesses and residences across Dubai receive the highest standard of protection and peace of mind.
          </motion.p>
       
        </Col>
        <Col sm={5} className="text-center">
          <motion.img
            ref={imageRef}
            src={aboutimg}
            alt="Security System"
            className="img-fluid about-image"
            initial="hidden"
            animate={imageInView ? 'visible' : 'hidden'}
            variants={variants}
          />
        </Col>
      </Row>
    </Container>
    </div>
  );
}

export default Aboutus;
