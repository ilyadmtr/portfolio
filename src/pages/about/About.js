import React from 'react';
import './style.scss';
import avatar from '../../assets/images/light_avatar.jpeg';

const About = () => {
    return (
        <div className='about-page page'>
            <div className="about-page__block-info">
                <h2>Simply said,<br/>I love design and code.</h2>
                <span>And... I love Javanese food</span>
                <p>Based in the beautiful city of Bali, Indonesia. <br/>I am currently exploring the UI/UX design, Tailwind-css and NextJS.</p>
                <p>I am either smiling or looking super serious. <br/> If it's the latter one, I am probably thinking about food.</p>
            </div>
            <div className="about-page__block-image">
                <img src={avatar} alt="My avatar"/>
            </div>
        </div>
    );
};

export default About;