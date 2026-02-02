import React from "react";
import "./l2.css";
import r1 from "../../assets/r1.jpg";
import r2 from "../../assets/r2.jpg";
import r3 from "../../assets/r3.jpg";

const L2 = () => {
  return (
    <div className="l2">
      <label htmlFor="repairs" id="lb1"> &nbsp; Repairs & Services</label>
      <div className="pl2">
        <div className="chl1">
          <img src={r1} />
        </div>
        <div className="chl2">
          <img src={r2} />
        </div>
        <div className="chl3">
          <img src={r3} />
        </div>
      </div>
      <div className="labelb">
        <div className="label4">
          <label>AC Service</label>
        </div>
        <div className="label4">
          <label htmlFor="">Car Service</label>
        </div>
        <div className="label4">
          <label htmlFor="">Bike Service</label>
        </div>
      </div>
    </div>
  );
};

export default L2;
