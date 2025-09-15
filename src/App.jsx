import React, { Component } from 'react';
import './App.css';

class App extends Component {
  render() {
    return (
      <>
        <header>
          <div className='logo'>My Projects</div>
        </header>

        <section>
          <div className='card'>
            <img src={`${import.meta.env.BASE_URL}b1.jpeg`} alt='Project One' />
            <label>Project One</label>
          </div>

          <div className='card'>
            <img src={`${import.meta.env.BASE_URL}b2.jpeg`} alt='Project Two' />
            <label>Project Two</label>
          </div>

          <div className='card'>
            <img src={`${import.meta.env.BASE_URL}b3.jpeg`} alt='Project Three' />
            <label>Project Three</label>
          </div>

          <div className='card'>
            <img src={`${import.meta.env.BASE_URL}b4.jpeg`} alt='Project Four' />
            <label>Project Four</label>
          </div>

          <div className='card'>
            <img src={`${import.meta.env.BASE_URL}b5.jpeg`} alt='Project Five' />
            <label>Project Five</label>
          </div>

          <div className='card'>
            <img src={`${import.meta.env.BASE_URL}b6.jpeg`} alt='Project Six' />
            <label>Project Six</label>
          </div>

          <div className='card'>
            <img src={`${import.meta.env.BASE_URL}b7.jpeg`} alt='Project Seven' />
            <label>Project Seven</label>
          </div>

          <div className='card'>
            <img src={`${import.meta.env.BASE_URL}b8.jpeg`} alt='Project Eight' />
            <label>Project Eight</label>
          </div>
        </section>

        <footer>
          Copyright @ 2025. All rights reserved.
        </footer>
      </>
    );
  }
}

export default App;
