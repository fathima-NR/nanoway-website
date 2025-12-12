import React from "react";
import { NavLink } from "react-router-dom";
import "./OurServices.css";

const servicesList = [
  { name: "CCTV Camera System", link: "/CCTV" },
  { name: "Structured Cabling", link: "/Cable" },
  { name: "Access Control System", link: "/ACS" },
  { name: "PABX Solutions", link: "/PABX" },
  { name: "WIFI System", link: "/WIFI" },
  { name: "Audio & Video Intercom", link: "/Audio" },
  { name: "SMA and IP TV System", link: "/SMA" },
  { name: "Intrusion Alarm System", link: "/Alarm" },
  { name: "Gate Barrier System", link: "/Gate" },
  { name: "Music & Public Address", link: "/Music" },

 
];

function OurServices() {
  return (
    <div className="services-container">
      <h2 className="services-title">Our Services</h2>
      <ul className="services-list">
        {servicesList.map((service, index) => (
          <li key={index} className="service-item">
         <NavLink
  to={service.link}
  className={({ isActive }) => {
    console.log(`${service.name} isActive: `, isActive);
    return isActive ? "service-link active" : "service-link";
  }}
>
  {service.name}
</NavLink>

          </li>
        ))}
      </ul>
    </div>
  );
}

export default OurServices;
