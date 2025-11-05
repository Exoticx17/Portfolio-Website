import React from 'react'
import '../stylesheets/contact.css'
import icons from '../photos/icons.png'
import email from '../photos/email.png'
import location from '../photos/location.png'
import phone from '../photos/phone.png'

const Contact = () => {

    const handleSubmit = (e) => {
        e.preventDefault()
    }    

    return ( 
        <div className='contactContainer'>
            <div className='cNavbar'>
                <h3 className='cnbName' onClick={() => window.location = '/'}>Chase Coffman</h3>
                <h3 className='cnbPitch' onClick={() => window.location = '/pitch'}>Home</h3>
                <h3 className='cnbResume' onClick={() => window.location = '/resume'}>Resume</h3>
                <h3 className='cnbProjects' onClick={() => window.location = '/projects'}>Projects</h3>
                <button className='cnbContactButton' onClick={() => window.location = '/contact'}>Contact Me</button>
            </div>
            <div className='ctopinfo'>
                <div className='cflex'>
                    <h2 className='cconnect'>Let's</h2>
                    <h2 className='cblue'>Connect!</h2>
                </div>
                <p className='cmessage'>I'm here to growth with those around me. Send me a message about an opportunity, project, or just to say hi.</p>
            </div>
            <div className='cbottominfo'>
                <div className='cMessageSend'>
                    <h2 className='csend'>Send a Message</h2>
                    <form onSubmit={handleSubmit} className='cform'>
                        <input className='cFullName' name='cFullName' type='text' placeholder='Full Name'/>
                        <input className='cEmail' name='cEmail' type='email' placeholder='Email Adress'/>
                        <input className='cObject' name='cObject' type='text' placeholder='Subject (Optional)'/>
                        <input className='cMessage' name='cMessage' type='text' placeholder='Message'/>
                        <button className='cSubmit' type='submit'>Submit Message</button>
                    </form>
                </div>
                <div className='cmessageInfo'>
                    <h2 className='cdirect'>Direct Info</h2>
                    <div className='flex1'>
                        <img className='cPhoto' src={email}/>
                        <div className='cverticalFlex'>
                            <h5 className='cpemail'>Email</h5>
                            <p className='cpaemail'>ccoffman1701@gmail.com</p>
                        </div>
                    </div>
                    <div className='flex2'>
                        <img className='cPhoto' src={phone}/>
                        <div className='cverticalFlex'>
                            <h5 className='cphone'>Phone</h5>
                            <p className='cpaphone'>209-494-6283</p>
                        </div>
                    </div>
                    <div className='flex3'>
                        <img className='cPhoto' src={location}/>
                        <div className='cverticalFlex'>
                            <h5 className='cplocaition'>Location</h5>
                            <p className='cpalocaition'>California, Usa</p>
                        </div>
                    </div>
                    <h2 className='cLConnect'>Direct Info</h2>
                    <hr className='cHR'/>
                    <img src={icons} className='cLIcons'/>
                </div>
            </div>
            <div className='cFooter'>
                <div className='bcfootleft'>
                    <h3 className='bcName'>Chase Coffman</h3>
                    <p className='bcEmail'>ccoffman1701@gmail.com</p>
                </div>
                <div className='bcfootmiddle'>
                    <p className='bccopyright'>"Copyright https://www.google.com/search?q=eng.tutorialccoffman.com"</p>
                </div>
                <div className='bcfootright'>
                    <img className='bcicons' src={icons}/>
                </div>
            </div>
        </div>
     );
}
 
export default Contact;