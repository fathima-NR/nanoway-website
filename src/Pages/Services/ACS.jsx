import React from "react";
import OurServices from "../../Component/Body/OurServices";
import "./Cable.css"; // Import the CSS file for custom styling
import img1 from "/src/assets/AccessControl.jpg"
import img2 from "/src/assets/accesscontrol2.jpg"
import Banner from "../../Component/Body/Banner";
function ACS() {
  return (
    <>
<Banner
  pageTitle="Access Control System"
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
            Access Control System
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
       
            <h3 className="section-heading">
            What Is the working of an Access Control System?

            </h3>
         

           
            <p>Any technology used to control and monitor admission into and out of designated locations is referred to as an access control system. Nanoway offers state-of-the-art solutions for managing who has access to restricted areas and when. We are a leading supplier of access control systems in the UAE. Our access control systems are built with security and ease of use in mind.Typically, an access control system consists of the following essential elements: <br />

Tags : Identifiable credentials, frequently in the form of cards or fobs. <br /> 
Readers : Equipment for authenticating access by scanning and validating the tags. <br />
Control Panels : Central hubs for managing permissions and handling access requests. <br />
Locks : Control mechanisms that respond to directives from the control panel to activate or deactivate. <br />
Understanding these elements is essential to comprehending the operation of an access control system.  To find out more about how our access control systems can safeguard your property, get in touch with us right now.</p>
           
            <h3 className="section-heading">Advantages of the access control system installation are as follows</h3>
<ul className="cable-list">
    <li>Easy Management</li>
    <li>Monitor All Activity</li>
    <li>Flexibility in Access Times</li>
    <li>Multifactor Credentials for Access</li>
    <li>Contactless Access</li>
    <li>Modernized Entry and Exit for business</li>
    <li>Strong Security & Less Risk</li>
    <li>Remotely controlling access</li>
            </ul>

            <h3 className="section-heading">
            Why Choose Nanoway ?
            </h3>
            <p>We deliver innovative and reliable security solutions for residential, commercial, and industrial spaces. Our cutting-edge systems are designed to provide seamless access management, enhanced security, and easy integration with existing infrastructure.

Whether you need a simple door access control system or a fully integrated security network, Nanoway offers customized and scalable solutions tailored to your requirements.</p>

   
          </div>
        </div>
      </div>
    </>
  );
}

export default ACS;
