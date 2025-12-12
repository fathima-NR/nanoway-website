import React from "react";
import OurServices from "../../Component/Body/OurServices";
import "./Cable.css"; // Import the CSS file for custom styling
import img1 from "/src/assets/Alarm.jpg"
import img2 from "/src/assets/gi_tray-1 (1).jpg"
import Banner from "../../Component/Body/Banner";
function Alarm() {
  return (
    <>
<Banner
  pageTitle="Intrusion Alarm System - Sira Approved"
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
           Intruder Alarm System
            </h2>
         
            {/* Image Section */}
            <div className="row image-section mt-4">
            <div className="col-12 col-sm-6 mb-2">
                <img
                  src={img1}
                  alt="Structured Cabling"
                  className="cable-image cable1 img-fluid"
                />
              </div>
              <div className="col-12 col-sm-6">
                <img
                  src={img2}
                  alt="Network Cabling"
                  className="cable-image img-fluid"
                />
              </div>
            </div>

            <p className="cable-description">
            Worried about the security of your home, office, or store? Are thefts becoming more frequent when properties are left unattended? Intruder Alarm System Dubai, UAE offers cutting-edge security solutions to safeguard your residential and commercial spaces.

As a trusted leader in security services, we provide state-of-the-art burglar alarm systems tailored for homes, offices, and businesses. Our Grade 2 and Grade 3 intruder alarm systems are designed to meet diverse security needs in Dubai and the UAE.

Grade 2 Alarm Systems: Ideal for apartments, villas, and commercial spaces without high-value assets.
Grade 3 Alarm Systems: Required for high-risk locations such as banks, jewelry stores, money exchanges, warehouses, and retail outlets handling valuable goods.
In compliance with Dubai Police regulations, Grade 3 alarm systems are mandatory for retail businesses. As a leading provider in Dubai, UAE, we ensure top-tier security with the most reliable intruder alarm systems available.
            </p>

            {/* Detailed Information */}
            <h3 className="section-heading">Intrusion Alarm System</h3>
            <p>
            SIRA Approved Intrusion or Burglar alarm system must be required in case of Chemical storage or Hazardous materials if any present in Warehouse/ Factories/buildings. Intruder alarm system along with Eguard device which is mandatory for jwelleries/Precious materials trading/Antique shops/Banks/Money Exchange Etc. It is required to use Grade 3 quality in SIRA Projects and approved brands are SATEL, ABB Etc. Satel INTEGRA 64 Plus is the widely used control panel along with surface door contact, keypad, motion sensor, panic button, Push bar, IP & GSM Module Etc. Intrusion or Panic alarm system required police connectivity through control room VOSTOK which is exclusively done by SIRA Approved Installer or Integrator.
</p>


            <h3 className="section-heading">
            Why you need an intruder alarm
            </h3>
            <p>In today’s security-focused world, an Intrusion Alarm System plays a vital role in protecting homes and businesses. Its primary purpose is to detect unauthorized access and immediately notify the owner or designated personnel. Whether for residential or commercial use, these systems provide multi-layered security by utilizing advanced detection technologies, including sound, heat, motion, and vibration sensors. </p><p>

When an intrusion is detected, the system activates loud alarms and flashing lights, drawing immediate attention to the breach. With rising concerns over theft, vandalism, and unauthorized entry, having an Intrusion Alarm System is now more essential than ever. What was once considered a luxury due to its complexity has become an affordable and indispensable security solution. Ensuring the safety of properties in Dubai, these systems provide a sense of security and peace of mind, making them a must-have for modern homes and businesses.</p>

            
          </div>
        </div>
      </div>
    </>
  );
}

export default Alarm;
