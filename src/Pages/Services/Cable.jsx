import React from "react";
import OurServices from "../../Component/Body/OurServices";
import "./Cable.css"; // Import the CSS file for custom styling
import img1 from "/src/assets/istockphoto-157647179-612x612.jpg"
import img2 from "/src/assets/cable1.jpg"
import Banner from "../../Component/Body/Banner";
function Cable() {
  return (
    <>
<Banner
  pageTitle="STRUCTURED CABLING - ETISALAT & DU"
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
              Dubai Structured Cabling - Etisalat & DU | Network Cabling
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
            <h3 className="cable-subtitle">
              Structured Cabling Solutions in Dubai
            </h3>
            <p className="cable-description">
           We specialize in precision-driven system design and seamless implementation. Our expertise ensures reliable integration of new hardware while building a strong networking foundation for present and future needs.

As a trusted structured cabling provider in Dubai, we use high-quality cables from top UAE manufacturers to deliver exceptional installations for network cabling, data cabling, and CCTV cabling. Our commitment to excellence and outstanding project management make us the preferred partner for businesses seeking reliable and secure cabling solutions across Dubai.
            </p>

            {/* Detailed Information */}
            <h3 className="section-heading">Structured Cabling - ETISALAT & DU</h3>
            <p>
            Structured cabling forms the backbone of modern communication networks, providing a seamless infrastructure for data, voice, video, security, and wireless connectivity. Unlike traditional point-to-point (PtP) connections, structured cabling utilizes a centralized distribution system, ensuring efficient and scalable connections between network components. This includes linking Optical Line Terminals (OLTs) to distribution elements such as splitters, horizontal cabling from network closets, and Optical Network Terminals (ONTs) for user access.</p>
<p>At Nanoway Security, we understand that not all users and devices require the full bandwidth of conventional enterprise LANs. Optimizing network performance while minimizing costs is key. By implementing the right physical network architecture, businesses can align their infrastructure with actual bandwidth demands.
</p>
<p>Our Passive Optical Network (PON) solutions provide an advanced and flexible approach to enterprise connectivity, both within buildings and across campuses. These optical LAN systems enhance efficiency by reducing space, energy consumption, heat, and operational costs while delivering a reliable and high-performance networking solution. With Nanoway Security, businesses in Dubai benefit from future-ready structured cabling solutions tailored to their specific needs.
</p>

            <h3 className="section-heading">
              Why Choose Us: Leading Structured Cabling Solutions with ETISALAT & DU
            </h3>
            <p>When searching for reliable structured cabling providers in Dubai, Nanoway Security stands out as a top choice. We specialize not only in structured cabling but also in seamless data, audio, video, security, and wireless communication. Unlike traditional setups, our structured cabling and standards-based connections from Optical Line Terminals (OLTs) to Optical Network Terminals (ONTs), ensuring smooth and efficient device management. </p>
<p>
At Nanoway Security, we offer Passive Optical Network (PON) solutions and smart automation systems designed to optimize connectivity across buildings and large campuses. Our approach focuses on maximizing space, reducing energy consumption, and lowering costs, ensuring that your enterprise LAN meets its bandwidth needs efficiently.
</p><p>
As a trusted leader in structured cabling in Dubai, Nanoway Security collaborates with ETISALAT and DU to deliver high-performance solutions tailored to your business requirements. Whether you're looking for network infrastructure upgrades or cutting-edge automation technologies, we are dedicated to providing the best connectivity solutions to keep your business ahead in today’s digital world.</p>
            {/* Compliance Section */}
           
          </div>
        </div>
      </div>
    </>
  );
}

export default Cable;
