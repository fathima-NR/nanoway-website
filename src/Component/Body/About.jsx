import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import "bootstrap/dist/css/bootstrap.min.css";
import "./About.css";
import { Link } from "react-router-dom";
import aboutimg from "/src/assets/istockphoto-1163243617-612x612.jpg";

function About() {
  const [headingRef, headingInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [textRef, textInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [imageRef, imageInView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const [buttonRef, buttonInView] = useInView({ triggerOnce: true, threshold: 0 });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <div className="Extra">
      <Container className="about-section mt-5 mb-0 mb-sm-5 ">
        <Row className="justify-content-center align-items-center g-5 ">
          <Col sm={5} >
            <motion.h3
              ref={headingRef}
              className="about-heading"
              initial="hidden"
              animate={headingInView ? "visible" : "hidden"}
              variants={variants}
            >
              Who We Are
            </motion.h3>

            <motion.p
              ref={textRef}
              className="about-text"
              initial="hidden"
              animate={textInView ? "visible" : "hidden"}
              variants={variants}
            >
              Nanoway Security Equipment Installation LLC is a premier provider of Security Solution services in Dubai, UAE. Our mission is to offer comprehensive security management solutions that are both cost-effective and tailored to meet your specific operational needs and budget considerations. We specialize in enhancing personnel safety and safeguarding physical and proprietary assets through advanced technology and reliable support. We at Nanoway Security ensure superior service delivery and customer satisfaction.  
            </motion.p>

            <div className="button-container">
  <Link to="/AboutUs">
  <motion.div
  ref={buttonRef}
  initial="hidden"
  animate={buttonInView ? "visible" : "hidden"}
  variants={variants}
>
  <Link to="/AboutUs">
    <Button className="btn1 mb-2">About Us</Button>
  </Link>
</motion.div>

  </Link>
</div>

          </Col>

          <Col sm={5} className="text-center">
            <motion.img
              ref={imageRef}
              src={aboutimg}
              alt="Security System"
              className="img-fluid about-image"
              initial="hidden"
              animate={imageInView ? "visible" : "hidden"}
              variants={variants}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default About;
