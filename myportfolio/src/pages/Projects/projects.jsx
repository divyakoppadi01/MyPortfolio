import React from 'react';
import Slider from "react-slick";
import './projects.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { MdTravelExplore } from "react-icons/md";
import { SiFoodpanda } from "react-icons/si"; 
import { FiShoppingBag } from "react-icons/fi"; 
import { HiLightBulb } from "react-icons/hi";
import { FaUtensils } from "react-icons/fa";



function Projects() {
    const projects = [
        {
            title: 'Evento Website',
            technologies: 'HTML5, CSS and JS',
            description: 'A event organiser website for people lets users explore popular halls, find gallery, and hall boking tickets for their events.',
            logo: <MdTravelExplore />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://github.com/divyakoppadi01/Evento_web'
        },
        {
            title: 'Recipe App',
            technologies: 'React Native and UI, Node js',
            description: 'A React native app which gives list of recipes with ingrediants and recipe process by the category wise.',
            logo: <FaUtensils />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://github.com/divyakoppadi01/Recipes_App'
        },
        {
            title: 'AltLights Page',
            technologies: 'HTML5, CSS, JS ',
            description: 'Developed the AltLights homepage using HTML, CSS, and JavaScript, focusing on responsive design and interactive features. Implemented dynamic galleries, hover effects, and a clean layout to enhance user experience across all devices.',
            logo: <HiLightBulb />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://github.com/divyakoppadi01/AltLights_web'
        },
        {
            title: 'Pure Cart',
            technologies: 'React js and Javascript,Node js',
            description: 'A React-based shopping website where users can search for products, add items to the cart, and remove them as needed.',
            logo: <FiShoppingBag />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://github.com/divyakoppadi01/PureCart_Web'
        },
        {
            title: 'Foodie',
            technologies: 'HTML, CSS and Javascript',
            description: 'A Restaurant website where users can search for food items and order.',
            logo: <FaUtensils />,
            backgroundImage: 'path_to_sample_image',
            link: 'https://github.com/divyakoppadi01/Foodies_web'
        },
        {
            title: 'SkillQuest',
            technologies: 'React.js, Node.js, Express, MongoDB',
            description: 'A learning platform where users can explore courses, take quizzes, and track progress.',
             logo: <MdTravelExplore />,
            backgroundImage: 'path_to_skillquest_image',
            link: 'https://github.com/divyakoppadi01/SkillQuest_App'
        }

    ];

    const CustomPrevArrow = ({ onClick }) => (
        <div className="custom-arrow custom-prev" onClick={onClick}>
            &#10094;
        </div>
    );

    const CustomNextArrow = ({ onClick }) => (
        <div className="custom-arrow custom-next" onClick={onClick}>
            &#10095;
        </div>
    );

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 0,
        arrows: true,
        autoplay : true,
        autplaySpped : 2500,
        pauseOnHover: true,
        swipeToSlide: true,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ]
    };

    return (
        <div id='Projects' className='projects'>
            <div className="ptitle"><span>Projects</span></div>
            <div className="slider-container">
                <Slider {...settings}>
                    {projects.map((project, index) => (
                        <div key={index} className="project-card" style={{ backgroundImage: `url(${project.backgroundImage})` }}>
                            <div className="project-info">
                                <div className="project-logo">
                                    {project.logo}
                                </div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-tech">{project.technologies}</p>
                                <p className="project-description">{project.description}</p>
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="neon-button">
                                    View Project
                                </a>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
}

export default Projects;
