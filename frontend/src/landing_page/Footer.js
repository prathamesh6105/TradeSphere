
import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col">
            <img
              src="/media/images/tradespherelogo.svg"
              style={{ width: "50%" }}
              alt="TradeSphere Logo"
            />
            <p className="mt-3 text-muted" style={{ fontSize: "14px" }}>
              &copy; 2026, TradeSphere. All rights reserved.
              <br />
              Developed as a college major project.
            </p>
          </div>

          <div className="col">
            <p>Company</p>
            <a href="" className="text-muted text-decoration-none">About TradeSphere</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Our Platform</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Features</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Pricing</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Trading Academy</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Market Insights</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Our Mission</a>
            <br />
          </div>

          <div className="col">
            <p>Support</p>
            <a href="" className="text-muted text-decoration-none">Contact Us</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Help Center</a>
            <br />
            <a href="" className="text-muted text-decoration-none">FAQs</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Trading Guide</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Platform Guide</a>
            <br />
          </div>

          <div className="col">
            <p>Account</p>
            <a href="" className="text-muted text-decoration-none">Create Demo Account</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Virtual Trading</a>
            <br />
            <a href="" className="text-muted text-decoration-none">My Watchlist</a>
            <br />
            <a href="" className="text-muted text-decoration-none">Portfolio Tracker</a>
            <br />
          </div>
        </div>

        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            {/* TradeSphere is a student-developed stock market trading and
            investment platform created as a college major project. The
            platform is designed to provide users with an educational
            experience of stock market exploration, portfolio tracking,
            market analysis and virtual trading. TradeSphere is not a
            registered stockbroker, investment adviser or depository
            participant. It is not affiliated with NSE, BSE, SEBI or any
            other financial regulatory authority. */}
          </p>

          <p>
            {/* All trading activities available on this platform are intended
            for demonstration and educational purposes only. Virtual trades
            do not involve real money, and no actual securities are purchased
            or sold through this platform. Any stock prices, market data,
            portfolio values or transaction details displayed may be
            simulated or used for demonstration purposes. */}
          </p>

          <p>
            {/* TradeSphere does not provide investment advice, stock
            recommendations or guaranteed returns. Users should not make
            actual investment decisions based on information displayed on
            this educational platform. */}
          </p>

          <p>
            {/* Stock market investments are subject to market risks. Please
            consult a qualified financial professional and carefully
            understand the risks before making real investment decisions. */}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
