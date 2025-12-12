import React from "react";
import OurServices from "../../Component/Body/OurServices";
import "./Cable.css"; // Import the CSS file for custom styling
import img1 from "/src/assets/music-1.jpg"
import img2 from "/src/assets/music.jpg"
import Banner from "../../Component/Body/Banner";
function Music() {
  return (
    <>
<Banner
  pageTitle="Music & Public Address"
  breadcrumbs={[
    { label: "Home", link: "/" },
    { label: "Services", link: "/Services" },
 
  ]}
/>


      <div className="cable-container">
        <div className="row ">
          {/* Sidebar with Services */}
          <div className="col-lg-3 mt-3 ourservices ">
            <OurServices />
          </div>

          {/* Main Content */}
          <div className="col-12 col-md-12 col-lg-9 mt-4">       
            {/* Title & Introduction */}
            <h2 className="cable-title ">
            MUSIC & PUBLIC ADDRESS
            </h2>
         
            {/* Image Section */}
            <div className="row image-section mt-4">
            <div className="col-12 col-sm-6 mb-2">
                <img
                  src={img1}
                  alt="Structured Cabling"
                  className="cable-image img-fluid"
                />
              </div>
              <div className="col-12 col-sm-6">
                <img
                  src={img2}
                  alt="Network Cabling"
                  className="cable-image cable1 img-fluid"
                />
              </div>
            </div>

            <p className="cable-description">
            A public address (PA) system is an electronic setup that includes microphones, amplifiers, loudspeakers, and other related components. It is designed to amplify the sound of a human voice, musical instrument, or any other acoustic or recorded audio, enhancing its volume and clarity for a larger audience.
            </p>

            {/* Detailed Information */}
            <h3 className="section-heading">Public Addressing System in Dubai</h3>
            <p>
            Nanoway’s Public Address System in Dubai is designed to provide crystal-clear audio for both routine communications and emergency situations. Utilizing cutting-edge amplifier technology, this centralized system ensures reliable broadcasting of alert tones and voice announcements across facilities. Equipped with high-reliability amplifiers featuring built-in protection against overload, short circuits, open circuits, and overheating, Nanoway's PA system is a robust and long-lasting solution.

With strategically positioned loudspeakers, the system guarantees clear transmission of messages and alerts, even in high-noise environments. It supports zoned communication, allowing specific areas to receive targeted announcements or emergency notifications. Nanoway’s Public Address System in Dubai enhances both safety and efficiency, offering seamless management of announcements across designated zones or the entire facility.
</p>


            
          </div>
        </div>
      </div>
    </>
  );
}

export default Music;
