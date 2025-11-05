import React from 'react'
import '../stylesheets/pitch.css'
import userIcon from '../photos/userIcon.png'
import projectIcon from '../photos/projectIcon.png'
import resumeIcon from '../photos/resumeIcon.png'
import aspirationsIcon from '../photos/aspirationsIcon.png'
import icons from '../photos/icons.png'
import mePicMiddle from '../photos/meMiddle.png'
import semiVector from '../photos/semiVector.png'

const Pitch = () => {
    return ( 
        <div className='pitchContainer'>
            <div className='piNavbar'>
                <h3 className='pinbName' onClick={() => window.location = '/'}>Chase Coffman</h3>
                <h3 className='pinbPitch' onClick={() => window.location = '/pitch'}>Home</h3>
                <h3 className='pinbResume' onClick={() => window.location = '/resume'}>Resume</h3>
                <h3 className='pinbProjects' onClick={() => window.location = '/projects'}>Projects</h3>
                <button className='pinbContactButton' onClick={() => window.location = '/contact'}>Contact Me</button>
            </div>
            <div>
                <div className='piTopInfo'>
                    <div className='pitleft'>
                        <h2 className='pihomepage'>Pitch & Homepage</h2>
                        <p className='pisummarize'>Summarizing who I am, my work, and my aspirations.</p>
                        <img src={semiVector} className='pisemiVector' />
                    </div>
                    <div className='pitright'>
                        <img src={mePicMiddle} className='piMePic' />
                    </div>
                </div>
                <div className='piBotInfo'>
                    <div className='piBoxes'>
                        <div className='piTopBoxes'>
                            <div className='piWhoBox'>
                                <img src={userIcon} className='piUserIconImage'/>
                                <div className='piVertFlex'>
                                    <h5 className='piBoxTitle'>Who I Am</h5>
                                    <p className='piBoxDes'>Computer Engineer with a strong passion for learning new technologies, solving complex problems, and continuously improving both my technical skills and personal development.</p>
                                </div>
                            </div>
                            <div className='piProjectBox'>
                                <img src={projectIcon} className='piProjectIconImage'/>
                                <div className='piVertFlex'>
                                    <h5 className='piBoxTitle'>My Projects</h5>
                                    <p className='piBoxDes'>A collection of projects highlighting my creativity, technical skills, and problem-solving abilities.</p>
                                    <button className='piProjectBButton' onClick={() => window.location.href = '/projects'}>View All Projects →</button>
                                </div>
                            </div>
                            <div className='piResumeBox'>
                                <img src={resumeIcon} className='piResumeIconImage'/>
                                <div className='piVertFlex'>
                                    <h5 className='piBoxTitle'>My Projects</h5>
                                    <p className='piBoxDes'>Resume highlighting experiences as a Computer Engineer, showcasing technical skills, problem-solving abilities, and a commitment to growth.</p>
                                    <button className='piResumeBButton' onClick={() => window.location.href = '/resume'}>View All Resumes →</button>
                                </div>
                            </div>
                            <div className='piAspirationsBox'>
                                <img src={aspirationsIcon} className='piAspirationsIconImage'/>
                                <div className='piVertFlex'>
                                    <h5 className='piBoxTitle'>My Aspirations</h5>
                                    <p className='piBoxDes'>I aspire to apply my skills in computer engineering to create innovative and practical solutions. I am committed to continuous learning and personal growth to make a meaningful impact in technology.</p>
                                </div>
                            </div>
                        </div>
                        <div className='piBotBio'>
                            <h2 className='piQuickBio'>Quick Bio</h2>
                            <p className='piBio'>
                                Passionate about technology and problem-solving, with experience in programming, web development, and data science. Soccer and school sports have taught me teamwork, discipline, and perseverance, lessons I carry into both my academic and professional pursuits. I thrive in environments that challenge me, whether on the field, in the classroom, or tackling complex technical projects.
                                <br/>
                                <br/>
                                Alongside my technical and athletic interests, I love to travel and explore new cultures, which fuels creativity and broadens my perspective. Constantly curious and eager to learn, I approach life with enthusiasm, striving to grow personally and professionally while making meaningful contributions in every endeavor.
                            </p>
                        </div>
                    </div>
                </div>
                <div className='piFooter'>
                    <div className='pirfootleft'>
                        <h3 className='pirName'>Chase Coffman</h3>
                        <p className='pirEmail'>ccoffman1701@gmail.com</p>
                    </div>
                    <div className='pirfootmiddle'>
                        <p className='pircopyright'>"Copyright https://www.google.com/search?q=eng.tutorialccoffman.com"</p>
                    </div>
                    <div className='pirfootright'>
                        <img className='piricons' src={icons}/>
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default Pitch;