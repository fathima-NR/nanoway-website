import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import "./Whyus.css";
import footimg1 from "/src/assets/1(1).png";
import footimg2 from "/src/assets/2(1).png";
import footimg3 from "/src/assets/3(1).png";
import footimg4 from "/src/assets/4(1).png";

function Whyus() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  const containerVariants = {
    hidden: { opacity: 0, y: 80 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="whyus-bg">
      <motion.div
        ref={ref}
        className="whyus-container"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <h3 className="whyus-heading pt-5  mb-0">WHY CHOOSE US?</h3>
      </motion.div>

      <motion.div
        className="row mx-5 pb-5 mt-5"
        style={{ marginTop: "60px" }}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        {[
          { img: footimg1, title: "EXPERTISE", text: "Years of experience in industry" },
          { img: footimg2, title: "QUALITY", text: "Reliable products and service" },
          { img: footimg3, title: "CUSTOMER SERVICE", text: "Responsive and personalized support" },
          { img: footimg4, title: "CUSTOM SOLUTIONS", text: "Tailoring services to client needs" },
        ].map((item, index) => (
          <motion.div
            key={index}
            className="col-md-3 text-white border-box"
            variants={itemVariants}
          >
            <img className="icon-img img-fluid" src={item.img} alt="" />
            <div className="content ">
              <h5 className="fw-bold">{item.title}</h5>
              <p className="label">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default Whyus;
