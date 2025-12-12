import React from "react";
import { Carousel, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./ImageCarousel.css";
import C1 from "/src/assets/modern-cctv-camera-monitoring-surveillance-security-wall-with-car-park-background_327072-20616.jpg";
import C2 from "/src/assets/istockphoto-468931692-612x612.jpg";
import C4 from "/src/assets/istockphoto-1277350526-612x612.jpg";
import C5 from "/src/assets/istockphoto-1951614109-612x612.jpg";
import C6 from "/src/assets/istockphoto-832111540-612x612.jpg";
import C7 from "/src/assets/istockphoto-157647179-612x612.jpg";

const images = [
  { src: C1, title: "CCTV Camera System", desc: "24/7 surveillance, total security, complete protection.", link: "/CCTV" },
  { src: C7, title: "Structured Cabling", desc: "Reliable and high-speed connectivity for seamless communication.", link: "/Cable" },
  { src: C2, title: "Access Control System", desc: "Secure your space with advanced access solutions.", link: "/ACS" },
  { src: C5, title: "WIFI System", desc: "Stay connected with high-performance wireless networks.", link: "/WIFI" },
  { src: C6, title: "Intrusion Alarm System", desc: "Advanced intrusion detection for ultimate protection.", link: "/Alarm" },
  { src: C4, title: "Gate Barrier System", desc: "Control access with automated gate security.", link: "/Gate" },
  { src: C1, title: "CCTV Camera System", desc: "24/7 surveillance, total security, complete protection.", link: "/CCTV" },
  { src: C7, title: "Structured Cabling", desc: "Reliable and high-speed connectivity for seamless communication.", link: "/Cable" },
  { src: C2, title: "Access Control System", desc: "Secure your space with advanced access solutions.", link: "/ACS" },
  { src: C5, title: "WIFI System", desc: "Stay connected with high-performance wireless networks.", link: "/WIFI" },
  { src: C6, title: "Intrusion Alarm System", desc: "Advanced intrusion detection for ultimate protection.", link: "/Alarm" },
  { src: C4, title: "Gate Barrier System", desc: "Control access with automated gate security.", link: "/Gate" },
  { src: C1, title: "CCTV Camera System", desc: "24/7 surveillance, total security, complete protection.", link: "/CCTV" },
  { src: C7, title: "Structured Cabling", desc: "Reliable and high-speed connectivity for seamless communication.", link: "/Cable" },
  { src: C2, title: "Access Control System", desc: "Secure your space with advanced access solutions.", link: "/ACS" },
  { src: C5, title: "WIFI System", desc: "Stay connected with high-performance wireless networks.", link: "/WIFI" },
  { src: C6, title: "Intrusion Alarm System", desc: "Advanced intrusion detection for ultimate protection.", link: "/Alarm" },
  { src: C4, title: "Gate Barrier System", desc: "Control access with automated gate security.", link: "/Gate" },
  { src: C1, title: "CCTV Camera System", desc: "24/7 surveillance, total security, complete protection.", link: "/CCTV" },
  { src: C7, title: "Structured Cabling", desc: "Reliable and high-speed connectivity for seamless communication.", link: "/Cable" },
  { src: C2, title: "Access Control System", desc: "Secure your space with advanced access solutions.", link: "/ACS" },
  { src: C5, title: "WIFI System", desc: "Stay connected with high-performance wireless networks.", link: "/WIFI" },
  { src: C6, title: "Intrusion Alarm System", desc: "Advanced intrusion detection for ultimate protection.", link: "/Alarm" },
  { src: C4, title: "Gate Barrier System", desc: "Control access with automated gate security.", link: "/Gate" },
  { src: C1, title: "CCTV Camera System", desc: "24/7 surveillance, total security, complete protection.", link: "/CCTV" },
  { src: C7, title: "Structured Cabling", desc: "Reliable and high-speed connectivity for seamless communication.", link: "/Cable" },
  { src: C2, title: "Access Control System", desc: "Secure your space with advanced access solutions.", link: "/ACS" },
  { src: C5, title: "WIFI System", desc: "Stay connected with high-performance wireless networks.", link: "/WIFI" },
  { src: C6, title: "Intrusion Alarm System", desc: "Advanced intrusion detection for ultimate protection.", link: "/Alarm" },
  { src: C4, title: "Gate Barrier System", desc: "Control access with automated gate security.", link: "/Gate" },
  { src: C1, title: "CCTV Camera System", desc: "24/7 surveillance, total security, complete protection.", link: "/CCTV" },
  { src: C7, title: "Structured Cabling", desc: "Reliable and high-speed connectivity for seamless communication.", link: "/Cable" },
  { src: C2, title: "Access Control System", desc: "Secure your space with advanced access solutions.", link: "/ACS" },
  { src: C5, title: "WIFI System", desc: "Stay connected with high-performance wireless networks.", link: "/WIFI" },
  { src: C6, title: "Intrusion Alarm System", desc: "Advanced intrusion detection for ultimate protection.", link: "/Alarm" },
  { src: C4, title: "Gate Barrier System", desc: "Control access with automated gate security.", link: "/Gate" },
  { src: C1, title: "CCTV Camera System", desc: "24/7 surveillance, total security, complete protection.", link: "/CCTV" },
  { src: C7, title: "Structured Cabling", desc: "Reliable and high-speed connectivity for seamless communication.", link: "/Cable" },
  { src: C2, title: "Access Control System", desc: "Secure your space with advanced access solutions.", link: "/ACS" },
  { src: C5, title: "WIFI System", desc: "Stay connected with high-performance wireless networks.", link: "/WIFI" },
  { src: C6, title: "Intrusion Alarm System", desc: "Advanced intrusion detection for ultimate protection.", link: "/Alarm" },
  { src: C4, title: "Gate Barrier System", desc: "Control access with automated gate security.", link: "/Gate" },
  { src: C1, title: "CCTV Camera System", desc: "24/7 surveillance, total security, complete protection.", link: "/CCTV" },
  { src: C7, title: "Structured Cabling", desc: "Reliable and high-speed connectivity for seamless communication.", link: "/Cable" },
  { src: C2, title: "Access Control System", desc: "Secure your space with advanced access solutions.", link: "/ACS" },
  { src: C5, title: "WIFI System", desc: "Stay connected with high-performance wireless networks.", link: "/WIFI" },
  { src: C6, title: "Intrusion Alarm System", desc: "Advanced intrusion detection for ultimate protection.", link: "/Alarm" },
  { src: C4, title: "Gate Barrier System", desc: "Control access with automated gate security.", link: "/Gate" },
  { src: C1, title: "CCTV Camera System", desc: "24/7 surveillance, total security, complete protection.", link: "/CCTV" },
  { src: C7, title: "Structured Cabling", desc: "Reliable and high-speed connectivity for seamless communication.", link: "/Cable" },
  { src: C2, title: "Access Control System", desc: "Secure your space with advanced access solutions.", link: "/ACS" },
  { src: C5, title: "WIFI System", desc: "Stay connected with high-performance wireless networks.", link: "/WIFI" },
  { src: C6, title: "Intrusion Alarm System", desc: "Advanced intrusion detection for ultimate protection.", link: "/Alarm" },
  { src: C4, title: "Gate Barrier System", desc: "Control access with automated gate security.", link: "/Gate" },
  { src: C1, title: "CCTV Camera System", desc: "24/7 surveillance, total security, complete protection.", link: "/CCTV" },
  { src: C7, title: "Structured Cabling", desc: "Reliable and high-speed connectivity for seamless communication.", link: "/Cable" },
  { src: C2, title: "Access Control System", desc: "Secure your space with advanced access solutions.", link: "/ACS" },
  { src: C5, title: "WIFI System", desc: "Stay connected with high-performance wireless networks.", link: "/WIFI" },
  { src: C6, title: "Intrusion Alarm System", desc: "Advanced intrusion detection for ultimate protection.", link: "/Alarm" },
  { src: C4, title: "Gate Barrier System", desc: "Control access with automated gate security.", link: "/Gate" },
  
];

const ImageCarousel = () => {
  return (
    <Carousel
      controls={true}
      indicators={false} // Show navigation dots
      interval={5000} // Change slides every 5 seconds
     
      wrap={false} // Loop slides
      touch={true} // Enable swipe gestures
      className="Extra"
    >
      {images.map((image, idx) => (
        <Carousel.Item key={idx}>
          <img className="d-block w-100 img-fluid" src={image.src} loading="eager" alt={image.title} />
          <Carousel.Caption>
            <h3>{image.title}</h3>
            <p>{image.desc}</p>
            <Link to={image.link}>
              <Button variant="outline-danger">Learn More</Button>
            </Link>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default ImageCarousel;
