import React from "react";
import OurServices from "../../Component/Body/OurServices";
import "./Cable.css"; // Import the CSS file for custom styling
import img1 from "/src/assets/audio-1.jpg"
import img2 from "/src/assets/audio.jpg"
import Banner from "../../Component/Body/Banner";
function Audio() {
  return (
    <>
<Banner
  pageTitle="Audio & Video Intercom"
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
            Audio & Video Intercom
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
            Nanoway’s audio-video door system is rapidly becoming an essential feature in residential complexes, office buildings, bungalows, and villas. It provides secure access control through seamless audiovisual communication between indoor and outdoor areas, ensuring both convenience and safety.
            </p>
            <ul className="cable-list">
            <li>Hosmart 1500FT 7-Channel Wireless Intercom System (Most Portable)</li>
    <li>TekeyTBox 1800-Feet 10-Channel Wireless Intercom System (Budget Pick)</li>
    <li>7-inch Wireless Door Phone Intercom System (Best Door Phone Intercom)</li>
    <li>Infant Optics DXR-8 Video Baby Monitor (Best Baby Monitor)</li>
            </ul>
            {/* Detailed Information */}
            <h3 className="section-heading">Why you should Install an Audio & Video Intercom System with Nanoway in DUBAI, UAE</h3>
            <p> Enhanced Collaboration & Communication: Whether in offices, retail stores, or restaurants, Nanoway’s audio and video intercom system ensures seamless communication between individuals and groups. By eliminating intermediaries and enabling real-time information exchange, it streamlines interactions and significantly boosts overall efficiency. </p> <p> Advanced Security Capabilities: Nanoway’s audio and video intercom system enhances security by allowing occupants to verify and identify visitors before granting access. This added layer of protection helps prevent unauthorized entry and acts as a strong deterrent against potential security threats. </p> <p> Intuitive & Adaptable Technology: Designed with cutting-edge features and user-friendly controls, Nanoway’s intercom systems provide crystal-clear audio and high-definition visuals. Their ease of use and versatility make them ideal for a variety of environments, from residential complexes to corporate offices, ensuring improved communication and security across different applications. </p>


            <h3 className="section-heading">
            Increase Home Security with Skilled Dubai Audio and Video Intercom Installation
            </h3>
            <p> Video door entry systems consist of both indoor and outdoor components. The outdoor panel, positioned near the entrance, includes a speaker that replicates the voice of the person inside, a microphone to capture the visitor’s voice, and a night-vision-enabled micro camera to record the caller’s image. Some systems also feature a camera to capture the surrounding street scene and push buttons for calling specific residences or offices.

Inside, an indoor monitor allows residents to see and communicate with visitors, verify who has called, and control access by unlocking the door via a push button. The system ensures secure and convenient communication between indoor occupants and external visitors, enhancing both security and accessibility.</p>

          </div>
        </div>
      </div>
    </>
  );
}

export default Audio;
