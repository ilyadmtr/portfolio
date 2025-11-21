import React from 'react';
import './style.scss';
import LinkIcon from "../../../assets/icons/LinkIcon";

const Item = ({src, link}) => {
    return (
        <div className="carousel-item">
            <img src={src} alt="project item"/>
            <a href={link} className='carousel-item__text'>
                    <LinkIcon/>
                <span>view project</span>
            </a>
        </div>
    );
};

export default Item;