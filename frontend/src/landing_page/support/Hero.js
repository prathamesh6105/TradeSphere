import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-5" id="supportWrapper">
        <h4>TradeSphere Support Portal</h4>
        <a href="#">Track Tickets</a>
      </div>

      <div className="row p-5 m-3">
        <div className="col-6 p-3">
          <h1 className="fs-3">
            Search for an answer or browse help topics to get started
          </h1>
          <input placeholder="Eg. how do I buy stocks, how to add to watchlist" />
          <br />
          <a href="#">Create Demo Account</a>
          <a href="#">Virtual Trading Guide</a>
          <a href="#">Watchlist &amp; Alerts</a>
          <a href="#">Portfolio Tracker</a>
        </div>

        <div className="col-6 p-3">
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li>
              <a href="#">Getting Started with Virtual Trading on TradeSphere</a>
            </li>
            <li>
              <a href="#">How to Track Your Watchlist and Portfolio Profit/Loss</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;