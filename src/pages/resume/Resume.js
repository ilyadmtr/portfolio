import React from 'react';
import './style.scss';


const Resume = () => {
    return (
        <div className='resume-page page'>
            <div className="resume-page__title title">
                <h2>Resume</h2>
                <p>A summary of my education, work history, credentials, and other accomplishments and skills</p>
            </div>
            <div className="resume-list">
                <div className="resume-list__item">
                    <span className="period">2015-2016</span>
                    <div className="resume-list__box-info">
                        <h3>IT Staff and Operations</h3>
                        <span>Burdeyn Hospital</span>
                        <ul>
                            <li>Maintain the hospital network with CISCO-standards</li>
                            <li>Mikrotik configurations on routers</li>
                            <li>Troubleshoot the employeer’s computers</li>
                        </ul>
                    </div>
                </div>
                <div className="resume-list__item">
                    <span className="period">2015-2016</span>
                    <div className="resume-list__box-info">
                        <h3>IT Staff and Operations</h3>
                        <span>Burdeyn Hospital</span>
                        <ul>
                            <li>Maintain the hospital network with CISCO-standards</li>
                            <li>Mikrotik configurations on routers</li>
                            <li>Troubleshoot the employeer’s computers</li>
                        </ul>
                    </div>
                </div>
                <div className="resume-list__item">
                    <span className="period">2015-2016</span>
                    <div className="resume-list__box-info">
                        <h3>IT Staff and Operations</h3>
                        <span>Burdeyn Hospital</span>
                        <ul>
                            <li>Maintain the hospital network with CISCO-standards</li>
                            <li>Mikrotik configurations on routers</li>
                            <li>Troubleshoot the employeer’s computers</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Resume;