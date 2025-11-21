import React, {useState} from 'react';
import './style.scss'
import Carousel from "../../components/Carousel/Carousel";
import Item from "../../components/Carousel/Item/Item";
import {projectData} from "../../helpers/projectsData";


const Works = ({theme}) => {
    return (
        <div className='works-page page'>
            <div className="works-page__title title">
                <h2>Works</h2>
                <p>Repository of projects that I worked before.</p>
            </div>
            <div className="carousel-wrapper">
                <Carousel theme={theme}>
                    {projectData.map((el, i)=><Item key={i} src={el.image} link={el.link}/>)}
                </Carousel>
            </div>
        </div>
    );
};

export default Works;