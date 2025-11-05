import React , { useEffect, useState }from 'react'
import axios from "axios";
import '../stylesheets/resume.css'
import icons from '../photos/icons.png'
import semiVector from '../photos/semiVector.png'
import bigFileVector from '../photos/bigFileVector.png'

const Resume = () => {

    const [expandedIndex, setExpandedIndex] = useState(null)
    const [experienceArrays, setExperienceArrays] = useState ([])
    const [skillsArrays, setSkillsArrays] = useState ([])

    useEffect(() => {
    const fetchExperiencesSkills = async () => {
        try {
        // Fetch experiences
        const res = await axios.get("http://localhost:1700/experiences");
        const allExperiences = res.data;
        console.log(allExperiences)

        // Fetch and attach image URLs for each experience
        const experiencesWithImages = await Promise.all(
            allExperiences.map(async (experience) => {
            if (experience.imageid) {
                try {
                const imgRes = await axios.get(
                    `http://localhost:1700/images/${experience.imageid}`,
                    { responseType: "blob" }
                );
                const imageUrl = URL.createObjectURL(imgRes.data);
                return { ...experience, imageSrc: imageUrl };
                } catch (err) {
                console.error(`Error fetching image for ${experience.title}`, err);
                return { ...experience, imageSrc: null };
                }
            } else {
                return { ...experience, imageSrc: null };
            }
            })
        );

        setExperienceArrays(experiencesWithImages);

        // Fetch skills
        const restwo = await axios.get("http://localhost:1700/skills");
        const allSkills = restwo.data;
        setSkillsArrays(allSkills);
        } catch (err) {
        console.error("Error fetching experiences or skills:", err);
        }
    };

    fetchExperiencesSkills();
    }, []); // Only runs once when the component mounts


    const singleResumeClick = (index) => {
        setExpandedIndex((prev) => (prev === index ? null : index))
    }

    return ( 
        <div className='resumeContainer'>
            <div className='rNavbar'>
                <h3 className='rnbName' onClick={() => window.location = '/'}>Chase Coffman</h3>
                <h3 className='rnbPitch' onClick={() => window.location = '/pitch'}>Home</h3>
                <h3 className='rnbResume' onClick={() => window.location = '/resume'}>Resume</h3>
                <h3 className='rnbProjects' onClick={() => window.location = '/projects'}>Projects</h3>
                <button className='rnbContactButton' onClick={() => window.location = '/contact'}>Contact Me</button>
            </div>
            <div>
                <div className='rtopinfo'>
                    <div className='rtleft'>
                        <h2 className='rmystory'>My Story: Resume & Credentials</h2>
                        <p className='rstorydes'>An interactive look at my skills, experience, and growth</p>
                        <img src={semiVector} className='rsemiVector' />
                    </div>
                    <div className='rtright'>
                        <img src={bigFileVector} className='rBigFileVector' />
                    </div>
                </div>
                <div className='rbottominfo'>
                    <h6 className='rTTime'>Experience & Education</h6>
                    <div className='rTimeCards'>
                        {experienceArrays.map((experience, index)=> (
                            <div key={experience.id} className='rTopicCard'>
                            <div className='rcardTop'>
                                <div className='rflex'> 
                                    <img className='rCardImage' src={experience.imageSrc}/>
                                    <div className='vertFlex'>
                                        <h3 className='rCardTitle'>{experience.title}</h3>
                                        <p className='rCardDescription'>{experience.briefdescription}</p>
                                    </div>
                                    <button className='rCard1Demo' onClick={() => singleResumeClick(index)}>&gt;</button>
                                </div>
                            </div>
                            <div className='rCardBottom'>
                            <p  className={ 
                                    expandedIndex === index ? 'rMainDescription' : 'hide'
                                }
                            >{experience.maindescription}</p>
                            </div>
                            </div>
                        ))}
                    </div>
                    <div className='rbuttons'>
                        <h6 className='rSkills'>Skills & Technolgies</h6>
                        <div className='flexWrap'>
                            {skillsArrays.map((skill) => (
                                <div className='rSingleButtons' key={skill}>
                                    <button className='rProjectButton' onClick={() => window.location.href = '/projects'}>{skill.title}</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='rFooter'>
                    <div className='brfootleft'>
                        <h3 className='brName'>Chase Coffman</h3>
                        <p className='brEmail'>ccoffman1701@gmail.com</p>
                    </div>
                    <div className='brfootmiddle'>
                        <p className='brcopyright'>"Copyright https://www.google.com/search?q=eng.tutorialccoffman.com"</p>
                    </div>
                    <div className='brfootright'>
                        <img className='bricons' src={icons}/>
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default Resume;