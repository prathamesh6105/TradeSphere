
import React from 'react';

function Stats() {
  return (
    <div className='container p-3'>
      <div className='row p-5'>
        <div className='col-6 p-5'>
          <h1 className='fs-2 mb-5'>Trade with clarity and confidence</h1>
          
          <h2 className='fs-4'>Designed around users</h2>
          <p className='text-muted'>
            TradeSphere is designed to provide users with a simple and intuitive environment to explore stocks, monitor investments, and understand market movements.
          </p>

          <h2 className='fs-4'>A transparent trading experience</h2>
          <p className='text-muted'>
            No unnecessary complexity or confusing features. Access essential trading tools and market information through a clean and user-friendly interface.
          </p>

          <h2 className='fs-4'>An integrated trading ecosystem</h2>
          <p className='text-muted'>
            From stock exploration and personal watchlists to virtual trading and portfolio tracking, TradeSphere brings essential investment tools together in one platform.
          </p>

          <h2 className='fs-4'>Make informed decisions</h2>
          <p className='text-muted'>
            Explore market trends, analyze stock performance, and monitor portfolio movements to develop a better understanding of trading and investment strategies.
          </p>
        </div>

        <div className='col-6 p-5'>
          <img src='media/images/ecosystem.png' alt='TradeSphere Ecosystem' style={{ width: "90%" }} />
          <div className='text-center'>
            <a href='' className='mx-5' style={{ textDecoration: "none" }}>
              Explore our features <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
            <a href='' style={{ textDecoration: "none" }}>
              Explore Trading Platform <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
