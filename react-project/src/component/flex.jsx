import React from "react";
import "./flex.css";
import fire from "../assets/fire.svg";
import pen from "../assets/pen.svg";
import check from "../assets/check.svg";
import trash from "../assets/trash.svg";

const Flex = () => {
  return (
    <div className="main">
      <div className="p1">
        <div className="head">
          <div className="h1">
            <img src={fire} width='60%' height='70%' />
          </div>
          <div className="h2">
            <p id="heading">Take out the trash</p>
          </div>
          <div className="h3">
              <img src={pen} width="30%" height="30%" />
              <img src={check} width="30%" height="30%" />
              <img src={trash} width="30%" height="30%" />
          </div>
        </div>
        <div className="body">
          <p>It's very important to take the trash otherwise it's ruined</p>
          <button id="btn">23/05/2019</button>
        </div>
      </div>
      <div className="p2">
        <div className="top">
          <div className="t1">
            <img src={fire} width='60%' height='70%' />
          </div>
          <div className="t2">
            <p id="heading">Code a todo app</p>
          </div>
          <div className="t3">
              <img src={pen} width="30%" height="30%" />
              <img src={check} width="30%" height="30%" />
              <img src={trash} width="30%" height="30%" />
          </div>
        </div>
        <div className="bottom">
            <button id="btn">23/05/2019</button>

        </div>
      </div>
      <div className="p3">
        <div className="up">
          <div className="u1">
            <img src={fire} width='60%' height='70%' />
          </div>
          <div className="u2">
            <p id="heading">Learn Adobe softwares</p>
          </div>
          <div className="u3">
              <img src={pen} width="30%" height="30%" />
              <img src={check} width="30%" height="30%" />
              <img src={trash} width="30%" height="30%" />
          </div>
        </div>
        <div className="down">
            <p> Illustrator | Premiere | After Effects</p>
            <button id="btn">23/05/2019</button>
        </div>
      </div>
        <div className="p4">
            <button>+</button>
        </div>
    </div>
  );
};

export default Flex;
