import React from 'react';
import './internships.css';
import cod from "../../assets/codimage.jpg"
import FSD from "../../assets/thubimg.jpg"
import cog from "../../assets/cogimg.jpg"
import ind from "../../assets/ibmimg.jpg"
import FULLSTACK from "../../assets/fsd1.jpg"
function Internships() {
    const internships = [
        {
            title: 'AIML Intern',
            startDate: 'May 2024',
            endDate: 'June 2024',
            duration: '6 Weeks',
            description: ' The Internship was conducted in collaboration with Andhra Pradesh State Skill Development Corporation (APSSDC), and was implemented by Edunet Foundation.',
            certificateLink: 'https://drive.google.com/file/d/10cdkci3mbyk7WjMPr4OdP2IxzCOfSgZC/view?usp=sharing',
            backgroundImage : ind,
        },
        {
            title: 'Codsoft Java Intern',
            startDate: 'Jan 2024',
            endDate: 'Feb 2024',
            duration: '1 month',
            description: 'Java Intern, where I completed various tasks showcasing my skills in Java, focusing on problem-solving and development.',
            certificateLink: 'https://drive.google.com/file/d/1yCCp79mhA7W6SpLzFXNMrRckTFbjm_8V/view?usp=sharing',
            backgroundImage : cod,
        },
        {
            title: 'Web Development Intern',
            startDate: 'Aug 2024',
            endDate: 'Sept 2024',
            duration: '1 month',
            description: 'Interned as a Web Development Intern for 1 month, where I assisted in building responsive web pages, integrated APIs, and contributed to UI/UX improvements. ',
            certificateLink: 'https://drive.google.com/file/d/12B8FDYB2I97yS5F4J17rFi_8ty7-gec-/view?usp=sharing',
            backgroundImage : cog,
        },
        {
            title: 'Web Devlopment Intern',
            startDate: 'June 2024',
            endDate: 'July 2024',
            duration: '1 month',
            description: 'Intern, where I learned and applied HTML, CSS, and JavaScript, developed multiple projects, and successfully deployed them, showcasing my skills in web development.',
            certificateLink: 'https://drive.google.com/file/d/1qrNYLinqsbBlJitawA28p4qEL-BFLTe1/view?usp=sharing',
            backgroundImage : FSD,
        },
        {
    title: 'Full-Stack Intern',
    startDate: 'January 2025',
    endDate: 'June 2025',
    duration: '6 months',
    description: 'Intern at Technical Hub, where I worked on full-stack web development using React.js, Node.js, Express, and MongoDB. Gained hands-on experience in building scalable applications, implementing authentication, and deploying projects.',
    certificateLink: 'https://drive.google.com/file/d/10cTS2sAjs9hZD23-5b3V9MgpIMMObVSK/view?usp=sharing', 
    backgroundImage: FULLSTACK, 
},

    ];

    return (
        <div className="internships" id="Internships">
            <div className="ititle"><span>Internships</span>  <span></span></div>
            <div className="internship-cards">
                {internships.map((internship, index) => (
                    <div className="internship-card" key={index}>
                        <img src={internship.backgroundImage} alt="Internship Background" className="background-img" />
                        <div className="card-content">
                            <h3>{internship.title}</h3>
                            <div className="hover-details">
                                <p><strong>Start Date:</strong> {internship.startDate}</p>
                                <p><strong>End Date:</strong> {internship.endDate}</p>
                                <p><strong>Duration:</strong> {internship.duration}</p>
                                <p>{internship.description}</p>
                                <a href={internship.certificateLink} target="_blank" rel="noopener noreferrer" className="view-certificate-btn">View Certificate</a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Internships;
