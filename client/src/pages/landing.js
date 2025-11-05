import React from 'react'
import '../stylesheets/landing.css'
import mePic from '../photos/chase.png'

const Landing = () => {
    return ( 
        <div className='landingContainer'>
            <div className='lNavbar'>
                <h3 className='nbName' onClick={() => window.location = '/'}>Chase Coffman</h3>
                <h3 className='nbPitch' onClick={() => window.location = '/pitch'}>Home</h3>
                <h3 className='nbResume' onClick={() => window.location = '/resume'}>Resume</h3>
                <h3 className='nbProjects' onClick={() => window.location = '/projects'}>Projects</h3>
                <button className='nbContactButton' onClick={() => window.location = '/contact'}>Contact Me</button>
            </div>
            <div className='bFlex'>
                <div className='bottomLeftInfo'>
                    <h3 className='blhello'>Hello,</h3>
                    <h2 className='blName'>I Am Chase.</h2>
                    <h5 className='blAspire'>Aspiring Computer Engineer</h5>
                    <h9 className='blInfo'>A driven student with a strong CS foundation and<br/> growing skills in computer engineering, passionate<br/> about innovation and problem-solving</h9>
                    <button className='blContactButton' onClick={() => window.location = '/contact'}>Contact Me</button>
                </div>
                <div className='bottomRightInfo'>
                <img src={mePic} className='bMePic'/>
                </div>
            </div>
        </div>
     );
}
 
export default Landing;