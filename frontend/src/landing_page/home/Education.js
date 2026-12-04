
import React from 'react';

function Education() {
  return (
    <div className='container mt-5'>
      <div className='row'>
        <div className='col-6'>
          <img src='media/images/education.svg' alt='TradeSphere Education' style={{ width: "70%" }} />
        </div>
        <div className='col-6'>
          <h1 className='mb-3 fs-2'>Learn the fundamentals of stock market trading</h1>
          <p>
            TradeSphere Academy provides learning resources covering stock market fundamentals, technical analysis, trading concepts, and investment strategies.
          </p>
          <a href='' style={{ textDecoration: "none" }}>
            Explore Trading Academy <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
          <p className='mt-5'>
            Market Insights helps users understand stock movements, explore market trends, and develop a better understanding of financial markets.
          </p>
          <a href='' style={{ textDecoration: "none" }}>
            Explore Market Insights <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
