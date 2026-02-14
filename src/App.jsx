import React from 'react'
import './App.css'
import coin from './assets/coin.png' 
import hamster from './assets/hamster.png'
import flash from './assets/Vector.png'
import union from './assets/Union.png'
import kirka from './assets/kirka.png'
import group from './assets/Group.png'
import tanga from './assets/tanga.png'
import air from './assets/air.png'

function App() {
  return (
    <div className="container">
      <h1>Hamster Kombat</h1>
      
      <div className='card'>
        <div className="coin">
          <p className='bir'>Earn per tap</p>
          <div className="birga">
            <img src={coin} alt="coin" />
            <span className='s1'>+12</span>
          </div>
        </div>

        <div className="coin">
          <p className='ikki'>Coins to level up</p>
          <span className='millon'>10M</span>
        </div>

        <div className="coin">
          <p className='uch'>Profit per hour</p>
          <div className="birga">
            <img src={coin} alt="coin" />
            <span className='s1'>+120</span>
          </div>
        </div>
      </div>

      <div className="main-content">
         <div className="main-score">
            <img src={coin} alt="Coin" className="main-coin-icon" /> 
            <h2>507,981</h2>
         </div>

         <div className="hamster-wrapper">
    <div className="hamster-background">
      <img src={hamster} alt="Hamster" className="hamster-image" />
    </div>
  </div>

  <div className="flash">

     <div className="left">
      <img src={flash} alt="" />
      <p>6500 / 6500</p>
     </div>

     <div className="right">
      <p>Boost</p>
     </div>

  </div>
      </div>
      

      <div className="footer">
  <div className="footer-item">
    <img src={union} alt="Exchange" />
    <p>Exchange</p>
  </div>
  <div className="footer-item">
    <img src={kirka} alt="Mine" />
    <p>Mine</p>
  </div>
  <div className="footer-item">
    <img src={group} alt="Friends" />
    <p>Friends</p>
  </div>
  <div className="footer-item">
    <img src={tanga} alt="Earn" />
    <p>Earn</p>
  </div>
  <div className="footer-item">
    <img src={air} alt="Airdrop" />
    <p>Airdrop</p>
  </div>
</div>

    </div>
    
    
  )
}

export default App