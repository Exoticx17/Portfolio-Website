import React , { useEffect, useState }from 'react'
import axios from "axios";
import '../stylesheets/projects.css'
import mePicMiddle from '../photos/meMiddle.png'
import fileVector from '../photos/vectorFile.png'
import icons from '../photos/icons.png'

const Projects = () => {

    const [expandedIndex, setExpandedIndex] = useState(null)
    const [topicObject, setTopicObject] = useState({
        all: true,
        webDev: false,
        dataScience: false,
        compEng: false,
        other: false
    });
    const [currentTopic, setCurrentTopic] = useState('all');
    const [topicArrays, setTopicArrays] = useState({
        all: [],
        webDev: [],
        dataScience: [],
        compEng: [],
        other: []
    });

    useEffect(() => {
    console.log("called");
    const fetchProjects = async () => {
        try {
        const res = await axios.get("http://localhost:1700/projects");
        const allProjects = res.data;

        // Fetch and attach image URLs for each project
        const projectsWithImages = await Promise.all(
            allProjects.map(async (project) => {
            if (project.imageid) {
                try {
                const imgRes = await axios.get(
                    `http://localhost:1700/images/${project.imageid}`,
                    { responseType: "blob" } // Get as binary blob
                );
                const imageUrl = URL.createObjectURL(imgRes.data);
                return { ...project, imageSrc: imageUrl };
                } catch (err) {
                console.error(`Error fetching image for ${project.title}`, err);
                return { ...project, imageSrc: null }; // fallback
                }
            } else {
                return { ...project, imageSrc: null };
            }
            })
        );

        // Group projects by topic
        const grouped = {
        all: projectsWithImages,
        webDev: projectsWithImages.filter((p) => p.topic === "webDev"),
        dataScience: projectsWithImages.filter((p) => p.topic === "dataScience"),
        compEng: projectsWithImages.filter((p) => p.topic === "compEng"),
        other: projectsWithImages.filter(
        (p) =>
            p.topic !== 'webDev' &&
            p.topic !== 'dataScience' &&
            p.topic !== 'compEng'
        )
        };


        setTopicArrays(grouped);
        } catch (err) {
        console.error("Error fetching projects:", err);
        }
    };

    fetchProjects();
    }, []);

    const switchTopic = (topic) => {
        setTopicObject({ all : false, webDev : false, dataScience : false, compEng : false, other : false, [topic]: true})
        setCurrentTopic(topic)
    }

    const singleResumeClick = (index) => {
        setExpandedIndex((prev) => (prev === index ? null : index))
    }

    const formatTopicText = (topicKey) => {
    switch (topicKey) {
        case "webDev":
        return "Web Dev(JS)";
        case "dataScience":
        return "Data Sci(Py)";
        case "compEng":
        return "Computer Eng(C)";
        case "chemistry":
        return "Chemistry";
        case "math":
        return "Math";
        default:
        return "All";
    }};


    return ( 
        <div className='projectsContainer'>
            <div className='pNavbar'>
                <h3 className='pnbName' onClick={() => window.location = '/'}>Chase Coffman</h3>
                <h3 className='pnbPitch' onClick={() => window.location = '/pitch'}>Home</h3>
                <h3 className='pnbResume' onClick={() => window.location = '/resume'}>Resume</h3>
                <h3 className='pnbProjects' onClick={() => window.location = '/projects'}>Projects</h3>
                <button className='pnbContactButton' onClick={() => window.location = '/contact'}>Contact Me</button>
            </div>
            <div>
                <div className='ptopInfo'>
                    <div className='ptopLeft'>
                        <h2 className='pExplore'>Explore My Work <img className='pFileVector' src={fileVector}/></h2>
                        <p className='pDescription'>Showcase of projects such as websites, models, alorithms,<br/> 
                        programs, machines, and experiments built by me.</p>
                        <div className='pTopics'>
                            <button className={topicObject.all ? 'pBITopics' : 'pITopics'} onClick={() => switchTopic('all')}>All</button>
                            <button className={topicObject.webDev ? 'pBITopics' : 'pITopics'} onClick={() => switchTopic('webDev')}>Web Development(Js)</button>
                            <button className={topicObject.dataScience ? 'pBITopics' : 'pITopics'} onClick={() => switchTopic('dataScience')}>Data Science(Py)</button>
                            <button className={topicObject.compEng ? 'pBITopics' : 'pITopics'} onClick={() => switchTopic('compEng')}>Computer Engineering(C)</button>
                            <button className={topicObject.other ? 'pBITopics' : 'pITopics'} onClick={() => switchTopic('other')}>Other</button>
                        </div>
                    </div>
                    <div className='ptopRight'>
                        <img className='pMePic' src={mePicMiddle}/>
                    </div>
                </div>
                <div className='bottomInfo'>
                    <h6 className='pProjects'>Projects</h6>
                    <div className='projectItems'>
                        {topicArrays[currentTopic].map((topic, index)=> (
                            <div key={topic.id} className={ 
                                    expandedIndex === index ? 'pTopicCard' : 'pSternTopicCard'
                                }>
                                <img className='pCardImage' src={topic.imageSrc}/>
                                <div className='flex'>
                                    <h3 className='pCardTitle'>{topic.title}</h3>
                                    <button className='pCardDown' onClick={() => singleResumeClick(index)}>&gt;</button>
                                </div>
                                <p className='pCardTopic'>{formatTopicText(topic.topic)}</p>
                                <p className={ 
                                    expandedIndex === index ? 'pCardDescription' : 'pSternCardDescription'
                                }>{topic.description}</p>
                                <button className='pCard1Demo' onClick={() => window.location.href = topic.linktofile}>Link to Project</button>
                                <button className='pCard2Demo' onClick={() => window.location.href = topic.linktofile}>Link to Project</button>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='pFooter'>
                    <div className='bpfootleft'>
                        <h3 className='bpName'>Chase Coffman</h3>
                        <p className='bpEmail'>ccoffman1701@gmail.com</p>
                    </div>
                    <div className='bpfootmiddle'>
                        <p className='bpcopyright'>"Copyright https://www.google.com/search?q=eng.tutorialccoffman.com"</p>
                    </div>
                    <div className='bpfootright'>
                        <img className='bpicons' src={icons}/>
                    </div>
                </div>
            </div>
        </div>
     );
}
 
export default Projects;