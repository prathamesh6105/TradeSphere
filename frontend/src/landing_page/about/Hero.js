
import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          Welcome to TradeSphere – Your First Step into the Stock Market.
          <br />
          Learn, Explore, and Practice Trading with Confidence.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5">
          <p>
            TradeSphere is a simple and beginner-friendly stock market
            platform developed to help users understand how the stock
            market works. Our goal is to make learning about stocks,
            trading, and investing easier for everyone.
          </p>
          <p>
            With TradeSphere, users can explore different stocks, check
            market information, create watchlists, and track their
            portfolios through an easy-to-use dashboard.
          </p>
          <p>
            We also provide a virtual trading experience where beginners
            can practice buying and selling stocks using simulated money
            without risking real money.
          </p>
        </div>

        <div className="col-6 p-5">
          <p>
            TradeSphere is designed especially for students and beginners
            who want to learn the basics of stock market trading. It helps
            users understand market trends and make better decisions
            through practice and exploration.
          </p>
          <p>
            Our platform brings useful features like stock tracking,
            portfolio management, market insights, and virtual trading
            together in one place.
          </p>
          <p>
            We believe that learning about the stock market should be
            simple and accessible. With TradeSphere, take your first step
            towards understanding the world of stocks and investments.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
