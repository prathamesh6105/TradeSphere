
import React from 'react';

function Awards() {
  return (
    <div className='container mt-5'>
      <div className='row'>
        <div className='col-6 p-5'>
          <img src='media/images/image.png' alt='TradeSphere Platform Features' />
        </div>
        <div className='col-6 p-5 mt-5'>
          <h1>Explore the markets with powerful trading tools</h1>
          <p className='mb-5'>
            TradeSphere provides an integrated environment for exploring financial markets, analyzing stocks, and managing investment activities through:
          </p>
          <div className='row'>
            <div className='col-6'>
              <ul>
                <li>
                  <p>Stock Market Analysis</p>
                </li>
                <li>
                  <p>Virtual Trading</p>
                </li>
                <li>
                  <p>Portfolio Management</p>
                </li>
              </ul>
            </div>
            <div className='col-6'>
              <ul>
                <li>
                  <p>Personal Watchlists</p>
                </li>
                <li>
                  <p>Market Insights</p>
                </li>
                <li>
                  <p>Investment Learning</p>
                </li>
              </ul>
            </div>
          </div>
          {/* <img src='media/images/pressLogos.png' alt='Featured Media' style={{ width: "90%" }} /> */}
        </div>
      </div>
    </div>
  );
}

export default Awards;
