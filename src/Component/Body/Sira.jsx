import React from "react";
import sira from "/src/assets/sira1.png";
import "./Sira.css"; // Import the CSS file
import { Link } from "react-router-dom";

function Sira() {
      return (

    <div className="sira-container" >
      <div className="row align-items-center">
        {/* Image Section */}
        <div className="col-md-4 text-center   ">
          <img src={sira} alt="Sira Logo" className="sira-logo img-fluid" />
        </div>

        {/* Info Section (Any Questions & Office in one line) */}
        <div className="col-md-4 d-flex align-items-center justify-content-between text-center sira-info">
          {/* Any Questions Section */}
          <div className="sira-section text-left">
            <h6 className="sira-heading">ANY QUERIES</h6>
            <p className="sira-contact">Call Us Now</p>
            <p className="sira-phone">  +971 54 7313718</p>
          </div>

       
         
        </div>

        {/* Button Section */}
        <div className="col-md-4 text-center">
            <Link to= "/contactus">       <button className="sira-btn">Get A Quote</button></Link>
        </div>
      </div>
    </div>
  );
}

export default Sira;
