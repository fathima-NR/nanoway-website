import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Services.css"; // Custom CSS for styling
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
const images = [
  {
    src: S4,
    caption: "CCTV Camera System ",
    description: "Monitor your premises with high-resolution cameras....",
    link:"/CCTV",
  },
  {
    src: S3,
    caption: "Structured Cabling ",
    description: "Providing high-performance structured cabling solutions for businesses.",
    link:"/Cable",
  },

  {
    src: S1,
    caption: "Access Control System",
    description: "Secure access to buildings with advanced biometric and card-based....",
    link:"ACS",
  },
  {
    src: S10,
    caption: "PABX Solutions",
    description: "Advanced PABX systems for efficient business communication.",
    link:"/PABX",
  },
  {
    src:S13 ,
    caption: "WIFI System",
    description: "High-speed, secure Wi-Fi solutions for home and business networks.",
    link: "/WIFI",
  },
  {
    src: S2,
    caption: "Audio & Video Intercom",
    description: "Enhance communication with high-quality audio and video intercom...",
    link:"Audio",
  },
  {
    src: S12,
    caption: "SMA and IP TV System",
    description: "Reliable IP TV and satellite solutions for entertainment and business use.",
    link:"/SMA",
  },

  {
    src: S7 ,
    caption: "Intrusion Alarm System",
    description: "Advanced intrusion detection systems to secure your property.",
    link:"/Alarm",
  },

  {
    src:S6 ,
    caption: "Gate Barrier System",
    description: "Ensure controlled vehicle access with automatic gate barrier systems.",
    link:"/Gate",
  },
  {
    src: S9 ,
    caption: "Music & Public Address",
    description: "High-quality sound systems for public and private spaces by this..",
    link:"/Music",
  },


 
];;
const ServiceSlider = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="service-slider-container  mb-4">

      <Slider {...settings}>
        {images.map((item, index) => (
          <div key={index} className="service-slide">
            <div className="service-card">
              <img src={item.src} alt={item.caption} className="service-image" />
              <div className="service-content">
                <h3 className="service-caption">{item.caption}</h3>
                <p className="service-description">{item.description}</p>
                <a href={item.link} className="service-btn" style={{textDecoration:"none"}}>
    More Details
  </a>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ServiceSlider;
