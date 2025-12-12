import React from "react";
import { Link } from "react-router-dom";
import "./Banner1.css";
import bannerImg from "/src/assets/ban2.webp"; // Ensure correct path

function Banner1({ pageTitle, breadcrumbs }) {
  return (
    <div className="banner-container">
      <img src={bannerImg} loading="eager" alt="Banner" className="banner-image img-fluid"  />

      {/* Breadcrumbs */}
      <div className="breadcrumb1 ">
        <p>
          {breadcrumbs.map((breadcrumb, index) => {
            const isActive = index === breadcrumbs.length - 1; // Last breadcrumb is active
            return (
              <span key={index}>
                {index > 0 && " / "}
                {isActive ? (
                  <span className="breadcrumb-link active">{breadcrumb.label}</span>
                ) : (
                  <Link to={breadcrumb.link} className="breadcrumb-link">
                    {breadcrumb.label}
                  </Link>
                )}
              </span>
            );
          })}
        </p>
      </div>

      {/* Heading */}
      <div className="banner-heading">
        <h1>{pageTitle}</h1>
      </div>
    </div>
  );
}

export default Banner1;
