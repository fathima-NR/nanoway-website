import React from "react";
import CountUp from "react-countup";
import "./Counter.css"
const Counter = () => {
  const stats = [
    { id: 1, value: 459, label: "Happy Customer", suffix: "+" },
    { id: 2, value: 110, label: "Expert Advisor", suffix: "+" },
    { id: 3, value: 513, label: "Projects Completed", suffix: "+" },
    { id: 4, value: 100, label: "Success Rate", suffix: "%" }, // Percentage symbol for Success Rate
  ];

  return (
    <div className="container-fluid bg-danger text-white py-5" style={{ fontFamily: "Lora" }}>
      <div className="container">
        <div className="row text-center">
          {stats.map((stat) => (
            <div key={stat.id} className="col-md-3 col-sm-6">
              <h2 className="fw-bold display-5">
                <CountUp start={0} end={stat.value} duration={5} separator="," suffix={stat.suffix} />
              </h2>
              <p className="fs-5 label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Counter;
