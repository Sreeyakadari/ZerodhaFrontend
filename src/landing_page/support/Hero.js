import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="#">Track Tickets</a>
      </div>
      <div className="row mx-5">
        <div className="col-5 mb-5 ">
          <h1 className="fs-3">
            Search for an answer help topics to create a ticket
          </h1>
          <input placeholder="E.g how do I actvate F&O, why is my order getting rejected." />
          <br />
          <a href="#">Track account opening</a>&nbsp;&nbsp;
          <a href="#">Track segment activation</a>&nbsp;&nbsp;
          <a href="#">Intraday margins</a>&nbsp;&nbsp;
          <a href="#">Kite user manual</a>
        </div>
        <div className="col-2"></div>
        <div className="col-5">
          <h3 className="fs-3">Featured</h3>
          <ol type="1">
            <li>
              <a href="#">Current Takeovers and Delisting - January 2024</a>
            </li>
            <li>
              <a href="#">Latest Intraday leverages - MIS & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
