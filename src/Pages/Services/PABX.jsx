import React from "react";
import OurServices from "../../Component/Body/OurServices";
import "./Cable.css"; // Import the CSS file for custom styling
import img1 from "/src/assets/pabx-1.jpg"
import img2 from "/src/assets/PABX.jpg"
import Banner from "../../Component/Body/Banner";
function PABX() {
  return (
    <>
<Banner
  pageTitle="PABX Solutions"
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
           PABX Installation and Telephone System Installation in Dubai, UAE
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
 {/* Detailed Information */}
 <h3 className="section-heading">Private Automated Branch Exchange</h3>
            <p>
            In today's world, the demand for intelligent telecommunication solutions has reached unprecedented levels and continues to grow due to the ever-increasing needs of the corporate sector. Effective communication is essential in every aspect of life, and our company is committed to collaborating with your business to enhance your communication network. We offer high-quality, value-added, and cost-effective PABX solutions designed to meet your specific requirements, ensuring seamless and efficient connectivity.
</p>


            
<ul className="cable-list">
    <li>Team specific telephone conferences</li>
    <li>Variable access</li>
    <li>User friendly</li>
    <li>Security</li>
    <li>Individual telephone conferences</li>
    <li>Useful for sensitive transactions</li>
</ul>


            <p className="cable-description">
            Choosing the right business office telephone system can be overwhelming with numerous options available. At Nanoway, we make the process hassle-free by providing tailored solutions that match your specific requirements. Whether you need a traditional PABX phone system or a modern IP-based system, our expertise ensures you get the best fit for your business. We offer a wide range of business telephone systems and communication equipment, delivering cost-effective and efficient solutions. From system selection and configuration to professional installation, we address your business needs, office setup, employee communication, and flexibility preferences. Determining the cost of a new PBX telephone system is easy with Nanoway, as we guide you through choosing the ideal PABX and telephone system installation in Dubai. Our skilled support and installation team are dedicated to delivering reliable and professional service. Based in Dubai, UAE, Nanoway specializes in both basic and advanced telephony solutions, ensuring expert supply and installation of phone systems across the region.
            </p>

           
      

            
          </div>
        </div>
      </div>
    </>
  );
}

export default PABX;
